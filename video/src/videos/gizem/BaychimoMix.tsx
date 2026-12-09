// Short: "SS Baychimo" in the mix style — animated flat-gradient vector scenes + real stock footage.
// Same narration / titles / tags as BaychimoLine (BAY_STORY).
import React from "react";
import { interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";
import { BigQ, clamp, CX, H, makeLineShort, W } from "./LineKit";
import { BAY_STORY } from "./BaychimoLine";
import { Marker, Readability, Snow } from "./MixKit";

const HZ = 1080; // horizon

type Pal = { sky: [string, string, string]; sea: [string, string]; far: [string, string]; near: [string, string]; moon: boolean };
const NIGHT: Pal = { sky: ["#1a1d3a", "#5a4a78", "#e8a6a0"], sea: ["#6a6e9e", "#1c2445"], far: ["#c9c3e6", "#8b86b8"], near: ["#eef2ff", "#9aa6d6"], moon: true };
const DAY: Pal = { sky: ["#5d8fd6", "#9cc6f0", "#e6f3ff"], sea: ["#4f86c2", "#173a66"], far: ["#e4ecfb", "#aab9e0"], near: ["#ffffff", "#c3d2f0"], moon: false };
const DUSK: Pal = { sky: ["#141632", "#3a3466", "#8d6f9e"], sea: ["#e9eefc", "#aab6dc"], far: ["#a9a3cf", "#6e6a9c"], near: ["#dfe5fb", "#8f9ccc"], moon: true };
const FOG: Pal = { sky: ["#0b1020", "#1d2440", "#3a4466"], sea: ["#2a3354", "#0b1124"], far: ["#3d4668", "#252c4a"], near: ["#4b5578", "#2c3456"], moon: false };

const Ship: React.FC<{ t: number; ghost?: boolean }> = ({ t, ghost }) => {
  const win = (i: number) => (ghost ? 0.25 : 0.6) + 0.4 * Math.abs(Math.sin(t * (0.7 + (i % 3) * 0.4) + i));
  return (
    <g>
      <path d="M 0 -430 L 0 -120 M -150 -330 L 150 -330 M -110 -250 L 110 -250" stroke="#1b1d33" strokeWidth={9} />
      <path d="M 0 -430 L -230 -60 M 0 -430 L 230 -60 M -150 -330 L -230 -60 M 150 -330 L 230 -60" stroke="#1b1d33" strokeWidth={3} opacity={0.8} />
      <rect x={-34} y={-200} width={68} height={110} rx={8} fill="url(#funnel)" />
      <rect x={-34} y={-180} width={68} height={16} fill="#c94b4b" />
      <path d="M -150 -100 L 150 -100 L 170 -20 L -170 -20 Z" fill="url(#house)" />
      {new Array(7).fill(0).map((_, i) => (
        <rect key={i} x={-130 + i * 38} y={-80} width={22} height={26} rx={4} fill="#ffd77a" opacity={win(i)}
          style={{ filter: "drop-shadow(0 0 8px #ffd77a)" }} />
      ))}
      <path d="M -260 -20 L 260 -20 L 220 140 Q 0 175 -220 140 Z" fill="url(#hull)" />
      <path d="M -255 0 L 255 0" stroke="#e8f4ff" strokeWidth={4} opacity={0.35} />
    </g>
  );
};

const Floes: React.FC<{ t: number; speed?: number }> = ({ t, speed = 1 }) => (
  <>
    {[[HZ + 120, 0.45, 9], [HZ + 300, 0.7, 18], [HZ + 560, 1.0, 34]].map(([y, s, sp], row) =>
      [0, 1, 2].map((i) => {
        const x = ((i * 420 + row * 170 + t * sp * speed) % 1500) - 240;
        const yy = y + Math.sin(t * 1.2 + i + row) * 4;
        return (
          <g key={`${row}-${i}`} transform={`translate(${x} ${yy}) scale(${s})`}>
            <path d="M -150 0 L -110 -42 L 40 -52 L 150 -14 L 130 22 L -130 26 Z" fill="url(#floe)" />
            <path d="M -130 26 L 130 22 L 110 46 L -110 50 Z" fill="#7f8cc4" opacity={0.7} />
          </g>
        );
      }),
    )}
  </>
);

/** Animated arctic seascape; `children` are drawn in world space above the sea, `ship` controls the vessel. */
const Arctic: React.FC<{
  pal: Pal; ship?: { x: number; s?: number; o?: number; bob?: number; ghost?: boolean; y?: number }; floes?: boolean;
  frozen?: boolean; push?: number; children?: React.ReactNode; front?: React.ReactNode;
}> = ({ pal, ship, floes = true, frozen = false, push = 0.08, children, front }) => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = f / fps;
  const k = interpolate(f, [0, durationInFrames], [0, 1], clamp);
  const cam = 1 + push * k;
  const bob = (ship?.bob ?? 1) * Math.sin(t * 1.5) * 10, roll = (ship?.bob ?? 1) * Math.sin(t * 0.9) * 1.6;
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={pal.sky[0]} /><stop offset="0.55" stopColor={pal.sky[1]} /><stop offset="1" stopColor={pal.sky[2]} />
        </linearGradient>
        <radialGradient id="moonglow"><stop offset="0" stopColor="#fff6dc" stopOpacity="0.55" /><stop offset="1" stopColor="#fff6dc" stopOpacity="0" /></radialGradient>
        <linearGradient id="moon" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#f0dcc0" /></linearGradient>
        <linearGradient id="mtnFar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={pal.far[0]} /><stop offset="1" stopColor={pal.far[1]} /></linearGradient>
        <linearGradient id="mtnNear" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={pal.near[0]} /><stop offset="1" stopColor={pal.near[1]} /></linearGradient>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={pal.sea[0]} /><stop offset="1" stopColor={pal.sea[1]} /></linearGradient>
        <linearGradient id="hull" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a2d4d" /><stop offset="1" stopColor="#11132a" /></linearGradient>
        <linearGradient id="house" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b3f66" /><stop offset="1" stopColor="#23264a" /></linearGradient>
        <linearGradient id="funnel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2a2d4d" /><stop offset="1" stopColor="#4a4f7a" /></linearGradient>
        <linearGradient id="floe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#b9c8f0" /></linearGradient>
        <filter id="soft"><feGaussianBlur stdDeviation="3" /></filter>
        <filter id="blur8"><feGaussianBlur stdDeviation="8" /></filter>
      </defs>
      <g transform={`translate(540 ${HZ}) scale(${cam}) translate(-540 ${-HZ})`}>
        <rect width={W} height={HZ} fill="url(#sky)" />
        {pal.moon && new Array(40).fill(0).map((_, i) => (
          <circle key={i} cx={random(`sx${i}`) * W} cy={random(`sy${i}`) * 500} r={1.5 + random(`sr${i}`) * 1.8} fill="white"
            opacity={0.3 + 0.5 * Math.abs(Math.sin(t * (0.6 + random(`st${i}`)) + i))} />
        ))}
        {pal.moon && <>
          <circle cx={560} cy={600} r={360 + 12 * Math.sin(t * 1.1)} fill="url(#moonglow)" />
          <circle cx={560} cy={600} r={210} fill="url(#moon)" />
        </>}
        {[0, 1, 2, 3].map((i) => {
          const x = ((i * 380 + t * (14 + i * 6)) % 1500) - 300, y = 470 + i * 95;
          return <rect key={i} x={x} y={y} width={360 - i * 30} height={34} rx={17} fill={pal.moon ? "#f3e6f0" : "#ffffff"} opacity={0.5 - i * 0.08} />;
        })}
        <g transform={`translate(${-10 * k} 0)`}>
          <path d={`M -50 ${HZ} L 120 ${HZ - 180} L 260 ${HZ - 90} L 420 ${HZ - 240} L 600 ${HZ - 70} L 760 ${HZ - 200} L 920 ${HZ - 110} L 1130 ${HZ - 210} L 1130 ${HZ} Z`} fill="url(#mtnFar)" />
        </g>
        <g transform={`translate(${-28 * k} 0)`}>
          <path d={`M -60 ${HZ} L 80 ${HZ - 110} L 210 ${HZ - 40} L 330 ${HZ - 150} L 470 ${HZ} Z M 700 ${HZ} L 840 ${HZ - 140} L 960 ${HZ - 60} L 1140 ${HZ - 170} L 1140 ${HZ} Z`} fill="url(#mtnNear)" />
        </g>
        <rect y={HZ} width={W} height={H - HZ} fill="url(#sea)" />
        {!frozen && pal.moon && new Array(14).fill(0).map((_, i) => {
          const y = HZ + 30 + i * 46, w = 160 - i * 6 + 40 * Math.sin(t * 2 + i);
          return <rect key={i} x={560 - w / 2 + 14 * Math.sin(t * 1.6 + i * 1.3)} y={y} width={w} height={8} rx={4} fill="#fff6dc" opacity={0.35 - i * 0.02} />;
        })}
        {frozen && new Array(9).fill(0).map((_, i) => (
          <path key={i} d={`M ${random(`cx${i}`) * W} ${HZ + 60 + random(`cy${i}`) * 700} l ${80 + random(`cl${i}`) * 160} ${-20 + random(`cd${i}`) * 40}`}
            stroke="#8f9ccc" strokeWidth={3} opacity={0.6} />
        ))}
        {children}
        {ship && (
          <g opacity={ship.o ?? 1}>
            <g transform={`translate(${ship.x} ${(ship.y ?? HZ + 20) + bob}) rotate(${roll}) scale(${ship.s ?? 1})`}><Ship t={t} ghost={ship.ghost} /></g>
            {!frozen && <g transform={`translate(${ship.x} ${(ship.y ?? HZ + 20) + 40 - bob * 0.6}) scale(${ship.s ?? 1} ${-0.7 * (ship.s ?? 1)})`} opacity={0.28} filter="url(#soft)"><Ship t={t} /></g>}
          </g>
        )}
        {floes && !frozen && <Floes t={t} />}
        {front}
      </g>
    </svg>
  );
};

