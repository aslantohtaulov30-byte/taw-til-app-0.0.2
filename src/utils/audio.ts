import { Dialect, UILang } from '../types';

let currentAudio: HTMLAudioElement | null = null;
let audioCtx: AudioContext | null = null;
const missingMp3Cache = new Set<string>();

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) audioCtx = new Ctx();
  return audioCtx;
}

export function playFeedbackTone(type: 'correct' | 'wrong' | 'finish'): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();

    const now = ctx.currentTime;
    const playNote = (
      freq: number,
      startOffset: number,
      duration: number,
      gainVal: number,
      oscType: OscillatorType = 'sine'
    ) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = oscType;
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(0.001, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(gainVal, now + startOffset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration + 0.02);
    };

    if (type === 'correct') {
      playNote(523.25, 0, 0.12, 0.12, 'triangle');
      playNote(659.25, 0.09, 0.18, 0.14, 'triangle');
    } else if (type === 'wrong') {
      playNote(240, 0, 0.14, 0.1, 'sawtooth');
      playNote(195, 0.1, 0.18, 0.1, 'sawtooth');
    } else {
      playNote(523.25, 0, 0.12, 0.12, 'triangle');
      playNote(659.25, 0.1, 0.12, 0.12, 'triangle');
      playNote(783.99, 0.2, 0.28, 0.15, 'triangle');
    }
  } catch {
    // ignore WebAudio restrictions
  }
}

function adaptForWebSpeech(text: string): string {
  return text
    .replace(/\(.*?\)/g, '')
    .replace(/Къ/g, 'К')
    .replace(/къ/g, 'к')
    .replace(/Гъ/g, 'Г')
    .replace(/гъ/g, 'г')
    .replace(/Нъ/g, 'Н')
    .replace(/нъ/g, 'н')
    .replace(/Нг/g, 'Н')
    .replace(/нг/g, 'н')
    .replace(/уу/g, 'у')
    .replace(/Уу/g, 'У')
    .replace(/\s+/g, ' ')
    .trim();
}

export function stopAllSpeech(): void {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

async function tryPlayMp3(mp3Path: string, slow: boolean): Promise<boolean> {
  if (missingMp3Cache.has(mp3Path)) return false;
  try {
    const audio = new Audio(mp3Path);
    audio.playbackRate = slow ? 0.75 : 1.0;
    currentAudio = audio;
    await new Promise<void>((resolve, reject) => {
      audio.oncanplaythrough = () => {
        audio.play().then(resolve).catch(reject);
      };
      audio.onerror = () => reject(new Error('MP3 not found'));
      setTimeout(() => reject(new Error('Audio timeout')), 900);
    });
    return true;
  } catch {
    missingMp3Cache.add(mp3Path);
    currentAudio = null;
    return false;
  }
}

export async function speakKarachayBalkar(
  audioId: string,
  text: string,
  dialect: Dialect,
  slow = false
): Promise<'mp3' | 'tts' | 'silent'> {
  stopAllSpeech();

  // 1. Попытка воспроизвести заранее сгенерированный MP3.
  // Для Малкъар сначала ищем ./audio/balkar/{id}.mp3, а если форма совпадает — ./audio/karachay/{id}.mp3
  const candidatePaths =
    dialect === 'balkar'
      ? [`./audio/balkar/${audioId}.mp3`, `./audio/karachay/${audioId}.mp3`]
      : [`./audio/karachay/${audioId}.mp3`];

  for (const mp3Path of candidatePaths) {
    if (await tryPlayMp3(mp3Path, slow)) {
      return 'mp3';
    }
  }

  // 2. Fallback: встроенный синтез речи устройства
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    return new Promise((resolve) => {
      try {
        const utter = new SpeechSynthesisUtterance(adaptForWebSpeech(text));
        utter.lang = 'ru-RU';
        utter.rate = slow ? 0.68 : 0.92;
        utter.onend = () => resolve('tts');
        utter.onerror = () => resolve('tts');
        window.speechSynthesis.speak(utter);
      } catch {
        resolve('silent');
      }
    });
  }
  return 'silent';
}

export function speakNarration(text: string, lang: UILang, rate = 1.0): Promise<void> {
  stopAllSpeech();
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    try {
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang === 'ru' ? 'ru-RU' : lang === 'tr' ? 'tr-TR' : 'en-US';
      utter.rate = rate;
      utter.onend = () => resolve();
      utter.onerror = () => resolve();
      window.speechSynthesis.speak(utter);
    } catch {
      resolve();
    }
  });
}
