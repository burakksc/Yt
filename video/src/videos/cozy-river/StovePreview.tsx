import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame } from "remotion";

export const STOVE_FRAMES = 210;
const TAU = Math.PI * 2;
// opening of the stove in the 1344x768 image
const OX = 425, OY = 340, OW = 470, OH = 218;
export const StovePreview: React.FC = () => {
  const f = useCurrentFrame();
  const fl = 0.8 + 0.12 * Math.sin((TAU * 14 * f) / 210) + 0.08 * Math.sin((TAU * 23 * f) / 210 + 1.2);
  const vw = 1520 * (OW / 1520); // video crop 1520 wide -> OW
  const k = OW / 1520;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1344, height: 768, transform: "scale(1.4286)", transformOrigin: "0 0", overflow: "hidden" }}>
        <img src={staticFile("cozy-river/M.jpg")} style={{ position: "absolute", width: 1344, height: 768 }} />
        <div style={{ position: "absolute", left: OX, top: OY, width: OW, height: OH, overflow: "hidden", background: "#120804" }}>
          <OffthreadVideo src={staticFile("cozy-river/stove.mp4")} muted
            style={{ position: "absolute", width: 1920 * k, height: 1080 * k, left: -100 * k, top: -150 * k }} />
        </div>
        {/* light from the fire onto stone, stove frame and wood */}
        <div style={{ position: "absolute", left: 250, top: 330, width: 800, height: 420, mixBlendMode: "screen", opacity: 0.55 * fl,
          background: "radial-gradient(ellipse at 50% 45%, rgba(255,120,30,0.6), rgba(255,90,20,0.12) 55%, transparent 72%)" }} />
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(0,0,0,0.4))" }} />
      </div>
    </AbsoluteFill>
  );
};
