import React, { useEffect, useState } from 'react';
import { Check, Copy, Download, FileText, ListChecks, PlusCircle, Trash2, X } from 'lucide-react';
import { Dialect, ErrorCategory, ErrorLogEntry, UILang } from '../types';
import {
  CATEGORY_LABELS,
  createErrorEntry,
  formatErrorReportText,
  loadErrorLog,
  saveErrorLog,
} from '../utils/errorLog';

interface ErrorLogWidgetProps {
  dialect: Dialect;
  uiLang: UILang;
  screenLabel: string;
  activeContext: string;
  inFullScreen: boolean; // true inside LessonPlayer or Bonus view (moves triangle to top-right so it never covers Check button)
}

const LABELS = {
  ru: {
    btnTitle: 'Сообщить об ошибке (Журнал ошибок)',
    modalTitle: 'Журнал ошибок',
    modalSub: 'Записывайте неточности в переводе, написании или грамматике — всё сохранится на устройстве.',
    tabAdd: 'Записать',
    tabList: 'Журнал',
    contextLabel: 'Где найдена ошибка (экран / слово)',
    contextPlaceholder: 'Например: Урок 1 · «Салам алейкум»',
    categoryLabel: 'Тип ошибки',
    noteLabel: 'Что не так и как должно быть правильно',
    notePlaceholder: 'Например: в балкарском варианте лучше написать «...», а перевод должен быть «...»',
    saveBtn: 'Сохранить в журнал',
    savedToast: 'Ошибка записана в журнал!',
    emptyList: 'Пока нет записанных ошибок. Если заметите неточность — добавьте её во вкладке «Записать».',
    copyBtn: 'Скопировать отчёт',
    copied: 'Скопировано!',
    downloadTxt: 'Скачать .txt',
    downloadJson: 'Скачать .json',
    clearBtn: 'Очистить',
    clearConfirm: 'Удалить все записи из журнала ошибок?',
  },
  tr: {
    btnTitle: 'Hata bildir (Hata Günlüğü)',
    modalTitle: 'Hata Günlüğü',
    modalSub: 'Çeviri, yazım veya gramer hatalarını buraya kaydedin — cihazda saklanır.',
    tabAdd: 'Kaydet',
    tabList: 'Liste',
    contextLabel: 'Hatanın yeri (ekran / sözcük)',
    contextPlaceholder: 'Örneğin: Ders 1 · «Салам алейкум»',
    categoryLabel: 'Hata türü',
    noteLabel: 'Yanlış olan nedir ve doğrusu nasıl olmalı?',
    notePlaceholder: 'Örneğin: Balkarcada «...» yazılmalı, anlamı «...» olmalı',
    saveBtn: 'Günlüğe Kaydet',
    savedToast: 'Hata kaydedildi!',
    emptyList: 'Henüz kayıtlı hata yok.',
    copyBtn: 'Raporu Kopyala',
    copied: 'Kopyalandı!',
    downloadTxt: '.txt İndir',
    downloadJson: '.json İndir',
    clearBtn: 'Temizle',
    clearConfirm: 'Tüm hata kayıtları silinsin mi?',
  },
  en: {
    btnTitle: 'Report a mistake (Error Log)',
    modalTitle: 'Error Log',
    modalSub: 'Log translation, spelling, or grammar issues here — everything stays saved locally.',
    tabAdd: 'Log Error',
    tabList: 'Saved',
    contextLabel: 'Where (screen / word)',
    contextPlaceholder: 'e.g. Lesson 1 · «Салам алейкум»',
    categoryLabel: 'Category',
    noteLabel: 'What is wrong & the correct form',
    notePlaceholder: 'e.g. In Balkar it should be «...», and the translation should be «...»',
    saveBtn: 'Save to Error Log',
    savedToast: 'Saved to Error Log!',
    emptyList: 'No errors logged yet.',
    copyBtn: 'Copy Report',
    copied: 'Copied!',
    downloadTxt: 'Download .txt',
    downloadJson: 'Download .json',
    clearBtn: 'Clear',
    clearConfirm: 'Delete all logged errors?',
  },
};

const CATEGORIES: ErrorCategory[] = [
  'translation',
  'karachay',
  'balkar',
  'grammar',
  'translit',
  'other',
];

