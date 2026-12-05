import React from 'react';
import { BookOpen, Clapperboard, Gamepad2, Search, User } from 'lucide-react';
import { UILang } from '../types';
import { UI_TEXT } from '../i18n';

export type TabKey = 'learn' | 'cinema' | 'dictionary' | 'games' | 'profile';

interface BottomNavProps {
  activeTab: TabKey;
  uiLang: UILang;
  onSelect: (tab: TabKey) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, uiLang, onSelect }) => {
  const t = UI_TEXT[uiLang].tabs;

  const items: { key: TabKey; label: string; icon: React.ReactNode }[] = [
    { key: 'learn', label: t.learn, icon: <BookOpen size={21} /> },
    { key: 'cinema', label: t.cinema, icon: <Clapperboard size={21} /> },
    { key: 'dictionary', label: t.dictionary, icon: <Search size={21} /> },
    { key: 'games', label: t.games, icon: <Gamepad2 size={21} /> },
    { key: 'profile', label: t.profile, icon: <User size={21} /> },
  ];

  return (
    <nav className="bottom-nav" aria-label="Primary navigation">
      {items.map((item) => (
        <button
          key={item.key}
          type="button"
          className={`nav-item ${activeTab === item.key ? 'active' : ''}`}
          onClick={() => onSelect(item.key)}
        >
          <span className="nav-icon">{item.icon}</span>
          <span className="nav-label">{item.label}</span>
        </button>
      ))}
    </nav>
  );
};
