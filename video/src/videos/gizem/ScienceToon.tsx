// Cartoon Shorts (2026-12-31): why smoking is addictive, what if Earth spun twice as fast, what if Earth had rings.
// Sources — smoking: NIDA "Tobacco, Nicotine, and E-Cigarettes Research Report" (nicotine reaches brain within ~10 s,
// nAChR, dopamine, receptor upregulation, withdrawal), CDC, NHS (cravings ease within weeks). Information only, no promotion.
// Spin: NASA / NOAA (equatorial rotation ~1,670 km/h, centrifugal effect, equatorial bulge, Coriolis). Rings: NASA Space Place,
// Tomkins et al. 2024, Earth and Planetary Science Letters (possible ring ~466 Myr ago). No real people shown.
import React from "react";
import { random } from "remotion";
import { buildStory, fontFamily, makeLineShort, RawScene, storyFrames, W, H } from "./LineKit";
import { VSEC } from "./vsec";
import { ease, Stars, useK } from "./XmasKit";
import { Big, Clock, Hiker, Hills, Pill, S, Sky } from "./SurvivalToon";

const GOLD = "#ffcc00", CYAN = "#6fe3ff", RED = "#ff5c5c", BLUE = "#3a7ae0", GREEN = "#7be0a6", PINK = "#ff8ab0", PURPLE = "#9a6ae0";
const bed = "gizem/bed_clean_soul.m4a";
const mk = (slug: string, story: ReturnType<typeof buildStory>, visuals: Record<string, React.FC>) =>
  makeLineShort({ story, visuals, voiceDir: `gizem/${slug}/en`, bed, Background: () => null, bg: "#0a1033" });

