#!/usr/bin/env python3
"""
Генератор озвучки для «Тау Тил» (поддерживает Fish Audio API и бесплатный Edge TTS).

Использование (Fish Audio):
  export FISH_API_KEY="ваш_ключ_fish_audio"
  export FISH_VOICE_ID="id_модели_голоса" # опционально
  python3 scripts/generate_audio_fish.py --engine fish --dialect all --model s3-pro --phonetic

Использование (бесплатный Edge TTS, без API-ключей):
  pip install edge-tts
  python3 scripts/generate_audio_fish.py --engine edge --dialect all --phonetic
"""

import argparse
import asyncio
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MANIFEST_PATH = ROOT / "scripts" / "audio_manifest.json"
OUT_DIR = ROOT / "public" / "audio"


def phonetic_hint(text: str) -> str:
    """Мягкая фонетическая адаптация для моделей, не знающих диграфов къ/гъ/нъ."""
    out = re.sub(r"\(.*?\)", "", text)
    replacements = [
        ("Къ", "К"),
        ("къ", "к"),
        ("Гъ", "Г"),
        ("гъ", "г"),
        ("Нъ", "Н"),
        ("нъ", "н"),
        ("Нг", "Н"),
        ("нг", "н"),
        ("Уу", "У"),
        ("уу", "у"),
    ]
    for src, dst in replacements:
        out = out.replace(src, dst)
    return re.sub(r"\s+", " ", out).strip()


def synthesize_fish(
    text: str,
    api_key: str,
    reference_id: str | None,
    model: str,
    out_path: Path,
) -> None:
    url = "https://api.fish.audio/v1/tts"
    payload: dict = {
        "text": text,
        "format": "mp3",
        "mp3_bitrate": 64,
    }
    if model != "s3-pro-free":
        payload["latency"] = "normal"
    if reference_id:
        payload["reference_id"] = reference_id

    data = json.dumps(payload).encode("utf-8")
    last_err: Exception | None = None

    for attempt in range(3):
        req = urllib.request.Request(
            url,
            data=data,
            headers={
                "Authorization": f"Bearer {api_key}",
                "Content-Type": "application/json",
                "model": model,
                "User-Agent": "TawTilApp/1.0",
            },
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=45) as resp:
                audio_bytes = resp.read()
            out_path.parent.mkdir(parents=True, exist_ok=True)
            out_path.write_bytes(audio_bytes)
            return
        except urllib.error.HTTPError as e:
            err_body = e.read().decode("utf-8", errors="ignore")
            last_err = RuntimeError(f"HTTP {e.code}: {err_body}")
            if e.code in (401, 402, 403):
                raise last_err from e
            # 429 / 5xx — подождать и повторить
            time.sleep(2.0 * (attempt + 1))
        except Exception as e:
            last_err = e
            time.sleep(1.5 * (attempt + 1))

    if last_err:
        raise last_err


async def synthesize_edge_batch(tasks: list[tuple[str, str, Path]], voice: str, overwrite: bool) -> tuple[int, int]:
    try:
        import edge_tts  # type: ignore
    except ImportError:
        print("Ошибка: не установлен пакет edge-tts. Установите: pip install edge-tts", file=sys.stderr)
        raise SystemExit(1)

    sem = asyncio.Semaphore(5)
    generated = 0
    errors = 0

    async def worker(label: str, tts_text: str, out_file: Path) -> None:
        nonlocal generated, errors
        async with sem:
            for attempt in range(3):
                try:
                    out_file.parent.mkdir(parents=True, exist_ok=True)
                    comm = edge_tts.Communicate(tts_text, voice=voice, rate="-6%")
                    await comm.save(str(out_file))
                    generated += 1
                    if generated % 50 == 0:
                        print(f"  [edge] готово: {generated}/{len(tasks)} ({label})")
                    return
                except Exception as exc:
                    if attempt == 2:
                        errors += 1
                        print(f"  Ошибка Edge TTS для {label}: {exc}", file=sys.stderr)
                    else:
                        await asyncio.sleep(1.0 * (attempt + 1))

    await asyncio.gather(*(worker(lbl, txt, path) for lbl, txt, path in tasks))
    return generated, errors


