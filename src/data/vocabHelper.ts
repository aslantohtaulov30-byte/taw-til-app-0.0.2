import { LocalizedText, VocabItem, VocabPOS } from '../types';

const VOWELS_CYR = new Set(['а', 'е', 'ё', 'и', 'о', 'ө', 'у', 'ү', 'ы', 'э', 'ю', 'я', 'А', 'Е', 'Ё', 'И', 'О', 'У', 'Ы', 'Э', 'Ю', 'Я']);

export function toKbLatin(cyr: string): string {
  let out = '';
  const chars = Array.from(cyr);
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const next = chars[i + 1] ?? '';
    const prev = chars[i - 1] ?? '';
    const pair = ch + next;
    const isStartOrAfterVowel = i === 0 || !/[а-яёА-ЯЁъь]/.test(prev) || VOWELS_CYR.has(prev);

    // Digraphs first
    if (pair === 'Къ') { out += 'Q'; i++; continue; }
    if (pair === 'къ') { out += 'q'; i++; continue; }
    if (pair === 'Гъ') { out += 'Ğ'; i++; continue; }
    if (pair === 'гъ') { out += 'ğ'; i++; continue; }
    if (pair === 'Дж') { out += 'J'; i++; continue; }
    if (pair === 'дж') { out += 'j'; i++; continue; }
    if (pair === 'Нъ') { out += 'Ng'; i++; continue; }
    if (pair === 'нъ') { out += 'ng'; i++; continue; }
    if (pair === 'Нг') { out += 'Ng'; i++; continue; }
    if (pair === 'нг') { out += 'ng'; i++; continue; }

    switch (ch) {
      case 'А': out += 'A'; break;
      case 'а': out += 'a'; break;
      case 'Б': out += 'B'; break;
      case 'б': out += 'b'; break;
      case 'В': out += 'V'; break;
      case 'в': out += 'v'; break;
      case 'Г': out += 'G'; break;
      case 'г': out += 'g'; break;
      case 'Д': out += 'D'; break;
      case 'д': out += 'd'; break;
      case 'Е': out += isStartOrAfterVowel ? 'Ye' : 'E'; break;
      case 'е': out += isStartOrAfterVowel ? 'ye' : 'e'; break;
      case 'Ё': out += isStartOrAfterVowel ? 'Yö' : 'Ö'; break;
      case 'ё': out += isStartOrAfterVowel ? 'yö' : 'ö'; break;
      case 'Ж': out += 'J'; break;
      case 'ж': out += 'j'; break;
      case 'З': out += 'Z'; break;
      case 'з': out += 'z'; break;
      case 'И': out += 'İ'; break;
      case 'и': out += 'i'; break;
      case 'Й': out += 'Y'; break;
      case 'й': out += 'y'; break;
      case 'К': out += 'K'; break;
      case 'к': out += 'k'; break;
      case 'Л': out += 'L'; break;
      case 'л': out += 'l'; break;
      case 'М': out += 'M'; break;
      case 'м': out += 'm'; break;
      case 'Н': out += 'N'; break;
      case 'н': out += 'n'; break;
      case 'О': out += 'O'; break;
      case 'о': out += 'o'; break;
      case 'П': out += 'P'; break;
      case 'п': out += 'p'; break;
      case 'Р': out += 'R'; break;
      case 'р': out += 'r'; break;
      case 'С': out += 'S'; break;
      case 'с': out += 's'; break;
      case 'Т': out += 'T'; break;
      case 'т': out += 't'; break;
      case 'У': out += 'U'; break;
      case 'у':
        if (VOWELS_CYR.has(prev) && !out.endsWith('w')) {
          out += 'w';
        } else {
          out += 'u';
        }
        break;
      case 'Ф': out += 'F'; break;
      case 'ф': out += 'f'; break;
      case 'Х': out += 'X'; break;
      case 'х': out += 'x'; break;
      case 'Ц': out += 'Ts'; break;
      case 'ц': out += 'ts'; break;
      case 'Ч': out += 'Ç'; break;
      case 'ч': out += 'ç'; break;
      case 'Ш': out += 'Ş'; break;
      case 'ш': out += 'ş'; break;
      case 'Щ': out += 'Şç'; break;
      case 'щ': out += 'şç'; break;
      case 'Ъ': case 'ъ': case 'Ь': case 'ь': break;
      case 'Ы': out += 'I'; break;
      case 'ы': out += 'ı'; break;
      case 'Э': out += 'E'; break;
      case 'э': out += 'e'; break;
      case 'Ю': out += isStartOrAfterVowel ? 'Yü' : 'Ü'; break;
      case 'ю': out += isStartOrAfterVowel ? 'yü' : 'ü'; break;
      case 'Я': out += 'Ya'; break;
      case 'я': out += 'ya'; break;
      default: out += ch; break;
    }
  }
  return out;
}

export function w(
  id: string,
  unitId: string,
  karachay: string,
  balkar: string,
  ru: string,
  tr: string,
  en: string,
  pos: VocabPOS = 'noun',
  opts?: {
    balkarCNote?: string;
    translitK?: string;
    translitB?: string;
    example?: { karachay: string; balkar: string; translations: LocalizedText };
  }
): VocabItem {
  return {
    id,
    unitId,
    karachay,
    balkar,
    balkarCNote: opts?.balkarCNote,
    translitK: opts?.translitK ?? toKbLatin(karachay),
    translitB: opts?.translitB ?? toKbLatin(balkar),
    translations: { ru, tr, en },
    pos,
    example: opts?.example,
  };
}

/** Быстрая форма для слов, где карачаевская форма с дж автоматически превращается в балкарскую с ж */
export function kb(
  id: string,
  unitId: string,
  karachay: string,
  ru: string,
  tr: string,
  en: string,
  pos: VocabPOS = 'noun',
  balkarOverride?: string,
  balkarCNote?: string
): VocabItem {
  const balkar =
    balkarOverride ??
    karachay
      .replace(/Дж/g, 'Ж')
      .replace(/дж/g, 'ж')
      .replace(/нъ/g, 'нг');
  return w(id, unitId, karachay, balkar, ru, tr, en, pos, { balkarCNote });
}
