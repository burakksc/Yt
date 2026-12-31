// Cartoon Shorts (2026-12-31): "salary/soldier & salt", "why left & right in politics", "tiramisu origin".
// Sources — salt: Etymonline (salary < Lat. salarium < sal; soldier < OFr. soudier < solde < Lat. solidus),
// Smithsonian / Peter Gainsford (no solid evidence Roman soldiers were paid in salt; Pliny's remark is ambiguous).
// Left/right: Britannica, 1789 French National Assembly seating (royalists right of the president, revolutionaries left).
// Tiramisu: Le Beccherie (Treviso, Campeol family, chef Roberto Linguanotto, c. 1970s); first printed recipe 1981
// (Vin Veneto, G. Maffioli); Friuli rival claim (Tolmezzo, 1950s); "tirami su" = "pick me up". No real people shown.
import React from "react";
import { random } from "remotion";
import { buildStory, fontFamily, makeLineShort, RawScene, storyFrames, W, H } from "./LineKit";
import { VSEC } from "./vsec";
import { ease, Stars, useK } from "./XmasKit";
import { Big, Hills, Pill, S, Sky } from "./SurvivalToon";

const GOLD = "#ffcc00", CYAN = "#6fe3ff", RED = "#ff5c5c", BLUE = "#3a7ae0", GREEN = "#7be0a6", CREAM = "#f6ecd2", COCOA = "#5a3420";
const bed = "gizem/bed_clean_soul.m4a";
const mk = (slug: string, story: ReturnType<typeof buildStory>, visuals: Record<string, React.FC>) =>
  makeLineShort({ story, visuals, voiceDir: `gizem/${slug}/en`, bed, Background: () => null, bg: "#0a1033" });

