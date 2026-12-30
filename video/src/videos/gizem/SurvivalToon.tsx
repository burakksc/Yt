// Survival series, cartoon edition (user: "çizgi film gibi olsun tüm video"): every scene is drawn and animated,
// no photos, no real people. Same narration/story as SurvivalPhoto.tsx (snow / rule of threes / signal).
// Facts: US Army FM 21-76 (public domain), NPS. See SurvivalPhoto.tsx header.
import React from "react";
import { random } from "remotion";
import { fontFamily, makeLineShort, W, H } from "./LineKit";
import { ease, Fir, Scene, Snow, Stars, Txt, useK } from "./XmasKit";
import { SIG_STORY, SNOW_STORY, THREE_STORY } from "./SurvivalPhoto";

const GOLD = "#ffcc00", CYAN = "#6fe3ff", RED = "#ff5c5c", ORANGE = "#ff8a2a", GREEN = "#7be0a6", PINK = "#ff5c8a";
const SKIN = "#f2c49b", JACKET = "#e2553a", PANTS = "#2f3b5c";

/* ---------------- backgrounds ---------------- */
export const Grad: React.FC = () => (
  <defs>
    <linearGradient id="tnight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a1033" /><stop offset="1" stopColor="#2c3a7a" /></linearGradient>
    <linearGradient id="tdusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b1f4a" /><stop offset="0.6" stopColor="#6a3f7a" /><stop offset="1" stopColor="#f08a5a" /></linearGradient>
    <linearGradient id="tday" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4fb3f0" /><stop offset="1" stopColor="#bfe7ff" /></linearGradient>
    <linearGradient id="tdesert" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb35a" /><stop offset="1" stopColor="#ffe2a8" /></linearGradient>
    <linearGradient id="tsnow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4f8ff" /><stop offset="1" stopColor="#bcd0ee" /></linearGradient>
    <linearGradient id="tsand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9b46a" /><stop offset="1" stopColor="#c98a45" /></linearGradient>
    <linearGradient id="tgrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f8a4f" /><stop offset="1" stopColor="#1f4f30" /></linearGradient>
    <radialGradient id="tfire"><stop offset="0" stopColor="#ffe08a" stopOpacity="0.7" /><stop offset="1" stopColor="#ff8a2a" stopOpacity="0" /></radialGradient>
    <radialGradient id="tcold"><stop offset="0.55" stopColor="#9fd8ff" stopOpacity="0" /><stop offset="1" stopColor="#9fd8ff" stopOpacity="0.85" /></radialGradient>
  </defs>
);
export const Sky: React.FC<{ kind: "night" | "dusk" | "day" | "desert" }> = ({ kind }) => <rect width={W} height={H} fill={`url(#t${kind})`} />;
export const Hills: React.FC<{ y: number; c1: string; c2: string }> = ({ y, c1, c2 }) => (
  <>
    <path d={`M 0 ${y} Q 270 ${y - 160} 560 ${y - 40} T 1080 ${y - 80} L 1080 ${H} L 0 ${H} Z`} fill={c1} />
    <path d={`M 0 ${y + 90} Q 300 ${y - 10} 620 ${y + 70} T 1080 ${y + 40} L 1080 ${H} L 0 ${H} Z`} fill={c2} />
  </>
);
export const Mountains: React.FC<{ y: number; c?: string; snow?: boolean }> = ({ y, c = "#3a4a8a", snow = true }) => (
  <>
    {[[160, 420], [470, 560], [820, 470]].map(([x, h], i) => (
      <g key={i}>
        <path d={`M ${x - h * 0.75} ${y} L ${x} ${y - h} L ${x + h * 0.75} ${y} Z`} fill={c} opacity={0.9 - i * 0.1} />
        {snow && <path d={`M ${x - h * 0.2} ${y - h * 0.73} L ${x} ${y - h} L ${x + h * 0.2} ${y - h * 0.73} L ${x + 30} ${y - h * 0.66} L ${x - 20} ${y - h * 0.7} Z`} fill="#fff" />}
      </g>
    ))}
  </>
);
export const Forest: React.FC<{ y: number; n?: number; snow?: boolean; fill?: string }> = ({ y, n = 7, snow, fill = "#1f5e3a" }) => (
  <>{new Array(n).fill(0).map((_, i) => <Fir key={i} x={60 + i * (960 / (n - 1)) + (random(`fo${i}`) - 0.5) * 60} y={y + random(`fy${i}`) * 30} h={220 + random(`fh${i}`) * 160} fill={fill} snow={snow} />)}</>
);

