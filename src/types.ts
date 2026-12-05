export type Dialect = 'karachay' | 'balkar';
export type UILang = 'ru' | 'tr' | 'en';

export interface LocalizedText {
  ru: string;
  tr: string;
  en: string;
}

export type VocabPOS =
  | 'phrase'
  | 'noun'
  | 'verb'
  | 'adj'
  | 'num'
  | 'pron'
  | 'adv'
  | 'conj'
  | 'part'
  | 'interj'
  | 'postp';

export interface VocabItem {
  id: string;
  unitId: string;
  karachay: string;
  balkar: string;
  balkarCNote?: string; // ц/з-диалектная форма для наглядности (напр. цац, зол)
  translitK: string;
  translitB: string;
  translations: LocalizedText;
  pos: VocabPOS;
  example?: {
    karachay: string;
    balkar: string;
    translations: LocalizedText;
  };
}

export interface LessonDef {
  id: string;
  unitId: string;
  order: number;
  title: LocalizedText;
  vocabIds: string[];
  grammarTip?: LocalizedText;
}

export interface UnitDef {
  id: string;
  order: number;
  level: 'A0' | 'A1' | 'A2' | 'B1' | 'B2';
  title: LocalizedText;
  description: LocalizedText;
  badge: string;
  color: string;
  lessons: LessonDef[];
}

export interface AlphabetItem {
  id: string;
  letter: string;
  type: 'vowel' | 'consonant' | 'digraph' | 'sign';
  isUnique: boolean;
  ipa: string;
  translit: string;
  hint: LocalizedText;
  dialectDiff?: LocalizedText;
  exampleKarachay: string;
  exampleBalkar: string;
  exampleMeaning: LocalizedText;
}

export interface CultureQuizQuestion {
  id: string;
  question: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface CultureChapter {
  id: string;
  order: number;
  codeName: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  motif: 'peaks' | 'hearth' | 'shield' | 'bridle' | 'sun' | 'kettle' | 'harp' | 'scroll';
  readMinutes: number;
  paragraphs: LocalizedText[];
  proverb: {
    karachay: string;
    balkar: string;
    meaning: LocalizedText;
  };
  quiz: CultureQuizQuestion[];
}

export interface AudioSegment {
  id: string;
  prompt: LocalizedText;
  karachay: string;
  balkar: string;
  translitK: string;
  translitB: string;
  meaning: LocalizedText;
  pauseSec: number;
}

export interface AudioCourseLesson {
  id: string;
  order: number;
  level: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  durationLabel: string;
  segments: AudioSegment[];
}

export interface ResourceItem {
  id: string;
  category: 'dictionary' | 'textbook' | 'media' | 'music';
  title: string;
  subtitle: LocalizedText;
  url: string;
  tag: string;
}

export type CinemaKind = 'cartoon' | 'film' | 'tale' | 'song';

export interface CinemaItem {
  id: string;
  kind: CinemaKind;
  /** Название на карачаево-балкарском (показывается крупно) */
  titleK: string;
  title: LocalizedText;
  desc: LocalizedText;
  duration: string;
  level: string;
  /** Ключ градиента постера: 0..5 */
  poster: number;
  /** Локальный офлайн-файл, например './video/nart.mp4' (кладётся в public/video/) */
  src?: string;
  /** Внешняя ссылка (YouTube и т.п.), если локального файла пока нет */
  externalUrl?: string;
  /** true = плашка «Скоро», видео ещё не загружено */
  comingSoon?: boolean;
}

export type BonusView = 'alphabet' | 'culture' | 'audio';

export interface SRSRecord {
  intervalDays: number;
  ease: number;
  reps: number;
  dueAt: number; // timestamp ms
  lastResult: 'good' | 'hard';
}

export interface UserProgress {
  xp: number;
  streak: number;
  freezes: number;
  lastActiveDate: string; // YYYY-MM-DD
  todayXp: number;
  dailyGoalXp: number;
  dialect: Dialect;
  uiLang: UILang;
  completedLessons: string[];
  completedAlphabetQuiz: boolean;
  completedCulture: string[];
  srs: Record<string, SRSRecord>;
  highScores: {
    wordRain: number;
    wordSearch: number;
    namysDuel: number;
  };
}

export type ErrorCategory =
  | 'translation'
  | 'karachay'
  | 'balkar'
  | 'grammar'
  | 'translit'
  | 'other';

export interface ErrorLogEntry {
  id: string;
  createdAt: string; // ISO timestamp
  screen: string;
  context: string;
  dialect: Dialect;
  category: ErrorCategory;
  note: string;
}

