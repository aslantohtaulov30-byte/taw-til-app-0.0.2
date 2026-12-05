import React, { useEffect, useRef, useState } from 'react';
import { Headphones, Pause, Play, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { AUDIO_COURSE_DATA } from '../data/audioCourse';
import { AudioCourseLesson, Dialect, UILang } from '../types';
import { UI_TEXT } from '../i18n';
import { speakKarachayBalkar, speakNarration, stopAllSpeech } from '../utils/audio';

interface AudioCourseViewProps {
  dialect: Dialect;
  uiLang: UILang;
}

export const AudioCourseView: React.FC<AudioCourseViewProps> = ({ dialect, uiLang }) => {
  const t = UI_TEXT[uiLang];
  const [selectedLesson, setSelectedLesson] = useState<AudioCourseLesson>(AUDIO_COURSE_DATA[0]);
  const [segIdx, setSegIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [slow, setSlow] = useState(false);
  const [phase, setPhase] = useState<'idle' | 'narrator' | 'native' | 'repeat'>('idle');
  const cancelRef = useRef(false);

  const segment = selectedLesson.segments[segIdx];

  useEffect(() => {
    return () => {
      cancelRef.current = true;
      stopAllSpeech();
    };
  }, []);

  const runSequence = async (lesson: AudioCourseLesson, startIdx: number, isSlow: boolean) => {
    cancelRef.current = false;
    setPlaying(true);

    for (let i = startIdx; i < lesson.segments.length; i++) {
      if (cancelRef.current) break;
      setSegIdx(i);
      const seg = lesson.segments[i];
      const phrase = dialect === 'karachay' ? seg.karachay : seg.balkar;

      setPhase('narrator');
      await speakNarration(seg.prompt[uiLang], uiLang, isSlow ? 0.85 : 1.0);
      if (cancelRef.current) break;

      setPhase('native');
      await speakKarachayBalkar(seg.id, phrase, dialect, isSlow);
      if (cancelRef.current) break;

      setPhase('repeat');
      await new Promise((r) => setTimeout(r, seg.pauseSec * 1000));
    }

    if (!cancelRef.current) {
      setPlaying(false);
      setPhase('idle');
    }
  };

  const handleTogglePlay = () => {
    if (playing) {
      cancelRef.current = true;
      stopAllSpeech();
      setPlaying(false);
      setPhase('idle');
    } else {
      runSequence(selectedLesson, segIdx, slow);
    }
  };

  const handleSelectLesson = (lesson: AudioCourseLesson) => {
    cancelRef.current = true;
    stopAllSpeech();
    setPlaying(false);
    setPhase('idle');
    setSelectedLesson(lesson);
    setSegIdx(0);
  };

  const phraseText = dialect === 'karachay' ? segment.karachay : segment.balkar;
  const translitText = dialect === 'karachay' ? segment.translitK : segment.translitB;

  return (
    <div className="page-stack">
      <div>
        <h1 className="page-title">{t.audio.title}</h1>
        <p className="page-subtitle">{t.audio.subtitle}</p>
      </div>

      {/* ACTIVE PLAYER */}
      <section className="audio-player-card">
        <div className="audio-player-top">
          <span className="tag-pill gold">{selectedLesson.level} · {selectedLesson.durationLabel}</span>
          <span className="muted">
            {segIdx + 1} / {selectedLesson.segments.length}
          </span>
        </div>

        <h2 className="audio-lesson-title">{selectedLesson.title[uiLang]}</h2>

        <div className="audio-segment-stage">
          <div className="audio-phase-pill">
            {phase === 'narrator' && t.audio.narratorPrompt}
            {phase === 'native' && (dialect === 'karachay' ? 'Къарачай' : 'Малкъар')}
            {phase === 'repeat' && t.audio.repeatAfter}
            {phase === 'idle' && segment.prompt[uiLang]}
          </div>

          <div className="target-word">{phraseText}</div>
          <div className="target-translit">{translitText}</div>
          <div className="audio-meaning">{segment.meaning[uiLang]}</div>
        </div>

        <div className="audio-controls-bar">
          <button
            type="button"
            className="btn-ghost"
            disabled={segIdx === 0}
            onClick={() => {
              cancelRef.current = true;
              stopAllSpeech();
              setPlaying(false);
              setPhase('idle');
              setSegIdx((i) => Math.max(0, i - 1));
            }}
          >
            <SkipBack size={18} />
          </button>

          <button type="button" className="btn-primary big-play" onClick={handleTogglePlay}>
            {playing ? <Pause size={20} /> : <Play size={20} />}
            {playing ? t.audio.pause : t.audio.playLesson}
          </button>

          <button
            type="button"
            className="btn-ghost"
            disabled={segIdx + 1 >= selectedLesson.segments.length}
            onClick={() => {
              cancelRef.current = true;
              stopAllSpeech();
              setPlaying(false);
              setPhase('idle');
              setSegIdx((i) => Math.min(selectedLesson.segments.length - 1, i + 1));
            }}
          >
            <SkipForward size={18} />
          </button>
        </div>

        <div className="audio-btn-row center">
          <button
            type="button"
            className="btn-audio"
            onClick={() => speakKarachayBalkar(segment.id, phraseText, dialect, slow)}
          >
            <Volume2 size={16} /> {t.lesson.tapToListen}
          </button>
          <button
            type="button"
            className={`btn-audio slow ${slow ? 'active-speed' : ''}`}
            onClick={() => setSlow((s) => !s)}
          >
            {t.audio.speed}: {slow ? '0.75×' : '1.0×'}
          </button>
        </div>

        <p className="muted center small-note">{t.audio.offlineAudioInfo}</p>
      </section>

      {/* LESSON LIST */}
      <div className="audio-lessons-list">
        {AUDIO_COURSE_DATA.map((l) => {
          const active = l.id === selectedLesson.id;
          return (
            <button
              key={l.id}
              type="button"
              className={`lesson-node ${active ? 'active-audio' : ''}`}
              onClick={() => handleSelectLesson(l)}
            >
              <div className="lesson-node-left">
                <span className="lesson-circle">
                  <Headphones size={16} />
                </span>
                <div>
                  <div className="lesson-node-title">{l.title[uiLang]}</div>
                  <div className="lesson-node-sub">{l.subtitle[uiLang]}</div>
                </div>
              </div>
              <span className="tag-pill">{l.durationLabel}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