/* ---------- shared ---------- */
const Brain: React.FC<{ x: number; y: number; s?: number; glow?: number; t: number }> = ({ x, y, s = 1, glow = 0, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={260} fill={GOLD} opacity={glow * (0.25 + 0.1 * Math.sin(t * 6))} />
    <path d="M -200 20 C -230 -120 -120 -220 0 -200 C 120 -220 230 -120 200 20 C 210 120 100 170 0 150 C -100 170 -210 120 -200 20 Z" fill={PINK} stroke="#c85a80" strokeWidth={10} />
    <line x1={0} y1={-195} x2={0} y2={150} stroke="#c85a80" strokeWidth={8} />
    {[[-120, -100, -60, -40], [-150, 20, -80, 60], [80, -120, 140, -50], [60, 30, 150, 70], [-60, 90, -20, 130], [40, -60, 100, -10]].map(([a, b, c, d], i) => <path key={i} d={`M ${a} ${b} Q ${(a + c) / 2 + 30} ${(b + d) / 2 - 30} ${c} ${d}`} stroke="#c85a80" strokeWidth={8} fill="none" strokeLinecap="round" />)}
  </g>
);
const Molecule: React.FC<{ x: number; y: number; s?: number; c?: string; r?: number }> = ({ x, y, s = 1, c = PURPLE, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {[[0, 0], [50, -30], [50, 30], [-50, -30], [-50, 30]].map(([a, b], i) => <g key={i}><line x1={0} y1={0} x2={a} y2={b} stroke="#fff" strokeWidth={6} /><circle cx={a} cy={b} r={i ? 20 : 28} fill={i ? "#fff" : c} stroke="#141a33" strokeWidth={4} /></g>)}
  </g>
);
const Receptor: React.FC<{ x: number; y: number; filled?: number; c?: string }> = ({ x, y, filled = 0, c = PURPLE }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M -60 0 L -60 -60 L -24 -60 L -24 -24 L 24 -24 L 24 -60 L 60 -60 L 60 0 Z" fill="#5ab8a8" stroke="#fff" strokeWidth={4} />
    <g transform={`translate(0 ${-60 - (1 - filled) * 160})`} opacity={filled > 0 ? 1 : 0}><rect x={-22} y={-20} width={44} height={56} rx={10} fill={c} stroke="#fff" strokeWidth={3} /></g>
  </g>
);
const Earth: React.FC<{ x: number; y: number; r: number; t: number; spin?: number; squash?: number }> = ({ x, y, r, t, spin = 1, squash = 0 }) => {
  const o = (t * spin * 120) % (r * 4);
  return (
    <g transform={`translate(${x} ${y}) scale(${1 + squash} ${1 - squash})`}>
      <defs><clipPath id={`ec${r}`}><circle r={r} /></clipPath></defs>
      <circle r={r} fill={BLUE} stroke="#fff" strokeWidth={6} />
      <g clipPath={`url(#ec${r})`}>{[-2, -1, 0, 1].map((k) => <g key={k} transform={`translate(${o + k * r * 4 - r * 2} 0)`}><ellipse cx={-r * 0.3} cy={-r * 0.3} rx={r * 0.35} ry={r * 0.25} fill={GREEN} /><ellipse cx={r * 0.5} cy={r * 0.2} rx={r * 0.28} ry={r * 0.4} fill={GREEN} /><ellipse cx={r * 1.2} cy={-r * 0.1} rx={r * 0.3} ry={r * 0.2} fill={GREEN} /></g>)}
        <path d={`M ${-r} 0 A ${r} ${r * 0.25} 0 0 0 ${r} 0`} stroke="#ffffff55" strokeWidth={3} fill="none" /></g>
    </g>
  );
};
const RingsBack: React.FC<{ x: number; y: number; r: number; tilt?: number }> = ({ x, y, r, tilt = -14 }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`}>{[1.5, 1.75, 2.0].map((k, i) => <path key={i} d={`M ${-r * k} 0 A ${r * k} ${r * k * 0.22} 0 0 1 ${r * k} 0`} stroke={["#e8d8b8", "#c8b898", "#f4ecd8"][i]} strokeWidth={r * 0.14} fill="none" opacity={0.9} />)}</g>
);
const RingsFront: React.FC<{ x: number; y: number; r: number; tilt?: number }> = ({ x, y, r, tilt = -14 }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`}>{[1.5, 1.75, 2.0].map((k, i) => <path key={i} d={`M ${-r * k} 0 A ${r * k} ${r * k * 0.22} 0 0 0 ${r * k} 0`} stroke={["#e8d8b8", "#c8b898", "#f4ecd8"][i]} strokeWidth={r * 0.14} fill="none" opacity={0.95} />)}</g>
);
const SkyArch: React.FC<{ cx: number; cy: number; R: number; thin?: number; o?: number }> = ({ cx, cy, R, thin = 1, o = 1 }) => (
  <g opacity={o}>{[0, 1, 2].map((i) => <path key={i} d={`M ${cx - R - i * 40} ${cy} A ${R + i * 40} ${(R + i * 40) * thin} 0 0 1 ${cx + R + i * 40} ${cy}`} stroke={["#f4ecd8", "#d8c8a8", "#e8dcc0"][i]} strokeWidth={30} fill="none" opacity={0.85} />)}</g>
);

/* =========================== 1) Why smoking is addictive =========================== */
const VS = VSEC.smoking;
export const SM_STORY = buildStory([
  ["hook", "Why is it so hard to quit?", "quit?", "", "Why is smoking so hard to quit? It's not just a habit. It's chemistry.", VS.hook],
  ["seconds", "~10 seconds to the brain", "10 seconds", "FACT", "When you inhale, nicotine reaches the brain in about ten seconds.", VS.seconds],
  ["key", "A key in a lock", "key", "", "It fits into receptors in the brain like a key in a lock.", VS.key],
  ["dopamine", "Dopamine hit", "Dopamine", "FACT", "That releases dopamine, the brain's reward signal. You feel a quick lift.", VS.dopamine],
  ["fade", "It fades fast", "fades", "", "But the effect fades fast, and the brain starts asking for more.", VS.fade],
  ["receptors", "More receptors", "More", "FACT", "Over time, the brain grows extra nicotine receptors, so it needs more to feel normal.", VS.receptors],
  ["withdrawal", "Withdrawal", "Withdrawal", "", "Without it, people feel restless, anxious and grumpy. That's withdrawal.", VS.withdrawal],
  ["habits", "Habits = triggers", "triggers", "", "Habits make it stronger: coffee, stress, breaks, all become triggers.", VS.habits],
  ["end", "Cravings fade", "fade", "", "The good news: cravings fade with time after quitting. Did you know how it works?", VS.end],
] as RawScene[]);
export const SM_FRAMES = storyFrames(SM_STORY);

const SmHook: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="night" /><Stars t={t} n={40} />
      <g transform="translate(540 1050)"><rect x={-220} y={-30} width={440} height={60} rx={10} fill="#fff" /><rect x={120} y={-30} width={100} height={60} rx={10} fill="#e8904a" />
        <circle cx={-232} cy={0} r={22} fill={RED} opacity={0.7 + 0.3 * Math.sin(t * 8)} />
        {[0, 1, 2].map((i) => { const p = (t * 0.4 + i / 3) % 1; return <ellipse key={i} cx={-250 - p * 60} cy={-40 - p * 260} rx={30 + p * 70} ry={20 + p * 40} fill="#ccc" opacity={(1 - p) * 0.5} />; })}</g>
      <circle cx={540} cy={1050} r={320} fill="none" stroke={RED} strokeWidth={22} opacity={ease((t - 1.5) * 2)} />
      <line x1={316} y1={826} x2={764} y2={1274} stroke={RED} strokeWidth={22} opacity={ease((t - 1.5) * 2)} />
    </S>
  );
};
const SmSeconds: React.FC = () => {
  const { t } = useK();
  const p = Math.min(1, t / 3.5);
  const n = Math.min(10, Math.floor(t * 2.9));
  return (
    <S><Sky kind="night" />
      <path d="M 200 1400 C 300 1100 500 1000 540 820" stroke="#ffffff33" strokeWidth={30} fill="none" strokeLinecap="round" />
      <Brain x={540} y={760} s={0.6} t={t} />
      <g transform={`translate(${200 + (540 - 200) * p - Math.sin(p * Math.PI) * 120} ${1400 - (1400 - 840) * p})`}><Molecule x={0} y={0} s={0.7} r={t * 90} /></g>
      <Big x={820} y={1300} s={150} c={GOLD}>{n}s</Big>
    </S>
  );
};
const SmKey: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="night" /><rect y={1180} width={W} height={H} fill="#2a3a5a" />
      {[0, 1, 2, 3].map((i) => <Receptor key={i} x={190 + i * 233} y={1180} filled={ease((t - 0.5 - i * 0.5) * 1.5)} />)}
      <Pill x={540} y={820} text="🔑 → 🔒" s={70} c="#fff" />
    </S>
  );
};
const SmDopamine: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="night" /><Stars t={t} n={40} />
      <Brain x={540} y={1060} s={1.1} glow={ease((t - 0.4) * 2)} t={t} />
      {new Array(14).fill(0).map((_, i) => { const a = i / 14 * Math.PI * 2 + t * 0.6, rr = 200 + ((t * 120 + i * 30) % 220); return <circle key={i} cx={540 + Math.cos(a) * rr} cy={1060 + Math.sin(a) * rr * 0.8} r={12} fill={GOLD} opacity={1 - (rr - 200) / 220} />; })}
      <Pill x={540} y={700} text="DOPAMINE" s={64} c={GOLD} />
    </S>
  );
};
const SmFade: React.FC = () => {
  const { t } = useK();
  const g = Math.max(0, 1 - t / 3);
  return (
    <S><Sky kind="night" />
      <Brain x={540} y={1000} s={0.9} glow={g} t={t} />
      <rect x={290} y={1300} width={500} height={50} rx={25} fill="#ffffff22" /><rect x={290} y={1300} width={500 * g} height={50} rx={25} fill={GOLD} />
      <g opacity={ease((t - 2.5) * 2)}><ellipse cx={820} cy={700} rx={170} ry={90} fill="#fff" /><path d="M 760 780 L 730 840 L 800 785 Z" fill="#fff" /><text x={820} y={724} textAnchor="middle" fontFamily={fontFamily} fontSize={64} fontWeight={900} fill="#141a33">MORE!</text></g>
    </S>
  );
};
const SmReceptors: React.FC = () => {
  const { t } = useK();
  const n = 3 + Math.min(6, Math.floor(t * 1.6));
  return (
    <S><Sky kind="night" /><rect y={1180} width={W} height={H} fill="#2a3a5a" />
      {new Array(n).fill(0).map((_, i) => <g key={i} opacity={ease((t - (i - 3) * 0.6) * 2)}><Receptor x={110 + i * 107} y={1180} filled={i < 3 ? 1 : 0} /></g>)}
      <Pill x={540} y={820} text="needs more to feel normal" s={44} c={CYAN} />
    </S>
  );
};
const SmWithdrawal: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="dusk" /><Hills y={1300} c1="#5a6a8a" c2="#3a4a6a" />
      <Hiker x={540} y={1460} t={t} s={1.1} pose={{ shiver: 0.6, arm: 40, arm2: -40 }} />
      {[["😟", 300, 800], ["😤", 780, 820], ["😰", 540, 700]].map(([e, x, y], i) => <text key={i} x={(x as number) + Math.sin(t * 3 + i) * 10} y={y as number} fontSize={100} textAnchor="middle" opacity={ease((t - 0.4 - i * 0.6) * 2)}>{e}</text>)}
    </S>
  );
};
const SmHabits: React.FC = () => {
  const { t } = useK();
  const items = [["☕", "coffee"], ["😩", "stress"], ["⏸️", "breaks"]];
  return (
    <S><Sky kind="night" /><Stars t={t} n={30} />
      <Brain x={540} y={1200} s={0.6} t={t} />
      {items.map(([e, l], i) => { const x = 200 + i * 340; return <g key={i} opacity={ease((t - 0.4 - i * 0.6) * 2)}><circle cx={x} cy={800} r={90} fill="#000" opacity={0.4} /><text x={x} y={835} fontSize={90} textAnchor="middle">{e}</text><Pill x={x} y={940} text={l} s={36} c={GOLD} /><line x1={x} y1={980} x2={540} y2={1100} stroke={GOLD} strokeWidth={5} strokeDasharray="12 10" strokeDashoffset={-t * 40} /></g>; })}
    </S>
  );
};
const SmEnd: React.FC = () => {
  const { t } = useK();
  const g = ease(t / 3);
  return (
    <S><Sky kind="day" /><Hills y={1300} c1="#6ab85a" c2="#4a9a3f" />
      <Hiker x={360} y={1460} t={t} s={1} pose={{ arm: -150, arm2: 150 }} />
      <rect x={600} y={900} width={380} height={44} rx={22} fill="#ffffff55" /><rect x={600} y={900} width={380 * (1 - g * 0.85)} height={44} rx={22} fill={RED} />
      <text x={790} y={870} textAnchor="middle" fontFamily={fontFamily} fontSize={40} fontWeight={900} fill="#141a33">CRAVINGS</text>
      <Clock x={790} y={1120} t={t} speed={4} c={GREEN} />
    </S>
  );
};
export const SmokingShort = mk("smoking", SM_STORY, { hook: SmHook, seconds: SmSeconds, key: SmKey, dopamine: SmDopamine, fade: SmFade, receptors: SmReceptors, withdrawal: SmWithdrawal, habits: SmHabits, end: SmEnd });