/* ---------------- props ---------------- */
export type Pose = { arm?: number; arm2?: number; lean?: number; shiver?: number; tint?: number };
/** Cartoon hiker (not a real person): feet at (x,y). */
export const Hiker: React.FC<{ x: number; y: number; s?: number; pose?: Pose; t: number; flip?: boolean }> = ({ x, y, s = 1, pose = {}, t, flip }) => {
  const { arm = 20, arm2 = -20, lean = 0, shiver = 0, tint = 0 } = pose;
  const sh = Math.sin(t * 50) * 4 * shiver;
  const jacket = tint > 0 ? `rgb(${226 - 120 * tint},${85 + 60 * tint},${58 + 160 * tint})` : JACKET;
  return (
    <g transform={`translate(${x + sh} ${y}) scale(${flip ? -s : s} ${s}) rotate(${lean})`}>
      <rect x={-34} y={-150} width={26} height={150} rx={12} fill={PANTS} />
      <rect x={8} y={-150} width={26} height={150} rx={12} fill={PANTS} />
      <rect x={-50} y={-290} width={60} height={130} rx={18} fill="#6b4a2a" />
      <g transform={`translate(30 -270) rotate(${arm2})`}><rect x={-12} y={0} width={24} height={110} rx={12} fill={jacket} /><circle cx={0} cy={112} r={14} fill={SKIN} /></g>
      <rect x={-42} y={-300} width={92} height={160} rx={36} fill={jacket} />
      <g transform={`translate(-30 -270) rotate(${arm})`}><rect x={-12} y={0} width={24} height={110} rx={12} fill={jacket} /><circle cx={0} cy={112} r={14} fill={SKIN} /></g>
      <circle cx={4} cy={-350} r={46} fill={SKIN} />
      <path d="M -44 -360 Q 4 -430 52 -360 Z" fill="#2a6fd6" />
      <circle cx={4} cy={-408} r={12} fill="#fff" />
      <circle cx={22} cy={-352} r={5} fill="#222" />
      <path d="M 14 -330 Q 26 -324 36 -332" stroke="#6a3a2a" strokeWidth={4} fill="none" />
    </g>
  );
};
export const Flame: React.FC<{ x: number; y: number; s?: number; t: number; seed?: number }> = ({ x, y, s = 1, t, seed = 0 }) => {
  const w = 1 + 0.1 * Math.sin(t * 11 + seed) + 0.06 * Math.sin(t * 17 + seed * 2);
  return (
    <g transform={`translate(${x} ${y}) scale(${s} ${s * w})`}>
      <circle cx={0} cy={-40} r={150} fill="url(#tfire)" />
      <path d="M 0 -120 C 34 -76 56 -44 44 -10 C 36 14 18 24 0 24 C -18 24 -36 14 -44 -10 C -56 -44 -22 -66 0 -120 Z" fill={ORANGE} />
      <path d="M 0 -66 C 16 -44 24 -26 20 -6 C 16 8 6 14 0 14 C -6 14 -16 8 -20 -6 C -24 -26 -12 -40 0 -66 Z" fill={GOLD} />
      <rect x={-70} y={16} width={140} height={20} rx={10} fill="#6b3f22" transform="rotate(12)" />
      <rect x={-70} y={16} width={140} height={20} rx={10} fill="#7a4a28" transform="rotate(-12)" />
    </g>
  );
};
export const Pot: React.FC<{ x: number; y: number; fill: string; snow?: number; bubbles?: number; t: number }> = ({ x, y, fill, snow = 0, bubbles = 0, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M -130 -110 L 130 -110 L 110 20 L -110 20 Z" fill="#7d8aa3" stroke="#e8eef8" strokeWidth={6} />
    <ellipse cx={0} cy={-110} rx={130} ry={24} fill={fill} />
    {snow > 0 && <path d={`M -120 -110 Q 0 ${-110 - 90 * snow} 120 -110 Z`} fill="#fff" />}
    {bubbles > 0 && new Array(8).fill(0).map((_, i) => {
      const p = (t * 1.4 + i / 8) % 1;
      return <circle key={i} cx={-100 + i * 28} cy={-115 - p * 80} r={8 + 4 * p} fill="#fff" opacity={(1 - p) * bubbles} />;
    })}
  </g>
);
export const Bottle: React.FC<{ x: number; y: number; fill: number; s?: number }> = ({ x, y, fill, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-60} y={-200} width={120} height={200} rx={26} fill="#ffffff22" stroke="#fff" strokeWidth={8} />
    <rect x={-26} y={-240} width={52} height={44} rx={8} fill="#2a6fd6" />
    <rect x={-52} y={-8 - 184 * fill} width={104} height={184 * fill} rx={18} fill={CYAN} />
  </g>
);
export const Thermo: React.FC<{ x: number; y: number; v: number }> = ({ x, y, v }) => {
  const c = v > 0.45 ? "#ff6a3a" : "#4aa8ff";
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-30} y={-420} width={60} height={420} rx={30} fill="#fff" />
      <circle cx={0} cy={14} r={52} fill={c} />
      <rect x={-16} y={-60 - 320 * v} width={32} height={70 + 320 * v} rx={16} fill={c} />
    </g>
  );
};
export const Whistle: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M -150 -40 L 40 -40 A 70 70 0 1 1 -20 60 L -150 60 Z" fill={ORANGE} stroke="#fff" strokeWidth={8} />
    <rect x={-120} y={-20} width={60} height={22} rx={6} fill="#141a33" />
    <circle cx={60} cy={30} r={28} fill="#141a33" opacity={0.5} />
  </g>
);
export const Waves: React.FC<{ x: number; y: number; t: number; on: boolean; len: number; c?: string }> = ({ x, y, t, on, len, c = GOLD }) => (
  <g opacity={on ? 1 : 0}>
    {[0, 1, 2].map((i) => {
      const r = 60 + ((t * 2.2 + i / 3) % 1) * len;
      return <path key={i} d={`M ${x + r * 0.7} ${y - r * 0.7} A ${r} ${r} 0 0 1 ${x + r * 0.7} ${y + r * 0.7}`} fill="none" stroke={c} strokeWidth={10} strokeLinecap="round" opacity={1 - (r - 60) / len} />;
    })}
  </g>
);
export const Heli: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <line x1={-140 * Math.abs(Math.cos(t * 30))} y1={-72} x2={140 * Math.abs(Math.cos(t * 30))} y2={-72} stroke="#fff" strokeWidth={8} />
    <rect x={-6} y={-72} width={12} height={28} fill="#ddd" />
    <ellipse cx={0} cy={-10} rx={80} ry={44} fill="#ff4a4a" />
    <rect x={60} y={-24} width={130} height={20} rx={10} fill="#ff4a4a" />
    <ellipse cx={-32} cy={-16} rx={30} ry={22} fill={CYAN} />
    <line x1={-60} y1={44} x2={60} y2={44} stroke="#fff" strokeWidth={6} />
  </g>
);
export const Tent: React.FC<{ x: number; y: number; s?: number; glow?: number }> = ({ x, y, s = 1, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={-80} r={200} fill="url(#tfire)" opacity={glow} />
    <path d="M -180 0 L 0 -230 L 180 0 Z" fill="#f08a2a" />
    <path d="M -40 0 L 0 -120 L 40 0 Z" fill={glow ? "#ffd27a" : "#5a2a10"} />
    <path d="M 0 -230 L 180 0 L 120 0 Z" fill="#c8621a" />
  </g>
);
export const Pill: React.FC<{ x: number; y: number; text: string; c?: string; s?: number; o?: number }> = ({ x, y, text, c = GOLD, s = 50, o = 1 }) => {
  const w = text.length * s * 0.62 + 70;
  return (
    <g opacity={o}>
      <rect x={x - w / 2} y={y - s * 0.95} width={w} height={s * 1.6} rx={s * 0.8} fill="#000" opacity={0.6} />
      <text x={x} y={y + s * 0.22} textAnchor="middle" fontFamily={fontFamily} fontSize={s} fontWeight={900} fill={c}>{text}</text>
    </g>
  );
};
export const Big: React.FC<{ x: number; y: number; s: number; c?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, c = "#fff", o = 1, children }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={fontFamily} fontSize={s} fontWeight={900} fill={c} opacity={o} stroke="#141a33" strokeWidth={s / 25} paintOrder="stroke">{children}</text>
);
export const S: React.FC<{ children: React.ReactNode }> = ({ children }) => <Scene push={0.06}><Grad />{children}</Scene>;

