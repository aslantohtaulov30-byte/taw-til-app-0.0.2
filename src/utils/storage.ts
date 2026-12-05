import { SRSRecord, UserProgress } from '../types';

const STORAGE_KEY = 'taw_til_progress_v1';

export function todayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function yesterdayKey(): string {
  const d = new Date(Date.now() - 86400000);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export const DEFAULT_PROGRESS: UserProgress = {
  xp: 0,
  streak: 1,
  freezes: 2,
  lastActiveDate: todayKey(),
  todayXp: 0,
  dailyGoalXp: 30,
  dialect: 'karachay',
  uiLang: 'ru',
  completedLessons: [],
  completedAlphabetQuiz: false,
  completedCulture: [],
  srs: {},
  highScores: {
    wordRain: 0,
    wordSearch: 0,
    namysDuel: 0,
  },
};

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS, lastActiveDate: todayKey() };
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const merged: UserProgress = {
      ...DEFAULT_PROGRESS,
      ...parsed,
      highScores: { ...DEFAULT_PROGRESS.highScores, ...(parsed.highScores || {}) },
      srs: parsed.srs || {},
    };

    const today = todayKey();
    if (merged.lastActiveDate !== today) {
      if (merged.lastActiveDate === yesterdayKey()) {
        // Streak continues once user earns XP today, keep as is
      } else if (merged.freezes > 0 && merged.xp > 0) {
        merged.freezes -= 1;
      } else if (merged.xp > 0) {
        merged.streak = 0;
      }
      merged.todayXp = 0;
      merged.lastActiveDate = today;
    }
    return merged;
  } catch {
    return { ...DEFAULT_PROGRESS, lastActiveDate: todayKey() };
  }
}

export function saveProgress(p: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  } catch {
    // ignore storage quota errors
  }
}

export function addXpToProgress(p: UserProgress, gainedXp: number): UserProgress {
  const today = todayKey();
  const wasZeroToday = p.todayXp === 0;
  const nextStreak = wasZeroToday && p.streak === 0 ? 1 : wasZeroToday && p.lastActiveDate === today ? Math.max(1, p.streak) : p.streak;
  return {
    ...p,
    xp: p.xp + gainedXp,
    todayXp: p.todayXp + gainedXp,
    streak: nextStreak,
    lastActiveDate: today,
  };
}

export function updateSrsRecord(
  current: SRSRecord | undefined,
  correct: boolean
): SRSRecord {
  const now = Date.now();
  const dayMs = 86400000;
  if (!current) {
    return {
      intervalDays: correct ? 1 : 0.25,
      ease: 2.5,
      reps: correct ? 1 : 0,
      dueAt: now + (correct ? 1 : 0.25) * dayMs,
      lastResult: correct ? 'good' : 'hard',
    };
  }
  if (!correct) {
    return {
      intervalDays: 0.25,
      ease: Math.max(1.3, current.ease - 0.2),
      reps: 0,
      dueAt: now + 0.25 * dayMs,
      lastResult: 'hard',
    };
  }
  const nextReps = current.reps + 1;
  const nextEase = Math.min(2.8, current.ease + 0.08);
  const nextInterval =
    nextReps === 1 ? 1 : nextReps === 2 ? 3 : Math.round(current.intervalDays * nextEase);
  return {
    intervalDays: nextInterval,
    ease: nextEase,
    reps: nextReps,
    dueAt: now + nextInterval * dayMs,
    lastResult: 'good',
  };
}

export function getDueSrsIds(srs: Record<string, SRSRecord>): string[] {
  const now = Date.now();
  return Object.entries(srs)
    .filter(([, rec]) => rec.dueAt <= now)
    .sort((a, b) => a[1].dueAt - b[1].dueAt)
    .map(([id]) => id);
}
