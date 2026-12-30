// Cartoon Shorts pack (2026-12-30): oceans drained, body limits, eye (cornea) transplant, tooth filling,
// Turkish coffee origin, potato chips origin. Fully drawn, no photos, no real people.
// Sources — oceans: NOAA (71%, avg depth ~3.7 km, salt layer >500 ft/166 m, plankton ~half of O2), Mid-ocean ridge ~65,000 km,
// Challenger Deep ~10.9 km; UNESCO (~3 million shipwrecks). Body: NASA (≈15 s consciousness in vacuum), USCG/NOAA cold-water
// chart (0 °C: unconscious <15 min, survival 15–45 min), Guinness/Randy Gardner 1964 (~264 h awake). Eye: NYU Langone 2023
// whole-eye transplant (no vision), optic nerve ~1.2 M fibres, cornea avascular, typical graft ~7.5–8.5 mm, eye-bank storage.
// Tooth: ADA/NHS. Coffee: UNESCO 2013 "Turkish coffee culture and tradition", Ottoman coffeehouses c. 1554, Murad IV ban.
// Chips: Kitchiner "The Cook's Oracle" (1817), Saratoga chips (1850s legend), wax-paper bags 1920s, Tayto 1954 cheese & onion.
import React from "react";
import { random } from "remotion";
import { buildStory, fontFamily, makeLineShort, RawScene, storyFrames, W, H } from "./LineKit";
import { VSEC } from "./vsec";
import { ease, Snow, Stars, useK } from "./XmasKit";
import { Big, Bottle, Card, Clock, Flame, Hiker, Hills, Mountains, Pill, S, Sky, Thermo } from "./SurvivalToon";

const GOLD = "#ffcc00", CYAN = "#6fe3ff", RED = "#ff5c5c", ORANGE = "#ff8a2a", GREEN = "#7be0a6", PINK = "#ff5c8a", BLUE = "#2f7fd6";
const SEA = "#1f6fc4", SEA_D = "#0d3a78", SAND = "#e9c27a", SAND_D = "#b98a45";
const bed = "gizem/bed_clean_soul.m4a";
const mk = (slug: string, story: ReturnType<typeof buildStory>, visuals: Record<string, React.FC>) =>
  makeLineShort({ story, visuals, voiceDir: `gizem/${slug}/en`, bed, Background: () => null, bg: "#0a1033" });

const Seafloor: React.FC<{ y: number }> = ({ y }) => (
  <path d={`M 0 ${y} Q 200 ${y - 60} 380 ${y + 20} T 760 ${y - 10} T 1080 ${y + 30} L 1080 ${H} L 0 ${H} Z`} fill={SAND_D} />
);
const Ship: React.FC<{ x: number; y: number; s?: number; r?: number; wreck?: boolean }> = ({ x, y, s = 1, r = 0, wreck }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M -160 0 L 160 0 L 120 70 L -120 70 Z" fill={wreck ? "#6b4a2a" : "#c8402a"} />
    <rect x={-80} y={-60} width={120} height={60} fill={wreck ? "#8a6a4a" : "#f2f2f2"} />
    <rect x={10} y={-110} width={30} height={50} fill={wreck ? "#5a3a24" : "#333"} />
    {wreck && <path d="M -40 20 L -10 40 L -30 60" stroke="#3a2a1a" strokeWidth={6} fill="none" />}
  </g>
);
const Globe: React.FC<{ cx: number; cy: number; r: number; t: number; water?: number }> = ({ cx, cy, r, t, water = 1 }) => (
  <g>
    <circle cx={cx} cy={cy} r={r} fill={water > 0.5 ? BLUE : SAND} stroke="#fff" strokeWidth={6} />
    {[[-0.3, -0.25, 0.32, 0.22], [0.35, 0.1, 0.25, 0.35], [-0.15, 0.45, 0.2, 0.12]].map(([dx, dy, rx, ry], i) => (
      <ellipse key={i} cx={cx + dx * r + Math.sin(t * 0.5) * 6} cy={cy + dy * r} rx={rx * r} ry={ry * r} fill={GREEN} opacity={0.95} />
    ))}
  </g>
);

/* =========================== 1) What if the oceans drained? =========================== */
const VO = VSEC.whatif_oceans;
export const OC_STORY = buildStory([
  ["hook", "What if the oceans drained?", "drained?", "", "What if all the oceans drained away overnight?", VO.hook],
  ["cover", "71% of Earth", "71%", "FACT", "They cover about 71 percent of Earth, and they're almost 4 kilometers deep on average.", VO.cover],
  ["ridge", "A hidden mountain range", "mountain", "FACT", "First, you'd see the longest mountain range on Earth, running about 65,000 kilometers along the sea floor.", VO.ridge],
  ["trench", "Deeper than Everest", "Everest", "", "The Mariana Trench would be a canyon almost 11 kilometers deep. Deeper than Everest is tall.", VO.trench],
  ["wrecks", "Millions of shipwrecks", "shipwrecks", "", "Millions of shipwrecks would lie in the open, next to the cables that carry the internet.", VO.wrecks],
  ["salt", "A mountain of salt", "salt", "FACT", "The salt left behind could cover all the land in a layer over 150 meters thick.", VO.salt],
  ["rain", "Far less rain", "rain", "", "With no oceans, there'd be far less rain, and most land would turn to desert.", VO.rain],
  ["oxygen", "Half our oxygen", "oxygen", "FACT", "And we'd lose the ocean plankton that make about half the oxygen we breathe.", VO.oxygen],
  ["end", "What would you explore?", "explore?", "", "Good thing the oceans are staying. What would you explore first?", VO.end],
] as RawScene[]);
export const OC_FRAMES = storyFrames(OC_STORY);

