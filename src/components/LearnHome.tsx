import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Headphones,
  Languages,
  Play,
  RefreshCw,
  ShieldCheck,
  Star,
  Trophy,
} from 'lucide-react';
import { BonusView, LessonDef, UnitDef, UserProgress } from '../types';
import { UNITS_DATA, VOCAB_LIST } from '../data/curriculum';
import { UI_TEXT } from '../i18n';
import { getDueSrsIds } from '../utils/storage';

interface LearnHomeProps {
  progress: UserProgress;
  onStartLesson: (lesson: LessonDef) => void;
  onStartSrsReview: (dueIds: string[]) => void;
  onOpenBonus: (b: BonusView) => void;
}

/** Змейка тропы: смещение узлов влево-вправо (px) */
const OFFSETS = [0, -40, -66, -40, 0, 40, 66, 40];

/** Сундуки-бонусы после разделов (id раздела -> экран) */
const BONUS_AFTER_UNIT: Record<string, BonusView> = {
  u1_greetings: 'alphabet',
  u9_verbs: 'audio',
  u10_namys: 'culture',
};

const BONUS_META: Record<BonusView, { icon: React.ReactNode; cls: string }> = {
  alphabet: { icon: <Languages size={26} />, cls: 'chest-blue' },
  audio: { icon: <Headphones size={26} />, cls: 'chest-purple' },
  culture: { icon: <ShieldCheck size={26} />, cls: 'chest-orange' },
};

function bonusLabel(b: BonusView, uiLang: UserProgress['uiLang']): string {
  const t = UI_TEXT[uiLang].tabs;
  if (b === 'alphabet') return t.alphabet;
  if (b === 'audio') return t.audio;
  return t.culture;
}

type LevelFilter = 'all' | 'A0' | 'A1' | 'A2' | 'B1' | 'B2';

const LEVEL_ALL_LABEL: Record<UserProgress['uiLang'], string> = {
  ru: 'Все',
  tr: 'Tümü',
  en: 'All',
};

