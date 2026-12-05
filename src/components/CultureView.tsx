import React, { useState } from 'react';
import { ArrowLeft, BookOpenCheck, CheckCircle2, Clock, Sparkles, Volume2 } from 'lucide-react';
import { CULTURE_CHAPTERS } from '../data/culture';
import { CultureChapter, Dialect, UILang } from '../types';
import { UI_TEXT } from '../i18n';
import { playFeedbackTone, speakKarachayBalkar } from '../utils/audio';

interface CultureViewProps {
  dialect: Dialect;
  uiLang: UILang;
  completedIds: string[];
  onCompleteChapter: (chapterId: string, xp: number) => void;
}

const MotifArtwork: React.FC<{ motif: CultureChapter['motif'] }> = ({ motif }) => {
  return (
    <div className="culture-motif-box" aria-hidden="true">
      <svg viewBox="0 0 80 80" width="56" height="56">
        <rect width="80" height="80" rx="18" fill="#14533C" />
        <rect x="6" y="6" width="68" height="68" rx="14" fill="none" stroke="#E2B24A" strokeWidth="1.5" strokeDasharray="4 3" />
        {motif === 'peaks' && (
          <path d="M12 58 L30 26 L42 42 L54 20 L68 58 Z" fill="#F7F5EF" />
        )}
        {motif === 'shield' && (
          <path d="M40 16 L60 24 V42 C60 54 48 62 40 66 C32 62 20 54 20 42 V24 Z" fill="none" stroke="#F4C752" strokeWidth="3.5" />
        )}
        {motif === 'hearth' && (
          <>
            <path d="M22 58 H58 L52 38 H28 Z" fill="#F4C752" />
            <path d="M40 20 C46 28 48 34 40 38 C32 34 34 28 40 20 Z" fill="#F7F5EF" />
          </>
        )}
        {motif === 'sun' && (
          <>
            <circle cx="40" cy="40" r="13" fill="#F4C752" />
            <path d="M40 16 V22 M40 58 V64 M16 40 H22 M58 40 H64 M23 23 L27 27 M53 53 L57 57 M57 23 L53 27 M27 53 L23 57" stroke="#F7F5EF" strokeWidth="2.5" strokeLinecap="round" />
          </>
        )}
        {motif === 'kettle' && (
          <>
            <ellipse cx="40" cy="46" rx="17" ry="11" fill="#F4C752" />
            <path d="M25 36 C25 22 55 22 55 36" fill="none" stroke="#F7F5EF" strokeWidth="3" />
          </>
        )}
        {motif === 'bridle' && (
          <path d="M20 56 C24 34 34 22 46 22 C54 22 58 28 54 36 C48 44 40 44 38 56" fill="none" stroke="#F4C752" strokeWidth="4" strokeLinecap="round" />
        )}
        {motif === 'harp' && (
          <>
            <path d="M24 58 V24 C36 24 52 28 56 42 V58 Z" fill="none" stroke="#F4C752" strokeWidth="3" />
            <path d="M32 28 V56 M40 28 V56 M48 32 V56" stroke="#F7F5EF" strokeWidth="2" />
          </>
        )}
        {motif === 'scroll' && (
          <>
            <rect x="22" y="20" width="36" height="40" rx="5" fill="#F7F5EF" />
            <path d="M29 31 H51 M29 40 H51 M29 49 H44" stroke="#14533C" strokeWidth="3" strokeLinecap="round" />
          </>
        )}
      </svg>
    </div>
  );
};

