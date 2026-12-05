import React from 'react';
import { Flame, Sparkles } from 'lucide-react';
import { Dialect, UILang, UserProgress } from '../types';
import { UI_TEXT } from '../i18n';

interface TopBarProps {
  progress: UserProgress;
  onDialectChange: (d: Dialect) => void;
  onLangChange: (l: UILang) => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  progress,
  onDialectChange,
  onLangChange,
}) => {
  const t = UI_TEXT[progress.uiLang];

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="brand">
          <div className="brand-logo" aria-hidden="true">
            <svg viewBox="0 0 40 40" width="32" height="32">
              <defs>
                <linearGradient id="peakGold" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#F4C752" />
                  <stop offset="100%" stopColor="#C9881E" />
                </linearGradient>
              </defs>
              <rect width="40" height="40" rx="10" fill="#14533C" />
              <circle cx="20" cy="11" r="3.2" fill="url(#peakGold)" />
              <path d="M5 31 L14.5 16 L20 22.5 L25.5 14 L35 31 Z" fill="#F7F5EF" />
              <path d="M8 34.5 L20 36.5 L32 34.5" stroke="url(#peakGold)" strokeWidth="2" fill="none" strokeLinecap="round" />
            </svg>
          </div>
          <div className="brand-title">{t.appName}</div>
        </div>

        <div className="stats-pills">
          <span className="stat-chip streak" title={t.profile.streakDays}>
            <Flame size={14} /> {progress.streak}
          </span>
          <span className="stat-chip xp" title={t.profile.totalXp}>
            <Sparkles size={14} /> {progress.xp}
          </span>
        </div>
      </div>

      <div className="topbar-sub">
        <div className="dialect-toggle" role="group" aria-label={t.dialects.switchHint}>
          <button
            type="button"
            className={`pill-btn ${progress.dialect === 'karachay' ? 'active' : ''}`}
            onClick={() => onDialectChange('karachay')}
            title={t.dialects.karachay}
          >
            {t.dialects.karachayShort}
          </button>
          <button
            type="button"
            className={`pill-btn ${progress.dialect === 'balkar' ? 'active' : ''}`}
            onClick={() => onDialectChange('balkar')}
            title={t.dialects.balkar}
          >
            {t.dialects.balkarShort}
          </button>
        </div>

        <div className="lang-toggle" role="group" aria-label="Language">
          {(['ru', 'tr', 'en'] as UILang[]).map((l) => (
            <button
              key={l}
              type="button"
              className={`lang-btn ${progress.uiLang === l ? 'active' : ''}`}
              onClick={() => onLangChange(l)}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};
