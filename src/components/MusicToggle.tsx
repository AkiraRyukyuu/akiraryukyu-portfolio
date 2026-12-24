"use client";
import { useCallback, useEffect, useRef, useState } from "react";

const KEY = "ryukyuu-soundtrack";
const TARGET = 0.4;
const FADE_MS = 1500;

type HintKind = "none" | "sound-on" | "tap";

// Floating soundtrack toggle.
// Auto-starts with a fade-in where the browser allows autoplay; otherwise starts on the first
// user gesture anywhere on the page. If the visitor turned sound off, it stays off on later visits.
export default function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const fadeRef = useRef(0);
  const wantRef = useRef(false); // should music be playing (intent)
  const hiddenPauseRef = useRef(false);
  const interactedRef = useRef(false); // user clicked the toggle at least once
  const hintTimers = useRef<number[]>([]);
  const [playing, setPlaying] = useState(false);
  const [hint, setHint] = useState<HintKind>("none");

  const showHint = useCallback((kind: HintKind, delay = 0, hideAfter = 5000) => {
    hintTimers.current.forEach((t) => window.clearTimeout(t));
    hintTimers.current = [];
    hintTimers.current.push(window.setTimeout(() => setHint(kind), delay));
    if (hideAfter > 0) hintTimers.current.push(window.setTimeout(() => setHint("none"), delay + hideAfter));
  }, []);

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

  // Auto-start on load (unless the visitor turned sound off before)
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch {}
    if (saved === "off") return;

    let cancelled = false;
    const events = ["pointerdown", "touchstart", "keydown"] as const;
    const cleanup = () => events.forEach((e) => window.removeEventListener(e, onGesture, true));
    const onGesture = (ev: Event) => {
      const target = ev.target as Element | null;
      // The toggle handles its own clicks.
      if (target && target.closest && target.closest(".music-toggle")) return;
      if (ev.type === "keydown") {
        const k = (ev as KeyboardEvent).key;
        if (k === "Shift" || k === "Control" || k === "Alt" || k === "Meta" || k === "Tab") return;
      }
      cleanup();
      if (cancelled || interactedRef.current || wantRef.current) return;
      wantRef.current = true;
      play().then((ok) => {
        if (!ok) wantRef.current = false;
        else showHint("sound-on", 0, 3500);
      });
    };

    wantRef.current = true;
    play().then((ok) => {
      if (cancelled) return;
      if (ok) {
        showHint("sound-on", 600, 4000);
      } else {
        wantRef.current = false;
        events.forEach((e) => window.addEventListener(e, onGesture, { capture: true, passive: true }));
        showHint("tap", 1400, 8000);
      }
    });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [play, showHint]);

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
      hintTimers.current.forEach((t) => window.clearTimeout(t));
    };
  }, [play]);

  const toggle = async () => {
    interactedRef.current = true;
    setHint("none");
    if (wantRef.current && playing) {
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
      if (ok) showHint("sound-on", 0, 3000);
    }
  };

  const hintText = hint === "sound-on" ? "Sound on" : "Tap anywhere for sound";

  return (
    <div className="music-toggle fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      <audio ref={audioRef} src="/audio/soundtrack.mp3" loop preload="auto" />
      <span
        aria-hidden
        className={"music-hint absolute bottom-full right-0 mb-2.5 pointer-events-none inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/75 backdrop-blur-md transition-all duration-500 " + (
          hint !== "none" ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
        )}
      >
        {hint === "sound-on" && <span className="h-1.5 w-1.5 rounded-full bg-[#5ef2c4] shadow-[0_0_8px_2px_rgba(94,242,196,.5)]" />}
        {hintText}
      </span>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Turn sound off" : "Turn sound on"}
        aria-pressed={playing}
        title={playing ? "Turn sound off" : "Turn sound on"}
        className={"music-btn group relative flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-md transition " + (
          playing ? "border-[#ff7ab8]/40" : "border-white/10 hover:border-white/25"
        )}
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