export const LearnHome: React.FC<LearnHomeProps> = ({
  progress,
  onStartLesson,
  onStartSrsReview,
  onOpenBonus,
}) => {
  const t = UI_TEXT[progress.uiLang];
  const dueIds = getDueSrsIds(progress.srs);
  const currentRef = useRef<HTMLButtonElement>(null);
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('all');

  const flat: { unit: UnitDef; lesson: LessonDef }[] = [];
  UNITS_DATA.forEach((unit) => {
    unit.lessons.forEach((lesson) => flat.push({ unit, lesson }));
  });
  const nextIdx = flat.findIndex(
    ({ lesson }) => !progress.completedLessons.includes(lesson.id)
  );
  const next = nextIdx >= 0 ? flat[nextIdx] : null;
  const doneCount = progress.completedLessons.length;
  const goalPct = Math.min(100, Math.round((progress.todayXp / progress.dailyGoalXp) * 100));

  const visibleUnits = useMemo(() => {
    if (levelFilter === 'all') return UNITS_DATA;
    return UNITS_DATA.filter((u) => u.level === levelFilter);
  }, [levelFilter]);

  useEffect(() => {
    currentRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }, []);

  return (
    <div className="page-stack path-page">
      {/* КОМПАКТНАЯ ПЛАШКА «ПРОДОЛЖИТЬ» — старт за 1 тап */}
      <button
        type="button"
        className="continue-card"
        onClick={() => next && onStartLesson(next.lesson)}
        disabled={!next}
      >
        <span className="continue-play">
          {next ? <Play size={22} /> : <Trophy size={22} />}
        </span>
        <span className="continue-body">
          <span className="continue-up">
            {next
              ? `${t.home.continueUp} · ${next.unit.level} · ${doneCount}/${flat.length}`
              : t.home.allDone}
          </span>
          <span className="continue-title">
            {next ? next.lesson.title[progress.uiLang] : t.home.allDone}
          </span>
          <span className="continue-goal">
            <span className="continue-goal-fill" style={{ width: `${goalPct}%` }} />
          </span>
        </span>
        <span className="continue-xp">
          {progress.todayXp}/{progress.dailyGoalXp} XP
        </span>
      </button>

      {/* ФИЛЬТР ПО УРОВНЯМ (A0–B2) + СЧЁТЧИК СЛОВ */}
      <div className="unit-filter-scroll" role="tablist" aria-label="CEFR Level">
        {(['all', 'A0', 'A1', 'A2', 'B1', 'B2'] as LevelFilter[]).map((lvl) => (
          <button
            key={lvl}
            type="button"
            className={`filter-pill ${levelFilter === lvl ? 'active' : ''}`}
            onClick={() => setLevelFilter(lvl)}
          >
            {lvl === 'all'
              ? `${LEVEL_ALL_LABEL[progress.uiLang]} (${VOCAB_LIST.length})`
              : lvl}
          </button>
        ))}
      </div>

      {/* КОМПАКТНОЕ ПОВТОРЕНИЕ — только если есть слова */}
      {dueIds.length > 0 && (
        <div className="review-pill">
          <span className="review-pill-left">
            <RefreshCw size={16} />
            <strong>{dueIds.length}</strong>&nbsp;{t.home.reviewReady}
          </span>
          <button
            type="button"
            className="btn-chunky small gold"
            onClick={() => onStartSrsReview(dueIds.slice(0, 8))}
          >
            {t.home.reviewCta}
          </button>
        </div>
      )}

      {/* ТРОПА РАЗДЕЛОВ */}
      <div className="trail">
        {visibleUnits.map((unit, unitIdx) => {
          const unitDone = unit.lessons.filter((l) =>
            progress.completedLessons.includes(l.id)
          ).length;
          const unitPct = Math.round((unitDone / unit.lessons.length) * 100);
          const bonus = BONUS_AFTER_UNIT[unit.id];

          return (
            <section key={unit.id} className="trail-unit">
              <div className="unit-banner" style={{ background: unit.color }}>
                <div className="unit-banner-top">
                  <span className="unit-banner-section">
                    {t.home.sectionLabel} {unit.order} · {unit.level}
                  </span>
                  <span className="unit-banner-count">
                    {unitDone}/{unit.lessons.length}
                  </span>
                </div>
                <div className="unit-banner-title">{unit.title[progress.uiLang]}</div>
                <div className="unit-banner-bar">
                  <div className="unit-banner-fill" style={{ width: `${unitPct}%` }} />
                </div>
              </div>

              <div className="path-nodes">
                {unit.lessons.map((lesson, lessonIdx) => {
                  const isDone = progress.completedLessons.includes(lesson.id);
                  const isCurrent = next?.lesson.id === lesson.id;
                  const state = isDone ? 'done' : isCurrent ? 'current' : 'todo';
                  const offset = OFFSETS[(unit.order + lessonIdx) % OFFSETS.length];
                  return (
                    <div
                      key={lesson.id}
                      className="path-row"
                      style={{ transform: `translateX(${offset}px)` }}
                    >
                      <button
                        ref={isCurrent ? currentRef : undefined}
                        type="button"
                        className={`path-node ${state}`}
                        style={{ animationDelay: `${Math.min((unitIdx * 2 + lessonIdx) * 35, 360)}ms` }}
                        onClick={() => onStartLesson(lesson)}
                        aria-label={lesson.title[progress.uiLang]}
                      >
                        {isDone ? (
                          <Check size={30} strokeWidth={3} />
                        ) : isCurrent ? (
                          <Play size={28} strokeWidth={2.6} />
                        ) : (
                          <Star size={26} strokeWidth={2.4} />
                        )}
                        {isCurrent && (
                          <span className="node-bubble">{t.home.startBubble}</span>
                        )}
                      </button>
                      <span className={`node-caption ${state}`}>
                        {lesson.title[progress.uiLang]}
                      </span>
                    </div>
                  );
                })}

                {bonus && (
                  <div className="path-row chest-row">
                    <button
                      type="button"
                      className={`path-chest ${BONUS_META[bonus].cls}`}
                      onClick={() => onOpenBonus(bonus)}
                      aria-label={bonusLabel(bonus, progress.uiLang)}
                    >
                      {BONUS_META[bonus].icon}
                      <span className="chest-tag">{t.home.bonusTag}</span>
                    </button>
                    <span className="node-caption chest-caption">
                      {bonusLabel(bonus, progress.uiLang)}
                    </span>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
