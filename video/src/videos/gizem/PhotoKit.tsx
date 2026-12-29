// Real-photo scenes for the "What If" series: public-domain NASA images with slow camera moves
// and animated vector overlays (so scenes never sit still like a slideshow), plus an on-screen credit chip.
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, fontFamily, W, H } from "./LineKit";
import { Defs } from "./XmasKit";

export const useT = () => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  return { t: f / fps, k: interpolate(f, [0, durationInFrames], [0, 1], clamp) };
};

type Box = { x: number; y: number; w: number; h: number };

/** A photo layer. Without box it covers the frame; with box it sits in that rectangle (e.g. a globe on black). */
export const Photo: React.FC<{
  src: string; zoom?: [number, number]; panX?: [number, number]; panY?: [number, number]; box?: Box;
  pos?: string; opacity?: number; filter?: string; round?: boolean;
}> = ({ src, zoom = [1.04, 1.14], panX = [0, 0], panY = [0, 0], box, pos = "50% 50%", opacity = 1, filter, round }) => {
  const { k } = useT();
  const s = zoom[0] + (zoom[1] - zoom[0]) * k;
  const x = panX[0] + (panX[1] - panX[0]) * k;
  const y = panY[0] + (panY[1] - panY[0]) * k;
  const b = box ?? { x: 0, y: 0, w: W, h: H };
  return (
    <div style={{ position: "absolute", left: b.x, top: b.y, width: b.w, height: b.h, overflow: "hidden", opacity, borderRadius: round ? "50%" : 0 }}>
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos,
        transform: `translate(${x}px, ${y}px) scale(${s})`, filter }} />
    </div>
  );
};

/** Frame for a photo scene: dark base, photo layers, readability gradient, SVG overlay, credit chip. */
export const PhotoScene: React.FC<{ photos: React.ReactNode; credit: string; children?: React.ReactNode; bg?: string; shade?: number }> = ({
  photos, credit, children, bg = "#03060f", shade = 1,
}) => (
  <AbsoluteFill style={{ backgroundColor: bg, overflow: "hidden" }}>
    {photos}
    <AbsoluteFill style={{ opacity: shade, background:
      "linear-gradient(180deg, rgba(3,6,15,0.78) 0%, rgba(3,6,15,0.0) 28%, rgba(3,6,15,0.0) 60%, rgba(3,6,15,0.82) 100%)" }} />
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <Defs />
      {children}
    </svg>
    <div style={{ position: "absolute", left: 34, bottom: 120, padding: "4px 12px", borderRadius: 20, background: "rgba(0,0,0,0.35)",
      color: "rgba(223,230,245,0.75)", fontFamily, fontSize: 17, fontWeight: 600, letterSpacing: 0.3 }}>📷 {credit}</div>
  </AbsoluteFill>
);

/** "REAL PHOTO" badge that pops in. */
export const RealBadge: React.FC<{ t: number; x?: number; y?: number; start?: number }> = ({ t, x = 790, y = 470, start = 0.3 }) => {
  const p = Math.min(1, Math.max(0, (t - start) * 4));
  return (
    <g transform={`translate(${x} ${y}) scale(${p}) rotate(-6)`}>
      <rect x={-150} y={-36} width={300} height={72} rx={14} fill="none" stroke="#ff5c8a" strokeWidth={6} />
      <text x={0} y={14} textAnchor="middle" fontFamily={fontFamily} fontSize={38} fontWeight={900} fill="#ff5c8a" letterSpacing={3}>REAL PHOTO</text>
    </g>
  );
};

/** Rounded label pill. */
export const Pill: React.FC<{ x: number; y: number; text: string; c?: string; s?: number; o?: number; w?: number }> = ({ x, y, text, c = "#ffcc00", s = 50, o = 1, w }) => {
  const width = w ?? text.length * s * 0.62 + 70;
  return (
    <g opacity={o}>
      <rect x={x - width / 2} y={y - s * 0.95} width={width} height={s * 1.6} rx={s * 0.8} fill="#000" opacity={0.55} />
      <text x={x} y={y + s * 0.22} textAnchor="middle" fontFamily={fontFamily} fontSize={s} fontWeight={900} fill={c}>{text}</text>
    </g>
  );
};