const OcHook: React.FC = () => {
  const { t } = useK();
  const lvl = ease((t - 0.4) / 2.2);
  const top = 760 + 440 * lvl;
  return (
    <S><Sky kind="day" /><Seafloor y={1300} />
      <rect y={top} width={W} height={H - top} fill={SEA} opacity={0.9} />
      <Ship x={540} y={top - 40 + Math.sin(t * 2) * 6} s={0.8} r={lvl * 8} />
      <g transform={`translate(540 ${top + 110}) rotate(${t * 200})`}>
        {[0, 1, 2].map((i) => <path key={i} d={`M 0 0 Q 60 -20 90 ${30 + i * 10}`} stroke="#fff" strokeWidth={6} fill="none" transform={`rotate(${i * 120})`} opacity={1 - lvl * 0.5} />)}
      </g>
    </S>
  );
};
const OcCover: React.FC = () => {
  const { t } = useK();
  const p = ease((t - 0.3) / 1.5);
  return (
    <S><Sky kind="night" /><Stars t={t} n={70} />
      <Globe cx={540} cy={960} r={300} t={t} />
      <circle cx={540} cy={960} r={330} fill="none" stroke={CYAN} strokeWidth={18} strokeDasharray={`${2 * Math.PI * 330 * 0.71 * p} 9999`} transform="rotate(-90 540 960)" strokeLinecap="round" />
      <Big x={540} y={990} s={150} c="#fff" o={ease((t - 1) * 2)}>71%</Big>
      <Pill x={540} y={1400} text="avg depth ≈ 3.7 km" s={48} c={CYAN} o={ease((t - 2) * 2)} />
    </S>
  );
};
const OcRidge: React.FC = () => {
  const { t } = useK();
  const d = ease((t - 0.3) / 3);
  const pts = new Array(24).fill(0).map((_, i) => `L ${i * 50} ${1180 - (i % 2 ? 170 : 60) - random(`r${i}`) * 60}`).join(" ");
  return (
    <S><Sky kind="day" /><Seafloor y={1230} />
      <path d={`M 0 1260 ${pts} L 1150 1260 Z`} fill="#8a6a4a" stroke="#5a3a24" strokeWidth={6} strokeDasharray="4000" strokeDashoffset={4000 * (1 - d)} />
      <Pill x={540} y={820} text={`${Math.round(65000 * d).toLocaleString("en-US")} km`} s={64} c={GOLD} />
    </S>
  );
};
const OcTrench: React.FC = () => {
  const { t } = useK();
  const e = ease((t - 0.8) * 1.2);
  return (
    <S><Sky kind="day" />
      <path d="M 0 700 L 360 700 L 470 1340 L 610 1340 L 720 700 L 1080 700 L 1080 1920 L 0 1920 Z" fill={SAND_D} />
      <line x1={540} y1={710} x2={540} y2={1330} stroke={CYAN} strokeWidth={6} strokeDasharray="14 10" />
      <g transform={`translate(0 ${(1 - e) * -400})`} opacity={e}>
        <path d="M 470 1340 L 540 820 L 610 1340 Z" fill="#7a8aa8" /><path d="M 520 970 L 540 820 L 560 970 Z" fill="#fff" />
      </g>
      <Pill x={860} y={900} text="Everest 8.8 km" s={38} c="#fff" o={e} />
      <Pill x={860} y={1250} text="Trench ~11 km" s={44} c={CYAN} />
    </S>
  );
};
const OcWrecks: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="day" /><Seafloor y={1020} />
      <Ship x={260} y={1090} s={0.7} r={-18} wreck /><Ship x={800} y={1150} s={0.55} r={14} wreck /><Ship x={540} y={1260} s={0.45} r={-6} wreck />
      <path d="M -20 1330 Q 300 1270 540 1350 T 1100 1310" fill="none" stroke="#222" strokeWidth={16} />
      {[0, 1, 2, 3].map((i) => { const p = (t * 0.5 + i / 4) % 1; return <circle key={i} cx={-20 + p * 1120} cy={1330 + Math.sin(p * 6.3) * 20 - 10} r={12} fill={CYAN} />; })}
      <Pill x={540} y={860} text="~3 million wrecks" s={52} c={GOLD} o={ease((t - 0.6) * 2)} />
    </S>
  );
};
const OcSalt: React.FC = () => {
  const { t } = useK();
  const h = 460 * ease((t - 0.4) / 3);
  return (
    <S><Sky kind="day" /><Hills y={1400} c1="#7ab85a" c2="#4f8a3f" />
      <rect x={640} y={1000} width={170} height={500} fill="#5a6a8a" />{new Array(10).fill(0).map((_, i) => <rect key={i} x={660 + (i % 3) * 50} y={1030 + Math.floor(i / 3) * 110} width={30} height={60} fill="#ffd27a" />)}
      <rect y={1500 - h} width={W} height={h + 420} fill="#f4f4f4" />
      {new Array(30).fill(0).map((_, i) => <rect key={i} x={random(`sx${i}`) * W} y={1500 - h + random(`sy${i}`) * (h + 300)} width={10} height={10} fill="#d8dde8" transform={`rotate(45 ${random(`sx${i}`) * W} 0)`} />)}
      <Pill x={380} y={900} text="> 150 m of salt" s={50} c="#fff" o={ease((t - 1) * 2)} />
    </S>
  );
};
const OcRain: React.FC = () => {
  const { t } = useK();
  const dry = ease((t - 0.5) / 2.5);
  return (
    <S><Sky kind="desert" /><circle cx={540} cy={600} r={130} fill="#fff3b0" />
      <g opacity={1 - dry}>{[300, 720].map((x) => <g key={x}><ellipse cx={x} cy={820} rx={160} ry={70} fill="#e8eef8" />{[0, 1, 2, 3].map((i) => <line key={i} x1={x - 80 + i * 50} y1={890 + ((t * 300 + i * 40) % 200)} x2={x - 90 + i * 50} y2={920 + ((t * 300 + i * 40) % 200)} stroke={CYAN} strokeWidth={6} />)}</g>)}</g>
      <rect y={1200} width={W} height={H} fill={SAND} />
      {new Array(12).fill(0).map((_, i) => <path key={i} d={`M ${random(`c${i}`) * W} ${1250 + random(`d${i}`) * 500} l 40 30 l -20 40 l 50 20`} stroke={SAND_D} strokeWidth={5} fill="none" opacity={dry} />)}
    </S>
  );
};
const OcOxygen: React.FC = () => {
  const { t } = useK();
  const f = ease((t - 0.8) / 2.5);
  return (
    <S><Sky kind="night" /><Stars t={t} n={40} />
      {new Array(40).fill(0).map((_, i) => <circle key={i} cx={random(`px${i}`) * W} cy={700 + random(`py${i}`) * 900 + Math.sin(t + i) * 10} r={8 + random(`pr${i}`) * 10} fill={GREEN} opacity={(1 - f) * 0.9} />)}
      <circle cx={540} cy={1100} r={200} fill="#ffffff22" stroke="#fff" strokeWidth={8} />
      <path d="M 540 1100 L 540 900 A 200 200 0 0 1 540 1300 Z" fill={CYAN} opacity={1 - f * 0.8} />
      <Big x={540} y={1130} s={90} c="#fff">O₂</Big>
      <Pill x={540} y={780} text="≈ ½ of our oxygen" s={50} c={GREEN} />
    </S>
  );
};
const OcEnd: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="day" />
      <rect y={1000} width={W} height={H} fill={SEA} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-100 + ((t * 60 + i * 50) % 100)} ${1040 + i * 90} ${new Array(8).fill(0).map(() => "q 70 -24 140 0").join(" ")}`} stroke="#bfe7ff" strokeWidth={6} fill="none" opacity={0.6} />)}
      <Ship x={540} y={980 + Math.sin(t * 2) * 8} s={0.9} />
      <Big x={540} y={760} s={180} c={GOLD} o={ease((t - 0.8) * 2)}>?</Big>
    </S>
  );
};
export const WhatIfOceansShort = mk("whatif_oceans", OC_STORY, { hook: OcHook, cover: OcCover, ridge: OcRidge, trench: OcTrench, wrecks: OcWrecks, salt: OcSalt, rain: OcRain, oxygen: OcOxygen, end: OcEnd });

/* =========================== 2) Body limits =========================== */
const VB = VSEC.body_limits;
export const BL_STORY = buildStory([
  ["hook", "How long can you last?", "last?", "", "How long can the human body really last? Here are its limits.", VB.hook],
  ["breath", "No air: 1–2 minutes", "1–2 minutes", "", "Most people can hold their breath for about a minute or two.", VB.breath],
  ["space", "Space: 15 seconds", "15 seconds", "FACT", "In the vacuum of space, you'd stay conscious for only about 15 seconds.", VB.space],
  ["cold", "Ice water: under 1 hour", "1 hour", "", "In ice-cold water, you could pass out within about 15 minutes, and survive less than an hour.", VB.cold],
  ["water", "No water: ~3 days", "3 days", "", "Without water, most people last only about three days.", VB.water],
  ["sleep", "No sleep: 11 days", "11 days", "FACT", "The record for staying awake is about 11 days, set by a student in 1964.", VB.sleep],
  ["food", "No food: weeks", "weeks", "", "But without food, the body can last for weeks, burning its own fat.", VB.food],
  ["end", "Which one surprised you?", "surprised", "", "Our bodies are tougher than we think. Which one surprised you?", VB.end],
] as RawScene[]);
export const BL_FRAMES = storyFrames(BL_STORY);

const Stopwatch: React.FC<{ x: number; y: number; t: number; label: string; c?: string }> = ({ x, y, t, label, c = GOLD }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-24} y={-200} width={48} height={40} rx={8} fill="#ddd" />
    <circle r={170} fill="#fff" stroke="#141a33" strokeWidth={14} />
    <line x1={0} y1={0} x2={0} y2={-130} stroke={RED} strokeWidth={10} strokeLinecap="round" transform={`rotate(${t * 140})`} />
    <circle r={14} fill="#141a33" />
    <text x={0} y={95} textAnchor="middle" fontFamily={fontFamily} fontSize={48} fontWeight={900} fill={c} stroke="#141a33" strokeWidth={3} paintOrder="stroke">{label}</text>
  </g>
);
const BlHook: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="dusk" /><Hills y={1300} c1="#3a5a6a" c2="#24403f" />
      <Hiker x={540} y={1460} t={t} s={1.05} pose={{ arm: -150 + Math.sin(t * 3) * 10, arm2: 150 - Math.sin(t * 3) * 10 }} />
      {["💨", "💧", "😴", "🍎"].map((ic, i) => {
        const a = -160 + i * 47; const x = 540 + Math.cos(a * Math.PI / 180) * 340, y = 1020 + Math.sin(a * Math.PI / 180) * 300;
        return <g key={i} opacity={ease((t - 0.3 - i * 0.25) * 3)}><circle cx={x} cy={y} r={70} fill="#000" opacity={0.5} /><text x={x} y={y + 28} textAnchor="middle" fontSize={80}>{ic}</text></g>;
      })}
    </S>
  );
};
const BlBreath: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="day" />
      <rect y={900} width={W} height={H} fill={SEA} opacity={0.85} />
      <Hiker x={330} y={1560} t={t} s={0.95} pose={{ arm: -170, arm2: 170 }} />
      {new Array(6).fill(0).map((_, i) => { const p = (t * 0.6 + i / 6) % 1; return <circle key={i} cx={350 + Math.sin(i + t) * 20} cy={1150 - p * 300} r={10 + i * 3} fill="none" stroke="#fff" strokeWidth={4} opacity={1 - p} />; })}
      <Stopwatch x={780} y={1220} t={t} label="1–2 min" c={CYAN} />
    </S>
  );
};
const BlSpace: React.FC = () => {
  const { t } = useK();
  const n = Math.max(0, 15 - Math.floor(t * 2.5));
  return (
    <S><rect width={W} height={H} fill="#03050f" /><Stars t={t} n={120} />
      <circle cx={900} cy={1700} r={420} fill={BLUE} /><ellipse cx={820} cy={1560} rx={160} ry={70} fill={GREEN} />
      <g transform={`translate(${380 + Math.sin(t) * 20} ${1100}) rotate(${t * 8})`}>
        <circle r={110} fill="#e8ecf4" stroke="#9aa6b8" strokeWidth={8} /><ellipse cx={0} cy={-10} rx={70} ry={50} fill="#141a33" />
        <rect x={-90} y={100} width={180} height={200} rx={60} fill="#e8ecf4" />
      </g>
      <Big x={760} y={980} s={220} c={RED}>{n}s</Big>
    </S>
  );
};
const BlCold: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="night" /><Stars t={t} n={40} />
      <Hiker x={420} y={1520} t={t} s={1} pose={{ shiver: 1, tint: 0.8, arm: 30, arm2: -30 }} />
      <rect y={1240} width={W} height={H} fill="#4a8ac8" opacity={0.85} />
      {[[150, 1240, 120], [760, 1250, 160], [960, 1235, 90]].map(([x, y, w], i) => <path key={i} d={`M ${x} ${y} l ${w} 0 l -20 30 l ${-w + 40} 0 Z`} fill="#eef6ff" />)}
      <Clock x={800} y={900} t={t} speed={3} c={CYAN} />
      <Pill x={800} y={1110} text="15 min" s={48} c={CYAN} />
      <Snow t={t} n={50} />
    </S>
  );
};
const BlWater: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="desert" /><circle cx={820} cy={560} r={120} fill="#fff3b0" />
      <path d="M 0 1250 Q 300 1150 600 1240 T 1080 1220 L 1080 1920 L 0 1920 Z" fill={SAND} />
      <Hiker x={360} y={1460} t={t} s={0.95} pose={{ arm: -100, lean: 6 }} />
      <Bottle x={720} y={1420} fill={Math.max(0, 0.4 - t * 0.12)} s={0.9} />
      <Card t={t} num="3" unit="DAYS" c={CYAN} y={860} />
    </S>
  );
};
const BlSleep: React.FC = () => {
  const { t } = useK();
  const day = Math.min(11, 1 + Math.floor(t * 2.2));
  return (
    <S><Sky kind="night" /><Stars t={t} n={50} />
      <rect x={120} y={1260} width={600} height={120} rx={20} fill="#6b4a2a" /><rect x={140} y={1200} width={560} height={80} rx={30} fill="#e8eef8" /><rect x={150} y={1180} width={140} height={60} rx={20} fill="#fff" />
      <g transform="translate(220 1170)"><circle r={60} fill="#f2c49b" /><circle cx={-20} cy={-6} r={16} fill="#fff" /><circle cx={20} cy={-6} r={16} fill="#fff" /><circle cx={-20} cy={-6} r={7} fill="#222" /><circle cx={20} cy={-6} r={7} fill="#222" /></g>
      {[0, 1, 2].map((i) => <text key={i} x={800 + i * 60} y={1350} fontSize={70} textAnchor="middle">☕</text>)}
      <g transform="translate(780 900)"><rect x={-130} y={-130} width={260} height={260} rx={24} fill="#fff" /><rect x={-130} y={-130} width={260} height={70} rx={24} fill={RED} />
        <Big x={0} y={90} s={130} c="#141a33">{day}</Big></g>
      <Pill x={780} y={1100} text="days awake" s={40} c={GOLD} />
    </S>
  );
};
const BlFood: React.FC = () => {
  const { t } = useK();
  const f = 1 - 0.7 * ease((t - 0.5) / 3);
  return (
    <S><Sky kind="dusk" />
      <ellipse cx={540} cy={1300} rx={260} ry={60} fill="#fff" stroke="#ccc" strokeWidth={6} />
      <line x1={220} y1={1180} x2={220} y2={1360} stroke="#ccc" strokeWidth={10} /><line x1={860} y1={1180} x2={860} y2={1360} stroke="#ccc" strokeWidth={10} />
      <rect x={290} y={900} width={500} height={60} rx={30} fill="#ffffff33" /><rect x={290} y={900} width={500 * f} height={60} rx={30} fill={ORANGE} />
      <text x={540} y={870} textAnchor="middle" fontFamily={fontFamily} fontSize={44} fontWeight={900} fill="#fff">BODY FAT ENERGY</text>
      <Pill x={540} y={1110} text="WEEKS" s={64} c={GREEN} />
    </S>
  );
};
const BlEnd: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="day" /><Hills y={1300} c1="#5ab85a" c2="#3f8a3f" />
      <Hiker x={540} y={1460} t={t} s={1.1} pose={{ arm: -120 + Math.sin(t * 4) * 15, arm2: 120 - Math.sin(t * 4) * 15 }} />
      <Big x={540} y={820} s={160} c={GOLD} o={ease((t - 0.6) * 2)}>?!</Big>
    </S>
  );
};
export const BodyLimitsShort = mk("body_limits", BL_STORY, { hook: BlHook, breath: BlBreath, space: BlSpace, cold: BlCold, water: BlWater, sleep: BlSleep, food: BlFood, end: BlEnd });

/* =========================== 3) Eye (cornea) transplant =========================== */
const VE = VSEC.eye_transplant;
export const EY_STORY = buildStory([
  ["hook", "Can you transplant an eye?", "eye?", "", "Can doctors really transplant an eye?", VE.hook],
  ["nerve", "The optic nerve problem", "nerve", "FACT", "Not a working one, not yet. Its optic nerve has a million fibers that can't be reconnected.", VE.nerve],
  ["first", "2023: a first", "2023", "", "In 2023, New York surgeons transplanted a whole eye for the first time. It can't see.", VE.first],
  ["cornea", "The cornea", "cornea", "", "What doctors do transplant every day is the cornea, the clear window at the front of the eye.", VE.cornea],
  ["donor", "From a donor", "donor", "", "It comes from a donor who has died, and it can be stored for several days in an eye bank.", VE.donor],
  ["cut", "An 8 mm circle", "8 mm", "", "The surgeon removes a small round piece of the damaged cornea, about 8 millimeters wide.", VE.cut],
  ["stitch", "Finer than a hair", "hair", "", "The donor piece goes into its place, held by stitches finer than a hair.", VE.stitch],
  ["vessels", "No blood vessels", "No", "FACT", "Corneas have no blood vessels, so rejection is less common than with other organs.", VE.vessels],
  ["end", "1 donor, 2 people", "2 people", "", "It's one of the most common transplants in the world. One donor can help two people see again.", VE.end],
] as RawScene[]);
export const EY_FRAMES = storyFrames(EY_STORY);

const Eye: React.FC<{ x: number; y: number; s?: number; t: number; blink?: boolean; iris?: string; cloudy?: number }> = ({ x, y, s = 1, t, blink = true, iris = "#3a8a5a", cloudy = 0 }) => {
  const b = blink ? Math.max(0.08, Math.abs(Math.cos(Math.min(1, (t % 3.2) * 4) * Math.PI))) : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse rx={300} ry={170 * b} fill="#fff" stroke="#141a33" strokeWidth={10} />
      <g opacity={b > 0.3 ? 1 : 0}>
        <circle r={115} fill={iris} /><circle r={55} fill="#141a33" /><circle cx={-35} cy={-35} r={22} fill="#fff" />
        <circle r={118} fill="#fff" opacity={cloudy * 0.7} />
      </g>
    </g>
  );
};
const EyHook: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="night" /><Stars t={t} n={40} />
      <Eye x={540} y={1000} s={1.2} t={t} />
      <Big x={880} y={740} s={170} c={GOLD} o={ease((t - 0.6) * 2)}>?</Big>
    </S>
  );
};
const EyeSide: React.FC<{ x: number; y: number; s?: number; glow?: number }> = ({ x, y, s = 1, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={220} fill="#fff" stroke="#141a33" strokeWidth={10} />
    <path d="M 160 -150 A 220 220 0 0 1 160 150 Q 280 0 160 -150 Z" fill={CYAN} opacity={0.4 + glow * 0.6} stroke="#fff" strokeWidth={6} />
    <ellipse cx={150} cy={0} rx={30} ry={100} fill="#3a8a5a" /><ellipse cx={110} cy={0} rx={60} ry={50} fill="#e8f0ff" stroke="#9ab" strokeWidth={4} />
  </g>
);
const EyNerve: React.FC = () => {
  const { t } = useK();
  const g = ease((t - 1) * 2);
  return (
    <S><Sky kind="night" />
      <EyeSide x={720} y={1000} s={1} />
      {new Array(14).fill(0).map((_, i) => <path key={i} d={`M 500 ${960 + i * 6} C 380 ${930 + i * 6 + Math.sin(t * 3 + i) * 10} 300 ${980 + i * 8} ${120 + g * 0} ${1000 + i * 9}`} stroke={i % 2 ? GOLD : ORANGE} strokeWidth={4} fill="none" opacity={0.9} />)}
      <rect x={260} y={920} width={70 * g} height={200} fill="#0a1033" />
      <g opacity={g}><line x1={240} y1={900} x2={350} y2={1120} stroke={RED} strokeWidth={14} /><line x1={350} y1={900} x2={240} y2={1120} stroke={RED} strokeWidth={14} /></g>
      <Pill x={420} y={760} text="~1,000,000 fibers" s={46} c={GOLD} />
    </S>
  );
};
const EyFirst: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="day" />
      <rect x={200} y={900} width={680} height={440} fill="#e8eef8" stroke="#9aa6b8" strokeWidth={6} />
      {new Array(12).fill(0).map((_, i) => <rect key={i} x={240 + (i % 4) * 160} y={950 + Math.floor(i / 4) * 140} width={100} height={80} fill={CYAN} opacity={0.6} />)}
      <rect x={490} y={790} width={100} height={100} fill={RED} /><rect x={530} y={800} width={20} height={80} fill="#fff" /><rect x={500} y={830} width={80} height={20} fill="#fff" />
      <Big x={540} y={700} s={120} c={GOLD}>2023</Big>
      <g transform="translate(540 1180)" opacity={ease((t - 1.2) * 2)}><Eye x={0} y={0} s={0.5} t={t} blink={false} /><line x1={-170} y1={-100} x2={170} y2={100} stroke={RED} strokeWidth={16} /></g>
    </S>
  );
};
const EyCornea: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="night" /><Stars t={t} n={40} />
      <EyeSide x={480} y={1000} s={1.25} glow={0.5 + 0.5 * Math.sin(t * 3)} />
      <path d="M 870 860 L 760 960" stroke="#fff" strokeWidth={6} />
      <Pill x={860} y={820} text="cornea" s={52} c={CYAN} />
    </S>
  );
};
const EyDonor: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="dusk" />
      <rect x={260} y={1000} width={560} height={380} rx={40} fill="#e8eef8" stroke="#fff" strokeWidth={8} />
      <rect x={260} y={1000} width={560} height={90} rx={40} fill={BLUE} />
      <text x={540} y={1062} textAnchor="middle" fontFamily={fontFamily} fontSize={44} fontWeight={900} fill="#fff">EYE BANK</text>
      <rect x={470} y={1130} width={140} height={200} rx={20} fill="#bfe7ff" stroke="#fff" strokeWidth={6} />
      <circle cx={540} cy={1240} r={40} fill="#fff" opacity={0.9} stroke={CYAN} strokeWidth={6} />
      {new Array(6).fill(0).map((_, i) => <circle key={i} cx={360 + i * 70} cy={1450} r={20} fill={i < (t * 1.5) % 7 ? GOLD : "#ffffff44"} />)}
      <text x={540} y={880} textAnchor="middle" fontSize={140}>❤️</text>
    </S>
  );
};
const EyCut: React.FC = () => {
  const { t } = useK();
  const d = ease((t - 0.5) / 1.6), lift = ease((t - 2.4) * 1.2);
  return (
    <S><Sky kind="night" />
      <Eye x={540} y={1050} s={1.3} t={t} blink={false} cloudy={0.8} />
      <circle cx={540} cy={1050} r={150} fill="none" stroke={GOLD} strokeWidth={8} strokeDasharray={`${2 * Math.PI * 150 * d} 9999`} transform="rotate(-90 540 1050)" />
      <g transform={`translate(${lift * 260} ${-lift * 260})`} opacity={lift}><circle cx={540} cy={1050} r={150} fill="#fff" opacity={0.8} stroke={GOLD} strokeWidth={6} /></g>
      <Pill x={540} y={760} text="≈ 8 mm" s={56} c={GOLD} />
    </S>
  );
};
const EyStitch: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="night" />
      <Eye x={540} y={1050} s={1.3} t={t} blink={false} />
      <circle cx={540} cy={1050} r={150} fill="none" stroke="#ffffff66" strokeWidth={4} />
      {new Array(16).fill(0).map((_, i) => { const a = i / 16 * Math.PI * 2; return <line key={i} x1={540 + Math.cos(a) * 130} y1={1050 + Math.sin(a) * 130} x2={540 + Math.cos(a) * 172} y2={1050 + Math.sin(a) * 172} stroke="#141a33" strokeWidth={3} opacity={ease((t - 0.3) * 3 - i * 0.15)} />; })}
      <path d={`M 160 780 Q 540 ${740 + Math.sin(t * 2) * 10} 920 780`} stroke="#6b4a2a" strokeWidth={10} fill="none" />
      <Pill x={540} y={700} text="stitch thinner than a hair" s={40} c="#fff" />
    </S>
  );
};
const EyVessels: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="night" /><Stars t={t} n={30} />
      <Eye x={540} y={1050} s={1.3} t={t} blink={false} />
      {new Array(10).fill(0).map((_, i) => { const a = i / 10 * Math.PI * 2; return <path key={i} d={`M ${540 + Math.cos(a) * 380} ${1050 + Math.sin(a) * 200} q ${-Math.cos(a) * 60} 30 ${-Math.cos(a) * 140} ${-Math.sin(a) * 50}`} stroke={RED} strokeWidth={6} fill="none" opacity={0.8} />; })}
      <circle cx={540} cy={1050} r={155} fill="none" stroke={GREEN} strokeWidth={10} strokeDasharray="20 12" strokeDashoffset={-t * 40} />
      <Pill x={540} y={760} text="no vessels = fewer rejections" s={42} c={GREEN} />
    </S>
  );
};
const EyEnd: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="dusk" />
      <Eye x={300} y={1050} s={0.7} t={t} /><Eye x={780} y={1050} s={0.7} t={t + 0.4} iris="#2f6fd6" />
      <text x={540} y={1300} textAnchor="middle" fontSize={140}>❤️</text>
      <Pill x={540} y={800} text="1 donor → 2 people" s={56} c={GOLD} />
    </S>
  );
};
export const EyeTransplantShort = mk("eye_transplant", EY_STORY, { hook: EyHook, nerve: EyNerve, first: EyFirst, cornea: EyCornea, donor: EyDonor, cut: EyCut, stitch: EyStitch, vessels: EyVessels, end: EyEnd });

/* =========================== 4) Tooth filling =========================== */
const VT = VSEC.tooth_filling;
export const TF_STORY = buildStory([
  ["hook", "What happens in a filling?", "filling?", "", "What actually happens when you get a tooth filling?", VT.hook],
  ["cavity", "Sugar + bacteria = acid", "acid", "FACT", "Bacteria in your mouth turn sugar into acid, and the acid slowly eats a hole in your enamel.", VT.cavity],
  ["numb", "Step 1: numb", "numb", "", "First, the dentist numbs the area, so you don't feel pain.", VT.numb],
  ["drill", "Step 2: drill", "drill", "", "Then a tiny drill, spinning hundreds of thousands of times a minute, removes the decayed part.", VT.drill],
  ["clean", "Step 3: clean & shape", "clean", "", "The hole is cleaned and shaped, so the filling can hold on tight.", VT.clean],
  ["fill", "Step 4: fill in layers", "layers", "", "Today it's usually filled with a tooth-colored resin, pressed in layer by layer.", VT.fill],
  ["light", "Step 5: blue light", "blue light", "", "A blue light hardens each layer in just seconds.", VT.light],
  ["polish", "Step 6: polish", "polish", "", "Finally, the dentist shapes and polishes it, so your bite feels normal.", VT.polish],
  ["end", "Under an hour", "hour", "", "It often takes less than an hour. Have you ever had one?", VT.end],
] as RawScene[]);
export const TF_FRAMES = storyFrames(TF_STORY);

const Tooth: React.FC<{ x: number; y: number; s?: number; t: number; hole?: number; fill?: number; hard?: number; face?: boolean; sad?: boolean }> = ({ x, y, s = 1, t, hole = 0, fill = 0, hard = 0, face = true, sad }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -180 -160 Q -200 -260 -90 -250 Q 0 -220 90 -250 Q 200 -260 180 -160 Q 170 0 130 160 Q 110 240 70 160 Q 40 80 0 80 Q -40 80 -70 160 Q -110 240 -130 160 Q -170 0 -180 -160 Z" fill="#fbfbff" stroke="#9aa6c8" strokeWidth={8} />
    {hole > 0 && <ellipse cx={60} cy={-200} rx={70 * hole} ry={55 * hole} fill="#3a2a2a" />}
    {fill > 0 && <ellipse cx={60} cy={-200 + 55 * hole * (1 - fill)} rx={70 * hole} ry={55 * hole * fill} fill={hard > 0.5 ? "#f6f6ff" : "#dfe8ff"} stroke={hard > 0.5 ? "none" : CYAN} strokeWidth={3} />}
    {face && <>
      <circle cx={-60} cy={-60} r={16} fill="#141a33" /><circle cx={60} cy={-60} r={16} fill="#141a33" />
      <path d={sad ? "M -40 20 Q 0 -10 40 20" : "M -40 0 Q 0 40 40 0"} stroke="#141a33" strokeWidth={8} fill="none" strokeLinecap="round" />
      <circle cx={-100} cy={-10} r={18} fill={PINK} opacity={0.5} /><circle cx={100} cy={-10} r={18} fill={PINK} opacity={0.5} />
    </>}
  </g>
);
const Germ: React.FC<{ x: number; y: number; t: number; i: number }> = ({ x, y, t, i }) => (
  <g transform={`translate(${x + Math.sin(t * 3 + i) * 10} ${y + Math.cos(t * 2 + i) * 8})`}>
    <circle r={34} fill={GREEN} /><circle cx={-10} cy={-6} r={8} fill="#141a33" /><circle cx={12} cy={-6} r={8} fill="#141a33" />
    <path d="M -12 14 Q 0 24 12 14" stroke="#141a33" strokeWidth={4} fill="none" />
  </g>
);
const TfHook: React.FC = () => { const { t } = useK(); return (<S><Sky kind="day" /><Tooth x={540} y={1150} s={1.5} t={t} hole={0.8} sad /><Big x={850} y={760} s={170} c={GOLD} o={ease((t - 0.5) * 2)}>?</Big></S>); };
const TfCavity: React.FC = () => {
  const { t } = useK();
  const h = ease((t - 1) / 3);
  return (
    <S><Sky kind="dusk" /><Tooth x={540} y={1200} s={1.4} t={t} hole={h} sad={h > 0.5} />
      {[0, 1, 2].map((i) => <Germ key={i} x={260 + i * 260} y={780} t={t} i={i} />)}
      {[0, 1].map((i) => <rect key={i} x={360 + i * 280} y={640} width={70} height={70} rx={10} fill="#fff" stroke="#ccc" strokeWidth={4} transform={`rotate(${t * 40 + i * 30} ${395 + i * 280} 675)`} />)}
      {new Array(5).fill(0).map((_, i) => { const p = (t * 0.8 + i / 5) % 1; return <path key={i} d={`M ${560 + i * 14} ${860 + p * 120} q 12 20 0 28 q -12 -8 0 -28 Z`} fill="#c8f05a" opacity={1 - p} />; })}
    </S>
  );
};
const TfNumb: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="day" /><Tooth x={540} y={1200} s={1.4} t={t} hole={0.9} />
      {[0, 1, 2].map((i) => { const p = (t * 0.6 + i / 3) % 1; return <circle key={i} cx={540} cy={1150} r={250 + p * 250} fill="none" stroke={CYAN} strokeWidth={8} opacity={(1 - p) * 0.8} />; })}
      <text x={850} y={820} fontSize={110} textAnchor="middle">💤</text>
    </S>
  );
};
const TfDrill: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="night" /><Tooth x={540} y={1250} s={1.4} t={t} hole={0.9} face={false} />
      <g transform="translate(680 870) rotate(35)">
        <rect x={-30} y={-360} width={60} height={320} rx={24} fill="#cfd6e4" stroke="#fff" strokeWidth={4} />
        <rect x={-14} y={-40} width={28} height={70} rx={6} fill="#9aa6b8" />
        {[0, 1, 2].map((i) => <ellipse key={i} cx={0} cy={40} rx={30 + i * 14} ry={8} fill="none" stroke="#fff" strokeWidth={3} opacity={0.6} transform={`rotate(${t * 900 + i * 60} 0 40)`} />)}
      </g>
      <Pill x={540} y={760} text="~300,000 rpm" s={52} c={GOLD} />
    </S>
  );
};
const TfClean: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="day" /><Tooth x={540} y={1200} s={1.5} t={t} hole={0.9} />
      {new Array(6).fill(0).map((_, i) => { const a = t * 3 + i; return <text key={i} x={630 + Math.cos(a) * 160} y={880 + Math.sin(a) * 80} fontSize={60} textAnchor="middle">✨</text>; })}
    </S>
  );
};
const TfFill: React.FC = () => {
  const { t } = useK();
  return (<S><Sky kind="day" /><Tooth x={540} y={1200} s={1.5} t={t} hole={0.9} fill={ease((t - 0.4) / 3)} /><Pill x={540} y={760} text="tooth-colored resin" s={48} c={CYAN} /></S>);
};
const TfLight: React.FC = () => {
  const { t } = useK();
  const on = 0.6 + 0.4 * Math.sin(t * 8);
  return (
    <S><Sky kind="night" /><Tooth x={540} y={1250} s={1.4} t={t} hole={0.9} fill={1} hard={ease((t - 1.2) * 2)} />
      <g transform="translate(760 820) rotate(30)"><rect x={-40} y={-260} width={80} height={260} rx={30} fill="#e8ecf4" /><rect x={-26} y={-4} width={52} height={40} rx={8} fill="#4a7aff" /></g>
      <path d="M 735 870 L 560 900 L 680 1000 Z" fill="#5a8aff" opacity={0.5 * on} />
      <circle cx={624} cy={970} r={120} fill="#5a8aff" opacity={0.25 * on} />
    </S>
  );
};
const TfPolish: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="day" /><Tooth x={540} y={1200} s={1.5} t={t} hole={0.9} fill={1} hard={1} />
      {new Array(8).fill(0).map((_, i) => <text key={i} x={540 + Math.cos(i / 8 * 6.28 + t) * 330} y={1050 + Math.sin(i / 8 * 6.28 + t) * 330} fontSize={50} textAnchor="middle" opacity={0.6 + 0.4 * Math.sin(t * 4 + i)}>✨</text>)}
    </S>
  );
};
const TfEnd: React.FC = () => { const { t } = useK(); return (<S><Sky kind="dusk" /><Tooth x={380} y={1250} s={1.1} t={t} /><Clock x={800} y={1000} t={t} speed={2} c={GOLD} /><Pill x={800} y={1200} text="< 1 hour" s={50} c={GOLD} /></S>); };
export const ToothFillingShort = mk("tooth_filling", TF_STORY, { hook: TfHook, cavity: TfCavity, numb: TfNumb, drill: TfDrill, clean: TfClean, fill: TfFill, light: TfLight, polish: TfPolish, end: TfEnd });

/* =========================== 5) Turkish coffee =========================== */
const VC = VSEC.turkish_coffee;
export const TC_STORY = buildStory([
  ["hook", "A cup on UNESCO's list", "UNESCO's", "FACT", "Turkish coffee is so special, it's on UNESCO's cultural heritage list.", VC.hook],
  ["yemen", "It began in Yemen", "Yemen", "", "Coffee came from Yemen, where Sufis drank it to stay awake during night prayers.", VC.yemen],
  ["istanbul", "1500s: Istanbul", "Istanbul", "", "It reached Istanbul in the 1500s, in the Ottoman era.", VC.istanbul],
  ["houses", "The first coffeehouses", "coffeehouses", "", "Around 1554, the first coffeehouses opened there, full of talk, games and poetry.", VC.houses],
  ["method", "Fine as powder", "powder", "", "The method was new: beans ground fine as powder, slowly heated in a small pot called a cezve.", VC.method],
  ["foam", "Foam on top", "Foam", "", "The goal is a thick foam on top, while the grounds settle at the bottom of the cup.", VC.foam],
  ["ban", "Banned by sultans", "Banned", "", "Some sultans even tried to ban coffeehouses, worried about gossip and rebellion.", VC.ban],
  ["water", "Water + Turkish delight", "Turkish delight", "", "It's traditionally served with a glass of water, and often a piece of Turkish delight.", VC.water],
  ["end", "Read your fortune?", "fortune?", "", "And some people flip the cup to read fortunes in the grounds. Would you try it?", VC.end],
] as RawScene[]);
export const TC_FRAMES = storyFrames(TC_STORY);

const Cup: React.FC<{ x: number; y: number; s?: number; t: number; steam?: boolean; foam?: boolean; flip?: number }> = ({ x, y, s = 1, t, steam = true, foam = true, flip = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${flip * 180} 0 -40)`}>
    <ellipse cx={0} cy={40} rx={200} ry={36} fill="#e8d8b8" stroke="#c8a86a" strokeWidth={6} />
    <path d="M -110 -120 L 110 -120 L 85 30 L -85 30 Z" fill="#fff" stroke="#2a6fd6" strokeWidth={6} />
    <path d="M -100 -80 L 100 -80" stroke="#2a6fd6" strokeWidth={10} />
    <path d="M 110 -100 Q 170 -90 150 -30 Q 135 0 95 -10" stroke="#fff" strokeWidth={16} fill="none" />
    {foam && flip < 0.5 && <ellipse cx={0} cy={-120} rx={108} ry={22} fill="#c9a06a" />}
    {steam && flip < 0.5 && [0, 1, 2].map((i) => { const p = (t * 0.5 + i / 3) % 1; return <path key={i} d={`M ${-40 + i * 40} ${-150 - p * 160} q 20 -30 0 -60 q -20 -30 0 -60`} stroke="#fff" strokeWidth={8} fill="none" opacity={(1 - p) * 0.6} strokeLinecap="round" />; })}
  </g>
);
const Domes: React.FC<{ y: number; c?: string }> = ({ y, c = "#2a1f4a" }) => (
  <g fill={c}>
    <rect x={0} y={y} width={W} height={H - y} />
    <path d={`M 180 ${y} A 150 150 0 0 1 480 ${y} Z`} /><path d={`M 560 ${y} A 110 110 0 0 1 780 ${y} Z`} /><path d={`M 820 ${y} A 80 80 0 0 1 980 ${y} Z`} />
    {[150, 510, 800, 1010].map((x, i) => <g key={i}><rect x={x - 10} y={y - 320 + i * 30} width={20} height={320 - i * 30} /><path d={`M ${x - 12} ${y - 320 + i * 30} L ${x} ${y - 370 + i * 30} L ${x + 12} ${y - 320 + i * 30} Z`} /></g>)}
  </g>
);
const TcHook: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="dusk" /><Cup x={540} y={1250} s={1.5} t={t} />
      <g transform={`translate(540 800) rotate(${-6 + Math.sin(t) * 2}) scale(${ease((t - 0.4) * 2.5)})`}>
        <rect x={-260} y={-60} width={520} height={120} rx={20} fill="none" stroke={GOLD} strokeWidth={8} />
        <text x={0} y={20} textAnchor="middle" fontFamily={fontFamily} fontSize={52} fontWeight={900} fill={GOLD} letterSpacing={4}>HERITAGE · 2013</text>
      </g>
    </S>
  );
};
const TcYemen: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="night" /><Stars t={t} n={70} /><circle cx={820} cy={520} r={80} fill="#fff6d0" />
      <Hills y={1350} c1="#3a2f5a" c2="#2a1f4a" />
      <g transform="translate(330 1280)"><line x1={0} y1={0} x2={0} y2={-300} stroke="#5a3a24" strokeWidth={14} />
        {new Array(8).fill(0).map((_, i) => <g key={i}><ellipse cx={(i % 2 ? 1 : -1) * 70} cy={-60 - i * 30} rx={60} ry={22} fill={GREEN} /><circle cx={(i % 2 ? 1 : -1) * 40} cy={-40 - i * 30} r={14} fill="#d8302a" /></g>)}</g>
      <g transform={`translate(760 1180) rotate(${Math.sin(t * 2) * 4})`}><line x1={0} y1={-120} x2={0} y2={-60} stroke="#c8a86a" strokeWidth={6} /><rect x={-40} y={-60} width={80} height={110} rx={16} fill="#c8a86a" /><rect x={-28} y={-48} width={56} height={86} rx={10} fill="#ffd27a" opacity={0.7 + 0.3 * Math.sin(t * 9)} /></g>
    </S>
  );
};
const TcIstanbul: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="dusk" /><Domes y={1200} />
      <rect y={1350} width={W} height={H} fill={SEA_D} />
      <g transform={`translate(${200 + t * 60} ${1360})`}><path d="M -110 0 L 110 0 L 80 50 L -80 50 Z" fill="#6b4a2a" /><line x1={0} y1={0} x2={0} y2={-170} stroke="#5a3a24" strokeWidth={8} /><path d="M 4 -160 L 90 -40 L 4 -40 Z" fill="#f4ead0" /></g>
      <Big x={540} y={820} s={140} c={GOLD} o={ease((t - 0.4) * 2)}>1500s</Big>
    </S>
  );
};
const TcHouses: React.FC = () => {
  const { t } = useK();
  return (
    <S><rect width={W} height={H} fill="#3a2418" /><rect y={1300} width={W} height={H} fill="#6b3f22" />
      {[220, 860].map((x) => <path key={x} d={`M ${x - 90} 900 L ${x - 90} 700 A 90 90 0 0 1 ${x + 90} 700 L ${x + 90} 900 Z`} fill="#ffd27a" opacity={0.5} />)}
      <rect x={300} y={1180} width={480} height={30} rx={10} fill="#8a5a32" /><rect x={330} y={1210} width={20} height={110} fill="#8a5a32" /><rect x={730} y={1210} width={20} height={110} fill="#8a5a32" />
      <rect x={430} y={1120} width={220} height={60} fill="#e8c27a" stroke="#6b3f22" strokeWidth={4} />
      {new Array(6).fill(0).map((_, i) => <path key={i} d={`M ${440 + i * 36} 1120 L ${458 + i * 36} 1180 L ${476 + i * 36} 1120 Z`} fill={i % 2 ? "#8a3a2a" : "#f4ead0"} />)}
      <Cup x={360} y={1140} s={0.35} t={t} /><Cup x={720} y={1140} s={0.35} t={t + 1} />
      {[0, 1].map((i) => <g key={i} opacity={0.5 + 0.5 * Math.sin(t * 2 + i * 3)}><ellipse cx={330 + i * 420} cy={880} rx={130} ry={70} fill="#fff" /><text x={330 + i * 420} y={900} textAnchor="middle" fontSize={60}>{i ? "📜" : "💬"}</text></g>)}
      <Big x={540} y={720} s={110} c={GOLD}>1554</Big>
    </S>
  );
};
const TcMethod: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="night" />
      <g transform="translate(300 1000)"><rect x={-60} y={-200} width={120} height={200} rx={10} fill="#c8902a" stroke="#8a5a1a" strokeWidth={6} /><line x1={0} y1={-200} x2={0} y2={-260} stroke="#8a5a1a" strokeWidth={8} /><line x1={0} y1={-260} x2={80 * Math.cos(t * 4)} y2={-260 + 20 * Math.sin(t * 4)} stroke="#8a5a1a" strokeWidth={8} /></g>
      {new Array(12).fill(0).map((_, i) => { const p = (t * 1.2 + i / 12) % 1; return <circle key={i} cx={300 + Math.sin(i) * 20} cy={1010 + p * 220} r={5} fill="#5a3a24" opacity={1 - p} />; })}
      <ellipse cx={300} cy={1260} rx={110} ry={30} fill="#5a3a24" />
      <Flame x={720} y={1400} s={0.8} t={t} />
      <g transform="translate(720 1270)"><path d="M -90 -150 L 90 -150 L 110 0 L -110 0 Z" fill="#c8802a" stroke="#ffd27a" strokeWidth={6} /><rect x={100} y={-140} width={220} height={22} rx={10} fill="#5a3a24" /></g>
      <Pill x={720} y={980} text="cezve" s={52} c={GOLD} />
    </S>
  );
};
const TcFoam: React.FC = () => {
  const { t } = useK();
  const s = ease((t - 0.6) / 3);
  return (
    <S><Sky kind="dusk" />
      <g transform="translate(540 1150) scale(2)">
        <path d="M -110 -120 L 110 -120 L 85 30 L -85 30 Z" fill="#fff" stroke="#2a6fd6" strokeWidth={4} />
        <path d="M -105 -110 L 105 -110 L 86 26 L -86 26 Z" fill="#4a2a1a" />
        <rect x={-104} y={-118} width={208} height={26} rx={8} fill="#c9a06a" />
        {new Array(30).fill(0).map((_, i) => <circle key={i} cx={-80 + random(`g${i}`) * 160} cy={-90 + random(`gy${i}`) * 60 + s * (100 - random(`gy${i}`) * 60)} r={3} fill="#2a1a10" />)}
      </g>
      <Pill x={820} y={830} text="foam ↑" s={48} c={GOLD} /><Pill x={820} y={1300} text="grounds ↓" s={48} c="#fff" />
    </S>
  );
};
const TcBan: React.FC = () => {
  const { t } = useK();
  const st = ease((t - 1) * 3);
  return (
    <S><Sky kind="night" /><Stars t={t} n={40} />
      <rect x={240} y={780} width={600} height={640} rx={20} fill="#f4ead0" stroke="#c8a86a" strokeWidth={10} />
      {new Array(6).fill(0).map((_, i) => <line key={i} x1={300} y1={880 + i * 70} x2={780 - (i % 2) * 80} y2={880 + i * 70} stroke="#a8946a" strokeWidth={10} strokeLinecap="round" />)}
      <g transform={`translate(560 1120) rotate(-14) scale(${2 - st})`} opacity={st}>
        <rect x={-250} y={-70} width={500} height={140} rx={16} fill="none" stroke={RED} strokeWidth={14} />
        <text x={0} y={30} textAnchor="middle" fontFamily={fontFamily} fontSize={90} fontWeight={900} fill={RED} letterSpacing={6}>BANNED</text>
      </g>
    </S>
  );
};
const TcWater: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="dusk" />
      <ellipse cx={540} cy={1330} rx={420} ry={90} fill="#c8a86a" stroke="#8a6a3a" strokeWidth={8} />
      <Cup x={420} y={1250} s={0.9} t={t} />
      <g transform="translate(780 1260)"><path d="M -60 -220 L 60 -220 L 50 0 L -50 0 Z" fill="#bfe7ff88" stroke="#fff" strokeWidth={6} /><rect x={-50} y={-140} width={100} height={135} fill={CYAN} opacity={0.5} /></g>
      {[0, 1].map((i) => <rect key={i} x={560 + i * 70} y={1290} width={60} height={50} rx={10} fill={i ? "#ffb0c8" : "#fff2c0"} stroke="#fff" strokeWidth={4} transform={`rotate(${i * 12} 590 1315)`} />)}
    </S>
  );
};
const TcEnd: React.FC = () => {
  const { t } = useK();
  const f = ease((t - 0.5) * 1.5);
  return (
    <S><Sky kind="night" /><Stars t={t} n={50} />
      <Cup x={540} y={1150} s={1.4} t={t} flip={f} steam={false} />
      {f > 0.9 && [0, 1, 2].map((i) => <text key={i} x={300 + i * 240} y={800} textAnchor="middle" fontSize={90} opacity={ease((t - 1.6 - i * 0.3) * 3)}>{["🐦", "🔑", "❤️"][i]}</text>)}
      <Big x={880} y={1000} s={150} c={GOLD} o={ease((t - 2.4) * 2)}>?</Big>
    </S>
  );
};
export const TurkishCoffeeShort = mk("turkish_coffee", TC_STORY, { hook: TcHook, yemen: TcYemen, istanbul: TcIstanbul, houses: TcHouses, method: TcMethod, foam: TcFoam, ban: TcBan, water: TcWater, end: TcEnd });

