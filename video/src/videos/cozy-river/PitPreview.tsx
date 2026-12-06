import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame } from "remotion";

export const PIT_FRAMES = 300;
const TAU = Math.PI * 2;
const FX = 700, FY = 480, K = 0.5;
const CX = 570; // flame core centre x in the 1280x720 clip, base y 680
export const PitPreview: React.FC = () => {
  const f = useCurrentFrame();
  const fl = 0.8 + 0.12 * Math.sin((TAU * 10 * f) / 300) + 0.08 * Math.sin((TAU * 17 * f) / 300 + 1.1);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1344, height: 768, transform: "scale(1.4286)", transformOrigin: "0 0", overflow: "hidden" }}>
        <img src={staticFile("cozy-river/N.jpg")} style={{ position: "absolute", width: 1344, height: 768 }} />
        {/* light on rim stones and ground */}
        <div style={{ position: "absolute", left: FX - 330, top: 330, width: 660, height: 330, mixBlendMode: "screen", opacity: 0.6 * fl,
          background: "radial-gradient(ellipse at 50% 45%, rgba(255,130,40,0.55), rgba(255,100,20,0.1) 55%, transparent 72%)" }} />
        <OffthreadVideo src={staticFile("cozy-lake/fire_loopA.mp4")} muted
          style={{ position: "absolute", left: FX - CX * K, top: FY - 680 * K, width: 1280 * K, height: 720 * K, mixBlendMode: "screen",
            filter: "contrast(1.4) brightness(0.95)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 16%, #000 70%, transparent 90%)",
            maskImage: "linear-gradient(to bottom, transparent 0%, #000 16%, #000 70%, transparent 90%)" }} />
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 58%, rgba(0,0,0,0.35))" }} />
      </div>
    </AbsoluteFill>
  );
};