/* =========================== 2) What if Earth spun twice as fast? =========================== */
const VP = VSEC.whatif_spin;
export const SP_STORY = buildStory([
  ["hook", "Spin twice as fast?", "twice", "", "What if Earth spun twice as fast?", VP.hook],
  ["day", "A 12-hour day", "12-hour", "", "A full day would last only 12 hours. Six hours of light, six of dark.", VP.day],
  ["speed", "1,670 → 3,340 km/h", "3,340 km/h", "FACT", "At the equator, the ground already moves about 1,670 kilometers per hour. That would double.", VP.speed],
  ["lighter", "A bit lighter", "lighter", "", "You'd weigh a little less at the equator, as the spin pushes outward.", VP.lighter],
  ["oceans", "Oceans move", "Oceans", "", "Oceans would slowly pile up toward the equator, flooding coasts there.", VP.oceans],
  ["winds", "Wilder storms", "storms", "", "Winds and storms would get stronger and spin harder.", VP.winds],
  ["bulge", "A fatter middle", "bulge", "", "And Earth itself would bulge even more around the middle.", VP.bulge],
  ["end", "A 12-hour day?", "12-hour", "", "Shorter days, wilder weather. Would you like a 12-hour day?", VP.end],
] as RawScene[]);
export const SP_FRAMES = storyFrames(SP_STORY);

