/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";
import Waveform from "../components/Waveform";

const d = (delay: string): CSSProperties => ({ "--d": delay } as CSSProperties);
const pulseD = (delay: string): CSSProperties =>
  ({ "--pulse-d": delay } as CSSProperties);

export default function Home() {
  return (
    <>
      <div className="beams" aria-hidden="true">
        <div className="layer l1" />
        <div className="layer l2" />
        <div className="layer l3" />
        <div className="layer l4" />
      </div>

      <main className="hero">
        {/* LEFT */}
        <div className="copy">
          <div className="eyebrow anim" style={d("0.05s")}>
            AI Board Member | Early Access
          </div>
          <h1>
            <span className="anim" style={{ ...d("0.20s"), display: "block" }}>
              Walk into every
            </span>
            <span className="anim" style={{ ...d("0.35s"), display: "block" }}>
              meeting knowing
            </span>
            <span
              className="anim grad"
              style={{ ...d("0.50s"), display: "block" }}
            >
              nothing was missed
            </span>
          </h1>
          <p className="sub anim" style={d("0.70s")}>
            Make confident, defensible decisions with an AI Board Member that
            prepares you, challenges assumptions, and ensures follow-through —
            grounded in your board materials, expert context, and the public
            record.
          </p>
          <a href="#" className="cta anim" style={d("0.90s")}>
            Request Early Access
          </a>
        </div>

        {/* RIGHT */}
        <div className="stage">
          <div className="card-a">
            <img
              className="frame frame-anim"
              style={d("1.10s")}
              src="/uploads/Card-a-frame.png"
              alt=""
            />
            <img
              className="anim"
              style={d("1.30s")}
              src="/uploads/Card-a-title.png"
              alt="Q3 Board Meeting"
            />

            <Waveform />

            <img
              className="anim"
              style={d("1.65s")}
              src="/uploads/Card-a-row-1.png"
              alt=""
            />
            <img
              className="anim"
              style={d("1.85s")}
              src="/uploads/Card-a-row-2.png"
              alt=""
            />
            <img
              className="anim"
              style={d("2.05s")}
              src="/uploads/Card-a-row-3.png"
              alt=""
            />
          </div>

          <div className="connector">
            <svg viewBox="0 0 195 130" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient
                  id="connGrad"
                  x1="0"
                  y1="0"
                  x2="195"
                  y2="130"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0" stopColor="#FF5450" />
                  <stop offset="0.5" stopColor="#C864F7" />
                  <stop offset="0.765" stopColor="#8B4BFA" />
                  <stop offset="1" stopColor="#4069FE" />
                </linearGradient>
              </defs>
              <path
                className="conn-line"
                style={d("2.20s")}
                d="M 3 8 L 175 8 A 10 10 0 0 1 185 18 L 185 127"
              />
              <path
                className="conn-pulse-glow"
                style={pulseD("3.4s")}
                d="M 3 8 L 175 8 A 10 10 0 0 1 185 18 L 185 127"
              />
              <path
                className="conn-pulse"
                style={pulseD("3.4s")}
                d="M 3 8 L 175 8 A 10 10 0 0 1 185 18 L 185 127"
              />
              <circle
                className="conn-dot"
                style={d("2.20s")}
                cx="3"
                cy="8"
                r="3"
              />
              <circle
                className="conn-dot"
                style={d("3.05s")}
                cx="185"
                cy="127"
                r="3"
              />
            </svg>
          </div>

          <div className="card-b">
            <img
              className="frame frame-anim"
              style={d("2.60s")}
              src="/uploads/Card-b-frame.png"
              alt=""
            />
            <img
              className="anim"
              style={d("2.80s")}
              src="/uploads/Card-b-title.png"
              alt="AI Board Members"
            />
            <img
              className="anim"
              style={d("3.00s")}
              src="/uploads/Card-b-insight.png"
              alt=""
            />
            <img
              className="anim"
              style={d("3.20s")}
              src="/uploads/Card-b-input.png"
              alt="Ask anything…"
            />
          </div>
        </div>
      </main>
    </>
  );
}
