import React, { useEffect, useMemo, useState } from 'react';
import { ExternalLink, Search, Volume2 } from 'lucide-react';
import { UNITS_DATA, VOCAB_LIST } from '../data/curriculum';
import { RESOURCES_DATA } from '../data/resources';
import { Dialect, UILang, VocabPOS } from '../types';
import { UI_TEXT } from '../i18n';
import { speakKarachayBalkar } from '../utils/audio';

interface DictionaryViewProps {
  dialect: Dialect;
  uiLang: UILang;
}

type PosGroup = 'all' | 'noun' | 'verb' | 'adj' | 'phrase' | 'num' | 'other';

const POS_LABELS: Record<PosGroup, Record<UILang, string>> = {
  all: { ru: 'Все части речи', tr: 'Tümü', en: 'All POS' },
  noun: { ru: 'Существительные', tr: 'İsimler', en: 'Nouns' },
  verb: { ru: 'Глаголы', tr: 'Fiiller', en: 'Verbs' },
  adj: { ru: 'Прилагательные', tr: 'Sıfatlar', en: 'Adjectives' },
  phrase: { ru: 'Фразы и пословицы', tr: 'Kalıplar & Deyimler', en: 'Phrases & Idioms' },
  num: { ru: 'Числительные', tr: 'Sayılar', en: 'Numbers' },
  other: { ru: 'Местоимения / Наречия / Союзы', tr: 'Zamir / Zarf / Edat', en: 'Pron / Adv / Conj' },
};

const OTHER_POS = new Set<VocabPOS>(['pron', 'adv', 'conj', 'part', 'interj', 'postp']);
const PAGE_SIZE = 60;

