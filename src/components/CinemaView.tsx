import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  Clapperboard,
  Clock,
  ExternalLink,
  Film,
  Music,
  Play,
  Popcorn,
  X,
} from 'lucide-react';
import { CinemaItem, UILang } from '../types';
import { CINEMA_ITEMS } from '../data/cinema';
import { UI_TEXT } from '../i18n';

interface CinemaViewProps {
  uiLang: UILang;
}

type FilterKey = 'all' | CinemaItem['kind'];

const KIND_ICONS: Record<CinemaItem['kind'], React.ReactNode> = {
  cartoon: <Popcorn size={34} />,
  film: <Film size={34} />,
  tale: <BookOpen size={34} />,
  song: <Music size={34} />,
};

const WATCHED_KEY = 'taw_til_cinema_watched_v1';

function loadWatched(): string[] {
  try {
    const raw = localStorage.getItem(WATCHED_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export const CinemaView: React.FC<CinemaViewProps> = ({ uiLang }) => {
  const t = UI_TEXT[uiLang];
  const c = t.cinema;
  const [filter, setFilter] = useState<FilterKey>('all');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [watched, setWatched] = useState<string[]>(() => loadWatched());
  const [guideOpen, setGuideOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(WATCHED_KEY, JSON.stringify(watched));
    } catch {
      /* ignore */
    }
  }, [watched]);

  const items =
    filter === 'all' ? CINEMA_ITEMS : CINEMA_ITEMS.filter((i) => i.kind === filter);
  const active = CINEMA_ITEMS.find((i) => i.id === activeId) || null;

  const filters: { key: FilterKey; label: string }[] = [
    { key: 'all', label: c.all },
    { key: 'cartoon', label: c.cartoon },
    { key: 'film', label: c.film },
    { key: 'tale', label: c.tale },
    { key: 'song', label: c.song },
  ];

  const toggleWatched = (id: string) => {
    setWatched((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="page-stack">
      <div>
        <h1 className="page-title cinema-title">
          <Clapperboard size={22} /> {c.title}
        </h1>
        <p className="page-subtitle">{c.subtitle}</p>
      </div>

      <div className="filter-pills cinema-filters">
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            className={`filter-pill ${filter === f.key ? 'active' : ''}`}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* ВИТРИНА */}
      <div className="cinema-grid">
        {items.map((item, idx) => {
          const isWatched = watched.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              className="cinema-card page-enter"
              style={{ animationDelay: `${Math.min(idx * 60, 420)}ms` }}
              onClick={() => setActiveId(item.id)}
            >
              <div className={`cinema-poster poster-${item.poster % 6}`}>
                <span className="poster-kind">{KIND_ICONS[item.kind]}</span>
                <span className="poster-play">
                  <Play size={20} />
                </span>
                <span className="poster-duration">
                  <Clock size={11} /> {item.duration}
                </span>
                <span className="poster-level">{item.level}</span>
                {item.comingSoon && <span className="poster-soon">{c.soon}</span>}
                {isWatched && (
                  <span className="poster-watched">
                    <Check size={12} />
                  </span>
                )}
              </div>
              <div className="cinema-meta">
                <div className="cinema-title-k">{item.titleK}</div>
                <div className="cinema-title-ui">{item.title[uiLang]}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* ИНСТРУКЦИЯ ДЛЯ ВЛАДЕЛЬЦА */}
      <div className="guide-card">
        <button
          type="button"
          className="guide-head"
          onClick={() => setGuideOpen((v) => !v)}
        >
          <span>{c.guideTitle}</span>
          <ChevronDown
            size={18}
            className={`guide-chevron ${guideOpen ? 'open' : ''}`}
          />
        </button>
        {guideOpen && (
          <div className="guide-body">
            <p>{c.guide1}</p>
            <p>{c.guide2}</p>
            <p>{c.guide3}</p>
            <p>{c.guide4}</p>
          </div>
        )}
      </div>

      {/* ПЛЕЕР */}
      {active && (
        <div className="modal-overlay" onClick={() => setActiveId(null)}>
          <div
            className="modal-card cinema-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-head">
              <div>
                <div className="cinema-title-k">{active.titleK}</div>
                <div className="muted small-note">{active.title[uiLang]}</div>
              </div>
              <button
                type="button"
                className="btn-ghost small modal-close"
                onClick={() => setActiveId(null)}
                aria-label={t.common.close}
              >
                <X size={18} />
              </button>
            </div>

            {active.src && !active.comingSoon ? (
              <video
                className="cinema-video"
                src={active.src}
                controls
                playsInline
                preload="metadata"
              />
            ) : (
              <div className={`cinema-poster big poster-${active.poster % 6}`}>
                <span className="poster-kind">{KIND_ICONS[active.kind]}</span>
                <span className="poster-soon static">{c.soon}</span>
              </div>
            )}

            <p className="muted cinema-desc">{active.desc[uiLang]}</p>

            <div className="cinema-modal-actions">
              {active.src && !active.comingSoon ? (
                <span className="tag-pill gold">
                  <Clock size={12} /> {active.duration} · {active.level}
                </span>
              ) : active.externalUrl ? (
                <a
                  className="btn-chunky blue"
                  href={active.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <ExternalLink size={16} /> {c.openLink}
                </a>
              ) : (
                <span className="muted small-note">{c.noFile}</span>
              )}

              <button
                type="button"
                className={`btn-chunky small ${watched.includes(active.id) ? '' : 'green'}`}
                onClick={() => toggleWatched(active.id)}
              >
                <Check size={15} />
                {watched.includes(active.id) ? c.watched : c.markWatched}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