const useK = () => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  return { t: f / fps, k: interpolate(f, [0, durationInFrames], [0, 1], clamp) };
};

// ---------- scenes ----------
const HookV: React.FC = () => {
  const { k } = useK();
  return (<><Arctic pal={NIGHT} ship={{ x: 540 + interpolate(k, [0, 1], [-30, 40]) }} /><Snow n={80} /><Readability /></>);
};

const ShipV: React.FC = () => {
  const { t, k } = useK();
  const x = interpolate(k, [0, 1], [-120, 1180]);
  return (
    <>
      <Arctic pal={DAY} ship={{ x, s: 0.75, y: HZ + 40 }} push={0.04}>
        {/* wake trailing the ship */}
        {new Array(8).fill(0).map((_, i) => (
          <path key={i} d={`M ${x - 200 - i * 70} ${HZ + 150 + i * 6} q 35 ${-8 - 3 * Math.sin(t * 3 + i)} 70 0`} stroke="white" strokeWidth={5} fill="none" opacity={0.6 - i * 0.07} />
        ))}
      </Arctic>
      <Snow n={25} speed={50} />
      <Readability strength={0.8} />
    </>
  );
};

const IceV: React.FC = () => {
  const { k } = useK();
  const close = interpolate(k, [0, 0.8], [0, 1], clamp);
  return (
    <>
      <Arctic pal={DUSK} frozen floes={false} ship={{ x: 540, s: 0.8, y: HZ + 40, bob: 1 - close }} push={0.1}
        front={<>{[-1, 1].map((d) => [0, 1, 2].map((i) => (
          <g key={`${d}${i}`} transform={`translate(${540 + d * (900 - 560 * close) + d * i * 140} ${HZ + 180 + i * 150}) scale(${1 + i * 0.3})`}>
            <path d="M -170 0 L -120 -46 L 60 -56 L 170 -16 L 150 26 L -150 30 Z" fill="url(#floe)" />
            <path d="M -150 30 L 150 26 L 125 54 L -125 58 Z" fill="#7f8cc4" opacity={0.7} />
          </g>)))}</>} />
      <Snow n={50} speed={60} />
      <Readability />
    </>
  );
};