export const DictionaryView: React.FC<DictionaryViewProps> = ({ dialect, uiLang }) => {
  const t = UI_TEXT[uiLang];
  const [subTab, setSubTab] = useState<'words' | 'resources'>('words');
  const [query, setQuery] = useState('');
  const [unitFilter, setUnitFilter] = useState<string>('all');
  const [posFilter, setPosFilter] = useState<PosGroup>('all');
  const [limit, setLimit] = useState(PAGE_SIZE);

  useEffect(() => {
    setLimit(PAGE_SIZE);
  }, [query, unitFilter, posFilter]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VOCAB_LIST.filter((v) => {
      if (unitFilter !== 'all' && v.unitId !== unitFilter) return false;
      if (posFilter !== 'all') {
        if (posFilter === 'other') {
          if (!OTHER_POS.has(v.pos)) return false;
        } else if (v.pos !== posFilter) {
          return false;
        }
      }
      if (!q) return true;
      return (
        v.karachay.toLowerCase().includes(q) ||
        v.balkar.toLowerCase().includes(q) ||
        (v.balkarCNote && v.balkarCNote.toLowerCase().includes(q)) ||
        v.translations.ru.toLowerCase().includes(q) ||
        v.translations.tr.toLowerCase().includes(q) ||
        v.translations.en.toLowerCase().includes(q) ||
        v.translitK.toLowerCase().includes(q) ||
        v.translitB.toLowerCase().includes(q)
      );
    });
  }, [query, unitFilter, posFilter]);

  const visible = results.slice(0, limit);
  const remaining = Math.max(0, results.length - visible.length);

  return (
    <div className="page-stack">
      <div>
        <h1 className="page-title">{t.dict.title}</h1>
        <p className="page-subtitle">{t.dict.subtitle}</p>
      </div>

      <div className="filter-pills">
        <button
          className={`filter-pill ${subTab === 'words' ? 'active' : ''}`}
          onClick={() => setSubTab('words')}
        >
          {t.dict.wordsTab} ({VOCAB_LIST.length})
        </button>
        <button
          className={`filter-pill ${subTab === 'resources' ? 'active' : ''}`}
          onClick={() => setSubTab('resources')}
        >
          {t.dict.resourcesTab} ({RESOURCES_DATA.length})
        </button>
      </div>

      {subTab === 'words' ? (
        <>
          <div className="search-bar-wrap">
            <Search size={18} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.dict.searchPlaceholder}
            />
          </div>

          <div className="unit-filter-scroll">
            {(['all', 'noun', 'verb', 'adj', 'phrase', 'num', 'other'] as PosGroup[]).map((pg) => (
              <button
                key={pg}
                className={`filter-pill ${posFilter === pg ? 'active' : ''}`}
                onClick={() => setPosFilter(pg)}
              >
                {POS_LABELS[pg][uiLang]}
              </button>
            ))}
          </div>

          <div className="unit-filter-scroll">
            <button
              className={`filter-pill ${unitFilter === 'all' ? 'active' : ''}`}
              onClick={() => setUnitFilter('all')}
            >
              {t.dict.allUnits}
            </button>
            {UNITS_DATA.map((u) => (
              <button
                key={u.id}
                className={`filter-pill ${unitFilter === u.id ? 'active' : ''}`}
                onClick={() => setUnitFilter(u.id)}
              >
                {u.order}. {u.badge}
              </button>
            ))}
          </div>

          <div className="dict-count-line">
            <small className="muted">
              {uiLang === 'ru'
                ? `Найдено слов: ${results.length}`
                : uiLang === 'tr'
                ? `Bulunan sözcük: ${results.length}`
                : `Words found: ${results.length}`}
            </small>
          </div>

          {results.length === 0 ? (
            <p className="muted">{t.dict.noResults}</p>
          ) : (
            <>
              <div className="dict-list">
                {visible.map((item) => {
                  const mainWord = dialect === 'karachay' ? item.karachay : item.balkar;
                  const altWord = dialect === 'karachay' ? item.balkar : item.karachay;
                  return (
                    <div key={item.id} className="dict-card">
                      <div className="dict-card-top">
                        <div>
                          <div className="dict-word">{mainWord}</div>
                          <div className="dict-translit">
                            {dialect === 'karachay' ? item.translitK : item.translitB}
                            {altWord !== mainWord && (
                              <span className="dict-alt">
                                {' '}· {dialect === 'karachay' ? 'Малкъар:' : 'Къарачай:'} {altWord}
                              </span>
                            )}
                            {item.balkarCNote && (
                              <span className="dict-alt"> · ц/з: {item.balkarCNote}</span>
                            )}
                          </div>
                        </div>
                        <button
                          type="button"
                          className="btn-audio"
                          onClick={() => speakKarachayBalkar(item.id, mainWord, dialect, false)}
                        >
                          <Volume2 size={16} />
                        </button>
                      </div>
                      <div className="dict-meaning">{item.translations[uiLang]}</div>
                      {item.example && (
                        <div className="dict-example">
                          <small>
                            <strong>{t.dict.example}</strong>{' '}
                            {dialect === 'karachay' ? item.example.karachay : item.example.balkar} —{' '}
                            {item.example.translations[uiLang]}
                          </small>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {remaining > 0 && (
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => setLimit((prev) => prev + PAGE_SIZE)}
                >
                  {uiLang === 'ru'
                    ? `Показать ещё (${Math.min(PAGE_SIZE, remaining)} из ${remaining})`
                    : uiLang === 'tr'
                    ? `Daha fazla göster (${Math.min(PAGE_SIZE, remaining)} / ${remaining})`
                    : `Show more (${Math.min(PAGE_SIZE, remaining)} of ${remaining})`}
                </button>
              )}
            </>
          )}
        </>
      ) : (
        <div className="resources-list">
          <div className="grammar-tip-box">
            <strong>CC BY 4.0:</strong>{' '}
            {uiLang === 'ru'
              ? 'Лексическая база расширена с опорой на Karachay dictionary (karachay.com) by Davud Kaplan (CC BY 4.0), курс «20 уроков» А. Хапчаева и академические материалы ИЯз РАН / Эльбрусоид.'
              : uiLang === 'tr'
              ? 'Sözlük veritabanı Davud Kaplan’ın Karachay dictionary (karachay.com, CC BY 4.0), A. Hapçayev’in 20 Dersi ve İYaZ RAN kaynaklarıyla genişletilmiştir.'
              : 'Lexicon expanded using Karachay dictionary (karachay.com) by Davud Kaplan (CC BY 4.0), Asker Khapchaev’s 20 Lessons, and IL RAS / Elbrusoid references.'}
          </div>
          {RESOURCES_DATA.map((res) => (
            <a
              key={res.id}
              href={res.url}
              target="_blank"
              rel="noopener noreferrer"
              className="resource-card"
            >
              <div>
                <span className="tag-pill gold">{res.tag}</span>
                <h3>{res.title}</h3>
                <p>{res.subtitle[uiLang]}</p>
              </div>
              <ExternalLink size={18} />
            </a>
          ))}
        </div>
      )}
    </div>
  );
};
