// Mix style (2026-12-09, user picked demo 3 + demo 4): real stock footage scenes (Mixkit free license)
// mixed with fully animated flat-gradient vector scenes. Shared helpers.
import React from "react";
import { AbsoluteFill, interpolate, OffthreadVideo, random, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, H, W } from "./LineKit";

/** Darkens top (title) and bottom (captions) so text stays readable on any footage. */
export const Readability: React.FC<{ strength?: number }> = ({ strength = 1 }) => (
  <AbsoluteFill style={{ opacity: strength, background:
    "linear-gradient(180deg, rgba(5,10,24,0.65) 0%, rgba(5,10,24,0.0) 30%, rgba(5,10,24,0.0) 62%, rgba(5,10,24,0.75) 100%)" }} />
);

/** Full-frame stock clip: cover-cropped to 9:16, slow push or pan, optional colour tint. */
export const Stock: React.FC<{
  src: string; from?: number; zoom?: [number, number]; panX?: [number, number]; tint?: string; rate?: number; children?: React.ReactNode;
}> = ({ src, from = 0, zoom = [1.0, 1.1], panX = [0, 0], tint, rate = 1, children }) => {
  const f = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const k = interpolate(f, [0, durationInFrames], [0, 1], clamp);
  const s = zoom[0] + (zoom[1] - zoom[0]) * k;
  const x = panX[0] + (panX[1] - panX[0]) * k;
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#050b18" }}>
      <OffthreadVideo src={staticFile(src)} muted startFrom={Math.round(from * fps)} playbackRate={rate}
        style={{ width: W, height: H, objectFit: "cover", transform: `translateX(${x}px) scale(${s})` }} />
      {tint && <AbsoluteFill style={{ background: tint }} />}
      {children}
      <Readability />
    </AbsoluteFill>
  );
};

/** Real falling snow: a snow-on-black stock clip composited with screen blend. */
export const RealSnow: React.FC<{ opacity?: number; from?: number; scale?: number }> = ({ opacity = 0.8, from = 0, scale = 1.2 }) => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ mixBlendMode: "screen", opacity, pointerEvents: "none" }}>
      <OffthreadVideo src={staticFile("gizem/stock/mk_27377.mp4")} muted startFrom={Math.round(from * fps)}
        style={{ width: W, height: H, objectFit: "cover", transform: `scale(${scale})` }} />
    </AbsoluteFill>
  );
};

/** Light procedural snow (vector). */
export const Snow: React.FC<{ n?: number; speed?: number; wind?: number }> = ({ n = 70, speed = 80, wind = 20 }) => {
  const t = useCurrentFrame() / 30;
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      {new Array(n).fill(0).map((_, i) => {
        const s = 0.5 + random(`q${i}`);
        const x = (((random(`x${i}`) * W + t * wind * s + Math.sin(t * 1.2 + i) * 16) % W) + W) % W;
        const y = (random(`y${i}`) * H + t * speed * s) % H;
        return <circle key={i} cx={x} cy={y} r={2 + s * 3} fill="white" opacity={0.3 + 0.4 * random(`o${i}`)} />;
      })}
    </svg>
  );
};

/** Pulsing location marker (for "spotted here" moments on footage). */
export const Marker: React.FC<{ x: number; y: number; start?: number; color?: string }> = ({ x, y, start = 0.5, color = "#ffcc00" }) => {
  const t = useCurrentFrame() / 30 - start;
  if (t < 0) return null;
  const p = (t % 1.4) / 1.4;
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <circle cx={x} cy={y} r={30 + 110 * p} fill="none" stroke={color} strokeWidth={6} opacity={1 - p} />
      <circle cx={x} cy={y} r={22} fill={color} opacity={Math.min(1, t * 3)} style={{ filter: `drop-shadow(0 0 12px ${color})` }} />
    </svg>
  );
};
