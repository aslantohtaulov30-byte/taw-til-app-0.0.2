import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, CheckCircle2, RotateCcw, Sparkles, Volume2, XCircle } from 'lucide-react';
import { Dialect, LessonDef, UILang, VocabItem } from '../types';
import { VOCAB_LIST, VOCAB_MAP } from '../data/curriculum';
import { UI_TEXT } from '../i18n';
import { playFeedbackTone, speakKarachayBalkar, stopAllSpeech } from '../utils/audio';

interface LessonPlayerProps {
  lesson: LessonDef | null; // null = SRS Review mode
  reviewVocabIds?: string[];
  dialect: Dialect;
  uiLang: UILang;
  onComplete: (result: { xp: number; results: Record<string, boolean>; lessonId?: string }) => void;
  onExit: () => void;
  onActiveContextChange?: (ctx: string) => void;
}

type StepKind = 'choice' | 'listen' | 'build' | 'reverse' | 'match';

interface ExerciseStep {
  id: string;
  kind: StepKind;
  vocab: VocabItem;
  options?: VocabItem[];
  tokens?: string[];
  correctTokens?: string[];
  matchPairs?: VocabItem[];
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getTargetText(item: VocabItem, dialect: Dialect): string {
  return dialect === 'karachay' ? item.karachay : item.balkar;
}

function getOtherText(item: VocabItem, dialect: Dialect): string {
  return dialect === 'karachay' ? item.balkar : item.karachay;
}

function pickDistractors(target: VocabItem, count: number): VocabItem[] {
  const samePos = VOCAB_LIST.filter((v) => v.id !== target.id && v.pos === target.pos);
  const others = VOCAB_LIST.filter((v) => v.id !== target.id && v.pos !== target.pos);
  return [...shuffle(samePos), ...shuffle(others)].slice(0, count);
}

function buildSteps(items: VocabItem[], dialect: Dialect): ExerciseStep[] {
  const steps: ExerciseStep[] = [];
  const compact = items.length > 6;

  items.forEach((vocab, idx) => {
    const targetPhrase = getTargetText(vocab, dialect).replace(/[!?.,]/g, '').trim();
    const words = targetPhrase.split(/\s+/).filter(Boolean);
    const canBuild = words.length >= 2 && words.length <= 6;

    const makeBuildTokens = () => {
      const extraPool = ['мен', 'сен', 'бек', 'ахшы', 'болсун', 'сау', 'юйде'].filter(
        (w) => !words.map((x) => x.toLowerCase()).includes(w)
      );
      return shuffle([...words, ...shuffle(extraPool).slice(0, 2)]);
    };

    if (compact) {
      // 1 разнообразное упражнение на слово (для 7+ слов урок остаётся бодрым и быстрым)
      const mod = idx % 4;
      if (mod === 3 && canBuild) {
        steps.push({
          id: `${vocab.id}_c_${idx}`,
          kind: 'build',
          vocab,
          tokens: makeBuildTokens(),
          correctTokens: words,
        });
      } else {
        const kind: StepKind = mod === 0 ? 'choice' : mod === 1 ? 'listen' : 'reverse';
        steps.push({
          id: `${vocab.id}_c_${idx}`,
          kind,
          vocab,
          options: shuffle([vocab, ...pickDistractors(vocab, 3)]),
        });
      }
      return;
    }

    // Step 1: Multiple choice or Listen
    const kind1: StepKind = idx % 2 === 0 ? 'choice' : 'listen';
    steps.push({
      id: `${vocab.id}_1_${idx}`,
      kind: kind1,
      vocab,
      options: shuffle([vocab, ...pickDistractors(vocab, 3)]),
    });

    // Step 2: Word builder if multi-word phrase, else reverse choice
    if (canBuild) {
      steps.push({
        id: `${vocab.id}_2_${idx}`,
        kind: 'build',
        vocab,
        tokens: makeBuildTokens(),
        correctTokens: words,
      });
    } else {
      steps.push({
        id: `${vocab.id}_2_${idx}`,
        kind: 'reverse',
        vocab,
        options: shuffle([vocab, ...pickDistractors(vocab, 3)]),
      });
    }
  });

  if (items.length >= 4) {
    steps.push({
      id: `match_final`,
      kind: 'match',
      vocab: items[0],
      matchPairs: shuffle(items).slice(0, 4),
    });
  }

  return steps;
}

export const LessonPlayer: React.FC<LessonPlayerProps> = ({
  lesson,
  reviewVocabIds,
  dialect,
  uiLang,
  onComplete,
  onExit,
  onActiveContextChange,
}) => {
  const t = UI_TEXT[uiLang];

  const initialItems = useMemo(() => {
    const ids = lesson ? lesson.vocabIds : reviewVocabIds || [];
    return ids.map((id) => VOCAB_MAP[id]).filter(Boolean);
  }, [lesson, reviewVocabIds]);

  const [queue, setQueue] = useState<ExerciseStep[]>(() => buildSteps(initialItems, dialect));
  const [stepIdx, setStepIdx] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [builtIndices, setBuiltIndices] = useState<number[]>([]);
  const [checked, setChecked] = useState<'correct' | 'incorrect' | null>(null);
  const [totalAnswered, setTotalAnswered] = useState(0);
  const [totalCorrect, setTotalCorrect] = useState(0);
  const [wordResults, setWordResults] = useState<Record<string, boolean>>({});
  const [finished, setFinished] = useState(false);

  // Matching state
  const [matchLeft, setMatchLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [matchErrorPair, setMatchErrorPair] = useState<[string, string] | null>(null);

  const currentStep = queue[stepIdx];

  const shuffledMatchRight = useMemo(() => {
    if (!currentStep?.matchPairs) return [];
    return shuffle(currentStep.matchPairs);
  }, [currentStep?.id]);

  useEffect(() => {
    if (!currentStep || finished) return;
    if (onActiveContextChange) {
      const lessonName = lesson ? lesson.title[uiLang] : t.home.srsDueTitle;
      const wordText = getTargetText(currentStep.vocab, dialect);
      const transText = currentStep.vocab.translations[uiLang];
      onActiveContextChange(`${lessonName} · «${wordText}» (${transText})`);
    }
    if (currentStep.kind === 'listen' || currentStep.kind === 'choice') {
      speakKarachayBalkar(currentStep.vocab.id, getTargetText(currentStep.vocab, dialect), dialect, false);
    }
    return () => stopAllSpeech();
  }, [stepIdx, currentStep?.id, dialect, finished]);

  if (initialItems.length === 0) {
    return (
      <div className="lesson-shell">
        <button className="btn-ghost" onClick={onExit}>
          <ArrowLeft size={18} /> {t.lesson.exit}
        </button>
        <p>{t.home.allCaughtUp}</p>
      </div>
    );
  }

  const handlePlay = (slow = false) => {
    if (!currentStep) return;
    speakKarachayBalkar(currentStep.vocab.id, getTargetText(currentStep.vocab, dialect), dialect, slow);
  };

  const handleCheck = () => {
    if (!currentStep || checked) return;

    let isRight = false;
    if (currentStep.kind === 'choice' || currentStep.kind === 'listen' || currentStep.kind === 'reverse') {
      if (!selectedId) return;
      isRight = selectedId === currentStep.vocab.id;
    } else if (currentStep.kind === 'build') {
      if (builtIndices.length === 0 || !currentStep.tokens || !currentStep.correctTokens) return;
      const assembled = builtIndices.map((i) => currentStep.tokens![i]).join(' ').toLowerCase();
      const target = currentStep.correctTokens.join(' ').toLowerCase();
      isRight = assembled === target;
    }

    setTotalAnswered((n) => n + 1);
    if (isRight) {
      setTotalCorrect((n) => n + 1);
      setChecked('correct');
      playFeedbackTone('correct');
      setWordResults((prev) => ({
        ...prev,
        [currentStep.vocab.id]: prev[currentStep.vocab.id] === false ? false : true,
      }));
    } else {
      setChecked('incorrect');
      playFeedbackTone('wrong');
      setWordResults((prev) => ({ ...prev, [currentStep.vocab.id]: false }));
      // SRS requeue inside session!
      setQueue((prev) => {
        const clone = [...prev];
        const requeued: ExerciseStep = {
          ...currentStep,
          id: `${currentStep.id}_retry_${Date.now()}`,
        };
        const insertAt = Math.min(clone.length, stepIdx + 3);
        clone.splice(insertAt, 0, requeued);
        return clone;
      });
    }
  };

  const handleNext = () => {
    setSelectedId(null);
    setBuiltIndices([]);
    setChecked(null);
    setMatchLeft(null);
    setMatchedIds([]);

    if (stepIdx + 1 >= queue.length) {
      playFeedbackTone('finish');
      setFinished(true);
    } else {
      setStepIdx((i) => i + 1);
    }
  };

  const handleMatchRight = (rightId: string) => {
    if (!matchLeft || matchedIds.includes(rightId)) return;
    if (matchLeft === rightId) {
      playFeedbackTone('correct');
      const nextMatched = [...matchedIds, rightId];
      setMatchedIds(nextMatched);
      setMatchLeft(null);
      if (currentStep.matchPairs && nextMatched.length === currentStep.matchPairs.length) {
        setTotalAnswered((n) => n + 1);
        setTotalCorrect((n) => n + 1);
        setChecked('correct');
      }
    } else {
      playFeedbackTone('wrong');
      setMatchErrorPair([matchLeft, rightId]);
      setTimeout(() => {
        setMatchErrorPair(null);
        setMatchLeft(null);
      }, 450);
    }
  };

  if (finished) {
    const accuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 100;
    const xpEarned = Math.max(15, initialItems.length * 4 + Math.round(accuracy / 10));
    return (
      <div className="lesson-shell">
        <div className="lesson-finish-card">
          <div className="finish-badge">
            <Sparkles size={34} />
          </div>
          <h2>{t.lesson.finishTitle}</h2>
          <p className="muted">{t.lesson.finishDesc}</p>
          <div className="finish-stats">
            <div className="finish-stat">
              <span className="finish-val">+{xpEarned}</span>
              <span className="finish-lbl">{t.lesson.xpEarned}</span>
            </div>
            <div className="finish-stat">
              <span className="finish-val">{accuracy}%</span>
              <span className="finish-lbl">{t.lesson.accuracy}</span>
            </div>
            <div className="finish-stat">
              <span className="finish-val">{initialItems.length}</span>
              <span className="finish-lbl">{t.lesson.wordsMastered}</span>
            </div>
          </div>
          <button
            className="btn-primary full-width"
            onClick={() =>
              onComplete({
                xp: xpEarned,
                results: wordResults,
                lessonId: lesson?.id,
              })
            }
          >
            {t.lesson.backToTree}
          </button>
        </div>
      </div>
    );
  }

  const pct = Math.round(((stepIdx + (checked ? 1 : 0)) / queue.length) * 100);
  const targetText = getTargetText(currentStep.vocab, dialect);
  const otherText = getOtherText(currentStep.vocab, dialect);

  return (
    <div className="lesson-shell">
      <div className="lesson-header">
        <button className="btn-ghost" onClick={onExit}>
          <ArrowLeft size={18} /> {t.lesson.exit}
        </button>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
        <span className="step-counter">
          {stepIdx + 1}/{queue.length}
        </span>
      </div>

      {lesson?.grammarTip && stepIdx === 0 && (
        <div className="grammar-tip-box">
          <strong>{t.home.grammarNote}:</strong> {lesson.grammarTip[uiLang]}
        </div>
      )}

      <div className="exercise-card step-enter" key={currentStep.id}>
        <div className="exercise-prompt-label">
          {currentStep.kind === 'choice' && t.lesson.stepChooseMeaning}
          {currentStep.kind === 'listen' && t.lesson.stepListenChoose}
          {currentStep.kind === 'build' && t.lesson.stepBuildPhrase}
          {currentStep.kind === 'reverse' && t.lesson.stepChooseMeaning}
          {currentStep.kind === 'match' && t.lesson.stepMatchPairs}
        </div>

        {(currentStep.kind === 'choice' || currentStep.kind === 'build') && (
          <div className="target-phrase-box">
            {currentStep.kind === 'choice' ? (
              <>
                <div className="target-word">{targetText}</div>
                <div className="target-translit">
                  {dialect === 'karachay' ? currentStep.vocab.translitK : currentStep.vocab.translitB}
                </div>
                {otherText !== targetText && (
                  <div className="dialect-compare-pill">
                    {t.dialects.compareLabel} <strong>{otherText}</strong>
                  </div>
                )}
                {currentStep.vocab.balkarCNote && (
                  <div className="dialect-compare-pill subtle">
                    {t.dialects.balkarCRemark} <em>{currentStep.vocab.balkarCNote}</em>
                  </div>
                )}
              </>
            ) : (
              <div className="target-word">{currentStep.vocab.translations[uiLang]}</div>
            )}

            <div className="audio-btn-row">
              <button type="button" className="btn-audio" onClick={() => handlePlay(false)}>
                <Volume2 size={18} /> {t.lesson.tapToListen}
              </button>
              <button type="button" className="btn-audio slow" onClick={() => handlePlay(true)}>
                {t.lesson.slowSpeed}
              </button>
            </div>
          </div>
        )}

        {currentStep.kind === 'listen' && (
          <div className="target-phrase-box">
            <div className="audio-btn-row big">
              <button type="button" className="btn-audio primary" onClick={() => handlePlay(false)}>
                <Volume2 size={22} /> {t.lesson.tapToListen}
              </button>
              <button type="button" className="btn-audio slow" onClick={() => handlePlay(true)}>
                {t.lesson.slowSpeed}
              </button>
            </div>
          </div>
        )}

        {currentStep.kind === 'reverse' && (
          <div className="target-phrase-box">
            <div className="target-word">{currentStep.vocab.translations[uiLang]}</div>
          </div>
        )}

        {/* OPTIONS FOR CHOICE / LISTEN / REVERSE */}
        {(currentStep.kind === 'choice' || currentStep.kind === 'listen' || currentStep.kind === 'reverse') &&
          currentStep.options && (
            <div className="options-grid">
              {currentStep.options.map((opt) => {
                const isSelected = selectedId === opt.id;
                const showRight = checked && opt.id === currentStep.vocab.id;
                const showWrong = checked === 'incorrect' && isSelected && opt.id !== currentStep.vocab.id;
                const label =
                  currentStep.kind === 'choice'
                    ? opt.translations[uiLang]
                    : getTargetText(opt, dialect);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={!!checked}
                    className={`option-card ${isSelected ? 'selected' : ''} ${showRight ? 'right' : ''} ${showWrong ? 'wrong' : ''}`}
                    onClick={() => {
                      setSelectedId(opt.id);
                      if (currentStep.kind !== 'choice') {
                        speakKarachayBalkar(opt.id, getTargetText(opt, dialect), dialect, false);
                      }
                    }}
                  >
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          )}

        {/* WORD BUILDER */}
        {currentStep.kind === 'build' && currentStep.tokens && (
          <div className="builder-zone">
            <div className="builder-answer">
              {builtIndices.length === 0 ? (
                <span className="muted">...</span>
              ) : (
                builtIndices.map((idx, pos) => (
                  <button
                    key={`${idx}-${pos}`}
                    type="button"
                    disabled={!!checked}
                    className="word-chip active"
                    onClick={() => setBuiltIndices((prev) => prev.filter((_, i) => i !== pos))}
                  >
                    {currentStep.tokens![idx]}
                  </button>
                ))
              )}
            </div>
            <div className="builder-pool">
              {currentStep.tokens.map((tok, idx) => {
                const used = builtIndices.includes(idx);
                return (
                  <button
                    key={`${tok}-${idx}`}
                    type="button"
                    disabled={used || !!checked}
                    className={`word-chip ${used ? 'used' : ''}`}
                    onClick={() => setBuiltIndices((prev) => [...prev, idx])}
                  >
                    {tok}
                  </button>
                );
              })}
            </div>
            {!checked && builtIndices.length > 0 && (
              <button type="button" className="btn-ghost small" onClick={() => setBuiltIndices([])}>
                <RotateCcw size={14} /> {t.lesson.clearBuild}
              </button>
            )}
          </div>
        )}

        {/* MATCHING PAIRS */}
        {currentStep.kind === 'match' && currentStep.matchPairs && (
          <div className="match-grid">
            <div className="match-col">
              {currentStep.matchPairs.map((pair) => {
                const isDone = matchedIds.includes(pair.id);
                const isSelected = matchLeft === pair.id;
                const isErr = matchErrorPair?.[0] === pair.id;
                return (
                  <button
                    key={pair.id}
                    type="button"
                    disabled={isDone}
                    className={`match-card ${isDone ? 'done' : ''} ${isSelected ? 'selected' : ''} ${isErr ? 'wrong' : ''}`}
                    onClick={() => {
                      setMatchLeft(pair.id);
                      speakKarachayBalkar(pair.id, getTargetText(pair, dialect), dialect, false);
                    }}
                  >
                    {getTargetText(pair, dialect)}
                  </button>
                );
              })}
            </div>
            <div className="match-col">
              {shuffledMatchRight.map((pair) => {
                const isDone = matchedIds.includes(pair.id);
                const isErr = matchErrorPair?.[1] === pair.id;
                return (
                  <button
                    key={pair.id}
                    type="button"
                    disabled={isDone || !matchLeft}
                    className={`match-card ${isDone ? 'done' : ''} ${isErr ? 'wrong' : ''}`}
                    onClick={() => handleMatchRight(pair.id)}
                  >
                    {pair.translations[uiLang]}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* FOOTER BAR */}
      <div className={`lesson-footer ${checked || ''}`}>
        {checked === 'correct' && (
          <div className="feedback-msg ok">
            <CheckCircle2 size={20} />
            <span>{t.lesson.correct}</span>
          </div>
        )}
        {checked === 'incorrect' && (
          <div className="feedback-msg err">
            <XCircle size={20} />
            <div>
              <div>
                <strong>{t.lesson.rightAnswer}</strong>{' '}
                {currentStep.kind === 'choice'
                  ? currentStep.vocab.translations[uiLang]
                  : targetText}
              </div>
              <small>{t.lesson.srsRequeued}</small>
            </div>
          </div>
        )}

        {!checked && currentStep.kind !== 'match' && (
          <button
            type="button"
            className="btn-primary full-width"
            disabled={
              currentStep.kind === 'build' ? builtIndices.length === 0 : !selectedId
            }
            onClick={handleCheck}
          >
            {t.lesson.check}
          </button>
        )}

        {checked && (
          <button type="button" className="btn-primary full-width" onClick={handleNext}>
            {t.lesson.continue}
          </button>
        )}
      </div>
    </div>
  );
};