/* ---------- shared cartoon bits ---------- */
/** Cartoon Roman legionary (generic, not a real person). Feet at (x,y). */
const Legionary: React.FC<{ x: number; y: number; s?: number; t: number; arm?: number; flip?: boolean }> = ({ x, y, s = 1, t, arm = 20, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <rect x={-34} y={-150} width={26} height={150} rx={12} fill="#c89a6a" /><rect x={8} y={-150} width={26} height={150} rx={12} fill="#c89a6a" />
    <path d="M -60 -170 L 60 -170 L 50 -120 L -50 -120 Z" fill="#b02a2a" />
    <rect x={-50} y={-300} width={100} height={140} rx={20} fill="#c8c8d0" stroke="#8a8a98" strokeWidth={6} />
    {[0, 1, 2].map((i) => <line key={i} x1={-50} y1={-270 + i * 36} x2={50} y2={-270 + i * 36} stroke="#8a8a98" strokeWidth={5} />)}
    <g transform={`translate(-55 -280) rotate(${arm})`}><rect x={-12} y={0} width={24} height={110} rx={12} fill="#c89a6a" /></g>
    <g transform="translate(55 -280) rotate(-20)"><rect x={-12} y={0} width={24} height={110} rx={12} fill="#c89a6a" /></g>
    <circle cx={0} cy={-345} r={44} fill="#e8b88a" />
    <path d="M -50 -350 Q 0 -420 50 -350 L 50 -330 L -50 -330 Z" fill="#c8a040" />
    <path d={`M -30 -400 Q 0 ${-460 + Math.sin(t * 3) * 4} 30 -400`} stroke="#b02a2a" strokeWidth={22} fill="none" strokeLinecap="round" />
    <circle cx={16} cy={-345} r={5} fill="#222" />
    <path d="M 4 -322 Q 16 -316 28 -324" stroke="#6a3a2a" strokeWidth={4} fill="none" />
  </g>
);
const Sack: React.FC<{ x: number; y: number; s?: number; label?: string }> = ({ x, y, s = 1, label = "SAL" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -100 0 Q -120 -150 -60 -190 L 60 -190 Q 120 -150 100 0 Z" fill="#d8c08a" stroke="#8a6a3a" strokeWidth={6} />
    <path d="M -60 -190 Q 0 -230 60 -190" stroke="#8a6a3a" strokeWidth={10} fill="none" />
    <text x={0} y={-70} textAnchor="middle" fontFamily={fontFamily} fontSize={52} fontWeight={900} fill="#6a4a2a">{label}</text>
  </g>
);
const Coin: React.FC<{ x: number; y: number; r?: number; spin?: number }> = ({ x, y, r = 80, spin = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${Math.max(0.12, Math.abs(Math.cos(spin)))} 1)`}>
    <circle r={r} fill={GOLD} stroke="#b8860b" strokeWidth={r * 0.1} />
    <circle r={r * 0.75} fill="none" stroke="#b8860b" strokeWidth={r * 0.05} />
    <circle cx={-r * 0.1} cy={-r * 0.1} r={r * 0.28} fill="#e8b020" />
  </g>
);
const Word: React.FC<{ x: number; y: number; text: string; s?: number; c?: string; o?: number }> = ({ x, y, text, s = 110, c = "#fff", o = 1 }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily="Georgia, serif" fontSize={s} fontWeight={900} fill={c} opacity={o} stroke="#141a33" strokeWidth={s / 20} paintOrder="stroke">{text}</text>
);
const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; o?: number; c?: string }> = ({ x1, y1, x2, y2, o = 1, c = GOLD }) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  return (
    <g opacity={o}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={c} strokeWidth={12} strokeLinecap="round" />
      <path d={`M ${x2} ${y2} L ${x2 - 36 * Math.cos(a - 0.5)} ${y2 - 36 * Math.sin(a - 0.5)} L ${x2 - 36 * Math.cos(a + 0.5)} ${y2 - 36 * Math.sin(a + 0.5)} Z`} fill={c} />
    </g>
  );
};
const Columns: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <path d={`M 140 ${y - 520} L 540 ${y - 700} L 940 ${y - 520} Z`} fill="#e8e0cc" stroke="#b8a888" strokeWidth={6} />
    {[200, 340, 480, 600, 740, 880].map((x) => <rect key={x} x={x - 30} y={y - 520} width={60} height={520} fill="#f0e8d6" stroke="#b8a888" strokeWidth={4} />)}
    <rect x={120} y={y} width={840} height={40} fill="#d8ccb0" />
  </g>
);

/* =========================== 1) Salary, soldier & salt =========================== */
const VS = VSEC.salt_words;
export const SW_STORY = buildStory([
  ["hook", "Paid in salt?", "salt?", "", "Were Roman soldiers really paid in salt? And is that where the word soldier comes from?", VS.hook],
  ["salary", "SALARY ← salarium", "salarium", "FACT", "Let's start with salary. It comes from the Latin word salarium.", VS.salary],
  ["sal", "SAL = salt", "salt", "FACT", "And salarium comes from sal, meaning salt.", VS.sal],
  ["myth", "Sacks of salt as pay?", "salt", "MAYBE", "A popular story says soldiers came home from war with sacks of salt as pay. But historians haven't found solid proof.", VS.myth],
  ["why", "Salt was precious", "precious", "FACT", "Salt was valuable, though. It kept food from spoiling, long before fridges existed.", VS.why],
  ["soldier", "SOLDIER ← solidus", "solidus", "FACT", "Now soldier. It's not from salt. It comes from the solidus, a Roman gold coin.", VS.soldier],
  ["paid", "Fighting for coins", "coins", "", "A soldier was simply someone who fought for pay, for coins.", VS.paid],
  ["end", "Salty vs golden", "golden", "", "So salary might be salty, but soldier is golden. Did you know this?", VS.end],
] as RawScene[]);
export const SW_FRAMES = storyFrames(SW_STORY);

const SwHook: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="dusk" /><Hills y={1250} c1="#8a6a4a" c2="#6a4a32" />
      <Legionary x={360} y={1430} t={t} s={1} arm={-40} />
      <Sack x={700} y={1400} s={1} />
      <Big x={760} y={980} s={170} c={GOLD} o={ease((t - 0.8) * 2)}>?</Big>
    </S>
  );
};
const SwSalary: React.FC = () => {
  const { t } = useK();
  const p = ease((t - 0.8) * 1.5);
  return (
    <S><Sky kind="night" /><Stars t={t} n={50} />
      <Word x={540} y={820} text="salary" s={130} c={GREEN} />
      <Arrow x1={540} y1={880} x2={540} y2={1060} o={p} />
      <g opacity={p}><rect x={210} y={1080} width={660} height={190} rx={20} fill={CREAM} stroke="#b8a888" strokeWidth={8} /><Word x={540} y={1215} text="SALARIVM" s={100} c="#6a4a2a" /></g>
    </S>
  );
};
const SwSal: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="night" /><Stars t={t} n={40} />
      <Word x={540} y={820} text="SAL" s={180} c="#fff" />
      <g transform="translate(540 1200)">
        <path d="M -230 80 Q 0 -200 230 80 Z" fill="#f4f6fa" stroke="#c8d0e0" strokeWidth={6} />
        {new Array(22).fill(0).map((_, i) => { const p = (t * 0.7 + i / 22) % 1; return <rect key={i} x={(random(`s${i}`) - 0.5) * 200} y={-300 + p * 300} width={16} height={16} fill="#fff" stroke="#c8d0e0" strokeWidth={2} transform={`rotate(${45 + i * 20} ${(random(`s${i}`) - 0.5) * 200} ${-300 + p * 300})`} opacity={1 - p * 0.3} />; })}
      </g>
    </S>
  );
};
const SwMyth: React.FC = () => {
  const { t } = useK();
  const st = ease((t - 4.5) * 3);
  return (
    <S><Sky kind="dusk" /><Hills y={1260} c1="#7a8a5a" c2="#5a6a3a" />
      <Legionary x={300 + Math.min(t, 3) * 40} y={1440} t={t} s={0.95} arm={-10} />
      <Sack x={620 + Math.min(t, 3) * 40} y={1420} s={0.8} /><Sack x={820 + Math.min(t, 3) * 30} y={1430} s={0.65} />
      <g transform={`translate(540 980) rotate(-12) scale(${2 - st})`} opacity={st}>
        <rect x={-260} y={-70} width={520} height={140} rx={16} fill="#141a33aa" stroke={GOLD} strokeWidth={12} />
        <text x={0} y={28} textAnchor="middle" fontFamily={fontFamily} fontSize={78} fontWeight={900} fill={GOLD} letterSpacing={6}>NO PROOF</text>
      </g>
    </S>
  );
};
const SwWhy: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="night" />
      <rect x={160} y={1080} width={760} height={30} rx={10} fill="#8a5a32" />
      <g transform="translate(360 1080)"><path d="M -130 0 L -110 -150 L 110 -150 L 130 0 Z" fill="#c8804a" stroke="#8a5a32" strokeWidth={6} /><rect x={-120} y={-170} width={240} height={30} rx={10} fill="#a8683a" /></g>
      <g transform={`translate(700 ${1030 + Math.sin(t * 2) * 6})`}><ellipse rx={120} ry={56} fill="#e88a7a" /><ellipse cx={-40} cy={-6} rx={50} ry={22} fill="#fff" opacity={0.5} /></g>
      {new Array(12).fill(0).map((_, i) => { const p = (t * 0.8 + i / 12) % 1; return <rect key={i} x={640 + (random(`w${i}`) - 0.5) * 160} y={820 + p * 180} width={12} height={12} fill="#fff" opacity={1 - p} />; })}
      <g opacity={ease((t - 2) * 2)}><rect x={760} y={1180} width={150} height={240} rx={16} fill="#e8eef8" /><line x1={720} y1={1160} x2={950} y2={1440} stroke={RED} strokeWidth={14} /><line x1={950} y1={1160} x2={720} y2={1440} stroke={RED} strokeWidth={14} /></g>
    </S>
  );
};
const SwSoldier: React.FC = () => {
  const { t } = useK();
  const p = ease((t - 1.2) * 1.5);
  return (
    <S><Sky kind="night" /><Stars t={t} n={50} />
      <Word x={540} y={800} text="soldier" s={130} c={CYAN} />
      <Arrow x1={540} y1={860} x2={540} y2={1010} o={p} />
      <g opacity={p}><Coin x={540} y={1180} r={150} spin={t * 2} /></g>
      <Pill x={540} y={1400} text="SOLIDUS" s={56} c={GOLD} o={p} />
    </S>
  );
};
const SwPaid: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="dusk" /><Columns y={1380} />
      <Legionary x={330} y={1440} t={t} s={0.9} arm={-110} />
      {new Array(6).fill(0).map((_, i) => { const p = (t * 0.9 + i / 6) % 1; return <Coin key={i} x={640 + i * 50} y={780 + p * 560} r={40} spin={t * 4 + i} />; })}
      <g transform="translate(760 1430)"><ellipse rx={150} ry={40} fill="#6b4a2a" /><Coin x={-40} y={-30} r={40} /><Coin x={30} y={-36} r={40} spin={1} /></g>
    </S>
  );
};
const SwEnd: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="night" /><Stars t={t} n={60} />
      <Word x={300} y={880} text="salary" s={90} c={GREEN} /><Word x={780} y={880} text="soldier" s={90} c={CYAN} />
      <Sack x={300} y={1300} s={0.9} /><Coin x={780} y={1180} r={130} spin={t * 2} />
      <Big x={540} y={1150} s={90} c="#fff">vs</Big>
    </S>
  );
};
export const SaltWordsShort = mk("salt_words", SW_STORY, { hook: SwHook, salary: SwSalary, sal: SwSal, myth: SwMyth, why: SwWhy, soldier: SwSoldier, paid: SwPaid, end: SwEnd });

/* =========================== 2) Left vs right =========================== */
const VL = VSEC.left_right;
export const LR_STORY = buildStory([
  ["hook", "Why left and right?", "left", "", "Why do we call politics left and right? It started with where people sat.", VL.hook],
  ["year", "France, 1789", "1789", "FACT", "The year was 1789, in France, at the start of the revolution.", VL.year],
  ["hall", "One big hall", "hall", "", "The new National Assembly met in one big hall to argue about the future of the king.", VL.hall],
  ["rightside", "Right: keep the king", "Right", "", "Those who wanted to keep the king's power sat on the right side of the president.", VL.rightside],
  ["leftside", "Left: big change", "Left", "", "Those who wanted big change and less power for the king sat on the left.", VL.leftside],
  ["shout", "Friends together", "together", "", "It helped them shout at their rivals and cheer their friends.", VL.shout],
  ["stuck", "The words stuck", "stuck", "", "Newspapers started writing left and right, and the words stuck.", VL.stuck],
  ["today", "Used worldwide", "worldwide", "", "Now they're used all over the world, but meanings differ from country to country.", VL.today],
  ["end", "All because of seats", "seats", "", "All because of seats in a hall. Did you know this?", VL.end],
] as RawScene[]);
export const LR_FRAMES = storyFrames(LR_STORY);

const Deputy: React.FC<{ x: number; y: number; s?: number; c: string; t: number; i?: number; cheer?: number }> = ({ x, y, s = 1, c, t, i = 0, cheer = 0 }) => {
  const up = cheer * Math.max(0, Math.sin(t * 6 + i));
  return (
    <g transform={`translate(${x} ${y - up * 14}) scale(${s})`}>
      <path d="M -40 0 Q -44 -80 0 -90 Q 44 -80 40 0 Z" fill={c} />
      <circle cx={0} cy={-116} r={30} fill="#e8b88a" />
      <path d="M -32 -128 Q 0 -160 32 -128 L 38 -120 L -38 -120 Z" fill="#222" />
      {cheer > 0 && <line x1={30} y1={-70} x2={56} y2={-140 - up * 20} stroke={c} strokeWidth={14} strokeLinecap="round" />}
    </g>
  );
};
const Hall: React.FC<{ t: number; split?: number; cheer?: number }> = ({ t, split = 0, cheer = 0 }) => (
  <g>
    <rect width={W} height={H} fill="#3a2a4a" />
    <path d="M 0 700 Q 540 520 1080 700 L 1080 1600 L 0 1600 Z" fill="#5a3a5a" />
    {[0, 1, 2].map((r) => <path key={r} d={`M 60 ${1060 + r * 130} Q 540 ${930 + r * 130} 1020 ${1060 + r * 130}`} stroke="#8a5a3a" strokeWidth={30} fill="none" />)}
    {[0, 1, 2].map((r) => new Array(8).fill(0).map((_, i) => {
      const left = i < 4, xx = 110 + i * 123 + (left ? -split * 40 : split * 40);
      const yy = 1040 + r * 130 - Math.sin((xx / W) * Math.PI) * 120;
      const col = split > 0.3 ? (left ? RED : BLUE) : "#8a8aa8";
      return <Deputy key={`${r}-${i}`} x={xx} y={yy} s={0.7} c={col} t={t} i={r * 8 + i} cheer={cheer} />;
    }))}
    <rect x={470} y={760} width={140} height={110} rx={12} fill="#c8a040" /><Deputy x={540} y={770} s={0.7} c="#2a2a3a" t={t} />
  </g>
);
const LrHook: React.FC = () => {
  const { t } = useK();
  const p = ease((t - 0.6) * 2);
  return (
    <S><Sky kind="night" /><Stars t={t} n={50} />
      <g opacity={p}><Pill x={280} y={1000} text="◀ LEFT" s={80} c={RED} /><Pill x={800} y={1000} text="RIGHT ▶" s={80} c={CYAN} /></g>
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={160 + i * 170} y={1220} width={110} height={110} rx={16} fill="#8a5a3a" stroke="#c8904a" strokeWidth={6} opacity={ease((t - 1.5) * 3 - i * 0.3)} />)}
    </S>
  );
};
const LrYear: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="dusk" />
      <g transform="translate(0 0)">{[["#1f3a93", 0], ["#fff", 1], ["#d22a2a", 2]].map(([c, i]) => <rect key={i as number} x={240 + (i as number) * 200} y={880 + Math.sin(t * 3 + (i as number)) * 12} width={200} height={360} fill={c as string} />)}</g>
      <line x1={240} y1={860} x2={240} y2={1500} stroke="#8a6a3a" strokeWidth={14} />
      <Big x={540} y={780} s={150} c={GOLD}>1789</Big>
    </S>
  );
};
const LrHall: React.FC = () => { const { t } = useK(); return (<S><Hall t={t} /></S>); };
const LrRight: React.FC = () => {
  const { t } = useK();
  return (
    <S><Hall t={t} split={ease((t - 0.3) * 1.5)} />
      <g transform="translate(860 640)" opacity={ease((t - 1) * 2)}><path d="M -70 30 L -60 -30 L -30 0 L 0 -50 L 30 0 L 60 -30 L 70 30 Z" fill={GOLD} stroke="#b8860b" strokeWidth={5} /></g>
      <Pill x={800} y={540} text="RIGHT: the king" s={40} c={CYAN} />
    </S>
  );
};
const LrLeft: React.FC = () => {
  const { t } = useK();
  return (
    <S><Hall t={t} split={1} />
      <g transform="translate(230 640)" opacity={ease((t - 1) * 2)}><circle r={50} fill={RED} /><text x={0} y={18} textAnchor="middle" fontFamily={fontFamily} fontSize={54} fontWeight={900} fill="#fff">!</text></g>
      <Pill x={270} y={540} text="LEFT: change" s={40} c={RED} />
    </S>
  );
};
const LrShout: React.FC = () => {
  const { t } = useK();
  return (
    <S><Hall t={t} split={1} cheer={1} />
      {[0, 1].map((side) => [0, 1].map((k) => { const p = (t * 0.8 + k * 0.5) % 1; return <g key={`${side}${k}`} opacity={1 - p}><ellipse cx={side ? 820 : 260} cy={640 - p * 120} rx={90} ry={50} fill="#fff" /><text x={side ? 820 : 260} y={658 - p * 120} textAnchor="middle" fontSize={50}>{side ? "👏" : "📣"}</text></g>; }))}
    </S>
  );
};
const LrStuck: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="dusk" />
      <g transform={`translate(540 1100) rotate(${-4 + Math.sin(t) * 2})`}>
        <rect x={-340} y={-330} width={680} height={600} fill={CREAM} stroke="#b8a888" strokeWidth={8} />
        <text x={0} y={-240} textAnchor="middle" fontFamily="Georgia, serif" fontSize={64} fontWeight={900} fill="#2a2a2a">LE JOURNAL</text>
        <line x1={-300} y1={-200} x2={300} y2={-200} stroke="#2a2a2a" strokeWidth={4} />
        <text x={-160} y={-90} textAnchor="middle" fontFamily={fontFamily} fontSize={70} fontWeight={900} fill={RED}>GAUCHE</text>
        <text x={160} y={-90} textAnchor="middle" fontFamily={fontFamily} fontSize={70} fontWeight={900} fill={BLUE}>DROITE</text>
        {new Array(6).fill(0).map((_, i) => <line key={i} x1={-300} y1={0 + i * 40} x2={300 - (i % 2) * 120} y2={0 + i * 40} stroke="#a8a090" strokeWidth={10} />)}
      </g>
    </S>
  );
};
const LrToday: React.FC = () => {
  const { t } = useK();
  return (
    <S><rect width={W} height={H} fill="#03050f" /><Stars t={t} n={100} />
      <g transform="translate(540 1050)"><circle r={300} fill={BLUE} stroke="#fff" strokeWidth={6} />
        {[[-120, -90, 110, 70], [110, 40, 90, 120], [-50, 160, 70, 40]].map(([x, y, rx, ry], i) => <ellipse key={i} cx={x + Math.sin(t * 0.5) * 10} cy={y} rx={rx} ry={ry} fill={GREEN} />)}
        <path d="M 0 -300 A 300 300 0 0 0 0 300 Z" fill={RED} opacity={0.18} /><path d="M 0 -300 A 300 300 0 0 1 0 300 Z" fill={CYAN} opacity={0.15} />
      </g>
      <Pill x={540} y={1460} text="meanings differ by country" s={40} c="#fff" o={ease((t - 1.5) * 2)} />
    </S>
  );
};
const LrEnd: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="night" /><Stars t={t} n={50} />
      <g transform="translate(300 1250)"><rect x={-110} y={-120} width={220} height={40} rx={10} fill={RED} /><rect x={-110} y={-80} width={30} height={180} fill="#8a5a3a" /><rect x={80} y={-80} width={30} height={180} fill="#8a5a3a" /><rect x={-110} y={-300} width={220} height={180} rx={20} fill={RED} /></g>
      <g transform="translate(780 1250)"><rect x={-110} y={-120} width={220} height={40} rx={10} fill={BLUE} /><rect x={-110} y={-80} width={30} height={180} fill="#8a5a3a" /><rect x={80} y={-80} width={30} height={180} fill="#8a5a3a" /><rect x={-110} y={-300} width={220} height={180} rx={20} fill={BLUE} /></g>
      <Big x={540} y={860} s={170} c={GOLD} o={ease((t - 0.6) * 2)}>?</Big>
    </S>
  );
};
export const LeftRightShort = mk("left_right", LR_STORY, { hook: LrHook, year: LrYear, hall: LrHall, rightside: LrRight, leftside: LrLeft, shout: LrShout, stuck: LrStuck, today: LrToday, end: LrEnd });

/* =========================== 3) Tiramisu =========================== */
const VT = VSEC.tiramisu;
export const TI_STORY = buildStory([
  ["hook", "Younger than you think", "Younger", "", "Tiramisu is one of the world's favorite desserts. But it's younger than you think.", VT.hook],
  ["name", "\"Pick me up\"", "Pick me up", "FACT", "The name is Venetian dialect for pick me up, maybe thanks to the coffee and sugar.", VT.name],
  ["treviso", "Treviso, 1970s", "Treviso", "", "The best-known story points to a restaurant in Treviso, Italy, called Le Beccherie, around the 1970s.", VT.treviso],
  ["layers", "Coffee + mascarpone", "mascarpone", "", "Its chef layered ladyfinger biscuits dipped in espresso with a cream of mascarpone, eggs and sugar.", VT.layers],
  ["cocoa", "Cocoa on top", "Cocoa", "", "Then a dusting of cocoa on top. No baking needed.", VT.cocoa],
  ["rival", "Friuli says: ours!", "Friuli", "MAYBE", "But the region of Friuli says it made a similar dessert even earlier. The argument is still going.", VT.rival],
  ["print", "1981: first recipe", "1981", "FACT", "The first printed recipe appeared in 1981, and from there it spread fast.", VT.print],
  ["world", "A worldwide hit", "worldwide", "", "In the 1980s and 90s it became a hit in restaurants worldwide.", VT.world],
  ["end", "Do you like it?", "like", "", "Today you can find it almost everywhere. Do you like tiramisu?", VT.end],
] as RawScene[]);
export const TI_FRAMES = storyFrames(TI_STORY);

/** Tiramisu slice (side view), built bottom-up by `build` 0..1. */
const Slice: React.FC<{ x: number; y: number; s?: number; build?: number; t: number; cocoa?: number }> = ({ x, y, s = 1, build = 1, t, cocoa = 1 }) => {
  const L: [string, number][] = [["#c8904a", 60], [CREAM, 70], ["#b8803a", 60], [CREAM, 70]];
  let yy = 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={10} rx={300} ry={40} fill="#fff" stroke="#d8d8e8" strokeWidth={6} />
      {L.map(([c, h], i) => { const o = ease(build * 5 - i); yy += h; return <rect key={i} x={-200} y={-yy} width={400} height={h} fill={c} opacity={o} transform={`translate(0 ${(1 - o) * -80})`} />; })}
      <rect x={-200} y={-yy - 18} width={400} height={22} fill={COCOA} opacity={ease(build * 5 - 4) * cocoa} />
      {cocoa > 0 && new Array(10).fill(0).map((_, i) => <circle key={i} cx={-180 + i * 40} cy={-yy - 20 + Math.sin(t * 2 + i) * 2} r={4} fill="#3a2010" opacity={ease(build * 5 - 4) * cocoa} />)}
    </g>
  );
};
const Cup2: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={30} rx={130} ry={24} fill="#e8e8f0" />
    <path d="M -80 -90 L 80 -90 L 64 20 L -64 20 Z" fill="#fff" stroke="#c8c8d8" strokeWidth={5} />
    <ellipse cx={0} cy={-90} rx={80} ry={16} fill="#4a2a1a" />
    <path d="M 80 -70 Q 130 -60 112 -10 Q 100 10 70 0" stroke="#fff" strokeWidth={12} fill="none" />
    {[0, 1].map((i) => { const p = (t * 0.5 + i / 2) % 1; return <path key={i} d={`M ${-20 + i * 40} ${-110 - p * 120} q 16 -24 0 -48`} stroke="#fff" strokeWidth={7} fill="none" opacity={(1 - p) * 0.6} />; })}
  </g>
);
const TiHook: React.FC = () => { const { t } = useK(); return (<S><Sky kind="dusk" /><Slice x={540} y={1300} s={1.2} t={t} /><Big x={860} y={800} s={150} c={GOLD} o={ease((t - 0.8) * 2)}>?</Big></S>); };
const TiName: React.FC = () => {
  const { t } = useK();
  const lift = ease((t - 0.6) * 1.2);
  return (
    <S><Sky kind="night" /><Stars t={t} n={40} />
      <Word x={540} y={820} text="tirami sù" s={120} c={GOLD} />
      <Pill x={540} y={940} text="= pick me up" s={52} c="#fff" />
      <g transform={`translate(0 ${-lift * 120})`}><Cup2 x={540} y={1340} s={1.2} t={t} /></g>
      {[0, 1, 2].map((i) => <Big key={i} x={340 + i * 200} y={1180 - lift * 120 - ((t * 60 + i * 40) % 80)} s={60} c={GOLD} o={lift * 0.8}>↑</Big>)}
    </S>
  );
};
const TiTreviso: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="dusk" />
      <rect y={1300} width={W} height={H} fill="#2f6a8a" />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${-60 + ((t * 30) % 60)} ${1340 + i * 60} ${new Array(10).fill(0).map(() => "q 60 -14 120 0").join(" ")}`} stroke="#9fd0e8" strokeWidth={5} fill="none" opacity={0.6} />)}
      {[[90, 280, "#e8b07a"], [340, 320, "#d88a5a"], [620, 300, "#f0c890"], [880, 260, "#c8785a"]].map(([x, h, c], i) => (
        <g key={i}><rect x={(x as number) - 120} y={1300 - (h as number)} width={240} height={h as number} fill={c as string} />
          {[0, 1].map((k) => <rect key={k} x={(x as number) - 80 + k * 100} y={1300 - (h as number) + 50} width={60} height={80} rx={30} fill="#ffd27a" opacity={0.6 + 0.3 * Math.sin(t * 3 + i + k)} />)}
          <path d={`M ${(x as number) - 130} ${1300 - (h as number)} L ${(x as number) + 130} ${1300 - (h as number)} L ${x as number} ${1240 - (h as number)} Z`} fill="#8a3a2a" /></g>
      ))}
      <Pill x={540} y={780} text="Treviso · 1970s" s={56} c={GOLD} />
    </S>
  );
};
const TiLayers: React.FC = () => {
  const { t } = useK();
  const dip = (t * 0.8) % 1;
  return (
    <S><Sky kind="night" />
      <Cup2 x={250} y={1000} s={1} t={t} />
      <rect x={180 + 70} y={760 + Math.sin(dip * Math.PI) * 160} width={40} height={150} rx={20} fill="#e8b878" transform={`rotate(-20 270 830)`} />
      <g transform="translate(830 1000)"><path d="M -100 -60 L 100 -60 L 80 40 L -80 40 Z" fill="#e8e8f0" stroke="#c8c8d8" strokeWidth={5} /><ellipse cx={0} cy={-60} rx={100} ry={22} fill={CREAM} /><text x={0} y={10} textAnchor="middle" fontFamily={fontFamily} fontSize={28} fontWeight={900} fill="#6a5a4a">MASCARPONE</text></g>
      <Slice x={540} y={1400} s={0.9} build={ease((t - 0.4) / 5)} cocoa={0} t={t} />
    </S>
  );
};
const TiCocoa: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="night" /><Stars t={t} n={30} />
      <g transform={`translate(${540 + Math.sin(t * 2) * 120} 880)`}><ellipse rx={90} ry={30} fill="#c8c8d8" /><rect x={-10} y={-120} width={20} height={100} fill="#9a9aaa" /></g>
      {new Array(30).fill(0).map((_, i) => { const p = (t * 1.1 + i / 30) % 1; return <circle key={i} cx={540 + Math.sin(t * 2 - p) * 120 + (random(`c${i}`) - 0.5) * 140} cy={910 + p * 300} r={5} fill={COCOA} opacity={1 - p} />; })}
      <Slice x={540} y={1400} s={1} build={1} cocoa={ease((t - 0.5) * 1.5)} t={t} />
      <g opacity={ease((t - 2) * 2)}><circle cx={880} cy={1130} r={60} fill="#ff5c5c33" stroke={RED} strokeWidth={8} /><text x={880} y={1150} textAnchor="middle" fontSize={50}>🔥</text><line x1={835} y1={1085} x2={925} y2={1175} stroke={RED} strokeWidth={10} /></g>
    </S>
  );
};
const TiRival: React.FC = () => {
  const { t } = useK();
  const sh = Math.sin(t * 8) * 6;
  return (
    <S><Sky kind="day" /><Hills y={1300} c1="#6ab85a" c2="#4a8a3f" />
      <g transform={`translate(${270 + sh} 1100)`}><Slice x={0} y={0} s={0.5} t={t} /><Pill x={0} y={-190} text="VENETO" s={40} c={GOLD} /></g>
      <g transform={`translate(${810 - sh} 1100)`}><Slice x={0} y={0} s={0.5} t={t} /><Pill x={0} y={-190} text="FRIULI" s={40} c={CYAN} /></g>
      <Big x={540} y={1000} s={110} c={RED}>⚡</Big>
    </S>
  );
};
const TiPrint: React.FC = () => {
  const { t } = useK();
  const o = ease((t - 0.3) * 1.5);
  return (
    <S><Sky kind="dusk" />
      <g transform={`translate(540 1150) scale(${0.6 + 0.4 * o})`} opacity={o}>
        <rect x={-300} y={-360} width={600} height={720} fill={CREAM} stroke="#b8a888" strokeWidth={8} />
        <text x={0} y={-270} textAnchor="middle" fontFamily="Georgia, serif" fontSize={56} fontWeight={900} fill="#5a3a2a">Tiramesù</text>
        <Slice x={0} y={-40} s={0.45} t={t} />
        {new Array(5).fill(0).map((_, i) => <line key={i} x1={-240} y1={60 + i * 50} x2={240 - (i % 2) * 80} y2={60 + i * 50} stroke="#a8946a" strokeWidth={10} />)}
      </g>
      <Big x={540} y={720} s={130} c={GOLD}>1981</Big>
    </S>
  );
};
const TiWorld: React.FC = () => {
  const { t } = useK();
  return (
    <S><rect width={W} height={H} fill="#03050f" /><Stars t={t} n={100} />
      <g transform="translate(540 1080)"><circle r={300} fill={BLUE} stroke="#fff" strokeWidth={6} />
        {[[-120, -90, 110, 70], [110, 40, 90, 120], [-50, 160, 70, 40]].map(([x, y, rx, ry], i) => <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} fill={GREEN} />)}</g>
      {new Array(7).fill(0).map((_, i) => { const a = t * 0.6 + i / 7 * Math.PI * 2; return <g key={i} transform={`translate(${540 + Math.cos(a) * 380} ${1080 + Math.sin(a) * 300})`}><Slice x={0} y={30} s={0.18} t={t} /></g>; })}
      <Pill x={540} y={620} text="1980s–90s" s={56} c={GOLD} />
    </S>
  );
};
const TiEnd: React.FC = () => {
  const { t } = useK();
  const bite = ease((t - 1.2) * 2);
  return (
    <S><Sky kind="dusk" /><Slice x={480} y={1300} s={1.1} t={t} />
      <circle cx={700} cy={1080} r={70 * bite} fill="#6a4a7a" />
      <g transform={`translate(${760 - bite * 40} ${1060 - Math.sin(t * 3) * 10}) rotate(-30)`}><rect x={-12} y={-180} width={24} height={200} rx={10} fill="#cfd6e4" /><ellipse cx={0} cy={-200} rx={34} ry={50} fill="#cfd6e4" /></g>
      <Big x={540} y={800} s={150} c={GOLD} o={ease((t - 0.8) * 2)}>?</Big>
    </S>
  );
};
export const TiramisuShort = mk("tiramisu", TI_STORY, { hook: TiHook, name: TiName, treviso: TiTreviso, layers: TiLayers, cocoa: TiCocoa, rival: TiRival, print: TiPrint, world: TiWorld, end: TiEnd });
void H; void W;