const CampV: React.FC = () => {
  const { t } = useK();
  return (
    <>
      <Arctic pal={DUSK} frozen floes={false} ship={{ x: 800, s: 0.45, y: HZ + 30, bob: 0 }} push={0.06}
        front={
          <g transform={`translate(270 ${HZ + 420})`}>
            {/* smoke */}
            {[0, 1, 2, 3, 4].map((i) => {
              const p = ((t * 0.35 + i / 5) % 1);
              return <circle key={i} cx={60 + 30 * Math.sin(p * 6 + i) + p * 60} cy={-300 - p * 380} r={26 + p * 50} fill="#c8cde6" opacity={0.45 * (1 - p)} />;
            })}
            <rect x={40} y={-300} width={44} height={90} fill="#3a2f3f" />
            {/* hut */}
            <path d="M -200 -150 L 0 -290 L 200 -150 Z" fill="#5a4150" />
            <path d="M -215 -145 L 0 -298 L 215 -145 L 190 -140 L 0 -270 L -190 -140 Z" fill="#ffffff" />
            <rect x={-170} y={-150} width={340} height={200} fill="#7a5a5e" />
            {[0, 1, 2, 3].map((i) => <path key={i} d={`M -170 ${-110 + i * 45} L 170 ${-110 + i * 45}`} stroke="#5f4448" strokeWidth={4} />)}
            <rect x={-120} y={-100} width={90} height={80} rx={6} fill="#ffd77a" opacity={0.75 + 0.25 * Math.sin(t * 7) * Math.sin(t * 3.1)}
              style={{ filter: "drop-shadow(0 0 30px #ffb84a)" }} />
            <rect x={40} y={-90} width={80} height={140} rx={6} fill="#3b2a30" />
            <ellipse cx={0} cy={60} rx={260} ry={28} fill="#ffffff" />
          </g>
        } />
      <Snow n={70} speed={60} />
      <Readability />
    </>
  );
};