/* =========================== 6) Potato chips =========================== */
const VP = VSEC.chips;
export const CH_STORY = buildStory([
  ["hook", "Who invented chips?", "chips?", "", "Who invented potato chips? The famous story might not be true.", VP.hook],
  ["legend", "The 1853 legend", "legend", "MYTH", "The legend says that in 1853, a chef in Saratoga Springs, New York, got a complaint that his fries were too thick.", VP.legend],
  ["angry", "Paper-thin revenge", "Paper-thin", "", "Annoyed, he sliced potatoes paper thin and fried them crisp, and the customer loved them.", VP.angry],
  ["truth", "But in 1817…", "1817", "FACT", "But a recipe for fried potato shavings was already in an English cookbook in 1817.", VP.truth],
  ["saratoga", "Saratoga chips", "Saratoga", "", "Still, Saratoga made them famous. They were sold as Saratoga chips.", VP.saratoga],
  ["bag", "1920s: the bag", "bag", "", "In the 1920s, chips came in wax paper bags, ironed shut to stay fresh.", VP.bag],
  ["flavor", "1954: first flavor", "flavor", "FACT", "And in 1954, an Irish company made the first seasoned chips: cheese and onion.", VP.flavor],
  ["end", "Your favorite flavor?", "favorite", "", "So chips may have no single inventor. What's your favorite flavor?", VP.end],
] as RawScene[]);
export const CH_FRAMES = storyFrames(CH_STORY);

