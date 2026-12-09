import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame } from "remotion";

// Cozy cabin (seed 44): real fire in dark firebox, snow in windows, candle flicker.
// 20 s seamless loop (600 frames @ 30 fps); all motion uses integer cycles per loop.
export const CABIN_LOOP = 600;
const TAU = Math.PI * 2;
const cyc = (f: number, n: number, ph = 0) => Math.sin((TAU * n * f) / CABIN_LOOP + ph);

// firebox (image space 1344x768)
const FX = 590, FY = 480, K = 0.33, CX = 600, CY = 290;

const WINDOWS: [number, number, number, number][] = [
  [14, 200, 430, 232],
  [776, 212, 90, 215],
  [1146, 168, 196, 365],
];

const CANDLES: [number, number, number][] = [
  [268, 515, 1], [298, 505, 1.2], [322, 492, 1], [347, 480, 1.3],
  [468, 465, 1], [492, 460, 1.1], [675, 440, 1], [690, 455, 1.1],
];

const Snow: React.FC<{ f: number; w: number; h: number; seed: number }> = ({ f, w, h, seed }) => {
  const n = Math.round((w * h) / 600);
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const r = Math.abs(Math.sin((i + 1) * 12.9898 + seed * 78.233) * 43758.5453) % 1;
        const r2 = Math.abs(Math.sin((i + 1) * 4.1414 + seed * 3.7) * 9631.17) % 1;
        const sp = 1 + (i % 3);
        const t = ((f * sp) / CABIN_LOOP + r) % 1;
        const x = r2 * w + 6 * Math.sin(TAU * (t * 3 + r));
        const y = t * (h + 20) - 10;
        const s = 1.6 + (i % 3) * 0.7;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: s, height: s, borderRadius: s,
          background: "rgba(235,240,255,0.85)", filter: "blur(0.4px)" }} />;
      })}
    </>
  );
};

export const CozyCabin: React.FC = () => {
  const f = useCurrentFrame();
  const fl = 0.8 + 0.12 * cyc(f, 20) + 0.08 * cyc(f, 33, 1.1);
  const camS = 1.012 + 0.008 * cyc(f, 1), camX = 4 * cyc(f, 1, 1);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1344, height: 768, transform: "scale(1.4286)", transformOrigin: "0 0", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, transform: `scale(${camS}) translateX(${camX}px)`, transformOrigin: "50% 55%" }}>
          <img src={staticFile("cozy-cabin/C44_4k.jpg")} style={{ position: "absolute", width: 1344, height: 768 }} />
          {/* snow only behind the glass panes (mask = glass pixels of the still) */}
          <div style={{ position: "absolute", left: 0, top: 0, width: 1344, height: 768, opacity: 0.95,
            WebkitMaskImage: `url(${staticFile("cozy-cabin/glass_mask.png")})`, maskImage: `url(${staticFile("cozy-cabin/glass_mask.png")})`,
            WebkitMaskSize: "1344px 768px", maskSize: "1344px 768px", filter: "blur(0.3px)" }}>
            {WINDOWS.map(([x, y, w, h], i) => (
              <div key={i} style={{ position: "absolute", left: x, top: y, width: w, height: h, overflow: "hidden" }}>
                <Snow f={f} w={w} h={h} seed={i + 1} />
              </div>
            ))}
          </div>
          {/* room glow from fire */}
          <div style={{ position: "absolute", left: FX - 420, top: 250, width: 840, height: 520, mixBlendMode: "screen", opacity: 0.45 * fl,
            background: "radial-gradient(ellipse at 50% 45%, rgba(255,140,50,0.45), rgba(255,100,20,0.08) 55%, transparent 72%)" }} />
          {/* real fire, clipped to the firebox opening */}
          <div style={{ position: "absolute", left: 518, top: 380, width: 142, height: 126, overflow: "hidden" }}>
            <OffthreadVideo src={staticFile("cozy-lake/fire_loopA.mp4")} muted
              style={{ position: "absolute", left: FX - 518 - CX * K, top: FY - 380 - CY * K, width: 1280 * K, height: 720 * K,
                mixBlendMode: "screen", filter: "contrast(1.25) brightness(1.05)",
                WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 7%, #000 32%, transparent 40%)",
                maskImage: "linear-gradient(to bottom, transparent 0%, #000 7%, #000 32%, transparent 40%)" }} />
            <div style={{ position: "absolute", left: FX - 518 - 55, top: FY - 380 - 14, width: 110, height: 34, borderRadius: "50%", mixBlendMode: "screen", opacity: 0.45 * fl,
              background: "radial-gradient(ellipse, rgba(255,150,40,0.9), rgba(255,90,10,0.3) 50%, transparent 72%)" }} />
          </div>
          {CANDLES.map(([x, y, s], i) => {
            const c = 0.75 + 0.15 * cyc(f, 23 + i * 7, i) + 0.1 * cyc(f, 41 + i * 3, i * 2.1);
            return <div key={i} style={{ position: "absolute", left: x - 22 * s, top: y - 26 * s, width: 44 * s, height: 44 * s, borderRadius: "50%",
              mixBlendMode: "screen", opacity: 0.55 * c,
              background: "radial-gradient(circle, rgba(255,190,100,0.8), rgba(255,140,50,0.15) 45%, transparent 70%)" }} />;
          })}
          {Array.from({ length: 10 }, (_, i) => {
            const c = 1 + (i % 3), t = ((f * c) / CABIN_LOOP + i * 0.137) % 1;
            const x = FX + 14 * Math.sin(TAU * (i * 0.37 + t * 2)) + ((i % 5) - 2) * 7, y = 470 - t * 85;
            return <div key={i} style={{ position: "absolute", left: x, top: y, width: 1.8, height: 1.8, borderRadius: 2, background: "rgb(255,170,70)",
              boxShadow: "0 0 4px 1px rgba(255,140,40,0.9)", opacity: Math.sin(Math.PI * t) * 0.8 }} />;
          })}
          <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 60%, rgba(0,0,0,0.3))" }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