export const ErrorLogWidget: React.FC<ErrorLogWidgetProps> = ({
  dialect,
  uiLang,
  screenLabel,
  activeContext,
  inFullScreen,
}) => {
  const L = LABELS[uiLang];
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'add' | 'list'>('add');
  const [entries, setEntries] = useState<ErrorLogEntry[]>(() => loadErrorLog());
  const [category, setCategory] = useState<ErrorCategory>('translation');
  const [contextVal, setContextVal] = useState('');
  const [note, setNote] = useState('');
  const [justSaved, setJustSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    saveErrorLog(entries);
  }, [entries]);

  const handleOpen = () => {
    setContextVal(activeContext || screenLabel);
    setTab('add');
    setJustSaved(false);
    setOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim()) return;
    const item = createErrorEntry({
      screen: screenLabel,
      context: contextVal || activeContext || screenLabel,
      dialect,
      category,
      note,
    });
    setEntries((prev) => [item, ...prev]);
    setNote('');
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2200);
  };

  const handleDelete = (id: string) => {
    setEntries((prev) => prev.filter((x) => x.id !== id));
  };

  const handleCopy = async () => {
    const text = formatErrorReportText(entries);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = (ext: 'txt' | 'json') => {
    const content =
      ext === 'txt' ? formatErrorReportText(entries) : JSON.stringify(entries, null, 2);
    const mime = ext === 'txt' ? 'text/plain;charset=utf-8' : 'application/json;charset=utf-8';
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStr = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `taw-til-errors-${dateStr}.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <button
        type="button"
        className={`error-tri-fab ${inFullScreen ? 'in-lesson' : ''}`}
        onClick={handleOpen}
        title={L.btnTitle}
        aria-label={L.btnTitle}
      >
        <svg viewBox="0 0 44 40" width="38" height="35" aria-hidden="true">
          <path
            d="M22 3 L41 36 Q42 38 39.5 38 L4.5 38 Q2 38 3 36 Z"
            fill="#FACC15"
            stroke="#B45309"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <rect x="20.2" y="13" width="3.6" height="12.5" rx="1.8" fill="#1F2937" />
          <circle cx="22" cy="30.5" r="2.2" fill="#1F2937" />
        </svg>
        {entries.length > 0 && <span className="error-tri-badge">{entries.length}</span>}
      </button>

      {open && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(false)}
        >
          <div className="modal-card error-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <div className="error-modal-title-row">
                  <span className="error-mini-tri" aria-hidden="true">▲</span>
                  <h2 style={{ margin: 0 }}>{L.modalTitle}</h2>
                </div>
                <p className="muted small-note" style={{ margin: '4px 0 0' }}>
                  {L.modalSub}
                </p>
              </div>
              <button
                type="button"
                className="btn-ghost modal-close"
                onClick={() => setOpen(false)}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <div className="filter-pills">
              <button
                type="button"
                className={`filter-pill ${tab === 'add' ? 'active' : ''}`}
                onClick={() => setTab('add')}
              >
                <PlusCircle size={14} /> {L.tabAdd}
              </button>
              <button
                type="button"
                className={`filter-pill ${tab === 'list' ? 'active' : ''}`}
                onClick={() => setTab('list')}
              >
                <ListChecks size={14} /> {L.tabList} ({entries.length})
              </button>
            </div>

            {tab === 'add' ? (
              <form className="error-form" onSubmit={handleSave}>
                <label className="error-field">
                  <span>{L.contextLabel}</span>
                  <input
                    type="text"
                    value={contextVal}
                    onChange={(e) => setContextVal(e.target.value)}
                    placeholder={L.contextPlaceholder}
                  />
                </label>

                <div className="error-field">
                  <span>{L.categoryLabel}</span>
                  <div className="filter-pills">
                    {CATEGORIES.map((c) => (
                      <button
                        key={c}
                        type="button"
                        className={`filter-pill ${category === c ? 'active' : ''}`}
                        onClick={() => setCategory(c)}
                      >
                        {CATEGORY_LABELS[c][uiLang]}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="error-field">
                  <span>{L.noteLabel}</span>
                  <textarea
                    rows={4}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={L.notePlaceholder}
                    required
                  />
                </label>

                {justSaved && (
                  <div className="error-saved-banner">
                    <Check size={16} /> {L.savedToast}
                  </div>
                )}

                <button
                  type="submit"
                  className="btn-primary"
                  disabled={!note.trim()}
                >
                  {L.saveBtn}
                </button>
              </form>
            ) : (
              <div className="error-list-wrap">
                {entries.length > 0 && (
                  <div className="error-export-row">
                    <button type="button" className="btn-ghost small" onClick={handleCopy}>
                      {copied ? <Check size={15} /> : <Copy size={15} />}
                      {copied ? L.copied : L.copyBtn}
                    </button>
                    <button
                      type="button"
                      className="btn-ghost small"
                      onClick={() => handleDownload('txt')}
                    >
                      <FileText size={15} /> {L.downloadTxt}
                    </button>
                    <button
                      type="button"
                      className="btn-ghost small"
                      onClick={() => handleDownload('json')}
                    >
                      <Download size={15} /> {L.downloadJson}
                    </button>
                    <button
                      type="button"
                      className="btn-danger small"
                      onClick={() => {
                        if (window.confirm(L.clearConfirm)) setEntries([]);
                      }}
                    >
                      <Trash2 size={15} /> {L.clearBtn}
                    </button>
                  </div>
                )}

                {entries.length === 0 ? (
                  <p className="muted">{L.emptyList}</p>
                ) : (
                  <div className="error-entries-list">
                    {entries.map((entry) => (
                      <div key={entry.id} className="error-entry-item">
                        <div className="error-entry-top">
                          <div className="error-entry-tags">
                            <span className="tag-pill gold">
                              {CATEGORY_LABELS[entry.category][uiLang]}
                            </span>
                            <span className="tag-pill">
                              {entry.dialect === 'karachay' ? 'Къарачай' : 'Малкъар'}
                            </span>
                            <small className="muted">
                              {new Date(entry.createdAt).toLocaleString(
                                uiLang === 'ru' ? 'ru-RU' : uiLang === 'tr' ? 'tr-TR' : 'en-US'
                              )}
                            </small>
                          </div>
                          <button
                            type="button"
                            className="error-del-btn"
                            onClick={() => handleDelete(entry.id)}
                            aria-label="Delete"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        {entry.context && (
                          <div className="error-entry-ctx">{entry.context}</div>
                        )}
                        <div className="error-entry-note">{entry.note}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
