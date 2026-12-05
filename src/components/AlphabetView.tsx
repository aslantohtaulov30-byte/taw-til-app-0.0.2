import React, { useMemo, useState } from 'react';
import { CheckCircle2, Sparkles, Volume2, XCircle } from 'lucide-react';
import { ALPHABET_DATA } from '../data/alphabet';
import { AlphabetItem, Dialect, UILang } from '../types';
import { UI_TEXT } from '../i18n';
import { playFeedbackTone, speakKarachayBalkar } from '../utils/audio';

interface AlphabetViewProps {
  dialect: Dialect;
  uiLang: UILang;
  onQuizComplete: (xp: number) => void;
}

type FilterMode = 'all' | 'unique' | 'vowels';

export const AlphabetView: React.FC<AlphabetViewProps> = ({
  dialect,
  uiLang,
  onQuizComplete,
}) => {
  const t = UI_TEXT[uiLang];
  const [filter, setFilter] = useState<FilterMode>('all');
  const [selected, setSelected] = useState<AlphabetItem>(ALPHABET_DATA[4]); // Гъ гъ default spotlight
  const [quizOpen, setQuizOpen] = useState(false);

  // Quiz state
  const quizPool = useMemo(
    () => ALPHABET_DATA.filter((item) => item.isUnique),
    []
  );
  const [qIdx, setQIdx] = useState(0);
  const [qAnswer, setQAnswer] = useState<string | null>(null);
  const [qScore, setQScore] = useState(0);
  const [qDone, setQDone] = useState(false);

  const filtered = useMemo(() => {
    if (filter === 'unique') return ALPHABET_DATA.filter((i) => i.isUnique);
    if (filter === 'vowels') return ALPHABET_DATA.filter((i) => i.type === 'vowel');
    return ALPHABET_DATA;
  }, [filter]);

  const activeWord = (item: AlphabetItem) =>
    dialect === 'karachay' ? item.exampleKarachay : item.exampleBalkar;

  const playExample = (item: AlphabetItem, slow = false) => {
    speakKarachayBalkar(`alpha_${item.id}`, activeWord(item), dialect, slow);
  };

  const currentQuizItem = quizPool[qIdx];
  const quizOptions = useMemo(() => {
    if (!currentQuizItem) return [];
    const others = quizPool
      .filter((x) => x.id !== currentQuizItem.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    return [currentQuizItem, ...others].sort(() => Math.random() - 0.5);
  }, [qIdx, quizOpen]);

  const startQuiz = () => {
    setQIdx(0);
    setQScore(0);
    setQAnswer(null);
    setQDone(false);
    setQuizOpen(true);
    speakKarachayBalkar(`alpha_${quizPool[0].id}`, activeWord(quizPool[0]), dialect, false);
  };

  const handleQuizPick = (id: string) => {
    if (qAnswer) return;
    setQAnswer(id);
    if (id === currentQuizItem.id) {
      setQScore((s) => s + 1);
      playFeedbackTone('correct');
    } else {
      playFeedbackTone('wrong');
    }
  };

  const handleQuizNext = () => {
    if (qIdx + 1 >= quizPool.length) {
      setQDone(true);
      playFeedbackTone('finish');
      onQuizComplete(20);
    } else {
      const next = qIdx + 1;
      setQIdx(next);
      setQAnswer(null);
      speakKarachayBalkar(`alpha_${quizPool[next].id}`, activeWord(quizPool[next]), dialect, false);
    }
  };

  if (quizOpen) {
    return (
      <div className="page-stack">
        <div className="section-header-row">
          <div>
            <h2>{t.alphabet.quizBtn}</h2>
            <p className="muted">
              {qIdx + 1} / {quizPool.length}
            </p>
          </div>
          <button className="btn-ghost" onClick={() => setQuizOpen(false)}>
            {t.lesson.exit}
          </button>
        </div>

        {qDone ? (
          <div className="lesson-finish-card">
            <div className="finish-badge">
              <Sparkles size={30} />
            </div>
            <h2>
              {qScore} / {quizPool.length}
            </h2>
            <p className="muted">+20 XP</p>
            <button className="btn-primary" onClick={() => setQuizOpen(false)}>
              {t.tabs.alphabet}
            </button>
          </div>
        ) : (
          <div className="exercise-card">
            <div className="target-phrase-box">
              <div className="target-word">{activeWord(currentQuizItem)}</div>
              <div className="target-translit">
                {currentQuizItem.exampleMeaning[uiLang]} · IPA {currentQuizItem.ipa}
              </div>
              <button
                type="button"
                className="btn-audio primary"
                onClick={() => playExample(currentQuizItem)}
              >
                <Volume2 size={18} /> {t.alphabet.listenSound}
              </button>
            </div>
            <div className="options-grid two-col">
              {quizOptions.map((opt) => {
                const isPicked = qAnswer === opt.id;
                const isRight = qAnswer && opt.id === currentQuizItem.id;
                const isWrong = qAnswer && isPicked && opt.id !== currentQuizItem.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`option-card center ${isRight ? 'right' : ''} ${isWrong ? 'wrong' : ''}`}
                    onClick={() => handleQuizPick(opt.id)}
                  >
                    <span className="alpha-quiz-letter">{opt.letter}</span>
                  </button>
                );
              })}
            </div>
            {qAnswer && (
              <div className="quiz-next-row">
                <span className={qAnswer === currentQuizItem.id ? 'ok-text' : 'err-text'}>
                  {qAnswer === currentQuizItem.id ? (
                    <CheckCircle2 size={18} />
                  ) : (
                    <XCircle size={18} />
                  )}
                  {currentQuizItem.hint[uiLang]}
                </span>
                <button className="btn-primary" onClick={handleQuizNext}>
                  {t.lesson.continue}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="page-stack">
      <div className="section-header-row">
        <div>
          <h1 className="page-title">{t.alphabet.title}</h1>
          <p className="page-subtitle">{t.alphabet.subtitle}</p>
        </div>
        <button className="btn-gold" onClick={startQuiz}>
          <Sparkles size={16} /> {t.alphabet.quizBtn}
        </button>
      </div>

      {/* SPOTLIGHT CARD */}
      <section className="alpha-detail-card">
        <div className="alpha-detail-main">
          <div className="alpha-big-glyph">{selected.letter}</div>
          <div className="alpha-detail-info">
            <div className="alpha-tags">
              <span className="tag-pill">IPA {selected.ipa}</span>
              <span className="tag-pill">Lat: {selected.translit}</span>
              {selected.isUnique && <span className="tag-pill gold">★ Тау звук</span>}
            </div>
            <p className="alpha-hint">
              <strong>{t.alphabet.articulation}:</strong> {selected.hint[uiLang]}
            </p>
            {selected.dialectDiff && (
              <p className="alpha-dialect-note">
                <strong>{t.alphabet.dialectNote}:</strong> {selected.dialectDiff[uiLang]}
              </p>
            )}
          </div>
        </div>

        <div className="alpha-example-bar">
          <div>
            <small className="muted">{t.alphabet.exampleWord}:</small>
            <div className="alpha-ex-word">
              <strong>{activeWord(selected)}</strong> — {selected.exampleMeaning[uiLang]}
            </div>
          </div>
          <div className="audio-btn-row">
            <button className="btn-audio primary" onClick={() => playExample(selected, false)}>
              <Volume2 size={17} /> {t.alphabet.listenSound}
            </button>
            <button className="btn-audio slow" onClick={() => playExample(selected, true)}>
              0.75×
            </button>
          </div>
        </div>
      </section>

      {/* FILTER TABS */}
      <div className="filter-pills">
        <button
          className={`filter-pill ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          {t.alphabet.filterAll}
        </button>
        <button
          className={`filter-pill ${filter === 'unique' ? 'active' : ''}`}
          onClick={() => setFilter('unique')}
        >
          {t.alphabet.filterUnique}
        </button>
        <button
          className={`filter-pill ${filter === 'vowels' ? 'active' : ''}`}
          onClick={() => setFilter('vowels')}
        >
          {t.alphabet.filterVowels}
        </button>
      </div>

      {/* GRID */}
      <div className="alphabet-grid">
        {filtered.map((item) => {
          const isActive = selected.id === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`alpha-tile ${isActive ? 'active' : ''} ${item.isUnique ? 'unique' : ''}`}
              onClick={() => {
                setSelected(item);
                playExample(item, false);
              }}
            >
              <span className="alpha-tile-letter">{item.letter}</span>
              <span className="alpha-tile-ipa">{item.ipa}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