const SpHook: React.FC = () => { const { t } = useK(); return (<S><rect width={W} height={H} fill="#03050f" /><Stars t={t} n={120} /><Earth x={540} y={1050} r={300} t={t} spin={1 + ease((t - 0.5) * 1.5) * 3} />{[0, 1, 2].map((i) => <path key={i} d={`M ${200 - i * 30} ${800 + i * 40} A 380 380 0 0 1 ${880 + i * 30} ${800 + i * 40}`} stroke={CYAN} strokeWidth={8} fill="none" strokeDasharray="30 20" strokeDashoffset={-t * 200} opacity={0.6} />)}</S>); };
const SpDay: React.FC = () => {
  const { t } = useK();
  const a = t * 1.6;
  return (
    <S><rect width={W} height={H} fill="#03050f" /><Stars t={t} n={80} />
      <circle cx={130} cy={1050} r={90} fill="#fff3b0" /><circle cx={130} cy={1050} r={160} fill={GOLD} opacity={0.2} />
      <Earth x={600} y={1050} r={250} t={t} spin={3} />
      <path d="M 600 800 A 250 250 0 0 1 600 1300 Z" fill="#000" opacity={0.5} />
      <g transform="translate(860 760)"><circle r={90} fill="#fff" stroke="#141a33" strokeWidth={8} /><line x1={0} y1={0} x2={0} y2={-70} stroke={RED} strokeWidth={8} strokeLinecap="round" transform={`rotate(${a * 57})`} /></g>
      <Pill x={540} y={700} text="12 h = 6 light + 6 dark" s={44} c={GOLD} />
    </S>
  );
};
const SpSpeed: React.FC = () => {
  const { t } = useK();
  const v = Math.round(1670 + 1670 * ease((t - 3) / 3));
  const ang = -120 + 120 * (v - 1670) / 1670 + 60;
  return (
    <S><Sky kind="night" /><Stars t={t} n={40} />
      <g transform="translate(540 1150)"><path d="M -300 0 A 300 300 0 0 1 300 0" stroke="#ffffff33" strokeWidth={40} fill="none" /><path d="M -300 0 A 300 300 0 0 1 300 0" stroke={v > 2000 ? RED : GREEN} strokeWidth={40} fill="none" strokeDasharray={`${Math.PI * 300 * (0.4 + 0.6 * (v - 1670) / 1670)} 9999`} /><line x1={0} y1={0} x2={0} y2={-250} stroke="#fff" strokeWidth={12} strokeLinecap="round" transform={`rotate(${ang})`} /><circle r={24} fill="#fff" /></g>
      <Big x={540} y={1300} s={110} c={GOLD}>{v.toLocaleString("en-US")}</Big>
      <Pill x={540} y={760} text="km/h at the equator" s={46} c={CYAN} />
    </S>
  );
};
const SpLighter: React.FC = () => {
  const { t } = useK();
  const kg = (70 - 0.8 * ease((t - 1) / 2)).toFixed(1);
  return (
    <S><Sky kind="day" /><Hills y={1350} c1="#d8b878" c2="#c8a060" />
      <rect x={330} y={1400} width={420} height={60} rx={16} fill="#e8e8f0" stroke="#9aa6b8" strokeWidth={6} />
      <Hiker x={540} y={1400} t={t} s={1} pose={{ arm: 20, arm2: -20 }} />
      <rect x={430} y={1420} width={220} height={30} rx={8} fill="#141a33" />
      <text x={540} y={1444} textAnchor="middle" fontFamily={fontFamily} fontSize={26} fontWeight={900} fill={GREEN}>{kg} kg</text>
      {[0, 1, 2].map((i) => <Big key={i} x={300 + i * 240} y={780 - ((t * 60 + i * 30) % 90)} s={70} c={CYAN} o={0.7}>↑</Big>)}
    </S>
  );
};
const SpOceans: React.FC = () => {
  const { t } = useK();
  const p = ease((t - 0.4) / 3);
  return (
    <S><rect width={W} height={H} fill="#03050f" /><Stars t={t} n={80} />
      <g transform="translate(540 1050)"><circle r={300} fill="#c8a878" stroke="#fff" strokeWidth={6} />
        <ellipse rx={300 + 30 * p} ry={300 * (1 - 0.55 * p)} fill={BLUE} opacity={0.9} />
        <ellipse cx={-80} cy={-200 + 60 * p} rx={90} ry={50} fill={GREEN} /><ellipse cx={100} cy={210 - 60 * p} rx={80} ry={40} fill={GREEN} /></g>
      <Pill x={540} y={760} text="water → equator" s={46} c={CYAN} />
    </S>
  );
};
const SpWinds: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="night" /><rect y={1300} width={W} height={H} fill="#2f5a8a" />
      <g transform={`translate(540 1000) rotate(${t * 220})`}>{[0, 1, 2, 3].map((i) => <path key={i} d="M 0 0 C 120 -40 220 40 280 160" stroke="#e8eef8" strokeWidth={50 - i * 8} fill="none" strokeLinecap="round" transform={`rotate(${i * 90})`} opacity={0.85} />)}<circle r={36} fill="#2a3a5a" /></g>
      {new Array(8).fill(0).map((_, i) => <line key={i} x1={((t * 700 + i * 160) % 1300) - 150} y1={1340 + i * 18} x2={((t * 700 + i * 160) % 1300) - 20} y2={1340 + i * 18} stroke="#fff" strokeWidth={4} opacity={0.5} />)}
    </S>
  );
};
const SpBulge: React.FC = () => { const { t } = useK(); const q = 0.18 * ease((t - 0.4) * 1.2); return (<S><rect width={W} height={H} fill="#03050f" /><Stars t={t} n={80} /><Earth x={540} y={1050} r={280} t={t} spin={3} squash={q} />{[-1, 1].map((d) => <Big key={d} x={540 + d * 420} y={1080} s={80} c={GOLD} o={ease((t - 1) * 2)}>{d < 0 ? "←" : "→"}</Big>)}</S>); };
const SpEnd: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="dusk" /><Hills y={1300} c1="#5a8a5a" c2="#3a6a3f" />
      <g transform="translate(540 960)"><circle r={200} fill="#fff" stroke="#141a33" strokeWidth={10} />{new Array(12).fill(0).map((_, i) => <line key={i} x1={0} y1={-170} x2={0} y2={-190} stroke="#141a33" strokeWidth={6} transform={`rotate(${i * 30})`} />)}<line x1={0} y1={0} x2={0} y2={-150} stroke={RED} strokeWidth={10} strokeLinecap="round" transform={`rotate(${t * 180})`} /><line x1={0} y1={0} x2={0} y2={-100} stroke="#141a33" strokeWidth={12} strokeLinecap="round" transform={`rotate(${t * 30})`} /></g>
      <Big x={880} y={760} s={140} c={GOLD} o={ease((t - 0.6) * 2)}>?</Big>
    </S>
  );
};
export const WhatIfSpinShort = mk("whatif_spin", SP_STORY, { hook: SpHook, day: SpDay, speed: SpSpeed, lighter: SpLighter, oceans: SpOceans, winds: SpWinds, bulge: SpBulge, end: SpEnd });