/* =========================== 1) Snow =========================== */
const SnHook: React.FC = () => {
  const { t } = useK();
  const scoop = ease((t - 0.6) * 1.2);
  return (
    <S><Sky kind="night" /><Stars t={t} n={50} /><Mountains y={1100} c="#2c3a7a" /><Forest y={1180} snow fill="#1d4a4a" />
      <rect y={1180} width={W} height={H} fill="url(#tsnow)" />
      <Hiker x={540} y={1380} t={t} pose={{ arm: -40 - 70 * scoop }} />
      <circle cx={440 + 70 * scoop} cy={1160 - 130 * scoop} r={30} fill="#fff" stroke="#bcd0ee" strokeWidth={4} />
      <Big x={760} y={880} s={200} c={GOLD} o={ease((t - 1.2) * 2)}>?</Big>
      <Snow t={t} n={70} />
    </S>
  );
};
const SnHeat: React.FC = () => {
  const { t } = useK();
  const v = 1 - 0.75 * ease((t - 0.6) / 2.6);
  return (
    <S><Sky kind="night" /><Stars t={t} n={30} /><rect y={1240} width={W} height={H} fill="url(#tsnow)" />
      <Hiker x={420} y={1420} t={t} s={1.1} pose={{ tint: 1 - v }} />
      {[0, 1, 2, 3, 4].map((i) => {
        const p = (t * 0.7 + i / 5) % 1;
        return <path key={i} d={`M ${330 + i * 40} ${1020 - p * 320} q 20 -30 0 -60 q -20 -30 0 -60`} fill="none" stroke={p > 0.5 ? CYAN : RED} strokeWidth={9} strokeLinecap="round" opacity={(1 - p) * 0.9} />;
      })}
      <Thermo x={820} y={1300} v={v} />
      <Snow t={t} n={40} />
    </S>
  );
};
const SnHypo: React.FC = () => {
  const { t } = useK();
  const c = ease((t - 0.4) / 2.5);
  return (
    <S><Sky kind="night" /><rect y={1200} width={W} height={H} fill="url(#tsnow)" />
      <Hiker x={540} y={1400} t={t} s={1.15} pose={{ shiver: c, tint: c, arm: 30, arm2: -30 }} />
      <rect width={W} height={H} fill="url(#tcold)" opacity={c} />
      <Pill x={540} y={760} text="HYPOTHERMIA" s={74} c={RED} o={ease((t - 0.8) * 2)} />
      <Snow t={t} n={140} />
    </S>
  );
};
const SnAir: React.FC = () => {
  const { t } = useK();
  const m = ease((t - 0.8) / 2.4);
  return (
    <S><Sky kind="night" /><Stars t={t} n={40} />
      <g transform="translate(540 1220)">
        <path d={`M ${-320 + 140 * m} 0 Q -300 ${-460 * (1 - m)} 0 ${-560 * (1 - m)} Q 300 ${-460 * (1 - m)} ${320 - 140 * m} 0 Z`} fill="#f4f8ff" opacity={1 - 0.95 * m} />
        {new Array(16).fill(0).map((_, i) => (
          <circle key={i} cx={(random(`ax${i}`) - 0.5) * 420 * (1 - m)} cy={-random(`ay${i}`) * 400 * (1 - m)} r={14} fill="none" stroke={CYAN} strokeWidth={4} opacity={(1 - m) * 0.8} />
        ))}
      </g>
      <Bottle x={540} y={1260} fill={0.25 * m} s={0.8} />
      <Pill x={540} y={760} text="big pile → little water" s={50} c={CYAN} o={ease((t - 1.2) * 2)} />
    </S>
  );
};
const SnMelt: React.FC = () => {
  const { t } = useK();
  const m = ease((t - 0.5) / 3);
  return (
    <S><Sky kind="night" /><Stars t={t} n={40} /><rect y={1260} width={W} height={H} fill="url(#tsnow)" />
      <Flame x={330} y={1330} s={1.1} t={t} />
      <Pot x={330} y={1200} fill={m < 0.5 ? "#f4f8ff" : CYAN} snow={1 - m} t={t} />
      <g opacity={ease((t - 1.6) * 2)}>
        <Hiker x={790} y={1420} t={t} s={0.95} />
        <circle cx={795} cy={1150} r={140} fill="url(#tfire)" opacity={0.7} />
        <Bottle x={795} y={1190} fill={0.2 + 0.5 * m} s={0.42} />
      </g>
    </S>
  );
};
const SnBoil: React.FC = () => {
  const { t } = useK();
  const k = ease((t - 0.8) / 2.5);
  return (
    <S><Sky kind="night" /><Stars t={t} n={40} /><rect y={1300} width={W} height={H} fill="url(#tsnow)" />
      <Flame x={540} y={1380} s={1.5} t={t} />
      <Pot x={540} y={1230} fill={CYAN} bubbles={1} t={t} />
      {new Array(7).fill(0).map((_, i) => (
        <g key={i} opacity={1 - k} transform={`translate(${280 + i * 86} ${830 + (i % 3) * 70}) rotate(${t * 60 + i * 40})`}>
          <circle r={26} fill={GREEN} /><circle r={7} cx={-8} cy={-5} fill="#141a33" /><circle r={7} cx={9} cy={-5} fill="#141a33" />
          {[0, 60, 120, 180, 240, 300].map((a) => <line key={a} x1={0} y1={0} x2={40 * Math.cos(a * Math.PI / 180)} y2={40 * Math.sin(a * Math.PI / 180)} stroke={GREEN} strokeWidth={5} />)}
        </g>
      ))}
    </S>
  );
};
const SnBreath: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="night" /><Stars t={t} n={40} /><rect y={1240} width={W} height={H} fill="url(#tsnow)" />
      <Hiker x={360} y={1420} t={t} s={1.2} />
      {[0, 1, 2].map((i) => {
        const p = ((t + i * 0.9) % 2.7) / 2.7;
        return (
          <g key={i} opacity={(1 - p) * 0.8}>
            <ellipse cx={430 + p * 380} cy={990 - p * 160} rx={40 + p * 110} ry={26 + p * 60} fill="#fff" opacity={0.6} />
            <path d={`M ${430 + p * 380} ${960 - p * 160} q 14 24 0 36 q -14 -12 0 -36 Z`} fill={CYAN} />
          </g>
        );
      })}
      <Snow t={t} n={50} />
    </S>
  );
};
const SnEnd: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="night" /><Stars t={t} n={60} /><Mountains y={1120} c="#2c3a7a" /><rect y={1180} width={W} height={H} fill="url(#tsnow)" />
      <Tent x={330} y={1330} s={1.1} glow={0.8} />
      <Flame x={720} y={1340} s={0.9} t={t} />
      <Pot x={720} y={1250} fill={CYAN} bubbles={0.8} t={t} />
      <Pill x={540} y={820} text="MELT ✓   EAT ✕" s={64} c={GOLD} o={ease((t - 0.3) * 2)} />
      <Snow t={t} n={60} />
    </S>
  );
};
export const SurvivalSnowToon = makeLineShort({
  story: SNOW_STORY,
  visuals: { hook: SnHook, heat: SnHeat, hypo: SnHypo, air: SnAir, melt: SnMelt, boil: SnBoil, breath: SnBreath, end: SnEnd },
  voiceDir: "gizem/survival_snow/en", bed: "gizem/bed_clean_soul.m4a", Background: () => null, bg: "#0a1033",
});

