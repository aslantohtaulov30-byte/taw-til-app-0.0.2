import React from 'react';
import { Award, BookOpen, Download, Flame, Headphones, Languages, ShieldCheck, Snowflake, Sparkles, Trash2, Volume2 } from 'lucide-react';
import { BonusView, Dialect, UILang, UserProgress } from '../types';
import { UI_TEXT } from '../i18n';

interface ProfileViewProps {
  progress: UserProgress;
  onDialectChange: (d: Dialect) => void;
  onLangChange: (l: UILang) => void;
  onGoalChange: (xp: number) => void;
  onReset: () => void;
  onOpenBonus: (b: BonusView) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  progress,
  onDialectChange,
  onLangChange,
  onGoalChange,
  onReset,
  onOpenBonus,
}) => {
  const t = UI_TEXT[progress.uiLang];

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `taw-til-backup-${progress.lastActiveDate}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page-stack">
      <h1 className="page-title">{t.profile.title}</h1>

      <div className="profile-stats-grid">
        <div className="p-stat-card">
          <Flame size={22} className="ic-flame" />
          <div className="p-stat-val">{progress.streak}</div>
          <div className="p-stat-lbl">{t.profile.streakDays}</div>
        </div>
        <div className="p-stat-card">
          <Snowflake size={22} className="ic-freeze" />
          <div className="p-stat-val">{progress.freezes}</div>
          <div className="p-stat-lbl">{t.profile.freezesLeft}</div>
        </div>
        <div className="p-stat-card">
          <Sparkles size={22} className="ic-xp" />
          <div className="p-stat-val">{progress.xp}</div>
          <div className="p-stat-lbl">{t.profile.totalXp}</div>
        </div>
        <div className="p-stat-card">
          <BookOpen size={22} className="ic-green" />
          <div className="p-stat-val">{Object.keys(progress.srs).length}</div>
          <div className="p-stat-lbl">{t.profile.wordsLearned}</div>
        </div>
        <div className="p-stat-card">
          <Award size={22} className="ic-green" />
          <div className="p-stat-val">{progress.completedLessons.length}</div>
          <div className="p-stat-lbl">{t.profile.lessonsDone}</div>
        </div>
        <div className="p-stat-card">
          <ShieldCheck size={22} className="ic-xp" />
          <div className="p-stat-val">{progress.completedCulture.length}</div>
          <div className="p-stat-lbl">{t.profile.cultureDone}</div>
        </div>
      </div>

      {/* LEARNING SECTIONS HUB */}
      <section className="settings-card">
        <h2>{t.profile.hubTitle}</h2>
        <p className="muted small-note">{t.profile.hubDesc}</p>
        <div className="hub-grid">
          <button type="button" className="hub-card blue" onClick={() => onOpenBonus('alphabet')}>
            <Languages size={22} />
            <span>{t.tabs.alphabet}</span>
          </button>
          <button type="button" className="hub-card orange" onClick={() => onOpenBonus('culture')}>
            <ShieldCheck size={22} />
            <span>{t.tabs.culture}</span>
          </button>
          <button type="button" className="hub-card purple" onClick={() => onOpenBonus('audio')}>
            <Headphones size={22} />
            <span>{t.tabs.audio}</span>
          </button>
        </div>
      </section>

      {/* PREFERENCES */}
      <section className="settings-card">
        <h2>{t.profile.settings}</h2>

        <div className="setting-row">
          <span>{t.profile.activeDialect}</span>
          <div className="filter-pills">
            <button
              className={`filter-pill ${progress.dialect === 'karachay' ? 'active' : ''}`}
              onClick={() => onDialectChange('karachay')}
            >
              {t.dialects.karachay}
            </button>
            <button
              className={`filter-pill ${progress.dialect === 'balkar' ? 'active' : ''}`}
              onClick={() => onDialectChange('balkar')}
            >
              {t.dialects.balkar}
            </button>
          </div>
        </div>

        <div className="setting-row">
          <span>{t.profile.interfaceLang}</span>
          <div className="filter-pills">
            <button
              className={`filter-pill ${progress.uiLang === 'ru' ? 'active' : ''}`}
              onClick={() => onLangChange('ru')}
            >
              Русский
            </button>
            <button
              className={`filter-pill ${progress.uiLang === 'tr' ? 'active' : ''}`}
              onClick={() => onLangChange('tr')}
            >
              Türkçe
            </button>
            <button
              className={`filter-pill ${progress.uiLang === 'en' ? 'active' : ''}`}
              onClick={() => onLangChange('en')}
            >
              English
            </button>
          </div>
        </div>

        <div className="setting-row">
          <span>{t.profile.dailyGoalLabel}</span>
          <div className="filter-pills">
            {[20, 30, 50].map((g) => (
              <button
                key={g}
                className={`filter-pill ${progress.dailyGoalXp === g ? 'active' : ''}`}
                onClick={() => onGoalChange(g)}
              >
                {g} XP
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FISH AUDIO / APK GUIDE */}
      <section className="settings-card">
        <div className="audio-guide-head">
          <Volume2 size={20} />
          <h2>{t.profile.audioSetupTitle}</h2>
        </div>
        <p className="muted">{t.profile.audioSetupDesc}</p>
        <pre className="code-snippet">
          {`export FISH_API_KEY="your_key"
python3 scripts/generate_audio_fish.py --dialect all
npm run build`}
        </pre>
      </section>

      <div className="profile-actions">
        <button className="btn-ghost" onClick={handleExport}>
          <Download size={16} /> {t.profile.exportBackup}
        </button>
        <button
          className="btn-danger"
          onClick={() => {
            if (window.confirm(t.profile.resetConfirm)) onReset();
          }}
        >
          <Trash2 size={16} /> {t.profile.resetProgress}
        </button>
      </div>
    </div>
  );
};