const Chip: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = "#f4c64a" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M -60 -10 Q -50 -50 0 -48 Q 55 -45 62 0 Q 55 40 5 46 Q -50 45 -60 -10 Z" fill={c} stroke="#c8902a" strokeWidth={4} />
    <circle cx={-15} cy={-10} r={5} fill="#e0a83a" /><circle cx={20} cy={12} r={4} fill="#e0a83a" />
  </g>
);
const Bag: React.FC<{ x: number; y: number; s?: number; c?: string; label?: string; r?: number }> = ({ x, y, s = 1, c = RED, label = "CHIPS", r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M -150 -220 L 150 -220 Q 170 0 150 220 L -150 220 Q -170 0 -150 -220 Z" fill={c} stroke="#fff" strokeWidth={8} />
    <path d="M -150 -220 L 150 -220 L 150 -190 L -150 -190 Z" fill="#fff" opacity={0.4} />
    <text x={0} y={20} textAnchor="middle" fontFamily={fontFamily} fontSize={64} fontWeight={900} fill="#fff">{label}</text>
    <Chip x={0} y={110} s={1.1} />
  </g>
);
const ChHook: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="dusk" /><Bag x={540} y={1200} s={1.2} r={Math.sin(t * 2) * 4} />
      {new Array(7).fill(0).map((_, i) => { const p = (t * 0.5 + i / 7) % 1; return <Chip key={i} x={540 + Math.cos(i * 0.9) * 360 * p} y={950 - p * 300 + p * p * 300} r={t * 90 + i * 40} s={0.9} />; })}
      <Big x={850} y={760} s={170} c={GOLD} o={ease((t - 0.6) * 2)}>?</Big>
    </S>
  );
};
const ChLegend: React.FC = () => {
  const { t } = useK();
  return (
    <S><rect width={W} height={H} fill="#3a2418" /><rect y={1300} width={W} height={H} fill="#6b3f22" />
      <rect x={140} y={1180} width={800} height={30} rx={10} fill="#c8a86a" />
      <ellipse cx={540} cy={1170} rx={180} ry={40} fill="#fff" />
      {new Array(6).fill(0).map((_, i) => <rect key={i} x={430 + i * 36} y={1110 - (i % 2) * 10} width={28} height={70} rx={8} fill="#f4c64a" stroke="#c8902a" strokeWidth={3} transform={`rotate(${(i - 3) * 8} ${444 + i * 36} 1145)`} />)}
      <g opacity={ease((t - 1.5) * 2)}><ellipse cx={720} cy={850} rx={260} ry={110} fill="#fff" /><path d="M 640 950 L 600 1020 L 700 955 Z" fill="#fff" />
        <text x={720} y={870} textAnchor="middle" fontFamily={fontFamily} fontSize={52} fontWeight={900} fill="#141a33">TOO THICK!</text></g>
      <Big x={300} y={760} s={110} c={GOLD}>1853</Big>
    </S>
  );
};
const ChAngry: React.FC = () => {
  const { t } = useK();
  const k = (t * 3) % 1;
  return (
    <S><Sky kind="night" />
      <ellipse cx={360} cy={1150} rx={170} ry={120} fill="#c8a06a" stroke="#8a6a3a" strokeWidth={6} />
      <g transform={`translate(${470} ${1000 + k * 200})`}><rect x={-10} y={-220} width={20} height={220} fill="#cfd6e4" /><rect x={-22} y={-300} width={44} height={90} rx={10} fill="#5a3a24" /></g>
      {new Array(5).fill(0).map((_, i) => <Chip key={i} x={560 + i * 40} y={1150 - i * 8} s={0.8} r={i * 20} />)}
      <g transform="translate(760 1420)"><ellipse rx={220} ry={50} fill="#333" /><rect x={200} y={-12} width={200} height={24} rx={10} fill="#222" />
        {new Array(8).fill(0).map((_, i) => { const p = (t * 1.6 + i / 8) % 1; return <circle key={i} cx={-160 + i * 45} cy={-20 - p * 60} r={8} fill="#ffd27a" opacity={1 - p} />; })}</g>
    </S>
  );
};
const ChTruth: React.FC = () => {
  const { t } = useK();
  const o = ease((t - 0.3) * 1.5);
  return (
    <S><Sky kind="dusk" />
      <g transform={`translate(540 1100) scale(${0.6 + 0.4 * o})`} opacity={o}>
        <path d="M -400 -260 L 0 -220 L 400 -260 L 400 260 L 0 300 L -400 260 Z" fill="#f4ead0" stroke="#8a6a3a" strokeWidth={10} />
        <line x1={0} y1={-220} x2={0} y2={300} stroke="#c8a86a" strokeWidth={6} />
        {new Array(6).fill(0).map((_, i) => <line key={i} x1={-350} y1={-160 + i * 60} x2={-60} y2={-150 + i * 60} stroke="#a8946a" strokeWidth={8} />)}
        <ellipse cx={200} cy={-40} rx={110} ry={80} fill="#c8a06a" stroke="#8a6a3a" strokeWidth={5} />
        <Chip x={140} y={120} s={0.8} /><Chip x={260} y={140} s={0.8} r={30} />
      </g>
      <Big x={540} y={760} s={140} c={GOLD} o={o}>1817</Big>
    </S>
  );
};
const ChSaratoga: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="day" />
      <rect x={160} y={760} width={760} height={200} rx={20} fill="#6b3f22" stroke="#ffd27a" strokeWidth={8} />
      <text x={540} y={890} textAnchor="middle" fontFamily="Georgia, serif" fontSize={78} fontWeight={900} fill="#ffd27a">SARATOGA CHIPS</text>
      <path d="M 420 1100 L 660 1100 L 540 1480 Z" fill="#f4ead0" stroke="#c8a86a" strokeWidth={6} />
      {new Array(7).fill(0).map((_, i) => <Chip key={i} x={460 + (i % 4) * 50} y={1090 - Math.floor(i / 4) * 50 + Math.sin(t * 3 + i) * 4} s={0.7} r={i * 30} />)}
    </S>
  );
};
const ChBag: React.FC = () => {
  const { t } = useK();
  const press = (Math.sin(t * 3) + 1) / 2;
  return (
    <S><Sky kind="dusk" /><Bag x={540} y={1250} s={1.1} c="#f4ead0" label="" />
      <g transform={`translate(540 ${960 - press * 30})`}><path d="M -150 0 L 150 0 L 110 -110 L -110 -110 Z" fill="#9aa6b8" stroke="#fff" strokeWidth={6} /><path d="M -60 -110 Q 0 -190 60 -110" stroke="#5a3a24" strokeWidth={16} fill="none" /></g>
      {[0, 1, 2].map((i) => { const p = (t * 0.8 + i / 3) % 1; return <path key={i} d={`M ${480 + i * 60} ${900 - p * 120} q 14 -20 0 -40`} stroke="#fff" strokeWidth={6} fill="none" opacity={1 - p} />; })}
      <Big x={540} y={720} s={120} c={GOLD}>1920s</Big>
    </S>
  );
};
const ChFlavor: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="night" /><Stars t={t} n={40} />
      <g transform={`translate(560 880) rotate(${150 + Math.sin(t * 6) * 15})`}><rect x={-60} y={-140} width={120} height={200} rx={20} fill="#fff" /><rect x={-60} y={-180} width={120} height={50} rx={12} fill={GREEN} /></g>
      {new Array(20).fill(0).map((_, i) => { const p = (t * 1.2 + i / 20) % 1; return <circle key={i} cx={520 + (random(`f${i}`) - 0.5) * 160 * p} cy={1020 + p * 300} r={5} fill={i % 2 ? "#ffe08a" : "#7be0a6"} opacity={1 - p} />; })}
      {new Array(6).fill(0).map((_, i) => <Chip key={i} x={360 + i * 75} y={1380 - (i % 2) * 30} s={1} r={i * 25} />)}
      <Big x={540} y={720} s={120} c={GOLD}>1954</Big>
    </S>
  );
};
const ChEnd: React.FC = () => {
  const { t } = useK();
  const bags: [string, string][] = [[RED, "SALT"], [BLUE, "ONION"], [GREEN, "HERB"], [ORANGE, "BBQ"]];
  return (
    <S><Sky kind="dusk" />
      {bags.map(([c, l], i) => <Bag key={i} x={180 + i * 240} y={1180 + Math.sin(t * 2 + i) * 15} s={0.55} c={c} label={l} r={(i - 1.5) * 6} />)}
      <Big x={540} y={800} s={170} c={GOLD} o={ease((t - 0.6) * 2)}>?</Big>
    </S>
  );
};
export const ChipsShort = mk("chips", CH_STORY, { hook: ChHook, legend: ChLegend, angry: ChAngry, truth: ChTruth, saratoga: ChSaratoga, bag: ChBag, flavor: ChFlavor, end: ChEnd });

void Mountains; void Thermo; void Snow;
