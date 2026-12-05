import { Dialect, ErrorCategory, ErrorLogEntry } from '../types';

const STORAGE_KEY = 'taw_til_error_log_v1';

export function loadErrorLog(): ErrorLogEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveErrorLog(entries: ErrorLogEntry[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // ignore storage errors
  }
}

export function createErrorEntry(params: {
  screen: string;
  context: string;
  dialect: Dialect;
  category: ErrorCategory;
  note: string;
}): ErrorLogEntry {
  return {
    id: `err_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
    screen: params.screen,
    context: params.context.trim(),
    dialect: params.dialect,
    category: params.category,
    note: params.note.trim(),
  };
}

export const CATEGORY_LABELS: Record<ErrorCategory, { ru: string; tr: string; en: string }> = {
  translation: { ru: 'Перевод', tr: 'Çeviri', en: 'Translation' },
  karachay: { ru: 'Карачаевское слово', tr: 'Karaçayca', en: 'Karachay spelling' },
  balkar: { ru: 'Балкарское слово', tr: 'Balkarca', en: 'Balkar spelling' },
  grammar: { ru: 'Грамматика / Пояснение', tr: 'Gramer', en: 'Grammar / Note' },
  translit: { ru: 'Транслитерация', tr: 'Transliterasyon', en: 'Transliteration' },
  other: { ru: 'Другое', tr: 'Diğer', en: 'Other' },
};

export function formatErrorReportText(entries: ErrorLogEntry[]): string {
  if (entries.length === 0) return 'Журнал ошибок пуст.';
  const lines: string[] = [
    `=== ТАУ ТИЛ · ЖУРНАЛ ОШИБОК (${entries.length}) ===`,
    `Сформировано: ${new Date().toLocaleString('ru-RU')}`,
    '',
  ];
  entries.forEach((e, idx) => {
    const dt = new Date(e.createdAt).toLocaleString('ru-RU');
    const cat = CATEGORY_LABELS[e.category]?.ru ?? e.category;
    const dial = e.dialect === 'karachay' ? 'Къарачай' : 'Малкъар';
    lines.push(`${idx + 1}. [${cat}] (${dial}) — ${dt}`);
    if (e.context) lines.push(`   Где: ${e.context}`);
    lines.push(`   Ошибка / правка: ${e.note}`);
    lines.push('');
  });
  return lines.join('\n');
}
