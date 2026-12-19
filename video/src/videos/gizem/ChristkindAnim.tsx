// Short: "Nuremberg's Christkind" — animated flat-gradient vector.
// Facts: nuernberg.de / tourismus.nuernberg.de / Wikipedia (Christkindlesmarkt): Luther and the Christ Child as gift-bringer,
// elected every two years by a jury, from Nuremberg, 16+, at least 1.60 m, opens market from the Frauenkirche gallery
// on the Friday before the first Advent Sunday, prologue written by Friedrich Bröger for 1948.
import React from "react";
import { interpolate, random } from "remotion";
import { BigQ, buildStory, clamp, makeLineShort, RawScene, storyFrames, W, H } from "./LineKit";
import { VSEC } from "./vsec";
import { ease, GOLD, RED, Scene, Snow, Stars, Txt, useK } from "./XmasKit";

const V = VSEC.christkind;
const RAW: RawScene[] = [
  ["hook", "Not Santa", "Santa", "", "In Nuremberg, the Christmas market isn't opened by Santa. It's opened by the Christkind.", V.hook],
  ["luther", "Martin Luther's idea", "Luther's", "FACT", "The Christkind idea goes back to Martin Luther. He wanted gifts to come from the Christ Child, not Saint Nicholas.", V.luther],
  ["role", "A real person", "real", "FACT", "Today, Nuremberg's version is a real young woman, with golden curls and a golden crown.", V.role],
  ["elect", "Chosen by a jury", "jury", "FACT", "She's chosen every two years by a jury.", V.elect],
  ["rules", "The rules", "rules", "FACT", "She has to be from Nuremberg, at least sixteen, and at least one meter sixty tall.", V.rules],
  ["balcony", "The church balcony", "balcony", "FACT", "On the Friday before Advent, she steps onto the balcony of the Church of Our Lady.", V.balcony],
  ["prologue", "The prologue", "prologue", "FACT", "She reads a prologue to the crowd below. Its text was written in 1948.", V.prologue],
  ["open", "The market opens", "opens", "", "And with that, the market is open.", V.open],
  ["end", "Santa or Christkind?", "Christkind?", "", "So, who would you rather meet: Santa, or the Christkind?", V.end],
];
export const CK_STORY = buildStory(RAW);
export const CK_FRAMES = storyFrames(CK_STORY);

