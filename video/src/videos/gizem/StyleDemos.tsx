// Style demos (2026-12-09): the Baychimo hook scene in three motion styles, same title/caption/voice.
//  1) StyleDemoParallax — 2.5D depth parallax video (scripts/media/parallax25d.py)
//  3) StyleDemoVector  — fully animated flat-gradient vector scene (code-drawn)
//  4) StyleDemoStock   — real stock footage (Mixkit free license)
import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, interpolate, OffthreadVideo, random, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { WordCaptions } from "../../components/WordCaptions";
import { ACCENT, clamp, fontFamily, H, W } from "./LineKit";
import { BAY_STORY } from "./BaychimoLine";

const HOOK = BAY_STORY[0];
export const DEMO_FRAMES = Math.round(HOOK.sec * 30);

const Title: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 12], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", top: 290, left: 60, right: 60, textAlign: "center", opacity: o, fontFamily,
      fontSize: 84, fontWeight: 900, color: "white", textShadow: "0 4px 24px rgba(0,0,0,0.6)" }}>
      THE <span style={{ color: ACCENT }}>GHOST</span> SHIP
    </div>
  );
};

const Shell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ backgroundColor: "#050b18", fontFamily }}>
    {children}
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(5,10,24,0.6) 0%, rgba(5,10,24,0) 26%, rgba(5,10,24,0) 66%, rgba(5,10,24,0.7) 100%)" }} />
    <Title />
    <Sequence from={9} layout="none">
      <Audio src={staticFile("gizem/baychimo/en/hook.wav")} />
      <WordCaptions text={HOOK.text} durationInFrames={Math.round(HOOK.vsec * 30)} top={1440} highlight={ACCENT} locale="en-US" />
    </Sequence>
    <Audio src={staticFile("gizem/bed_cristales.m4a")} volume={1} />
  </AbsoluteFill>
);

const Snow: React.FC<{ t: number; n?: number }> = ({ t, n = 80 }) => (
  <svg width={W} height={H} style={{ position: "absolute" }}>
    {new Array(n).fill(0).map((_, i) => {
      const s = 0.5 + random(`q${i}`);
      const x = (((random(`x${i}`) * W + t * 20 * s + Math.sin(t * 1.2 + i) * 16) % W) + W) % W;
      const y = (random(`y${i}`) * H + t * 80 * s) % H;
      return <circle key={i} cx={x} cy={y} r={2 + s * 3} fill="white" opacity={0.3 + 0.4 * random(`o${i}`)} />;
    })}
  </svg>
);

// ---------- 1) parallax ----------
export const StyleDemoParallax: React.FC = () => {
  const t = useCurrentFrame() / 30;
  return (
    <Shell>
      <OffthreadVideo src={staticFile("gizem/demo/d1_parallax.mp4")} muted style={{ width: W, height: H }} />
      <Snow t={t} n={60} />
    </Shell>
  );
};

// ---------- 4) stock ----------
export const StyleDemoStock: React.FC = () => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, DEMO_FRAMES], [1.0, 1.08]);
  return (
    <Shell>
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <OffthreadVideo src={staticFile("gizem/demo/mk_48402.mp4")} muted startFrom={30}
          style={{ width: W, height: H, objectFit: "cover", transform: `scale(${s})` }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "rgba(10,20,50,0.25)" }} />
      <Snow t={f / 30} n={50} />
    </Shell>
  );
};

// ---------- 3) animated flat-gradient vector ----------
const Ship: React.FC<{ t: number }> = ({ t }) => {
  const win = (i: number) => 0.6 + 0.4 * Math.abs(Math.sin(t * (0.7 + (i % 3) * 0.4) + i));
  return (
    <g>
      {/* masts & rigging */}
      <path d="M 0 -430 L 0 -120 M -150 -330 L 150 -330 M -110 -250 L 110 -250" stroke="#1b1d33" strokeWidth={9} />
      <path d="M 0 -430 L -230 -60 M 0 -430 L 230 -60 M -150 -330 L -230 -60 M 150 -330 L 230 -60" stroke="#1b1d33" strokeWidth={3} opacity={0.8} />
      {/* funnel */}
      <rect x={-34} y={-200} width={68} height={110} rx={8} fill="url(#funnel)" />
      <rect x={-34} y={-180} width={68} height={16} fill="#c94b4b" />
      {/* superstructure */}
      <path d="M -150 -100 L 150 -100 L 170 -20 L -170 -20 Z" fill="url(#house)" />
      {new Array(7).fill(0).map((_, i) => (
        <rect key={i} x={-130 + i * 38} y={-80} width={22} height={26} rx={4} fill="#ffd77a" opacity={win(i)}
          style={{ filter: "drop-shadow(0 0 8px #ffd77a)" }} />
      ))}
      {/* hull */}
      <path d="M -260 -20 L 260 -20 L 220 140 Q 0 175 -220 140 Z" fill="url(#hull)" />
      <path d="M -255 0 L 255 0" stroke="#e8f4ff" strokeWidth={4} opacity={0.35} />
      {new Array(6).fill(0).map((_, i) => <circle key={i} cx={-190 + i * 76} cy={40} r={9} fill="#ffd77a" opacity={0.5 * win(i + 3)} />)}
    </g>
  );
};