const StormV: React.FC = () => {
  const { k } = useK();
  const white = interpolate(k, [0.25, 0.55, 0.8, 1], [0, 0.8, 0.8, 0.25], clamp);
  const shipO = interpolate(k, [0.4, 0.6], [1, 0], clamp);
  return (
    <>
      <Arctic pal={DUSK} frozen floes={false} ship={{ x: 560, s: 0.7, y: HZ + 30, bob: 0, o: shipO }} push={0.05} />
      <Snow n={220} speed={520} wind={-380} />
      <div style={{ position: "absolute", inset: 0, background: "#e9eef8", opacity: white }} />
      <Snow n={120} speed={700} wind={-500} />
      <Readability />
    </>
  );
};

const SeenV: React.FC = () => {
  const { t, k } = useK();
  const sx = interpolate(k, [0, 1], [-40, 40]);
  return (
    <>
      <Arctic pal={DUSK} frozen floes={false} ship={{ x: 760 + sx, s: 0.35, y: HZ + 10, bob: 0.3 }} push={0.12} />
      {/* binocular view */}
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <defs><mask id="bino"><rect width={W} height={H} fill="white" />
          <circle cx={400 + sx} cy={1000} r={300} fill="black" /><circle cx={720 + sx} cy={1000} r={300} fill="black" /></mask></defs>
        <rect width={W} height={H} fill="#060a16" mask="url(#bino)" opacity={0.92} />
      </svg>
      <Marker x={760 + sx * 2} y={990} start={0.9} />
      <Readability strength={0.6} />
      <div style={{ position: "absolute", top: 1290, width: W, textAlign: "center", fontSize: 54, fontWeight: 900, color: "#ffcc00",
        opacity: interpolate(t, [1.2, 1.6], [0, 1], clamp), letterSpacing: 4 }}>MILES AWAY</div>
    </>
  );
};

const DecadesV: React.FC = () => {
  const { k } = useK();
  const year = Math.round(interpolate(k, [0.1, 0.95], [1932, 1962], clamp));
  return (
    <>
      <Arctic pal={NIGHT} ship={{ x: interpolate(k, [0, 1], [900, 180]), s: 0.55, o: 0.85 }} push={0.03} />
      <Snow n={60} />
      <Readability />
      <div style={{ position: "absolute", top: 560, width: W, textAlign: "center", fontSize: 190, fontWeight: 900, color: "#ffcc00",
        textShadow: "0 6px 30px rgba(0,0,0,0.6)", letterSpacing: 6 }}>{year}</div>
    </>
  );
};