def main() -> int:
    parser = argparse.ArgumentParser(description="Batch audio generator for Taw Til")
    parser.add_argument("--engine", choices=["fish", "edge"], default="fish", help="Движок: fish или edge (бесплатный)")
    parser.add_argument("--dialect", choices=["karachay", "balkar", "all"], default="all")
    parser.add_argument("--category", choices=["all", "vocab", "alphabet", "audio_course", "culture"], default="all")
    parser.add_argument(
        "--model",
        default="s3-pro",
        help="Модель Fish Audio: s3-pro (платная/кредиты) или s3-pro-free (бесплатный тест)",
    )
    parser.add_argument("--edge-voice", default="ru-RU-DmitryNeural", help="Голос для Edge TTS (напр. ru-RU-DmitryNeural)")
    parser.add_argument("--phonetic", action="store_true", help="Упрощать къ/гъ/нъ/нг/уу")
    parser.add_argument("--no-dedup", action="store_true", help="Не пропускать дубли, когда karachay == balkar")
    parser.add_argument("--overwrite", action="store_true", help="Перезаписать существующие MP3")
    parser.add_argument("--limit", type=int, default=0, help="Лимит файлов за один запуск (0 = все)")
    parser.add_argument("--delay", type=float, default=0.5, help="Пауза между запросами Fish Audio в сек.")
    args = parser.parse_args()

    if not MANIFEST_PATH.exists():
        print(f"Не найден файл манифеста: {MANIFEST_PATH}", file=sys.stderr)
        return 1

    items = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    if args.category != "all":
        items = [it for it in items if it.get("category", "vocab") == args.category]

    dialects = ["karachay", "balkar"] if args.dialect == "all" else [args.dialect]

    queue: list[tuple[str, str, Path]] = []
    skipped = 0
    dedup_skipped = 0

    for item in items:
        item_id = item["id"]
        k_text = (item.get("karachay") or "").strip()
        b_text = (item.get("balkar") or k_text).strip()

        for d in dialects:
            text = k_text if d == "karachay" else b_text
            if not text:
                continue

            # Если оба диалекта в запуске и текст совпадает — храним в karachay/{id}.mp3,
            # т.к. src/utils/audio.ts автоматически берёт karachay-файл как fallback для Малкъар.
            if (
                not args.no_dedup
                and args.dialect == "all"
                and d == "balkar"
                and b_text == k_text
            ):
                dedup_skipped += 1
                continue

            out_file = OUT_DIR / d / f"{item_id}.mp3"
            if not args.overwrite and out_file.exists() and out_file.stat().st_size > 500:
                skipped += 1
                continue

            tts_text = phonetic_hint(text) if args.phonetic else text
            if not tts_text:
                continue
            queue.append((f"[{d}] {item_id}", tts_text, out_file))
            if args.limit and len(queue) >= args.limit:
                break
        if args.limit and len(queue) >= args.limit:
            break

    print(
        f"План озвучки ({args.engine}): в очереди {len(queue)} файлов, "
        f"пропущено (уже есть): {skipped}, сэкономлено дублей (К=Б): {dedup_skipped}"
    )

    if not queue:
        print("Новых файлов для генерации нет.")
        return 0

    if args.engine == "edge":
        gen, errs = asyncio.run(synthesize_edge_batch(queue, args.edge_voice, args.overwrite))
        print(f"Готово (Edge TTS)! Создано: {gen}, ошибок: {errs}")
        return 0 if gen > 0 or errs == 0 else 1

    # Fish Audio
    api_key = os.environ.get("FISH_API_KEY", "").strip()
    voice_id = os.environ.get("FISH_VOICE_ID", "").strip() or None
    if not api_key:
        print("Ошибка: задайте переменную окружения FISH_API_KEY (или используйте --engine edge)", file=sys.stderr)
        return 1

    generated = 0
    for label, tts_text, out_file in queue:
        print(f"{label}: {tts_text} -> {out_file.relative_to(ROOT)}")
        try:
            synthesize_fish(tts_text, api_key, voice_id, args.model, out_file)
            generated += 1
            time.sleep(args.delay)
        except Exception as exc:
            print(f"  Ошибка для {label}: {exc}", file=sys.stderr)
            if "HTTP 401" in str(exc) or "HTTP 402" in str(exc):
                print("Остановка из-за ошибки ключа (401) или нехватки кредитов (402).", file=sys.stderr)
                return 1

    print(f"Готово (Fish Audio)! Создано файлов: {generated}, пропущено: {skipped}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