/* =========================== 2) Rule of threes =========================== */
export const Card: React.FC<{ t: number; num: string; unit: string; c: string; y?: number }> = ({ t, num, unit, c, y = 820 }) => {
  const p = ease((t - 0.3) * 2.5);
  return (
    <g transform={`translate(540 ${y}) scale(${0.6 + 0.4 * p})`} opacity={p}>
      <rect x={-290} y={-190} width={580} height={310} rx={40} fill="#000" opacity={0.55} />
      <Big x={0} y={40} s={220} c={c}>{num}</Big>
      <text x={0} y={100} textAnchor="middle" fontFamily={fontFamily} fontSize={52} fontWeight={900} fill="#fff" letterSpacing={5}>{unit}</text>
    </g>
  );
};
export const Clock: React.FC<{ x: number; y: number; t: number; r?: number; c?: string; speed?: number }> = ({ x, y, t, r = 110, c = "#fff", speed = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#fff" stroke="#141a33" strokeWidth={10} />
    <line x1={0} y1={0} x2={0} y2={-r * 0.75} stroke="#141a33" strokeWidth={10} strokeLinecap="round" transform={`rotate(${t * 120 * speed})`} />
    <line x1={0} y1={0} x2={0} y2={-r * 0.5} stroke={c} strokeWidth={12} strokeLinecap="round" transform={`rotate(${t * 10 * speed})`} />
  </g>
);
const ThHook: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="dusk" /><Mountains y={1120} c="#4a3a7a" snow={false} /><Forest y={1200} n={8} fill="#24503a" />
      <rect y={1200} width={W} height={H} fill="url(#tgrass)" />
      <Hiker x={760} y={1420} t={t} s={0.95} pose={{ arm: -150 + Math.sin(t * 2) * 10 }} flip />
      <Big x={340} y={1020} s={340} c={GOLD} o={ease((t - 0.5) * 2)}>3</Big>
    </S>
  );
};
const ThAir: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="day" />
      {[0, 1, 2, 3, 4].map((i) => {
        const p = (t * 0.5 + i / 5) % 1;
        return <circle key={i} cx={200 + i * 170} cy={1500 - p * 900} r={20 + i * 6} fill="#fff" opacity={(1 - p) * 0.7} stroke={CYAN} strokeWidth={4} />;
      })}
      <Clock x={540} y={1210} t={t} speed={4} c={CYAN} />
      <Card t={t} num="3" unit="MINUTES · AIR" c={CYAN} />
    </S>
  );
};
const ThShelter: React.FC = () => {
  const { t } = useK();
  const b = ease((t - 0.8) / 2.2);
  return (
    <S><Sky kind="night" /><rect y={1260} width={W} height={H} fill="url(#tsnow)" />
      {new Array(10).fill(0).map((_, i) => {
        const x = ((t * 600 + i * 230) % 1300) - 100;
        return <line key={i} x1={x} y1={1000 + i * 40} x2={x + 160} y2={1000 + i * 40} stroke="#fff" strokeWidth={5} opacity={0.5} strokeLinecap="round" />;
      })}
      <g transform="translate(330 1360)">
        {new Array(7).fill(0).map((_, i) => <line key={i} x1={-150 + i * 50} y1={0} x2={60 + i * 10} y2={-220} stroke="#7a4a28" strokeWidth={16} strokeLinecap="round" opacity={ease(b * 7 - i)} />)}
      </g>
      <Hiker x={720} y={1420} t={t} s={0.95} pose={{ arm: -60 + Math.sin(t * 4) * 20 }} flip />
      <Card t={t} num="3" unit="HOURS · SHELTER" c={ORANGE} />
      <Snow t={t} n={80} />
    </S>
  );
};
const ThWater: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="desert" />
      <circle cx={820} cy={560} r={120} fill="#fff3b0" /><circle cx={820} cy={560} r={200} fill="url(#tfire)" />
      <path d="M 0 1250 Q 300 1150 600 1240 T 1080 1220 L 1080 1920 L 0 1920 Z" fill="url(#tsand)" />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${200 + i * 300} ${1300 + Math.sin(t * 3 + i) * 6} q 30 -20 60 0 t 60 0`} stroke="#fff6" strokeWidth={4} fill="none" />)}
      <Hiker x={380} y={1460} t={t} s={0.95} pose={{ arm: -110, lean: 4 }} />
      <path d={`M 700 ${1320 + Math.sin(t * 3) * 10} q 60 90 0 120 q -60 -30 0 -120 Z`} fill={CYAN} stroke="#fff" strokeWidth={6} />
      <Card t={t} num="3" unit="DAYS · WATER" c={CYAN} />
    </S>
  );
};
const ThFood: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="night" /><Stars t={t} n={60} /><Forest y={1200} n={8} fill="#1d3f3a" /><rect y={1220} width={W} height={H} fill="url(#tgrass)" />
      <Flame x={540} y={1380} s={1.2} t={t} />
      <g transform={`translate(760 1300) rotate(${Math.sin(t * 2) * 8})`}>
        <circle r={60} fill="#e23b3b" /><path d="M 0 -60 q 10 -30 30 -36" stroke="#6b3f22" strokeWidth={8} fill="none" /><ellipse cx={30} cy={-80} rx={22} ry={10} fill={GREEN} />
      </g>
      <Card t={t} num="3" unit="WEEKS · FOOD" c={GREEN} />
    </S>
  );
};
const ThRough: React.FC = () => {
  const { t } = useK();
  const d = ease((t - 0.3) / 2);
  return (
    <S><Sky kind="dusk" /><Hills y={1250} c1="#3a5a6a" c2="#24403f" />
      <path d={`M 120 1150 ${new Array(12).fill(0).map((_, i) => `L ${120 + (i + 1) * 70} ${1150 - Math.sin(i * 1.3 + t * 2) * 60}`).join(" ")}`} fill="none" stroke={GOLD} strokeWidth={10} strokeLinecap="round" strokeDasharray="1200" strokeDashoffset={1200 * (1 - d)} />
      <Big x={540} y={930} s={280} c={GOLD} o={ease((t - 0.3) * 2)}>≈</Big>
      <Pill x={540} y={1340} text="not exact limits" s={50} c="#fff" o={ease((t - 0.8) * 2)} />
    </S>
  );
};
const ThOrder: React.FC = () => {
  const { t } = useK();
  const items: [string, string][] = [["1  AIR", CYAN], ["2  SHELTER", ORANGE], ["3  WATER", CYAN], ["4  FOOD", GREEN]];
  return (
    <S><Sky kind="night" /><Stars t={t} n={50} />
      {items.map(([s, c], i) => {
        const p = ease((t - 0.4 - i * 0.9) * 2.5);
        return (
          <g key={i} opacity={p} transform={`translate(${(1 - p) * -200} 0)`}>
            <rect x={210} y={600 + i * 180} width={660} height={140} rx={34} fill="#000" opacity={0.5} stroke={c} strokeWidth={5} />
            <text x={270} y={695 + i * 180} fontFamily={fontFamily} fontSize={80} fontWeight={900} fill={c}>{s}</text>
          </g>
        );
      })}
    </S>
  );
};
const ThEnd: React.FC = () => {
  const { t } = useK();
  const icons = ["💨", "⛺", "💧", "🍎"];
  return (
    <S><Sky kind="dusk" /><Forest y={1200} n={8} fill="#24503a" /><rect y={1200} width={W} height={H} fill="url(#tgrass)" />
      <Hiker x={540} y={1440} t={t} s={0.95} pose={{ arm: -10, arm2: 10 }} />
      {icons.map((ic, i) => {
        const a = -150 + i * 40 + Math.sin(t * 2 + i) * 4;
        const x = 540 + Math.cos(a * Math.PI / 180) * 330, y = 1020 + Math.sin(a * Math.PI / 180) * 330;
        return <g key={i} opacity={ease((t - 0.3 - i * 0.3) * 3)}><circle cx={x} cy={y} r={70} fill="#000" opacity={0.5} /><text x={x} y={y + 28} textAnchor="middle" fontSize={80}>{ic}</text></g>;
      })}
      <Big x={540} y={860} s={150} c={GOLD} o={ease((t - 1.5) * 2)}>?</Big>
    </S>
  );
};
export const SurvivalThreeToon = makeLineShort({
  story: THREE_STORY,
  visuals: { hook: ThHook, air: ThAir, shelter: ThShelter, water: ThWater, food: ThFood, rough: ThRough, order: ThOrder, end: ThEnd },
  voiceDir: "gizem/survival_three/en", bed: "gizem/bed_clean_soul.m4a", Background: () => null, bg: "#0a1033",
});

/* =========================== 3) Signal =========================== */
const blastOn = (t: number) => { const c = t % 3.0; return c < 1.8 && c % 0.6 < 0.35; };
const SgHook: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="dusk" /><Mountains y={1100} c="#4a3a7a" /><Forest y={1200} n={9} fill="#1f4a3a" /><rect y={1200} width={W} height={H} fill="url(#tgrass)" />
      <Hiker x={720} y={1430} t={t} s={0.9} pose={{ arm: -160 + Math.sin(t * 3) * 15 }} flip />
      <Big x={330} y={1020} s={340} c={GOLD} o={ease((t - 0.5) * 2)}>3</Big>
    </S>
  );
};
const SgThree: React.FC = () => {
  const { t } = useK();
  const icons: [string, number][] = [["🔥", 0], ["🪨", 1], ["💡", 2]];
  return (
    <S><Sky kind="night" /><Stars t={t} n={60} />
      {[0, 1, 2].map((row) => (
        <g key={row} opacity={ease((t - 0.3 - row * 0.5) * 2.5)}>
          {[0, 1, 2].map((i) => {
            const pulse = 1 + 0.1 * Math.sin(t * 6 + i + row);
            return <text key={i} x={290 + i * 250} y={720 + row * 230} textAnchor="middle" fontSize={130 * pulse}>{icons[row][0]}</text>;
          })}
        </g>
      ))}
      <Pill x={540} y={1340} text="= HELP" s={76} c={GOLD} o={ease((t - 1.8) * 2)} />
    </S>
  );
};
const SgWhistle: React.FC = () => {
  const { t } = useK();
  const on = blastOn(t);
  const n = t % 3.0 < 1.8 ? Math.min(3, Math.floor((t % 3.0) / 0.6) + 1) : 3;
  return (
    <S><Sky kind="dusk" /><Forest y={1200} n={8} fill="#24503a" /><rect y={1200} width={W} height={H} fill="url(#tgrass)" />
      <Hiker x={360} y={1440} t={t} s={1.05} pose={{ arm: -120 }} />
      <g transform={`translate(0 ${on ? -5 : 0})`}><Whistle x={470} y={1000} s={0.55} r={-10} /></g>
      <Waves x={530} y={990} t={t} on={on} len={300} />
      {[0, 1, 2].map((i) => <circle key={i} cx={420 + i * 120} cy={760} r={34} fill={i < n ? GOLD : "#fff"} opacity={i < n ? 1 : 0.3} />)}
    </S>
  );
};
const SgWhy: React.FC = () => {
  const { t } = useK();
  const v = ease((t - 0.3) * 1.5), w = ease((t - 1.3) * 0.8);
  return (
    <S><Sky kind="day" /><Mountains y={1250} c="#5a7ab8" /><Hills y={1300} c1="#4f9a5a" c2="#2f6a3f" />
      <Hiker x={140} y={1560} t={t} s={0.7} pose={{ arm: -120 }} />
      <g>
        <text x={240} y={840} fontFamily={fontFamily} fontSize={46} fontWeight={900} fill="#fff" stroke="#141a33" strokeWidth={6} paintOrder="stroke">VOICE</text>
        <rect x={240} y={866} width={760} height={34} rx={17} fill="#fff" opacity={0.3} />
        <rect x={240} y={866} width={220 * v} height={34} rx={17} fill="#fff" />
        <text x={240} y={1020} fontFamily={fontFamily} fontSize={46} fontWeight={900} fill={GOLD} stroke="#141a33" strokeWidth={6} paintOrder="stroke">WHISTLE</text>
        <rect x={240} y={1046} width={760} height={34} rx={17} fill="#fff" opacity={0.3} />
        <rect x={240} y={1046} width={760 * w} height={34} rx={17} fill={GOLD} />
      </g>
    </S>
  );
};
const SgFires: React.FC = () => {
  const { t } = useK();
  const pts: [number, number][] = [[540, 1080], [330, 1400], [750, 1400]];
  return (
    <S><Sky kind="night" /><Stars t={t} n={80} /><Forest y={1080} n={9} fill="#0f2a2a" /><rect y={1080} width={W} height={H} fill="#0f2a1f" />
      <path d="M 540 1080 L 330 1400 L 750 1400 Z" fill="none" stroke={GOLD} strokeWidth={6} strokeDasharray="16 14" opacity={ease((t - 2) * 2)} />
      {pts.map(([x, y], i) => <g key={i} opacity={ease((t - 0.4 - i * 0.6) * 3)}><Flame x={x} y={y} s={0.9} t={t} seed={i * 2} /></g>)}
    </S>
  );
};
const SgGround: React.FC = () => {
  const { t } = useK();
  const rock = (x: number, y: number, i: number) => <ellipse key={i} cx={x} cy={y} rx={22} ry={16} fill="#e8e2d0" stroke="#7a6a50" strokeWidth={4} />;
  // SOS made of rocks (top-down view of a meadow)
  const S1: [number, number][] = [[0, 0], [-40, 20], [-60, 60], [-30, 100], [10, 130], [20, 170], [-10, 210], [-50, 220]];
  const O1: [number, number][] = new Array(10).fill(0).map((_, i) => [Math.cos(i / 10 * Math.PI * 2) * 70, 110 + Math.sin(i / 10 * Math.PI * 2) * 110]);
  const groups: [number, [number, number][]][] = [[250, S1], [540, O1], [830, S1]];
  let k = 0;
  return (
    <S><rect width={W} height={H} fill="#5a9a4a" />
      {new Array(40).fill(0).map((_, i) => <path key={i} d={`M ${random(`gx${i}`) * W} ${300 + random(`gy${i}`) * 1500} l 8 -24 l 8 24`} stroke="#3f7a35" strokeWidth={4} fill="none" />)}
      <g transform="translate(0 980)">
        {groups.map(([gx, pts], gi) => pts.map(([px, py], i) => { const idx = k++; return <g key={`${gi}-${i}`} opacity={ease((t - 0.3) * 4 - idx * 0.15)}>{rock(gx + px + 40, py, idx)}</g>; }))}
      </g>
      <g opacity={0.35}><ellipse cx={560 + Math.sin(t) * 60} cy={760} rx={150} ry={60} fill="#000" /></g>
      <Heli x={540 + Math.sin(t) * 60} y={600} s={1.1} t={t} />
    </S>
  );
};
const SgMirror: React.FC = () => {
  const { t } = useK();
  const flash = 0.5 + 0.5 * Math.sin(t * 9);
  return (
    <S><Sky kind="desert" /><circle cx={160} cy={420} r={100} fill="#fff3b0" />
      <path d="M 0 1250 Q 300 1150 600 1240 T 1080 1220 L 1080 1920 L 0 1920 Z" fill="url(#tsand)" />
      <Hiker x={300} y={1460} t={t} s={0.95} pose={{ arm: -130 }} />
      <circle cx={360} cy={1010} r={30} fill="#fff" opacity={0.7 + 0.3 * flash} />
      <circle cx={360} cy={1010} r={160} fill="url(#tfire)" opacity={flash} />
      <line x1={360} y1={1010} x2={830} y2={640} stroke="#fff" strokeWidth={12} opacity={0.4 + 0.6 * flash} strokeLinecap="round" />
      <Heli x={860} y={620} s={0.8} t={t} />
      <Pill x={540} y={860} text="seen for miles" s={52} c={GOLD} o={ease((t - 1) * 2)} />
    </S>
  );
};
const SgEnd: React.FC = () => {
  const { t } = useK();
  const on = blastOn(t);
  const hx = 1200 - ease(t / 3) * 620;
  return (
    <S><Sky kind="dusk" /><Mountains y={1120} c="#4a3a7a" /><Forest y={1200} n={8} fill="#1f4a3a" /><rect y={1200} width={W} height={H} fill="url(#tgrass)" />
      <path d={`M ${hx} 640 L ${hx - 200} 1440 L ${hx + 200} 1440 Z`} fill="#fff8c0" opacity={0.18} />
      <Hiker x={500} y={1440} t={t} s={0.95} pose={{ arm: -120, arm2: -150 + Math.sin(t * 5) * 15 }} />
      <g transform={`translate(0 ${on ? -5 : 0})`}><Whistle x={600} y={1000} s={0.5} r={-10} /></g>
      <Waves x={650} y={990} t={t} on={on} len={220} />
      <Heli x={hx} y={620} s={1} t={t} />
    </S>
  );
};
export const SurvivalSignalToon = makeLineShort({
  story: SIG_STORY,
  visuals: { hook: SgHook, three: SgThree, whistle: SgWhistle, why: SgWhy, fires: SgFires, ground: SgGround, mirror: SgMirror, end: SgEnd },
  voiceDir: "gizem/survival_signal/en", bed: "gizem/bed_clean_soul.m4a", Background: () => null, bg: "#0a1033",
});

// keep unused helpers referenced for future episodes
void Txt; void PINK;