const LastV: React.FC = () => {
  const { t } = useK();
  return (
    <>
      <Arctic pal={NIGHT} frozen floes={false} ship={{ x: 540, s: 0.75, y: HZ + 50, bob: 0 }} push={0.1}
        front={<>
          {/* icicles on the hull */}
          {new Array(9).fill(0).map((_, i) => (
            <path key={i} d={`M ${375 + i * 40} ${HZ + 60} l 10 ${30 + (i % 3) * 18} l 10 ${-30 - (i % 3) * 18} Z`} fill="#e8f4ff" opacity={0.9} />
          ))}
          {/* pack ice ridges in front */}
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M -40 ${HZ + 200 + i * 170} L 160 ${HZ + 140 + i * 170} L 330 ${HZ + 190 + i * 170} L 520 ${HZ + 120 + i * 170} L 720 ${HZ + 200 + i * 170} L 900 ${HZ + 150 + i * 170} L 1120 ${HZ + 190 + i * 170} L 1120 ${HZ + 260 + i * 170} L -40 ${HZ + 260 + i * 170} Z`}
              fill="url(#floe)" opacity={0.95} />
          ))}
          <circle cx={540} cy={HZ - 120} r={300 + 20 * Math.sin(t * 2)} fill="#bfe3ff" opacity={0.08} filter="url(#blur8)" />
        </>} />
      <Snow n={60} />
      <Readability />
    </>
  );
};

const SearchV: React.FC = () => {
  const { t } = useK();
  return (
    <>
      <Arctic pal={FOG} floes push={0.06}
        front={<>
          {/* search boat + sweeping searchlight */}
          <g transform={`translate(${300 + t * 20} ${HZ + 90}) scale(0.5)`}>
            <path d="M -200 0 L 200 0 L 160 80 L -160 80 Z" fill="#1b1f3a" />
            <rect x={-80} y={-70} width={140} height={70} fill="#2a2f55" />
            <circle cx={40} cy={-80} r={18} fill="#fff6dc" />
          </g>
          <path d={`M ${320 + t * 20} ${HZ + 50} L ${900 + 260 * Math.sin(t * 0.9)} ${HZ + 520} L ${1080 + 260 * Math.sin(t * 0.9)} ${HZ + 380} Z`}
            fill="#fff6dc" opacity={0.18} filter="url(#blur8)" />
          {[0, 1, 2].map((i) => {
            const p = ((t * 0.45 + i / 3) % 1);
            return <ellipse key={i} cx={640} cy={HZ + 420} rx={60 + 480 * p} ry={(60 + 480 * p) * 0.3} fill="none" stroke="#7be0a6" strokeWidth={5} opacity={0.7 * (1 - p)} />;
          })}
        </>} />
      <Snow n={40} speed={50} />
      <Readability />
    </>
  );
};

const EndV: React.FC = () => {
  const { t } = useK();
  return (
    <>
      <Arctic pal={FOG} floes={false} ship={{ x: CX + Math.sin(t * 0.7) * 60, s: 0.7, o: 0.6 + 0.2 * Math.sin(t * 2.5), ghost: true }} push={0.05}
        front={<>
          <ellipse cx={CX} cy={HZ - 60} rx={330} ry={260} fill="#cfe0ff" opacity={0.22 + 0.08 * Math.sin(t * 2.5)} filter="url(#blur8)" />
          {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={((i * 500 + t * (40 + i * 15)) % 1700) - 600} y={HZ - 180 + i * 90} width={900} height={110} rx={55}
            fill="#9aa6c8" opacity={0.18} filter="url(#blur8)" />
        ))}</>} />
      <Snow n={40} speed={40} />
      <Readability />
      <svg width={W} height={H} style={{ position: "absolute" }}><BigQ t={t} start={0.3} y={760} size={260} /></svg>
    </>
  );
};

export const BaychimoMixShort = makeLineShort({
  story: BAY_STORY,
  visuals: { hook: HookV, ship: ShipV, ice: IceV, camp: CampV, storm: StormV, seen: SeenV, decades: DecadesV, last: LastV, search: SearchV, end: EndV },
  voiceDir: "gizem/baychimo/en",
  bed: "gizem/bed_cristales.m4a",
  Background: () => null,
  bg: "#050b18",
});
