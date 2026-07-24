"use client";

import { useEffect, useRef, useState } from "react";
import { SLIDES } from "../slides";

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="size-[18px]" aria-hidden>
      <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.8" />
      <path
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        d="M12 2.5v2M12 19.5v2M21.5 12h-2M4.5 12h-2M18.4 5.6l-1.4 1.4M7 17l-1.4 1.4M18.4 18.4L17 17M7 7 5.6 5.6"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="size-[18px]" aria-hidden>
      <path
        fill="currentColor"
        d="M20.4 14.7A8.5 8.5 0 1 1 9.3 3.6a7 7 0 0 0 11.1 11.1Z"
      />
    </svg>
  );
}

export default function Deck() {
  const total = SLIDES.length;
  const [index, setIndex] = useState(0);
  // Seeded false to match the server render; the theme-init script in layout.tsx
  // may have already added "dark" to <html> by the time we hydrate on the client,
  // so reading it here in the initializer would produce a client/server mismatch.
  const [dark, setDark] = useState(false);
  const touchStart = useRef<{ x: number; y: number; skip: boolean } | null>(null);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const clamp = (i: number) => Math.min(Math.max(i, 0), total - 1);

  const toggleTheme = () => {
    setDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      try {
        localStorage.setItem("theme", next ? "dark" : "light");
      } catch {}
      return next;
    });
  };

  // Deep-linking: read #N on load and on manual hash edits.
  useEffect(() => {
    const fromHash = () => {
      const n = parseInt(window.location.hash.slice(1), 10);
      if (!Number.isNaN(n)) setIndex(clamp(n - 1));
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [total]);

  useEffect(() => {
    history.replaceState(null, "", `#${index + 1}`);
  }, [index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowRight", "ArrowDown", " ", "PageDown", "Enter"].includes(e.key)) {
        e.preventDefault();
        setIndex((i) => clamp(i + 1));
      } else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(e.key)) {
        e.preventDefault();
        setIndex((i) => clamp(i - 1));
      } else if (e.key === "Home") {
        setIndex(0);
      } else if (e.key === "End") {
        setIndex(total - 1);
      } else if (e.key === "f" || e.key === "F") {
        if (document.fullscreenElement) document.exitFullscreen();
        else document.documentElement.requestFullscreen();
      } else if (e.key === "d" || e.key === "D") {
        toggleTheme();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [total]);

  return (
    <div
      className="fixed inset-0 overflow-hidden bg-background text-body"
      onTouchStart={(e) => {
        touchStart.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
          // Don't turn horizontal scrolling inside tables into slide navigation.
          skip: !!(e.target as HTMLElement).closest("[data-hscroll]"),
        };
      }}
      onTouchEnd={(e) => {
        const start = touchStart.current;
        touchStart.current = null;
        if (!start || start.skip) return;
        const dx = e.changedTouches[0].clientX - start.x;
        const dy = e.changedTouches[0].clientY - start.y;
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5)
          setIndex((i) => clamp(i + (dx < 0 ? 1 : -1)));
      }}
    >
      {/* ambient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-[var(--blob-1)] blur-3xl" />
        <div className="absolute -bottom-48 -right-40 h-[38rem] w-[38rem] rounded-full bg-[var(--blob-2)] blur-3xl" />
        <div className="absolute right-1/4 top-1/3 h-72 w-72 rounded-full bg-[var(--blob-3)] blur-3xl" />
      </div>

      <div key={index} className="slide-enter absolute inset-0">
        {SLIDES[index]}
      </div>

      {/* chrome */}
      <div className="absolute bottom-4 left-6 hidden text-xs text-faint md:block">
        ← → navigate · D theme · F fullscreen
      </div>
      <div className="absolute bottom-3 right-4 flex items-center gap-2 md:bottom-4 md:right-6 md:gap-3">
        <button
          suppressHydrationWarning
          aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          onClick={(e) => {
            e.currentTarget.blur();
            toggleTheme();
          }}
          className="nav-btn flex size-9 items-center justify-center rounded-full text-body"
        >
          {dark ? <SunIcon /> : <MoonIcon />}
        </button>
        <button
          aria-label="Previous slide"
          onClick={(e) => {
            e.currentTarget.blur();
            setIndex((i) => clamp(i - 1));
          }}
          className="nav-btn flex size-9 items-center justify-center rounded-full text-lg text-body"
        >
          ‹
        </button>
        <span className="text-sm tabular-nums text-faint">
          {index + 1} / {total}
        </span>
        <button
          aria-label="Next slide"
          onClick={(e) => {
            e.currentTarget.blur();
            setIndex((i) => clamp(i + 1));
          }}
          className="nav-btn flex size-9 items-center justify-center rounded-full text-lg text-body"
        >
          ›
        </button>
      </div>
      <div
        className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-cyan-400 via-indigo-400 to-fuchsia-500 transition-[width] duration-300"
        style={{ width: `${((index + 1) / total) * 100}%` }}
      />
    </div>
  );
}