export const CultureView: React.FC<CultureViewProps> = ({
  dialect,
  uiLang,
  completedIds,
  onCompleteChapter,
}) => {
  const t = UI_TEXT[uiLang];
  const [activeChapter, setActiveChapter] = useState<CultureChapter | null>(null);
  const [quizMode, setQuizMode] = useState(false);
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);

  if (activeChapter) {
    const proverbText =
      dialect === 'karachay' ? activeChapter.proverb.karachay : activeChapter.proverb.balkar;

    if (quizMode) {
      const q = activeChapter.quiz[qIdx];
      const isRight = picked === q.correctIndex;
      return (
        <div className="page-stack">
          <button
            className="btn-ghost"
            onClick={() => {
              setQuizMode(false);
              setPicked(null);
              setQIdx(0);
            }}
          >
            <ArrowLeft size={18} /> {activeChapter.codeName}
          </button>

          <div className="exercise-card">
            <div className="exercise-prompt-label">
              {qIdx + 1} / {activeChapter.quiz.length}
            </div>
            <h2 className="quiz-question">{q.question[uiLang]}</h2>

            <div className="options-grid">
              {q.options.map((opt, idx) => {
                const showRight = picked !== null && idx === q.correctIndex;
                const showWrong = picked === idx && idx !== q.correctIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={picked !== null}
                    className={`option-card ${showRight ? 'right' : ''} ${showWrong ? 'wrong' : ''}`}
                    onClick={() => {
                      setPicked(idx);
                      playFeedbackTone(idx === q.correctIndex ? 'correct' : 'wrong');
                    }}
                  >
                    {opt[uiLang]}
                  </button>
                );
              })}
            </div>

            {picked !== null && (
              <div className="culture-explain-box">
                <div className={isRight ? 'ok-text' : 'err-text'}>
                  <strong>{q.explanation[uiLang]}</strong>
                </div>
                <button
                  className="btn-primary full-width"
                  onClick={() => {
                    if (qIdx + 1 < activeChapter.quiz.length) {
                      setQIdx((i) => i + 1);
                      setPicked(null);
                    } else {
                      playFeedbackTone('finish');
                      onCompleteChapter(activeChapter.id, 25);
                      setQuizMode(false);
                      setActiveChapter(null);
                      setQIdx(0);
                      setPicked(null);
                    }
                  }}
                >
                  {qIdx + 1 < activeChapter.quiz.length
                    ? t.culture.nextQuestion
                    : t.culture.finishChapter}
                </button>
              </div>
            )}
          </div>
        </div>
      );
    }

    return (
      <div className="page-stack">
        <button className="btn-ghost" onClick={() => setActiveChapter(null)}>
          <ArrowLeft size={18} /> {t.culture.title}
        </button>

        <article className="culture-reader">
          <div className="culture-reader-head">
            <MotifArtwork motif={activeChapter.motif} />
            <div>
              <span className="tag-pill gold">{activeChapter.codeName}</span>
              <h1>{activeChapter.title[uiLang]}</h1>
              <p className="muted">{activeChapter.subtitle[uiLang]}</p>
            </div>
          </div>

          <div className="culture-body">
            {activeChapter.paragraphs.map((p, i) => (
              <p key={i}>{p[uiLang]}</p>
            ))}
          </div>

          <div className="proverb-box">
            <div className="proverb-head">
              <span>{t.culture.proverbTitle}</span>
              <button
                type="button"
                className="btn-audio"
                onClick={() =>
                  speakKarachayBalkar(`proverb_${activeChapter.id}`, proverbText, dialect, false)
                }
              >
                <Volume2 size={16} /> {t.lesson.tapToListen}
              </button>
            </div>
            <div className="proverb-native">«{proverbText}»</div>
            <div className="proverb-meaning">{activeChapter.proverb.meaning[uiLang]}</div>
          </div>

          <button
            className="btn-primary full-width"
            onClick={() => {
              setQuizMode(true);
              setQIdx(0);
              setPicked(null);
            }}
          >
            <Sparkles size={18} /> {t.culture.takeQuiz} (+25 XP)
          </button>
        </article>
      </div>
    );
  }

  return (
    <div className="page-stack">
      <div className="section-header-row">
        <div>
          <h1 className="page-title">{t.culture.title}</h1>
          <p className="page-subtitle">{t.culture.subtitle}</p>
        </div>
        <span className="tag-pill gold">
          <BookOpenCheck size={14} /> {completedIds.length}/{CULTURE_CHAPTERS.length}{' '}
          {t.culture.chaptersCompleted}
        </span>
      </div>

      <div className="culture-grid">
        {CULTURE_CHAPTERS.map((ch) => {
          const isDone = completedIds.includes(ch.id);
          return (
            <button
              key={ch.id}
              type="button"
              className={`culture-card ${isDone ? 'done' : ''}`}
              onClick={() => setActiveChapter(ch)}
            >
              <MotifArtwork motif={ch.motif} />
              <div className="culture-card-body">
                <div className="culture-card-meta">
                  <span className="tag-pill">{ch.order}. {ch.codeName}</span>
                  <span className="muted small-meta">
                    <Clock size={12} /> {ch.readMinutes} {t.culture.readTime}
                  </span>
                  {isDone && (
                    <span className="done-badge">
                      <CheckCircle2 size={14} /> {t.culture.quizPassed}
                    </span>
                  )}
                </div>
                <h3>{ch.title[uiLang]}</h3>
                <p>{ch.subtitle[uiLang]}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
