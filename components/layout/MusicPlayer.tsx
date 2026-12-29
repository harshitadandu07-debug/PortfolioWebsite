"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import "./music-player.css";

type Music = { toggle: () => void; playing: boolean };
const MusicContext = createContext<Music>({ toggle: () => {}, playing: false });
export const useMusic = () => useContext(MusicContext);

export default function MusicPlayer({ children }: { children: ReactNode }) {
  const audio = useRef<HTMLAudioElement>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => () => {
    if (hideTimer.current !== null) clearTimeout(hideTimer.current);
  }, []);

  function cancelHide() {
    if (hideTimer.current !== null) clearTimeout(hideTimer.current);
    hideTimer.current = null;
  }

  function pausePlayer() {
    setPlaying(false);
    cancelHide();
    hideTimer.current = setTimeout(() => {
      if (audio.current?.paused) setVisible(false);
      hideTimer.current = null;
    }, 10_000);
  }

  function toggle() {
    const track = audio.current;
    if (!track) return;
    cancelHide();
    setVisible(true);
    setError(false);
    if (!track.paused) {
      track.pause();
    } else {
      track.volume = 0.65;
      void track.play().catch(() => setError(true));
    }
  }

  return (
    <MusicContext.Provider value={{ toggle, playing }}>
      {children}
      <audio
        ref={audio}
        src="/audio/daydreaming.mp3"
        preload="none"
        onPlay={() => { cancelHide(); setPlaying(true); setVisible(true); }}
        onPause={pausePlayer}
        onEnded={pausePlayer}
        onError={() => setError(true)}
      />
      {visible && (
        <aside className="music-mini-player" aria-label="Music player" data-playing={playing}>
          <span className="music-mini-wave" aria-hidden="true">
            <i /><i /><i /><i />
          </span>
          <div className="music-mini-track">
            <span className="music-mini-title">Daydreaming</span>
            <span className="music-mini-artist" title="Young Franco, Franc Moody">{error ? "Tap to retry" : "Young Franco, Franc Moody"}</span>
          </div>
          <button className="music-mini-toggle" type="button" aria-label={playing ? "Pause Daydreaming" : "Resume Daydreaming"} onClick={toggle}>
            {playing ? (
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="7" y="5" width="3.5" height="14" rx="1"/><rect x="13.5" y="5" width="3.5" height="14" rx="1"/></svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5a1 1 0 0 1 1.5-.85l10 6.5a1 1 0 0 1 0 1.7l-10 6.5A1 1 0 0 1 8 18.5Z"/></svg>
            )}
          </button>
        </aside>
      )}
    </MusicContext.Provider>
  );
}
