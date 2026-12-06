import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame } from "remotion";

// Scene N: lake-shore stone fire pit, real bonfire footage (20 s seamless loop = 600 frames @ 30 fps)
export const PIT_LOOP = 600;
const TAU = Math.PI * 2;
const FX = 700, FY = 480, K = 0.5, CX = 570;
const cyc = (f: number, n: number, ph = 0) => Math.sin((TAU * n * f) / PIT_LOOP + ph);

export const CozyRiverN: React.FC = () => {
  const f = useCurrentFrame();
  const fl = 0.8 + 0.12 * cyc(f, 20) + 0.08 * cyc(f, 34, 1.1);
  const camS = 1.012 + 0.01 * cyc(f, 1), camX = 5 * cyc(f, 1, 1);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1344, height: 768, transform: "scale(1.4286)", transformOrigin: "0 0", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${camS}) translateX(${camX}px)`, transformOrigin: "50% 60%" }}>
        <img src={staticFile("cozy-river/N4k.jpg")} style={{ position: "absolute", width: 1344, height: 768 }} />
        <div style={{ position: "absolute", left: FX - 330, top: 330, width: 660, height: 330, mixBlendMode: "screen", opacity: 0.6 * fl,
          background: "radial-gradient(ellipse at 50% 45%, rgba(255,130,40,0.55), rgba(255,100,20,0.1) 55%, transparent 72%)" }} />
        <OffthreadVideo src={staticFile("cozy-lake/fire_loopA.mp4")} muted
          style={{ position: "absolute", left: FX - CX * K, top: FY - 680 * K, width: 1280 * K, height: 720 * K, mixBlendMode: "screen",
            filter: "contrast(1.4) brightness(0.95)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 16%, #000 70%, transparent 90%)",
            maskImage: "linear-gradient(to bottom, transparent 0%, #000 16%, #000 70%, transparent 90%)" }} />
        {Array.from({ length: 12 }, (_, i) => {
          const c = 1 + (i % 3), t = ((f * c) / PIT_LOOP + i * 0.137) % 1;
          const x = FX + 16 * Math.sin(TAU * (i * 0.37 + t * 2)) + (i % 5 - 2) * 8, y = 470 - t * 230;
          return <div key={i} style={{ position: "absolute", left: x, top: y, width: 2.2, height: 2.2, borderRadius: 2, background: "rgb(255,170,70)",
            boxShadow: "0 0 5px 1px rgba(255,140,40,0.9)", opacity: Math.sin(Math.PI * t) * 0.85 }} />;
        })}
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 58%, rgba(0,0,0,0.35))" }} />
      </div>
      </div>
    </AbsoluteFill>
  );
};
