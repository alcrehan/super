"use client";

import { useEffect, useRef, useState } from "react";

const H = 32;
const BAR_W = 1.5;
const GAP = 2;
const STEP = BAR_W + GAP; // 3.5 CSS px per bar
const CYCLE_MS = 45000;

/** Deterministic pseudo-random — stable across rebuilds. */
const hash = (i: number) => {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

type Bar = { x: number; y: number; h: number };

function buildBars(width: number): Bar[] {
  const total = Math.floor((width + GAP) / STEP);
  const bars: Bar[] = new Array(total);
  for (let i = 0; i < total; i++) {
    const r = hash(i);
    const tall = hash(i + 100) > 0.85;
    const h = tall ? 0.85 + 0.15 * hash(i + 200) : 0.18 + 0.55 * Math.pow(r, 0.9);
    const barH = Math.max(2, h * H);
    bars[i] = {
      x: i * STEP,
      y: (H - barH) / 2,
      h: barH,
    };
  }
  return bars;
}

/** HH:MM:SS */
function fmt(secs: number) {
  const hh = String(Math.floor(secs / 3600)).padStart(2, "0");
  const mm = String(Math.floor((secs % 3600) / 60)).padStart(2, "0");
  const ss = String(secs % 60).padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
}

export default function Waveform() {
  const svgRef = useRef<SVGSVGElement>(null);
  const barRefs = useRef<(SVGRectElement | null)[]>([]);
  const [bars, setBars] = useState<Bar[]>([]);
  const [viewW, setViewW] = useState(0);
  const [time, setTime] = useState(28 * 60 + 30); // 00:28:30

  // Build / rebuild on container resize.
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const measure = () => {
      const w = Math.max(40, Math.floor(svg.clientWidth));
      setViewW(w);
      setBars(buildBars(w));
    };

    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(svg);
    return () => ro.disconnect();
  }, []);

  // Playhead sweep — left → right, 45s, then wraps and clears.
  useEffect(() => {
    if (bars.length === 0) return;

    const start = performance.now();
    let lastPlayed = -1;
    let raf = 0;

    const tick = (now: number) => {
      const t = ((now - start) % CYCLE_MS) / CYCLE_MS;
      const played = Math.floor(t * bars.length);
      if (played !== lastPlayed) {
        if (played > lastPlayed && lastPlayed >= 0) {
          for (let i = lastPlayed; i < played; i++) {
            barRefs.current[i]?.classList.add("is-played");
          }
        } else {
          // wrap-around — clear all, re-mark up to played.
          for (let i = 0; i < bars.length; i++) {
            const el = barRefs.current[i];
            if (!el) continue;
            if (i < played) el.classList.add("is-played");
            else el.classList.remove("is-played");
          }
        }
        lastPlayed = played;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [bars]);

  // Timer — ticks every second.
  useEffect(() => {
    const id = setInterval(() => setTime((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="waveform anim" style={{ "--d": "1.45s" } as React.CSSProperties}>
      <svg
        ref={svgRef}
        className="waveform__bars"
        viewBox={`0 0 ${viewW || 100} ${H}`}
        preserveAspectRatio="xMinYMid meet"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
      >
        {bars.map((b, i) => (
          <rect
            key={i}
            ref={(el) => {
              barRefs.current[i] = el;
            }}
            className="wf-bar"
            x={b.x.toFixed(2)}
            y={b.y.toFixed(2)}
            width={BAR_W}
            height={b.h.toFixed(2)}
            rx={0.6}
          />
        ))}
      </svg>
      <span className="waveform__time">{fmt(time)}</span>
      <div className="waveform__mic" aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="9" y="3" width="6" height="12" rx="3" />
          <path d="M5 11a7 7 0 0 0 14 0" />
          <line x1="12" y1="18" x2="12" y2="22" />
        </svg>
      </div>
    </div>
  );
}