/* =========================== 3) What if Earth had rings? =========================== */
const VR = VSEC.whatif_rings;
export const RG_STORY = buildStory([
  ["hook", "Rings like Saturn?", "Saturn?", "", "What if Earth had rings like Saturn?", VR.hook],
  ["arch", "A giant arch", "arch", "", "From most of the world, you'd see a giant bright arch across the sky.", VR.arch],
  ["equator", "At the equator: a line", "line", "", "But from the equator, the rings would look like a thin line, seen edge on.", VR.equator],
  ["night", "Brighter nights", "nights", "", "At night, they'd shine with sunlight, so nights would never be fully dark.", VR.night],
  ["shadow", "Colder winters", "Colder", "", "Their shadow would fall on one hemisphere in winter, making it even colder.", VR.shadow],
  ["satellites", "Tricky launches", "Tricky", "", "And launching rockets and satellites would get much trickier.", VR.satellites],
  ["past", "466 million years ago?", "466", "MAYBE", "Fun fact: a recent study suggests Earth may have had a ring about 466 million years ago.", VR.past],
  ["end", "Rings in our sky?", "Rings", "", "Would you want to see rings in our sky?", VR.end],
] as RawScene[]);
export const RG_FRAMES = storyFrames(RG_STORY);

const City: React.FC<{ y: number; c?: string }> = ({ y, c = "#1a2040" }) => (
  <g fill={c}>{[[60, 180], [170, 260], [290, 200], [400, 320], [520, 240], [640, 300], [760, 210], [880, 280], [990, 190]].map(([x, h], i) => <rect key={i} x={x - 50} y={y - h} width={100} height={h} />)}<rect y={y} width={W} height={H - y} /></g>
);
const RgHook: React.FC = () => { const { t } = useK(); const o = ease((t - 0.3) * 1.5); return (<S><rect width={W} height={H} fill="#03050f" /><Stars t={t} n={120} /><g opacity={o}><RingsBack x={540} y={1050} r={250} /></g><Earth x={540} y={1050} r={250} t={t} /><g opacity={o}><RingsFront x={540} y={1050} r={250} /></g></S>); };
const RgArch: React.FC = () => { const { t } = useK(); return (<S><Sky kind="day" /><SkyArch cx={540} cy={1250} R={620} thin={0.75} o={ease((t - 0.3) * 1.5)} /><Hills y={1300} c1="#6ab85a" c2="#4a9a3f" /><Hiker x={300} y={1470} t={t} s={0.8} pose={{ arm: -150 }} /></S>); };
const RgEquator: React.FC = () => { const { t } = useK(); return (<S><Sky kind="day" /><line x1={0} y1={820} x2={W} y2={820} stroke="#f4ecd8" strokeWidth={10} opacity={ease((t - 0.3) * 2)} /><line x1={540} y1={380} x2={540} y2={1300} stroke="#f4ecd8" strokeWidth={0} /><rect y={1300} width={W} height={H} fill="#3a9a5a" />{[150, 380, 760, 950].map((x, i) => <g key={i} transform={`translate(${x} 1300)`}><path d={`M 0 0 Q ${10 + Math.sin(t + i) * 6} -150 ${20 + Math.sin(t + i) * 10} -300`} stroke="#8a6a3a" strokeWidth={22} fill="none" />{[0, 1, 2, 3].map((k) => <path key={k} d={`M ${20 + Math.sin(t + i) * 10} -300 q ${(k - 1.5) * 70} -40 ${(k - 1.5) * 130} 30`} stroke="#2a8a4a" strokeWidth={18} fill="none" />)}</g>)}<Pill x={540} y={760} text="edge-on = thin line" s={46} c={GOLD} /></S>); };
const RgNight: React.FC = () => { const { t } = useK(); return (<S><rect width={W} height={H} fill="#0a1040" /><Stars t={t} n={60} /><SkyArch cx={540} cy={1250} R={600} thin={0.7} /><rect width={W} height={H} fill="#fff3d0" opacity={0.06 + 0.02 * Math.sin(t)} /><City y={1320} />{new Array(14).fill(0).map((_, i) => <rect key={i} x={30 + i * 75} y={1180 + (i % 3) * 40} width={20} height={26} fill="#ffd27a" opacity={0.7} />)}</S>); };
const RgShadow: React.FC = () => {
  const { t } = useK();
  return (
    <S><rect width={W} height={H} fill="#03050f" /><Stars t={t} n={80} />
      <circle cx={120} cy={1050} r={80} fill="#fff3b0" />
      {[0, 1, 2].map((i) => <line key={i} x1={210} y1={980 + i * 70} x2={300} y2={980 + i * 70} stroke={GOLD} strokeWidth={6} />)}
      <RingsBack x={620} y={1050} r={240} tilt={-24} /><Earth x={620} y={1050} r={240} t={t} /><RingsFront x={620} y={1050} r={240} tilt={-24} />
      <path d="M 420 940 Q 620 900 840 960 L 820 1010 Q 620 950 430 990 Z" fill="#000" opacity={0.45} />
      <Pill x={540} y={760} text="❄ ring shadow = colder" s={44} c={CYAN} />
    </S>
  );
};
const RgSatellites: React.FC = () => {
  const { t } = useK();
  const y = 1400 - Math.min(t, 3) * 180;
  return (
    <S><Sky kind="night" /><Stars t={t} n={50} /><SkyArch cx={540} cy={1250} R={560} thin={0.7} />
      <g transform={`translate(540 ${y})`}><path d="M -30 60 L -30 -80 L 0 -140 L 30 -80 L 30 60 Z" fill="#e8ecf4" /><path d="M -30 30 L -60 70 L -30 60 Z M 30 30 L 60 70 L 30 60 Z" fill={RED} /><path d={`M -20 60 Q 0 ${140 + Math.sin(t * 20) * 20} 20 60 Z`} fill="#ffb03a" /></g>
      <g opacity={ease((t - 2.6) * 3)}><circle cx={540} cy={860} r={60} fill="#ffb03a" opacity={0.6} /><Big x={760} y={800} s={110} c={RED}>!</Big></g>
    </S>
  );
};
const RgPast: React.FC = () => {
  const { t } = useK();
  return (
    <S><rect width={W} height={H} fill="#03050f" /><Stars t={t} n={100} />
      <RingsBack x={540} y={1080} r={240} tilt={-10} />
      <g transform="translate(540 1080)"><circle r={240} fill="#3a6aa8" stroke="#fff" strokeWidth={6} /><ellipse cx={-40} cy={-30} rx={150} ry={110} fill="#8ab05a" /></g>
      <RingsFront x={540} y={1080} r={240} tilt={-10} />
      <Big x={540} y={760} s={110} c={GOLD}>466 Myr</Big>
    </S>
  );
};
const RgEnd: React.FC = () => { const { t } = useK(); return (<S><Sky kind="dusk" /><SkyArch cx={540} cy={1250} R={600} thin={0.7} /><Hills y={1300} c1="#5a7a5a" c2="#3a5a3f" /><Big x={540} y={900} s={150} c={GOLD} o={ease((t - 0.4) * 2)}>?</Big></S>); };
export const WhatIfRingsShort = mk("whatif_rings", RG_STORY, { hook: RgHook, arch: RgArch, equator: RgEquator, night: RgNight, shadow: RgShadow, satellites: RgSatellites, past: RgPast, end: RgEnd });

void random; void H;
