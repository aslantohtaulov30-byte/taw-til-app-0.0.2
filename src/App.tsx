import React, { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { TopBar } from './components/TopBar';
import { BottomNav, TabKey } from './components/BottomNav';
import { LearnHome } from './components/LearnHome';
import { LessonPlayer } from './components/LessonPlayer';
import { AlphabetView } from './components/AlphabetView';
import { CultureView } from './components/CultureView';
import { GamesView } from './components/GamesView';
import { AudioCourseView } from './components/AudioCourseView';
import { DictionaryView } from './components/DictionaryView';
import { CinemaView } from './components/CinemaView';
import { ProfileView } from './components/ProfileView';
import { ErrorLogWidget } from './components/ErrorLogWidget';
import { BonusView, LessonDef, UserProgress } from './types';
import { UI_TEXT } from './i18n';
import {
  DEFAULT_PROGRESS,
  addXpToProgress,
  loadProgress,
  saveProgress,
  todayKey,
  updateSrsRecord,
} from './utils/storage';

export function App() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [tab, setTab] = useState<TabKey>('learn');
  const [activeLesson, setActiveLesson] = useState<LessonDef | null>(null);
  const [srsReviewIds, setSrsReviewIds] = useState<string[] | null>(null);
  const [bonus, setBonus] = useState<BonusView | null>(null);
  const [lessonContext, setLessonContext] = useState<string>('');

  const t = UI_TEXT[progress.uiLang];

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const handleLessonComplete = (result: {
    xp: number;
    results: Record<string, boolean>;
    lessonId?: string;
  }) => {
    setProgress((prev) => {
      let next = addXpToProgress(prev, result.xp);
      const nextSrs = { ...next.srs };
      Object.entries(result.results).forEach(([wordId, isCorrect]) => {
        nextSrs[wordId] = updateSrsRecord(nextSrs[wordId], isCorrect);
      });
      next.srs = nextSrs;
      if (result.lessonId && !next.completedLessons.includes(result.lessonId)) {
        next.completedLessons = [...next.completedLessons, result.lessonId];
      }
      return next;
    });
    setActiveLesson(null);
    setSrsReviewIds(null);
  };

  const handleCultureComplete = (chapterId: string, xp: number) => {
    setProgress((prev) => {
      const next = addXpToProgress(prev, xp);
      if (!next.completedCulture.includes(chapterId)) {
        next.completedCulture = [...next.completedCulture, chapterId];
      }
      return next;
    });
  };

  const handleGameFinish = (
    game: keyof UserProgress['highScores'],
    score: number,
    xp: number
  ) => {
    setProgress((prev) => {
      const next = addXpToProgress(prev, xp);
      next.highScores = {
        ...next.highScores,
        [game]: Math.max(next.highScores[game], score),
      };
      return next;
    });
  };

  const openBonus = (b: BonusView) => setBonus(b);

  const inLesson = activeLesson !== null || srsReviewIds !== null;

  const screenLabel = inLesson
    ? activeLesson
      ? `${t.tabs.learn}: ${activeLesson.title[progress.uiLang]}`
      : t.home.srsDueTitle
    : bonus
    ? t.tabs[bonus]
    : t.tabs[tab];

  const activeContext = inLesson && lessonContext ? lessonContext : screenLabel;

  return (
    <div className="app-shell">
      {!inLesson && !bonus && (
        <TopBar
          progress={progress}
          onDialectChange={(dialect) => setProgress((p) => ({ ...p, dialect }))}
          onLangChange={(uiLang) => setProgress((p) => ({ ...p, uiLang }))}
        />
      )}

      <main className="main-content">
        {inLesson ? (
          <LessonPlayer
            lesson={activeLesson}
            reviewVocabIds={srsReviewIds || undefined}
            dialect={progress.dialect}
            uiLang={progress.uiLang}
            onComplete={handleLessonComplete}
            onActiveContextChange={setLessonContext}
            onExit={() => {
              setActiveLesson(null);
              setSrsReviewIds(null);
              setLessonContext('');
            }}
          />
        ) : bonus ? (
          <div className="page-stack page-enter">
            <div>
              <button type="button" className="btn-ghost" onClick={() => setBonus(null)}>
                <ArrowLeft size={17} /> {t.common.back}
              </button>
            </div>
            {bonus === 'alphabet' && (
              <AlphabetView
                dialect={progress.dialect}
                uiLang={progress.uiLang}
                onQuizComplete={(xp) =>
                  setProgress((p) => ({
                    ...addXpToProgress(p, xp),
                    completedAlphabetQuiz: true,
                  }))
                }
              />
            )}
            {bonus === 'culture' && (
              <CultureView
                dialect={progress.dialect}
                uiLang={progress.uiLang}
                completedIds={progress.completedCulture}
                onCompleteChapter={handleCultureComplete}
              />
            )}
            {bonus === 'audio' && (
              <AudioCourseView dialect={progress.dialect} uiLang={progress.uiLang} />
            )}
          </div>
        ) : (
          <div key={tab} className="page-enter">
            {tab === 'learn' && (
              <LearnHome
                progress={progress}
                onStartLesson={(l) => setActiveLesson(l)}
                onStartSrsReview={(ids) => setSrsReviewIds(ids)}
                onOpenBonus={openBonus}
              />
            )}
            {tab === 'cinema' && <CinemaView uiLang={progress.uiLang} />}
            {tab === 'dictionary' && (
              <DictionaryView dialect={progress.dialect} uiLang={progress.uiLang} />
            )}
            {tab === 'games' && (
              <GamesView
                dialect={progress.dialect}
                uiLang={progress.uiLang}
                highScores={progress.highScores}
                onGameFinish={handleGameFinish}
              />
            )}
            {tab === 'profile' && (
              <ProfileView
                progress={progress}
                onDialectChange={(dialect) => setProgress((p) => ({ ...p, dialect }))}
                onLangChange={(uiLang) => setProgress((p) => ({ ...p, uiLang }))}
                onGoalChange={(dailyGoalXp) => setProgress((p) => ({ ...p, dailyGoalXp }))}
                onReset={() => setProgress({ ...DEFAULT_PROGRESS, lastActiveDate: todayKey() })}
                onOpenBonus={openBonus}
              />
            )}
          </div>
        )}
      </main>

      {!inLesson && !bonus && (
        <BottomNav activeTab={tab} uiLang={progress.uiLang} onSelect={setTab} />
      )}

      <ErrorLogWidget
        dialect={progress.dialect}
        uiLang={progress.uiLang}
        screenLabel={screenLabel}
        activeContext={activeContext}
        inFullScreen={inLesson || Boolean(bonus)}
      />
    </div>
  );
}

export default App;
