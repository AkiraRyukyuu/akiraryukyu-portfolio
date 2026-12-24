"use client";
import { useCallback, useEffect, useRef, useState } from "react";

const KEY = "ryukyuu-soundtrack";
const TARGET = 0.4;
const FADE_MS = 1500;

// Floating soundtrack toggle. Starts paused (browsers block autoplay); plays on click.
export default function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const fadeRef = useRef(0);
  const wantRef = useRef(false); // user intent: should music be playing
  const hiddenPauseRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [hint, setHint] = useState(false);

  const fadeTo = useCallback((to: number, ms: number, done?: () => void) => {
    const a = audioRef.current;
    if (!a) return;
    cancelAnimationFrame(fadeRef.current);
    const from = a.volume;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dur = reduce ? Math.min(ms, 300) : ms;
    const start = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      a.volume = Math.max(0, Math.min(1, from + (to - from) * e));
      if (p < 1) fadeRef.current = requestAnimationFrame(step);
      else done?.();
    };
    fadeRef.current = requestAnimationFrame(step);
  }, []);

  const play = useCallback(async () => {
    const a = audioRef.current;
    if (!a) return false;
    try {
      if (a.paused) {
        a.volume = 0;
        await a.play();
      }
      fadeTo(TARGET, FADE_MS);
      setPlaying(true);
      return true;
    } catch {
      setPlaying(false);
      return false;
    }
  }, [fadeTo]);

  const pause = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    fadeTo(0, FADE_MS, () => {
      if (!wantRef.current || hiddenPauseRef.current) a.pause();
    });
    setPlaying(false);
  }, [fadeTo]);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch {}
    // Never autoplay: if the visitor had it on last time, just invite them to play.
    if (saved !== "off") {
      const t = window.setTimeout(() => setHint(true), 1400);
      const t2 = window.setTimeout(() => setHint(false), 9000);
      return () => {
        window.clearTimeout(t);
        window.clearTimeout(t2);
      };
    }
  }, []);

  useEffect(() => {
    const onVis = () => {
      const a = audioRef.current;
      if (!a) return;
      if (document.hidden) {
        if (wantRef.current && !a.paused) {
          hiddenPauseRef.current = true;
          cancelAnimationFrame(fadeRef.current);
          a.pause();
          setPlaying(false);
        }
      } else if (hiddenPauseRef.current) {
        hiddenPauseRef.current = false;
        if (wantRef.current) play();
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      cancelAnimationFrame(fadeRef.current);
    };
  }, [play]);

  const toggle = async () => {
    setHint(false);
    if (wantRef.current) {
      wantRef.current = false;
      pause();
      try {
        localStorage.setItem(KEY, "off");
      } catch {}
    } else {
      wantRef.current = true;
      const ok = await play();
      if (!ok) wantRef.current = false;
      try {
        localStorage.setItem(KEY, ok ? "on" : "off");
      } catch {}
    }
  };

  return (
    <div className="music-toggle fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      <audio ref={audioRef} src="/audio/soundtrack.mp3" loop preload="none" />
      <span
        aria-hidden
        className={`music-hint absolute bottom-full right-0 mb-2.5 pointer-events-none whitespace-nowrap rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/75 backdrop-blur-md transition-all duration-500 ${
          hint && !playing ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
        }`}
      >
        Play soundtrack
      </span>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause soundtrack" : "Play soundtrack"}
        aria-pressed={playing}
        title={playing ? "Pause soundtrack" : "Play soundtrack"}
        className={`music-btn group relative flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-md transition ${
          playing ? "border-[#ff7ab8]/40" : "border-white/10 hover:border-white/25"
        }`}
      >
        {playing && <span className="music-pulse" aria-hidden />}
        {playing ? (
          <span className="eq" aria-hidden>
            <i />
            <i />
            <i />
            <i />
          </span>
        ) : (
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] text-white/80 transition group-hover:text-white" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M9 18V6l10-2v12" />
            <circle cx="6.5" cy="18" r="2.5" />
            <circle cx="16.5" cy="16" r="2.5" />
          </svg>
        )}
      </button>
    </div>
  );
}