export const StyleDemoVector: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const k = interpolate(f, [0, DEMO_FRAMES], [0, 1], clamp);
  const cam = 1 + 0.08 * k; // slow push-in
  const bob = Math.sin(t * 1.5) * 10, roll = Math.sin(t * 0.9) * 1.6;
  const shipX = 540 + interpolate(k, [0, 1], [-30, 40]);
  const HZ = 1080; // horizon y
  return (
    <Shell>
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1a1d3a" /><stop offset="0.55" stopColor="#5a4a78" /><stop offset="1" stopColor="#e8a6a0" />
          </linearGradient>
          <radialGradient id="moonglow"><stop offset="0" stopColor="#fff6dc" stopOpacity="0.55" /><stop offset="1" stopColor="#fff6dc" stopOpacity="0" /></radialGradient>
          <linearGradient id="moon" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#f0dcc0" /></linearGradient>
          <linearGradient id="mtnFar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9c3e6" /><stop offset="1" stopColor="#8b86b8" /></linearGradient>
          <linearGradient id="mtnNear" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#eef2ff" /><stop offset="1" stopColor="#9aa6d6" /></linearGradient>
          <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6a6e9e" /><stop offset="1" stopColor="#1c2445" /></linearGradient>
          <linearGradient id="hull" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a2d4d" /><stop offset="1" stopColor="#11132a" /></linearGradient>
          <linearGradient id="house" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b3f66" /><stop offset="1" stopColor="#23264a" /></linearGradient>
          <linearGradient id="funnel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2a2d4d" /><stop offset="1" stopColor="#4a4f7a" /></linearGradient>
          <linearGradient id="floe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#b9c8f0" /></linearGradient>
          <filter id="soft"><feGaussianBlur stdDeviation="3" /></filter>
        </defs>
        <g transform={`translate(540 ${HZ}) scale(${cam}) translate(-540 ${-HZ})`}>
          <rect width={W} height={HZ} fill="url(#sky)" />
          {/* stars */}
          {new Array(40).fill(0).map((_, i) => (
            <circle key={i} cx={random(`sx${i}`) * W} cy={random(`sy${i}`) * 500} r={1.5 + random(`sr${i}`) * 1.8} fill="white"
              opacity={0.3 + 0.5 * Math.abs(Math.sin(t * (0.6 + random(`st${i}`)) + i))} />
          ))}
          {/* moon */}
          <circle cx={560} cy={560} r={380 + 12 * Math.sin(t * 1.1)} fill="url(#moonglow)" />
          <circle cx={560} cy={560} r={230} fill="url(#moon)" />
          {/* drifting clouds */}
          {[0, 1, 2, 3].map((i) => {
            const x = ((i * 380 + t * (14 + i * 6)) % 1500) - 300, y = 420 + i * 95;
            return <rect key={i} x={x} y={y} width={360 - i * 30} height={34} rx={17} fill="#f3e6f0" opacity={0.55 - i * 0.08} />;
          })}
          {/* mountains (parallax drift) */}
          <g transform={`translate(${-10 * k} 0)`}>
            <path d={`M -50 ${HZ} L 120 ${HZ - 180} L 260 ${HZ - 90} L 420 ${HZ - 240} L 600 ${HZ - 70} L 760 ${HZ - 200} L 920 ${HZ - 110} L 1130 ${HZ - 210} L 1130 ${HZ} Z`} fill="url(#mtnFar)" />
          </g>
          <g transform={`translate(${-28 * k} 0)`}>
            <path d={`M -60 ${HZ} L 80 ${HZ - 110} L 210 ${HZ - 40} L 330 ${HZ - 150} L 470 ${HZ} Z M 700 ${HZ} L 840 ${HZ - 140} L 960 ${HZ - 60} L 1140 ${HZ - 170} L 1140 ${HZ} Z`} fill="url(#mtnNear)" />
          </g>
          {/* sea */}
          <rect y={HZ} width={W} height={H - HZ} fill="url(#sea)" />
          {/* moon path shimmer */}
          {new Array(14).fill(0).map((_, i) => {
            const y = HZ + 30 + i * 46, w = 160 - i * 6 + 40 * Math.sin(t * 2 + i);
            return <rect key={i} x={560 - w / 2 + 14 * Math.sin(t * 1.6 + i * 1.3)} y={y} width={w} height={8} rx={4} fill="#fff6dc" opacity={0.35 - i * 0.02} />;
          })}
          {/* ship + reflection */}
          <g transform={`translate(${shipX} ${HZ + 20 + bob}) rotate(${roll})`}><Ship t={t} /></g>
          <g transform={`translate(${shipX} ${HZ + 60 - bob * 0.6}) scale(1 -0.7)`} opacity={0.28} filter="url(#soft)"><Ship t={t} /></g>
          {/* ice floes at 3 depths, moving at different speeds */}
          {[
            [HZ + 120, 0.45, 9, 3], [HZ + 300, 0.7, 18, 3], [HZ + 560, 1.0, 34, 3],
          ].map(([y, s, sp, n], row) =>
            new Array(n as number).fill(0).map((_, i) => {
              const x = ((i * 420 + row * 170 + t * (sp as number)) % 1500) - 240;
              const yy = (y as number) + Math.sin(t * 1.2 + i + row) * 4;
              const sc = s as number;
              return (
                <g key={`${row}-${i}`} transform={`translate(${x} ${yy}) scale(${sc})`}>
                  <path d="M -150 0 L -110 -42 L 40 -52 L 150 -14 L 130 22 L -130 26 Z" fill="url(#floe)" />
                  <path d="M -130 26 L 130 22 L 110 46 L -110 50 Z" fill="#7f8cc4" opacity={0.7} />
                </g>
              );
            }),
          )}
        </g>
      </svg>
      <Snow t={t} n={90} />
    </Shell>
  );
};
