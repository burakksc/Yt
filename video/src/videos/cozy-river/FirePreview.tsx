import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";

export const PREV_FRAMES = 240;
const N = PREV_FRAMES;
const TAU = Math.PI * 2;
const IMG = staticFile("cozy-river/Lprev.jpg");
const FX = 555, Y0 = 240, Y1 = 548;

const sn = (f: number, k: number, ph = 0) => Math.sin((TAU * k * f) / N + ph);

export const FirePreview: React.FC = () => {
  const f = useCurrentFrame();
  const rows = Array.from({ length: Math.ceil((Y1 - Y0) / 2) }, (_, i) => Y0 + i * 2);
  const flick = 0.78 + 0.14 * sn(f, 16) + 0.08 * sn(f, 27, 1.3);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1344, height: 768, transform: "scale(2.6667) translate(-120px,-248px)", transformOrigin: "0 0", overflow: "hidden" }}>
        <img src={IMG} style={{ position: "absolute", left: 0, top: 0, width: 1344, height: 768 }} />
        {/* ground / log light */}
        <div style={{ position: "absolute", left: FX - 300, top: 400, width: 600, height: 300, mixBlendMode: "screen", opacity: 0.35 + 0.3 * flick,
          background: "radial-gradient(ellipse at 50% 55%, rgba(255,120,30,0.55), rgba(255,100,20,0.12) 55%, transparent 72%)" }} />
        {/* animated flame: warped strips of the painted flame */}
        <div style={{ position: "absolute", inset: 0,
          WebkitMaskImage: `radial-gradient(ellipse 95px 165px at ${FX}px 395px, #000 55%, transparent 100%)`,
          maskImage: `radial-gradient(ellipse 95px 165px at ${FX}px 395px, #000 55%, transparent 100%)` }}>
          {rows.map((y, i) => {
            const u = (Y1 - y) / (Y1 - Y0);
            const dx = 9 * Math.pow(u, 1.15) * (sn(f, 16, -7 * u) + 0.6 * sn(f, 23, -11 * u + 1) + 0.3 * sn(f, 41, -17 * u));
            const dy = -3.5 * u * sn(f, 12, -4 * u);
            const br = 1 + 0.10 * sn(f, 16, 0.5 - 5 * u) + 0.05 * sn(f, 31, u * 3);
            return (
              <div key={i} style={{ position: "absolute", left: 0, top: y, width: 1344, height: 2.6,
                backgroundImage: `url(${IMG})`, backgroundSize: "1344px 768px", backgroundRepeat: "no-repeat",
                backgroundPosition: `${-dx}px ${-(y + dy)}px`, filter: `brightness(${br})` }} />
            );
          })}
        </div>
        {/* flame core glow */}
        <div style={{ position: "absolute", left: FX - 70, top: 330, width: 140, height: 220, mixBlendMode: "screen", opacity: 0.25 * flick + 0.1,
          background: "radial-gradient(ellipse at 50% 60%, rgba(255,170,60,0.8), transparent 70%)", filter: "blur(6px)" }} />
        {/* embers */}
        {Array.from({ length: 16 }, (_, i) => {
          const ph = (i * 0.137) % 1, c = 1 + (i % 3);
          const t = ((f * c) / N + ph) % 1;
          const x = FX + 18 * Math.sin(TAU * (i * 0.37 + t * 2)) + (i % 5 - 2) * 9;
          const y = 520 - t * 300;
          return <div key={i} style={{ position: "absolute", left: x, top: y, width: 2.4, height: 2.4, borderRadius: 2,
            background: "rgb(255,170,70)", boxShadow: "0 0 5px 1px rgba(255,140,40,0.9)", opacity: Math.sin(Math.PI * t) * 0.9 }} />;
        })}
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 60%, rgba(0,0,0,0.35))" }} />
      </div>
    </AbsoluteFill>
  );
};
