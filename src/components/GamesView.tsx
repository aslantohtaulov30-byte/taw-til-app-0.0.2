import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, CloudRain, Grid3X3, Heart, RotateCcw, Swords, Trophy } from 'lucide-react';
import { VOCAB_LIST } from '../data/curriculum';
import { CULTURE_CHAPTERS } from '../data/culture';
import { Dialect, UILang, UserProgress, VocabItem } from '../types';
import { UI_TEXT } from '../i18n';
import { playFeedbackTone, speakKarachayBalkar } from '../utils/audio';

interface GamesViewProps {
  dialect: Dialect;
  uiLang: UILang;
  highScores: UserProgress['highScores'];
  onGameFinish: (game: keyof UserProgress['highScores'], score: number, xp: number) => void;
}

type ActiveGame = 'hub' | 'rain' | 'search' | 'duel';

function getWord(v: VocabItem, d: Dialect): string {
  return (d === 'karachay' ? v.karachay : v.balkar).replace(/\(.*?\)/g, '').trim();
}

function shuffle<T>(arr: T[]): T[] {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

// ---------------- WORD RAIN ----------------
const WordRainGame: React.FC<{
  dialect: Dialect;
  uiLang: UILang;
  onExit: () => void;
  onFinish: (score: number, xp: number) => void;
}> = ({ dialect, uiLang, onExit, onFinish }) => {
  const t = UI_TEXT[uiLang];
  const pool = useMemo(
    () =>
      VOCAB_LIST.filter((v) => {
        const w = getWord(v, dialect);
        return !w.includes(' ') && !/[!?.,—–]/.test(w);
      }),
    [dialect]
  );

  const [roundWord, setRoundWord] = useState<VocabItem>(() => pool[Math.floor(Math.random() * pool.length)]);
  const [options, setOptions] = useState<VocabItem[]>([]);
  const [yPct, setYPct] = useState(5);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [over, setOver] = useState(false);

  const spawnRound = (currentScore: number) => {
    const next = pool[Math.floor(Math.random() * pool.length)];
    const dist = shuffle(pool.filter((x) => x.id !== next.id)).slice(0, 3);
    setRoundWord(next);
    setOptions(shuffle([next, ...dist]));
    setYPct(4);
    void currentScore;
  };

  useEffect(() => {
    spawnRound(0);
  }, []);

  useEffect(() => {
    if (over) return;
    const speed = Math.min(2.3, 0.95 + score * 0.015);
    const id = setInterval(() => {
      setYPct((prev) => {
        if (prev >= 84) {
          playFeedbackTone('wrong');
          setLives((l) => {
            const nl = l - 1;
            if (nl <= 0) {
              setOver(true);
              onFinish(score, Math.max(10, Math.round(score / 3)));
            } else {
              spawnRound(score);
            }
            return nl;
          });
          return 4;
        }
        return prev + speed;
      });
    }, 80);
    return () => clearInterval(id);
  }, [over, score, roundWord.id]);

  const handlePick = (optId: string) => {
    if (over) return;
    if (optId === roundWord.id) {
      playFeedbackTone('correct');
      const ns = score + 10;
      setScore(ns);
      spawnRound(ns);
    } else {
      playFeedbackTone('wrong');
      setLives((l) => {
        const nl = l - 1;
        if (nl <= 0) {
          setOver(true);
          onFinish(score, Math.max(10, Math.round(score / 3)));
        }
        return nl;
      });
    }
  };

  return (
    <div className="page-stack">
      <div className="section-header-row">
        <button className="btn-ghost" onClick={onExit}>
          <ArrowLeft size={18} /> {t.games.backToGames}
        </button>
        <div className="game-hud">
          <span className="tag-pill gold">{t.games.score}: {score}</span>
          <span className="tag-pill red">
            <Heart size={13} /> {lives}
          </span>
        </div>
      </div>

      {over ? (
        <div className="lesson-finish-card">
          <div className="finish-badge"><Trophy size={30} /></div>
          <h2>{t.games.gameOver}</h2>
          <p className="muted">{t.games.score}: {score}</p>
          <button
            className="btn-primary"
            onClick={() => {
              setScore(0);
              setLives(3);
              setOver(false);
              spawnRound(0);
            }}
          >
            <RotateCcw size={16} /> {t.games.playAgain}
          </button>
        </div>
      ) : (
        <div className="rain-stage-wrap">
          <div className="rain-stage">
            <div className="rain-drop" style={{ top: `${yPct}%` }}>
              {getWord(roundWord, dialect)}
            </div>
          </div>
          <div className="options-grid two-col">
            {options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className="option-card center"
                onClick={() => handlePick(opt.id)}
              >
                {opt.translations[uiLang]}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ---------------- WORD SEARCH ----------------
const GRID_SIZE = 7;
const CYR_FILL = 'АБГДЕЖЗИЙКЛМНОПРСТУХЧШЫЭЮЯ';

interface PlacedWord {
  id: string;
  word: string;
  meaning: string;
  cells: string[]; // "r,c"
}

function generateSearchPuzzle(dialect: Dialect, uiLang: UILang): { grid: string[][]; words: PlacedWord[] } {
  const candidates = shuffle(
    VOCAB_LIST.filter((v) => {
      const w = getWord(v, dialect).toUpperCase();
      return !/[\s\-!?.,()—–]/u.test(w) && w.length >= 3 && w.length <= 6;
    })
  );

  const grid: string[][] = Array.from({ length: GRID_SIZE }, () =>
    Array.from({ length: GRID_SIZE }, () => '')
  );
  const placed: PlacedWord[] = [];

  for (const item of candidates) {
    if (placed.length >= 4) break;
    const raw = getWord(item, dialect).toUpperCase();
    let ok = false;
    for (let attempt = 0; attempt < 25 && !ok; attempt++) {
      const horizontal = Math.random() > 0.45;
      const r = Math.floor(Math.random() * (horizontal ? GRID_SIZE : GRID_SIZE - raw.length + 1));
      const c = Math.floor(Math.random() * (horizontal ? GRID_SIZE - raw.length + 1 : GRID_SIZE));
      let fits = true;
      const coords: [number, number][] = [];
      for (let k = 0; k < raw.length; k++) {
        const rr = horizontal ? r : r + k;
        const cc = horizontal ? c + k : c;
        const existing = grid[rr][cc];
        if (existing !== '' && existing !== raw[k]) {
          fits = false;
          break;
        }
        coords.push([rr, cc]);
      }
      if (fits) {
        coords.forEach(([rr, cc], idx) => {
          grid[rr][cc] = raw[idx];
        });
        placed.push({
          id: item.id,
          word: raw,
          meaning: item.translations[uiLang],
          cells: coords.map(([rr, cc]) => `${rr},${cc}`),
        });
        ok = true;
      }
    }
  }

  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (!grid[r][c]) {
        grid[r][c] = CYR_FILL[Math.floor(Math.random() * CYR_FILL.length)];
      }
    }
  }
  return { grid, words: placed };
}

const WordSearchGame: React.FC<{
  dialect: Dialect;
  uiLang: UILang;
  onExit: () => void;
  onFinish: (score: number, xp: number) => void;
}> = ({ dialect, uiLang, onExit, onFinish }) => {
  const t = UI_TEXT[uiLang];
  const [puzzle, setPuzzle] = useState(() => generateSearchPuzzle(dialect, uiLang));
  const [selectedCells, setSelectedCells] = useState<string[]>([]);
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const finishedRef = useRef(false);

  const foundCellSet = useMemo(() => {
    const s = new Set<string>();
    puzzle.words.forEach((w) => {
      if (foundIds.includes(w.id)) w.cells.forEach((c) => s.add(c));
    });
    return s;
  }, [puzzle, foundIds]);

  const toggleCell = (key: string) => {
    const next = selectedCells.includes(key)
      ? selectedCells.filter((k) => k !== key)
      : [...selectedCells, key];

    // Check if next matches any unfound word exactly
    const matched = puzzle.words.find(
      (w) =>
        !foundIds.includes(w.id) &&
        w.cells.length === next.length &&
        w.cells.every((c) => next.includes(c))
    );

    if (matched) {
      playFeedbackTone('correct');
      speakKarachayBalkar(matched.id, matched.word.toLowerCase(), dialect, false);
      const nextFound = [...foundIds, matched.id];
      setFoundIds(nextFound);
      setSelectedCells([]);
      if (nextFound.length === puzzle.words.length && !finishedRef.current) {
        finishedRef.current = true;
        playFeedbackTone('finish');
        onFinish(nextFound.length * 25, 25);
      }
    } else {
      setSelectedCells(next);
    }
  };

  const resetPuzzle = () => {
    finishedRef.current = false;
    setPuzzle(generateSearchPuzzle(dialect, uiLang));
    setSelectedCells([]);
    setFoundIds([]);
  };

  return (
    <div className="page-stack">
      <div className="section-header-row">
        <button className="btn-ghost" onClick={onExit}>
          <ArrowLeft size={18} /> {t.games.backToGames}
        </button>
        <span className="tag-pill gold">
          {t.games.foundWords}: {foundIds.length}/{puzzle.words.length}
        </span>
      </div>

      <div className="search-targets">
        {puzzle.words.map((w) => {
          const isFound = foundIds.includes(w.id);
          return (
            <div key={w.id} className={`search-target-pill ${isFound ? 'found' : ''}`}>
              <strong>{isFound ? w.word : `${w.word[0]}••• (${w.word.length})`}</strong>
              <span>{w.meaning}</span>
            </div>
          );
        })}
      </div>

      <div className="word-grid">
        {puzzle.grid.map((row, r) =>
          row.map((ch, c) => {
            const key = `${r},${c}`;
            const isSel = selectedCells.includes(key);
            const isDone = foundCellSet.has(key);
            return (
              <button
                key={key}
                type="button"
                className={`grid-cell ${isSel ? 'sel' : ''} ${isDone ? 'done' : ''}`}
                onClick={() => toggleCell(key)}
              >
                {ch}
              </button>
            );
          })
        )}
      </div>

      <div className="audio-btn-row center">
        <button className="btn-ghost" onClick={() => setSelectedCells([])}>
          {t.lesson.clearBuild}
        </button>
        <button className="btn-primary" onClick={resetPuzzle}>
          <RotateCcw size={15} /> {t.games.playAgain}
        </button>
      </div>
    </div>
  );
};

// ---------------- NAMYS DUEL ----------------
interface DuelQuestion {
  prompt: string;
  options: string[];
  correctIdx: number;
}

function buildDuelQuestions(dialect: Dialect, uiLang: UILang): DuelQuestion[] {
  const qs: DuelQuestion[] = [];
  const words = shuffle(VOCAB_LIST).slice(0, 3);
  words.forEach((w) => {
    const dist = shuffle(VOCAB_LIST.filter((x) => x.id !== w.id)).slice(0, 3);
    const all = shuffle([w, ...dist]);
    qs.push({
      prompt: getWord(w, dialect),
      options: all.map((x) => x.translations[uiLang]),
      correctIdx: all.findIndex((x) => x.id === w.id),
    });
  });
  const cult = shuffle(CULTURE_CHAPTERS).slice(0, 2);
  cult.forEach((c) => {
    const q = c.quiz[0];
    qs.push({
      prompt: q.question[uiLang],
      options: q.options.map((o) => o[uiLang]),
      correctIdx: q.correctIndex,
    });
  });
  return qs;
}

const NamysDuelGame: React.FC<{
  dialect: Dialect;
  uiLang: UILang;
  onExit: () => void;
  onFinish: (score: number, xp: number) => void;
}> = ({ dialect, uiLang, onExit, onFinish }) => {
  const t = UI_TEXT[uiLang];
  const [questions, setQuestions] = useState<DuelQuestion[]>(() =>
    buildDuelQuestions(dialect, uiLang)
  );
  const [qIdx, setQIdx] = useState(0);
  const [youScore, setYouScore] = useState(0);
  const [botScore, setBotScore] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  const q = questions[qIdx];

  const handlePick = (idx: number) => {
    if (picked !== null) return;
    setPicked(idx);
    const youRight = idx === q.correctIdx;
    const botRight = Math.random() > 0.35;
    if (youRight) {
      setYouScore((s) => s + 20);
      playFeedbackTone('correct');
    } else {
      playFeedbackTone('wrong');
    }
    if (botRight) setBotScore((s) => s + 20);
  };

  const next = () => {
    if (qIdx + 1 >= questions.length) {
      setDone(true);
      playFeedbackTone('finish');
      onFinish(youScore, Math.max(15, Math.round(youScore / 3)));
    } else {
      setQIdx((i) => i + 1);
      setPicked(null);
    }
  };

  return (
    <div className="page-stack">
      <div className="section-header-row">
        <button className="btn-ghost" onClick={onExit}>
          <ArrowLeft size={18} /> {t.games.backToGames}
        </button>
        <div className="game-hud">
          <span className="tag-pill gold">{t.games.duelYou}: {youScore}</span>
          <span className="tag-pill">{t.games.duelBot}: {botScore}</span>
        </div>
      </div>

      {done ? (
        <div className="lesson-finish-card">
          <div className="finish-badge"><Swords size={30} /></div>
          <h2>{youScore >= botScore ? 'Бек ахшы! 🏆' : 'Тау-Бот: 1 — 0'}</h2>
          <p className="muted">
            {t.games.duelYou}: {youScore} · {t.games.duelBot}: {botScore}
          </p>
          <button
            className="btn-primary"
            onClick={() => {
              setQuestions(buildDuelQuestions(dialect, uiLang));
              setQIdx(0);
              setYouScore(0);
              setBotScore(0);
              setPicked(null);
              setDone(false);
            }}
          >
            <RotateCcw size={16} /> {t.games.playAgain}
          </button>
        </div>
      ) : (
        <div className="exercise-card">
          <div className="exercise-prompt-label">
            {qIdx + 1} / {questions.length}
          </div>
          <h2 className="quiz-question">{q.prompt}</h2>
          <div className="options-grid">
            {q.options.map((opt, idx) => {
              const showRight = picked !== null && idx === q.correctIdx;
              const showWrong = picked === idx && idx !== q.correctIdx;
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={picked !== null}
                  className={`option-card ${showRight ? 'right' : ''} ${showWrong ? 'wrong' : ''}`}
                  onClick={() => handlePick(idx)}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {picked !== null && (
            <button className="btn-primary full-width" onClick={next}>
              {t.lesson.continue}
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export const GamesView: React.FC<GamesViewProps> = ({
  dialect,
  uiLang,
  highScores,
  onGameFinish,
}) => {
  const t = UI_TEXT[uiLang];
  const [active, setActive] = useState<ActiveGame>('hub');

  if (active === 'rain') {
    return (
      <WordRainGame
        dialect={dialect}
        uiLang={uiLang}
        onExit={() => setActive('hub')}
        onFinish={(score, xp) => onGameFinish('wordRain', score, xp)}
      />
    );
  }
  if (active === 'search') {
    return (
      <WordSearchGame
        dialect={dialect}
        uiLang={uiLang}
        onExit={() => setActive('hub')}
        onFinish={(score, xp) => onGameFinish('wordSearch', score, xp)}
      />
    );
  }
  if (active === 'duel') {
    return (
      <NamysDuelGame
        dialect={dialect}
        uiLang={uiLang}
        onExit={() => setActive('hub')}
        onFinish={(score, xp) => onGameFinish('namysDuel', score, xp)}
      />
    );
  }

  return (
    <div className="page-stack">
      <div>
        <h1 className="page-title">{t.games.title}</h1>
        <p className="page-subtitle">{t.games.subtitle}</p>
      </div>

      <div className="games-hub-grid">
        <div className="game-hub-card">
          <div className="game-icon rain"><CloudRain size={26} /></div>
          <h3>{t.games.wordRainTitle}</h3>
          <p>{t.games.wordRainDesc}</p>
          <div className="game-hub-foot">
            <span className="muted">{t.games.bestScore}: {highScores.wordRain}</span>
            <button className="btn-primary" onClick={() => setActive('rain')}>
              {t.games.play}
            </button>
          </div>
        </div>

        <div className="game-hub-card">
          <div className="game-icon search"><Grid3X3 size={26} /></div>
          <h3>{t.games.wordSearchTitle}</h3>
          <p>{t.games.wordSearchDesc}</p>
          <div className="game-hub-foot">
            <span className="muted">{t.games.bestScore}: {highScores.wordSearch}</span>
            <button className="btn-primary" onClick={() => setActive('search')}>
              {t.games.play}
            </button>
          </div>
        </div>

        <div className="game-hub-card">
          <div className="game-icon duel"><Swords size={26} /></div>
          <h3>{t.games.duelTitle}</h3>
          <p>{t.games.duelDesc}</p>
          <div className="game-hub-foot">
            <span className="muted">{t.games.bestScore}: {highScores.namysDuel}</span>
            <button className="btn-primary" onClick={() => setActive('duel')}>
              {t.games.play}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