/** The Christkind: golden gown, curly golden hair, crown. */
const Christkind: React.FC<{ x: number; y: number; s?: number; t: number; arms?: number }> = ({ x, y, s = 1, t, arms = 0 }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 1.8) * 6}) scale(${s})`}>
    <circle cx={0} cy={-300} r={230} fill="url(#xglow)" />
    {/* gown */}
    <path d="M -150 0 C -120 -150 -80 -240 -60 -300 L 60 -300 C 80 -240 120 -150 150 0 Z" fill="url(#xgold)" />
    <path d="M -150 0 Q 0 30 150 0" stroke="#a87410" strokeWidth={6} fill="none" />
    {/* sleeves / arms */}
    <path d={`M -58 -290 Q -120 ${-230 - arms * 80} -140 ${-170 - arms * 140}`} stroke="url(#xgold)" strokeWidth={42} strokeLinecap="round" fill="none" />
    <path d={`M 58 -290 Q 120 ${-230 - arms * 80} 140 ${-170 - arms * 140}`} stroke="url(#xgold)" strokeWidth={42} strokeLinecap="round" fill="none" />
    {/* hair curls */}
    {new Array(14).fill(0).map((_, i) => {
      const a = Math.PI * (0.05 + (i / 13) * 0.9);
      return <circle key={i} cx={Math.cos(a) * 78} cy={-360 + Math.sin(a) * 70} r={26} fill="#ffd96a" stroke="#d9a520" strokeWidth={3} />;
    })}
    <circle cx={0} cy={-370} r={58} fill="#f6d8c0" />
    <circle cx={-20} cy={-375} r={6} fill="#3a2a2a" /><circle cx={20} cy={-375} r={6} fill="#3a2a2a" />
    <path d="M -14 -350 Q 0 -340 14 -350" stroke="#c0505a" strokeWidth={4} fill="none" />
    {/* crown */}
    <path d="M -60 -420 L -60 -470 L -30 -440 L 0 -485 L 30 -440 L 60 -470 L 60 -420 Z" fill="url(#xgold)" stroke="#a87410" strokeWidth={4} />
    {[-40, 0, 40].map((cx) => <circle key={cx} cx={cx} cy={-432} r={6} fill={RED} />)}
    {/* sparkles */}
    {new Array(8).fill(0).map((_, i) => {
      const a = (i / 8) * Math.PI * 2 + t * 0.6, r = 220 + 20 * Math.sin(t * 3 + i);
      return <path key={i} d="M 0 -12 L 3 -3 L 12 0 L 3 3 L 0 12 L -3 3 L -12 0 L -3 -3 Z" fill="#fff6c8"
        transform={`translate(${Math.cos(a) * r} ${-260 + Math.sin(a) * r * 0.8}) scale(${0.8 + 0.5 * Math.sin(t * 5 + i)})`} />;
    })}
  </g>
);

const Santa: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -120 0 C -110 -140 -80 -220 0 -230 C 80 -220 110 -140 120 0 Z" fill={RED} />
    <rect x={-120} y={-100} width={240} height={30} fill="#222" />
    <circle cx={0} cy={-280} r={60} fill="#f2d0b0" />
    <path d="M -60 -270 Q 0 -150 60 -270 Q 40 -220 0 -210 Q -40 -220 -60 -270 Z" fill="#fff" />
    <path d="M -64 -310 Q 0 -400 70 -320 L 110 -300" stroke={RED} strokeWidth={50} strokeLinecap="round" fill="none" />
    <rect x={-70} y={-330} width={140} height={28} rx={14} fill="#fff" />
    <circle cx={115} cy={-300} r={20} fill="#fff" />
  </g>
);

const Cross: React.FC<{ x: number; y: number; r: number; p: number }> = ({ x, y, r, p }) => (
  <g opacity={p}>
    <line x1={x - r} y1={y - r} x2={x - r + 2 * r * p} y2={y - r + 2 * r * p} stroke={RED} strokeWidth={18} strokeLinecap="round" />
    <line x1={x + r} y1={y - r} x2={x + r - 2 * r * p} y2={y - r + 2 * r * p} stroke={RED} strokeWidth={18} strokeLinecap="round" />
  </g>
);

const Church: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* Frauenkirche-like gothic gable facade with central balcony */}
    <path d="M -300 0 L -300 -560 L 0 -900 L 300 -560 L 300 0 Z" fill="url(#xstone)" />
    {new Array(7).fill(0).map((_, i) => <path key={i} d={`M ${-270 + i * 90} -560 L ${-240 + i * 90} -620 L ${-210 + i * 90} -560`} fill="#5a4a55" />)}
    <path d="M -40 -760 L 40 -760 L 40 -660 Q 0 -700 -40 -660 Z" fill="#2a2030" />
    <circle cx={0} cy={-770} r={14} fill={GOLD} />
    {/* balcony */}
    <rect x={-150} y={-470} width={300} height={24} fill="#8a7a82" />
    {new Array(9).fill(0).map((_, i) => <rect key={i} x={-140 + i * 34} y={-446} width={10} height={60} fill="#8a7a82" />)}
    <rect x={-150} y={-390} width={300} height={20} fill="#8a7a82" />
    <path d="M -110 -470 L -110 -620 Q 0 -700 110 -620 L 110 -470 Z" fill="#2a2030" />
    {/* portal */}
    <path d="M -120 0 L -120 -200 Q 0 -320 120 -200 L 120 0 Z" fill="#2a2030" />
    {[-230, 230].map((dx) => <path key={dx} d={`M ${dx - 40} -60 L ${dx - 40} -260 Q ${dx} -310 ${dx + 40} -260 L ${dx + 40} -60 Z`} fill="#ffd27a" opacity={0.55} />)}
  </g>
);

const Crowd: React.FC<{ t: number; y: number; n?: number }> = ({ t, y, n = 26 }) => (
  <>{new Array(n).fill(0).map((_, i) => {
    const x = (i / (n - 1)) * 1120 - 20, h = 70 + random(`ch${i}`) * 40;
    return (
      <g key={i} transform={`translate(${x} ${y + (i % 2) * 30 + Math.sin(t * 2 + i) * 3})`}>
        <rect x={-26} y={-h} width={52} height={h + 60} rx={22} fill={["#3a2f55", "#4a3a6a", "#2f3a5a"][i % 3]} />
        <circle cx={0} cy={-h - 26} r={26} fill="#2a2240" />
      </g>
    );
  })}</>
);

const Stalls: React.FC<{ t: number; lit: number }> = ({ t, lit }) => (
  <>{[100, 330, 560, 790, 1020].map((x, i) => (
    <g key={i} transform={`translate(${x} 1180)`}>
      <rect x={-100} y={-150} width={200} height={150} fill="#6b3a24" />
      <path d={`M -120 -150 L 0 -240 L 120 -150 Z`} fill={i % 2 ? RED : "#f4f4f4"} />
      {[-80, -40, 0, 40, 80].map((sx) => <rect key={sx} x={sx - 10} y={-150} width={20} height={26} fill={i % 2 ? "#f4f4f4" : RED} />)}
      <rect x={-90} y={-110} width={180} height={70} fill="#ffd27a" opacity={0.15 + 0.75 * lit} />
      {new Array(6).fill(0).map((_, j) => <circle key={j} cx={-100 + j * 40} cy={-148} r={7} fill={GOLD} opacity={lit * (0.5 + 0.5 * Math.sin(t * 6 + j + i))} />)}
    </g>
  ))}</>
);

// ---------------- scenes ----------------

const HookV: React.FC = () => {
  const { t } = useK();
  const x = ease((t - 1.2) * 3);
  const ck = ease((t - 2.4) * 2);
  return (
    <Scene push={0.05}>
      <rect width={W} height={H} fill="url(#xnight)" />
      <Stars t={t} n={50} />
      <g opacity={1 - ck}>
        <Santa x={540} y={1250} s={1.6} />
        <Cross x={540} y={950} r={200} p={x} />
      </g>
      <g opacity={ck} transform={`translate(0 ${60 * (1 - ck)})`}>
        <Christkind x={540} y={1260} s={1.35} t={t} arms={0.4} />
      </g>
      <Snow t={t} n={40} />
    </Scene>
  );
};

const LutherV: React.FC = () => {
  const { t } = useK();
  const gift = ease((t - 1.2) * 2);
  const nick = ease((t - 3.6) * 3);
  return (
    <Scene>
      <rect width={W} height={H} fill="url(#xwarm)" />
      {/* Luther silhouette */}
      <g transform="translate(300 1250)">
        <path d="M -150 0 C -140 -200 -90 -300 0 -310 C 90 -300 140 -200 150 0 Z" fill="#1a1a22" />
        <circle cx={0} cy={-370} r={70} fill="#e8c4a4" />
        <path d="M -75 -390 Q 0 -470 75 -390 L 75 -410 Q 0 -500 -75 -410 Z" fill="#1a1a22" />
        <rect x={-40} y={-300} width={80} height={14} fill="#fff" />
      </g>
      {/* gift travelling */}
      <g opacity={gift} transform={`translate(${380 + 260 * gift} ${1000 - 120 * Math.sin(gift * Math.PI)})`}>
        <rect x={-60} y={-60} width={120} height={110} rx={10} fill={RED} />
        <rect x={-10} y={-60} width={20} height={110} fill={GOLD} />
        <path d="M 0 -60 C -40 -100 -60 -60 0 -60 C 60 -60 40 -100 0 -60 Z" fill={GOLD} />
      </g>
      <g transform="translate(790 900)">
        <Txt x={0} y={-80} s={44} c="#fff">CHRIST CHILD</Txt>
        <circle cx={0} cy={60} r={90} fill="url(#xglow)" />
        <path d="M 0 0 L 18 40 L 62 44 L 28 72 L 40 116 L 0 92 L -40 116 L -28 72 L -62 44 L -18 40 Z" fill={GOLD} />
      </g>
      {/* St Nicholas mitre crossed */}
      <g transform="translate(790 1250)" opacity={0.4 + 0.6 * nick}>
        <path d="M -70 0 L -70 -120 Q 0 -220 70 -120 L 70 0 Z" fill={RED} />
        <rect x={-10} y={-180} width={20} height={150} fill={GOLD} />
        <rect x={-50} y={-110} width={100} height={18} fill={GOLD} />
        <Txt x={0} y={70} s={36} c="#fff">ST. NICHOLAS</Txt>
        <Cross x={0} y={-90} r={110} p={nick} />
      </g>
    </Scene>
  );
};

const RoleV: React.FC = () => {
  const { t } = useK();
  return (
    <Scene push={0.06}>
      <rect width={W} height={H} fill="url(#xnight)" />
      <Stars t={t} n={40} />
      <Christkind x={540} y={1380} s={1.5} t={t} arms={0.2} />
      <Snow t={t} n={30} />
    </Scene>
  );
};

const ElectV: React.FC = () => {
  const { t } = useK();
  return (
    <Scene>
      <rect width={W} height={H} fill="url(#xwarm)" />
      {/* jury table */}
      <rect x={120} y={1060} width={840} height={40} rx={8} fill="#6b3a24" />
      <rect x={140} y={1100} width={800} height={160} fill="#5a2a1a" />
      {[220, 380, 540, 700, 860].map((x, i) => (
        <g key={i} transform={`translate(${x} 1060)`}>
          <path d="M -50 0 C -45 -90 -30 -120 0 -122 C 30 -120 45 -90 50 0 Z" fill={["#3a4a7a", "#5a3a6a", "#2f5a4a", "#6a4a2a", "#3a3a3a"][i]} />
          <circle cx={0} cy={-150} r={34} fill="#e8c4a4" />
          {/* raised voting card */}
          <g opacity={ease((t - 0.4 - i * 0.25) * 4)} transform={`translate(55 ${-170 - 20 * ease((t - 0.4 - i * 0.25) * 4)})`}>
            <rect x={-6} y={0} width={10} height={70} fill="#ddd" />
            <rect x={-30} y={-50} width={60} height={56} rx={6} fill={GOLD} />
          </g>
        </g>
      ))}
      <g transform="translate(540 700)">
        <rect x={-190} y={-90} width={380} height={160} rx={20} fill="#fff" />
        <Txt x={0} y={20} s={80} c="#2b2236">2 YEARS</Txt>
      </g>
    </Scene>
  );
};

const RulesV: React.FC = () => {
  const { t } = useK();
  const badges: [string, string][] = [["NUREMBERG", "pin"], ["16+", "age"], ["1.60 m", "ruler"]];
  return (
    <Scene>
      <rect width={W} height={H} fill="url(#xnight)" />
      <Stars t={t} n={30} />
      {badges.map(([label, kind], i) => {
        const p = ease((t - 0.3 - i * 1.3) * 3);
        const y = 640 + i * 230;
        return (
          <g key={i} opacity={p} transform={`translate(${540 - 80 * (1 - p)} ${y})`}>
            <rect x={-380} y={-90} width={760} height={180} rx={36} fill="#2b2260" stroke={GOLD} strokeWidth={6} />
            <g transform="translate(-270 0)">
              {kind === "pin" && <><path d="M 0 50 C -40 0 -45 -40 0 -60 C 45 -40 40 0 0 50 Z" fill={RED} /><circle cx={0} cy={-25} r={14} fill="#fff" /></>}
              {kind === "age" && <><circle r={56} fill={GOLD} /><Txt x={0} y={20} s={52} c="#2b2236">16</Txt></>}
              {kind === "ruler" && <><rect x={-20} y={-70} width={40} height={140} fill={GOLD} />{[0, 1, 2, 3, 4, 5].map((j) => <rect key={j} x={-20} y={-62 + j * 24} width={22} height={5} fill="#2b2236" />)}</>}
            </g>
            <Txt x={60} y={26} s={76} c="#fff">{label}</Txt>
          </g>
        );
      })}
    </Scene>
  );
};

const BalconyV: React.FC = () => {
  const { t } = useK();
  const appear = ease((t - 1.6) * 2);
  return (
    <Scene push={0.05}>
      <rect width={W} height={H} fill="url(#xnight)" />
      <Stars t={t} n={40} />
      <Church x={540} y={1360} s={0.85} />
      <g opacity={appear}>
        <Christkind x={540} y={1360 - 400 * 0.85} s={0.36} t={t} arms={0.7} />
      </g>
      <circle cx={540} cy={1360 - 520 * 0.85} r={220} fill="url(#xspot)" opacity={appear} />
      <Crowd t={t} y={1400} />
      <Snow t={t} n={40} />
    </Scene>
  );
};

const PrologueV: React.FC = () => {
  const { t } = useK();
  const unroll = ease((t - 0.2) * 1.4);
  const write = interpolate(t, [0.8, 4.2], [0, 1], clamp);
  return (
    <Scene>
      <rect width={W} height={H} fill="url(#xnight)" />
      <Stars t={t} n={30} />
      <g transform="translate(540 860)">
        <rect x={-330} y={-60 - 280 * unroll} width={660} height={120 + 560 * unroll} rx={16} fill="url(#xparch)" />
        <rect x={-350} y={-80 - 280 * unroll} width={700} height={40} rx={20} fill="#c9a66e" />
        <rect x={-350} y={40 + 280 * unroll} width={700} height={40} rx={20} fill="#c9a66e" />
        <g opacity={unroll}>
          <Txt x={0} y={-200} s={56} c="#8a2a1a" serif w={700}>Prolog</Txt>
          {new Array(6).fill(0).map((_, i) => {
            const p = interpolate(write * 6 - i, [0, 1], [0, 1], clamp);
            return <rect key={i} x={-250} y={-140 + i * 56} width={500 * p * (i % 2 ? 0.8 : 1)} height={14} rx={7} fill="#5a3a1a" opacity={0.7} />;
          })}
          <Txt x={0} y={240} s={64} c="#8a2a1a">1948</Txt>
        </g>
      </g>
      <Crowd t={t} y={1420} />
    </Scene>
  );
};

const OpenV: React.FC = () => {
  const { t } = useK();
  const lit = ease((t - 0.3) * 2.5);
  return (
    <Scene push={0.05}>
      <rect width={W} height={H} fill="url(#xnight)" />
      <Stars t={t} n={40} />
      <circle cx={540} cy={1050} r={600} fill="url(#xglow)" opacity={lit} />
      <path d="M 0 1180 L 1080 1180 L 1080 1920 L 0 1920 Z" fill="#3a3348" />
      <Stalls t={t} lit={lit} />
      {new Array(18).fill(0).map((_, i) => {
        const x = (i / 17) * 1080, y = 640 + 50 * Math.sin((i / 17) * Math.PI);
        return <circle key={i} cx={x} cy={y} r={9} fill={[GOLD, RED, "#fff"][i % 3]} opacity={lit * (0.6 + 0.4 * Math.sin(t * 6 + i))} />;
      })}
      <path d={`M 0 640 Q 540 ${740} 1080 640`} stroke="#5a4a3a" strokeWidth={3} fill="none" />
      <Crowd t={t} y={1420} />
      <Snow t={t} n={50} />
    </Scene>
  );
};

const EndV: React.FC = () => {
  const { t } = useK();
  return (
    <Scene push={0.05}>
      <rect width={W} height={H} fill="url(#xnight)" />
      <Stars t={t} n={50} />
      <Santa x={290} y={1240} s={0.95} />
      <Christkind x={790} y={1260} s={0.85} t={t} />
      <Txt x={540} y={1050} s={90} c="#fff">VS</Txt>
      <BigQ t={t} start={0.8} x={540} y={720} size={170} />
      <Snow t={t} n={40} />
    </Scene>
  );
};

export const ChristkindAnimShort = makeLineShort({
  story: CK_STORY,
  visuals: { hook: HookV, luther: LutherV, role: RoleV, elect: ElectV, rules: RulesV, balcony: BalconyV, prologue: PrologueV, open: OpenV, end: EndV },
  voiceDir: "gizem/christkind/en",
  bed: "gizem/bed_clean_soul.m4a",
  Background: () => null,
  bg: "#0b1033",
});
