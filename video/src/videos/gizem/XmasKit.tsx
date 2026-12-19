// Shared vector helpers for the Christmas Shorts (Sélestat tree, Nuremberg Christkind).
import React from "react";
import { interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, fontFamily, H, W } from "./LineKit";
import { Readability } from "./MixKit";

export const useK = () => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  return { t: f / fps, k: interpolate(f, [0, durationInFrames], [0, 1], clamp) };
};
export const ease = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
export const GOLD = "#ffcc00", RED = "#e23b3b", PINE = "#2f8a55", PINE_D = "#1f5e3a";

export const Defs: React.FC = () => (
  <defs>
    <linearGradient id="xnight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1033" /><stop offset="1" stopColor="#2b2260" /></linearGradient>
    <linearGradient id="xwarm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a1a3d" /><stop offset="1" stopColor="#7a3a3a" /></linearGradient>
    <linearGradient id="xsnow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4f8ff" /><stop offset="1" stopColor="#cfdcf2" /></linearGradient>
    <linearGradient id="xparch" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6e6c4" /><stop offset="1" stopColor="#dcc394" /></linearGradient>
    <linearGradient id="xgold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff1a8" /><stop offset="0.5" stopColor="#ffcc33" /><stop offset="1" stopColor="#c98a12" /></linearGradient>
    <linearGradient id="xstone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a6a72" /><stop offset="1" stopColor="#4a3e48" /></linearGradient>
    <linearGradient id="xglobe" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2f7fc4" /><stop offset="1" stopColor="#163f78" /></linearGradient>
    <radialGradient id="xglow"><stop offset="0" stopColor="#ffd98a" stopOpacity="0.55" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient>
    <radialGradient id="xspot"><stop offset="0" stopColor="#fff4c9" stopOpacity="0.5" /><stop offset="1" stopColor="#fff4c9" stopOpacity="0" /></radialGradient>
  </defs>
);

export const Scene: React.FC<{ children: React.ReactNode; push?: number }> = ({ children, push = 0.05 }) => {
  const { k } = useK();
  const c = 1 + push * k;
  return (
    <>
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <Defs />
        <g transform={`translate(540 960) scale(${c}) translate(-540 -960)`}>{children}</g>
      </svg>
      <Readability />
    </>
  );
};

export const Txt: React.FC<{ x: number; y: number; s: number; c?: string; o?: number; children: React.ReactNode; w?: number; serif?: boolean }> = ({ x, y, s, c = "#fff", o = 1, children, w = 900, serif }) => (
  <text x={x} y={y} fontFamily={serif ? "Georgia, serif" : fontFamily} fontSize={s} fontWeight={w} fill={c} opacity={o} textAnchor="middle" fontStyle={serif ? "italic" : undefined}>{children}</text>
);

export const Stars: React.FC<{ t: number; n?: number }> = ({ t, n = 40 }) => (
  <>{new Array(n).fill(0).map((_, i) => (
    <circle key={i} cx={random(`xs${i}`) * W} cy={random(`xy${i}`) * 1100} r={1.3 + random(`xr${i}`) * 1.7} fill="white"
      opacity={0.2 + 0.5 * Math.abs(Math.sin(t * (0.6 + random(`xt${i}`)) + i))} />
  ))}</>
);

export const Snow: React.FC<{ t: number; n?: number; o?: number }> = ({ t, n = 60, o = 0.9 }) => (
  <>{new Array(n).fill(0).map((_, i) => {
    const sp = 40 + random(`fs${i}`) * 70;
    const y = ((random(`fy${i}`) * 1920 + t * sp) % 1920);
    const x = random(`fx${i}`) * W + Math.sin(t * 0.8 + i) * 20;
    return <circle key={i} cx={x} cy={y} r={2 + random(`fr${i}`) * 4} fill="#fff" opacity={o * (0.5 + random(`fo${i}`) * 0.5)} />;
  })}</>
);

/** Fir tree: base center (x,y), height h. */
export const Fir: React.FC<{ x: number; y: number; h: number; fill?: string; snow?: boolean }> = ({ x, y, h, fill = PINE, snow }) => {
  const w = h * 0.62;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-h * 0.04} y={-h * 0.1} width={h * 0.08} height={h * 0.1} fill="#5a3a24" />
      {[0, 1, 2].map((i) => {
        const top = -h + i * h * 0.26, bot = -h * 0.1 - (2 - i) * h * 0.2, ww = w * (0.55 + i * 0.22);
        return (
          <g key={i}>
            <path d={`M 0 ${top} L ${ww / 2} ${bot} L ${-ww / 2} ${bot} Z`} fill={fill} />
            {snow && <path d={`M 0 ${top} L ${ww * 0.18} ${top + (bot - top) * 0.36} L ${-ww * 0.18} ${top + (bot - top) * 0.36} Z`} fill="#fff" opacity={0.9} />}
          </g>
        );
      })}
    </g>
  );
};

/** Half-timbered Alsace house. */
export const House: React.FC<{ x: number; y: number; s?: number; c?: string; lit?: number }> = ({ x, y, s = 1, c = "#f3d6a8", lit = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-80} y={-170} width={160} height={170} fill={c} />
    <path d="M -95 -170 L 0 -280 L 95 -170 Z" fill="#a8432f" />
    <path d="M -80 -120 L 80 -120 M -80 -60 L 80 -60 M -40 -170 L -40 0 M 40 -170 L 40 0 M -80 -170 L -40 -120 M 80 -170 L 40 -120" stroke="#5a3a24" strokeWidth={8} />
    {[-60, 60].map((wx) => <rect key={wx} x={wx - 14} y={-108} width={28} height={36} fill="#ffd27a" opacity={0.5 + 0.5 * lit} />)}
    <rect x={-16} y={-50} width={32} height={50} fill="#5a3a24" />
  </g>
);
