// Cartoon Shorts (2026-12-31): jeans, hippodrome, hookah, Florence Nightingale, Swiss defense, Russia's bunkers, Dolly the sheep.
// Sources — jeans: Levi Strauss & Co. history (US patent 139,121, 20 May 1873, Davis & Strauss), Etymonline (denim < serge de Nîmes,
// jean < Gênes/Genoa); indigo ring-dyeing. Hippodrome: Etymonline (hippos + dromos, potamos), Britannica (Hippodrome of Constantinople,
// Blues/Greens, Obelisk of Theodosius, Serpent Column). Hookah: Britannica/Wikipedia (nargil = coconut, 16th c. India/Persia, tobacco
// in Ottoman lands c. 1600), WHO advisory on waterpipe smoking. Nightingale: Britannica, Florence Nightingale Museum (Scutari 1854,
// "Lady with the Lamp", polar-area diagrams, St Thomas' school 1860, 12 May Nurses Day, Selimiye museum). Swiss: Britannica (1798
// French invasion), Swiss Federal Archives (Réduit), Swiss civil-protection law (shelter places for the population). Russia: Bunker-42
// museum (Taganka, ~65 m), Moscow Metro (Park Pobedy ~84 m), Kosvinsky Mountain (Wikipedia), Metro-2 unconfirmed. Dolly: Roslin
// Institute (born 5 July 1996, 277 fused eggs, three mothers, named after Dolly Parton, 6 lambs, National Museum of Scotland).
// Historical/real people are never shown as likenesses: generic cartoon figures only.
import React from "react";
import { random } from "remotion";
import { buildStory, fontFamily, makeLineShort, RawScene, storyFrames, W, H } from "./LineKit";
import { VSEC } from "./vsec";
import { ease, Fir, Snow, Stars, useK } from "./XmasKit";
import { Big, Flame, Hiker, Hills, Mountains, Pill, S, Sky } from "./SurvivalToon";

const GOLD = "#ffcc00", CYAN = "#6fe3ff", RED = "#ff5c5c", BLUE = "#3a7ae0", GREEN = "#7be0a6", CREAM = "#f6ecd2", DENIM = "#2f4f8a", DENIM_L = "#4a6aa8";
const bed = "gizem/bed_clean_soul.m4a";
const mk = (slug: string, story: ReturnType<typeof buildStory>, visuals: Record<string, React.FC>) =>
  makeLineShort({ story, visuals, voiceDir: `gizem/${slug}/en`, bed, Background: () => null, bg: "#0a1033" });
const Word: React.FC<{ x: number; y: number; text: string; s?: number; c?: string; o?: number }> = ({ x, y, text, s = 110, c = "#fff", o = 1 }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily="Georgia, serif" fontSize={s} fontWeight={900} fill={c} opacity={o} stroke="#141a33" strokeWidth={s / 20} paintOrder="stroke">{text}</text>
);
const Globe: React.FC<{ x: number; y: number; r: number; t: number }> = ({ x, y, r, t }) => (
  <g transform={`translate(${x} ${y})`}><circle r={r} fill={BLUE} stroke="#fff" strokeWidth={6} />
    {[[-0.4, -0.3, 0.36, 0.24], [0.36, 0.13, 0.3, 0.4], [-0.16, 0.53, 0.23, 0.13]].map(([a, b, c, d], i) => <ellipse key={i} cx={a * r + Math.sin(t * 0.5) * 8} cy={b * r} rx={c * r} ry={d * r} fill={GREEN} />)}</g>
);
const Paper: React.FC<{ x: number; y: number; w: number; h: number; r?: number; title?: string; lines?: number }> = ({ x, y, w, h, r = 0, title, lines = 5 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={CREAM} stroke="#b8a888" strokeWidth={8} />
    {title && <text x={0} y={-h / 2 + 80} textAnchor="middle" fontFamily="Georgia, serif" fontSize={52} fontWeight={900} fill="#4a3a2a">{title}</text>}
    {new Array(lines).fill(0).map((_, i) => <line key={i} x1={-w / 2 + 50} y1={-h / 2 + 150 + i * 50} x2={w / 2 - 50 - (i % 2) * 80} y2={-h / 2 + 150 + i * 50} stroke="#a8946a" strokeWidth={10} />)}
  </g>
);

/* =========================== 1) Jeans =========================== */
const VJ = VSEC.jeans;
export const JE_STORY = buildStory([
  ["hook", "Jeans were for miners", "miners", "", "Jeans were never meant to be fashion. They were made for miners.", VJ.hook],
  ["names", "Nîmes + Genoa", "Nîmes", "FACT", "Even the names travel. Denim comes from serge de Nimes, a fabric from France. Jeans comes from Genoa, in Italy.", VJ.names],
  ["gold", "Gold Rush problem", "Gold Rush", "", "In the California Gold Rush, workers kept tearing their pants.", VJ.gold],
  ["rivets", "Copper rivets", "rivets", "", "A tailor named Jacob Davis had an idea: put copper rivets on the weak spots.", VJ.rivets],
  ["patent", "1873 patent", "1873", "FACT", "He teamed up with a fabric seller, Levi Strauss, and in 1873 they got a patent.", VJ.patent],
  ["indigo", "Why jeans fade", "fade", "FACT", "The blue comes from indigo dye. It only colors the outside of the threads, so jeans fade over time.", VJ.indigo],
  ["pocket", "The tiny pocket", "tiny", "", "And that tiny pocket? It was made for a pocket watch.", VJ.pocket],
  ["rebel", "1950s: cool", "cool", "", "In the 1950s, movies made jeans a symbol of cool, young rebels.", VJ.rebel],
  ["end", "How many pairs?", "pairs?", "", "Now billions of people wear them. How many pairs do you have?", VJ.end],
] as RawScene[]);
export const JE_FRAMES = storyFrames(JE_STORY);

const Jeans: React.FC<{ x: number; y: number; s?: number; rivets?: number; fade?: number; watch?: number; tear?: number }> = ({ x, y, s = 1, rivets = 0, fade = 0, watch = 0, tear = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -180 -300 L 180 -300 L 200 300 L 40 300 L 0 -60 L -40 300 L -200 300 Z" fill={DENIM} stroke="#1f3a6a" strokeWidth={8} />
    <path d="M -180 -300 L 180 -300 L 182 -250 L -182 -250 Z" fill={DENIM_L} />
    {fade > 0 && <><ellipse cx={-110} cy={80} rx={50} ry={110} fill="#9ab8e8" opacity={fade * 0.6} /><ellipse cx={110} cy={80} rx={50} ry={110} fill="#9ab8e8" opacity={fade * 0.6} /></>}
    <path d="M -150 -240 Q -110 -180 -60 -240" stroke={GOLD} strokeWidth={5} fill="none" /><path d="M 150 -240 Q 110 -180 60 -240" stroke={GOLD} strokeWidth={5} fill="none" />
    <rect x={70} y={-240} width={50} height={46} rx={6} fill="none" stroke={GOLD} strokeWidth={4} opacity={0.6 + watch * 0.4} />
    {watch > 0 && <g transform={`translate(95 ${-215 - watch * 60})`} opacity={watch}><circle r={22} fill={GOLD} stroke="#b8860b" strokeWidth={4} /><line x1={0} y1={0} x2={0} y2={-12} stroke="#333" strokeWidth={3} /></g>}
    {[[-150, -240], [-60, -240], [60, -240], [150, -240], [-176, -180], [176, -180]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={11} fill="#c87a3a" stroke="#fff" strokeWidth={3} opacity={ease(rivets * 6 - i)} transform={`scale(${1 + (1 - ease(rivets * 6 - i)) * 0.6})`} style={{ transformOrigin: `${a}px ${b}px` }} />)}
    {tear > 0 && <path d={`M -120 ${120} l 20 ${-30 * tear} l 20 ${30 * tear} l 20 ${-30 * tear}`} stroke="#c8d8f0" strokeWidth={8} fill="none" />}
  </g>
);
const Pick: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-8} y={-160} width={16} height={180} fill="#8a5a32" /><path d="M -90 -170 Q 0 -200 90 -170 L 80 -150 Q 0 -175 -80 -150 Z" fill="#9aa6b8" /></g>
);
const JeHook: React.FC = () => { const { t } = useK(); return (<S><Sky kind="dusk" /><Mountains y={1250} c="#7a5a4a" snow={false} /><Jeans x={540} y={1150} s={0.9} /><Pick x={820} y={1300} r={-20 + Math.sin(t * 3) * 10} /></S>); };
const JeNames: React.FC = () => {
  const { t } = useK();
  const p = ease((t - 4) * 1.5);
  return (
    <S><Sky kind="night" /><Stars t={t} n={40} />
      <g opacity={1 - p * 0.3}><Word x={540} y={760} text="serge de Nîmes" s={80} c={CYAN} /><Big x={540} y={860} s={60} c={GOLD}>↓</Big><Word x={540} y={950} text="denim" s={110} c="#fff" /></g>
      <g opacity={p}><Word x={540} y={1150} text="Gênes (Genoa)" s={80} c={GREEN} /><Big x={540} y={1250} s={60} c={GOLD}>↓</Big><Word x={540} y={1340} text="jeans" s={110} c="#fff" /></g>
    </S>
  );
};
const JeGold: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="day" /><Mountains y={1250} c="#9a7a5a" snow={false} /><rect y={1250} width={W} height={H} fill="#c8a06a" />
      <Hiker x={380} y={1460} t={t} s={0.95} pose={{ arm: -120 + Math.sin(t * 6) * 30 }} />
      <Pick x={330} y={1060} r={-30 + Math.sin(t * 6) * 30} />
      {new Array(5).fill(0).map((_, i) => <circle key={i} cx={700 + i * 50} cy={1330 + (i % 2) * 20} r={14} fill={GOLD} stroke="#b8860b" strokeWidth={3} />)}
      <Jeans x={800} y={980} s={0.45} tear={ease((t - 1) * 2)} />
    </S>
  );
};
const JeRivets: React.FC = () => { const { t } = useK(); return (<S><Sky kind="night" /><Jeans x={540} y={1150} s={1.05} rivets={ease((t - 0.6) / 3)} /><Pill x={540} y={740} text="copper rivets" s={52} c="#e8904a" /></S>); };
const JePatent: React.FC = () => {
  const { t } = useK();
  const st = ease((t - 2) * 3);
  return (
    <S><Sky kind="dusk" /><Paper x={540} y={1120} w={640} h={700} title="PATENT" lines={7} />
      <g transform="translate(540 1160) scale(0.4)"><Jeans x={0} y={0} rivets={1} /></g>
      <g transform={`translate(700 1360) rotate(-14) scale(${2 - st})`} opacity={st}><circle r={90} fill="none" stroke={RED} strokeWidth={12} /><text x={0} y={18} textAnchor="middle" fontFamily={fontFamily} fontSize={56} fontWeight={900} fill={RED}>1873</text></g>
    </S>
  );
};
const JeIndigo: React.FC = () => {
  const { t } = useK();
  const f = ease((t - 2.5) / 3);
  return (
    <S><Sky kind="night" />
      <g transform="translate(300 1000)"><circle r={170} fill="#e8dcc0" stroke="#b8a888" strokeWidth={6} /><circle r={170} fill="none" stroke="#1f3a8a" strokeWidth={60} /><circle r={110} fill="#f6ecd2" /><Pill x={0} y={240} text="thread" s={40} c="#fff" /></g>
      <Jeans x={780} y={1120} s={0.6} fade={f} />
      <Pill x={540} y={760} text="indigo = outside only" s={46} c={CYAN} />
    </S>
  );
};
const JePocket: React.FC = () => { const { t } = useK(); return (<S><Sky kind="dusk" /><Jeans x={460} y={1260} s={1.6} watch={ease((t - 0.8) * 1.5)} /></S>); };
const JeRebel: React.FC = () => {
  const { t } = useK();
  return (
    <S><rect width={W} height={H} fill="#1a1a2a" />
      <rect x={140} y={760} width={800} height={500} rx={30} fill="#d8d8e0" />
      <rect x={180} y={800} width={720} height={420} fill="#3a3a4a" />
      <g transform="translate(540 1220)"><path d="M -50 0 L -40 -200 L 40 -200 L 50 0 L 10 0 L 0 -120 L -10 0 Z" fill={DENIM} /><rect x={-60} y={-360} width={120} height={170} rx={30} fill="#222" /><circle cx={0} cy={-400} r={44} fill="#c8c8d0" /></g>
      {new Array(6).fill(0).map((_, i) => <line key={i} x1={180} y1={800 + ((t * 300 + i * 70) % 420)} x2={900} y2={800 + ((t * 300 + i * 70) % 420)} stroke="#fff" strokeWidth={2} opacity={0.12} />)}
      <Big x={540} y={680} s={110} c={GOLD}>1950s</Big>
    </S>
  );
};
const JeEnd: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="dusk" />
      {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${160 + i * 190} ${1150 + Math.sin(t * 2 + i) * 12})`}><Jeans x={0} y={0} s={0.3} fade={i * 0.2} /></g>)}
      <line x1={60} y1={1040} x2={1020} y2={1040} stroke="#8a8aa8" strokeWidth={8} />
      <Big x={540} y={820} s={150} c={GOLD} o={ease((t - 0.6) * 2)}>?</Big>
    </S>
  );
};
export const JeansShort = mk("jeans", JE_STORY, { hook: JeHook, names: JeNames, gold: JeGold, rivets: JeRivets, patent: JePatent, indigo: JeIndigo, pocket: JePocket, rebel: JeRebel, end: JeEnd });

/* =========================== 2) Hippodrome =========================== */
const VH = VSEC.hippodrome;
export const HI_STORY = buildStory([
  ["hook", "Why \"hippodrome\"?", "hippodrome", "", "Why is a hippodrome called a hippodrome? The answer is hiding in Greek.", VH.hook],
  ["hippos", "HIPPOS = horse", "horse", "FACT", "Hippos means horse in ancient Greek.", VH.hippos],
  ["dromos", "DROMOS = race track", "race track", "FACT", "And dromos means a running track, a race course. So a hippodrome is a horse race course.", VH.dromos],
  ["chariots", "Chariot races", "Chariot", "", "In ancient times, these huge tracks hosted chariot races, pulled by four horses.", VH.chariots],
  ["istanbul", "Istanbul's Hippodrome", "Istanbul's", "", "Istanbul had one of the greatest. Today it's Sultanahmet Square, once called At Meydani, the Horse Square.", VH.istanbul],
  ["fans", "Blues vs Greens", "Blues", "", "Racing teams, the Blues and the Greens, had fans as wild as football fans today.", VH.fans],
  ["monuments", "Still standing", "standing", "", "You can still see its Egyptian obelisk and the bronze Serpent Column, standing in the old track.", VH.monuments],
  ["hippo", "Hippopotamus = river horse", "river horse", "FACT", "Bonus: hippopotamus means river horse, hippos plus potamos, river.", VH.hippo],
  ["end", "Related words!", "Related", "", "Did you know these words were related?", VH.end],
] as RawScene[]);
export const HI_FRAMES = storyFrames(HI_STORY);

const Horse: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; run?: boolean }> = ({ x, y, s = 1, t, c = "#8a5a32", run = true }) => {
  const g = run ? Math.sin(t * 14) : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[[-70, 1], [-40, -1], [60, -1], [90, 1]].map(([lx, d], i) => <line key={i} x1={lx} y1={-60} x2={lx + g * 26 * d} y2={30} stroke={c} strokeWidth={18} strokeLinecap="round" />)}
      <ellipse cx={10} cy={-90} rx={120} ry={55} fill={c} />
      <path d="M 100 -110 L 150 -200 L 200 -180 L 150 -90 Z" fill={c} />
      <ellipse cx={190} cy={-190} rx={40} ry={24} fill={c} />
      <path d="M 120 -150 Q 100 -200 130 -220" stroke="#3a2a1a" strokeWidth={16} fill="none" />
      <path d={`M -110 -100 Q -170 ${-80 + g * 20} -160 -30`} stroke="#3a2a1a" strokeWidth={14} fill="none" />
      <circle cx={200} cy={-200} r={5} fill="#111" />
    </g>
  );
};
const Track: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <ellipse cx={540} cy={1080} rx={480} ry={260} fill="#d8b070" stroke="#a8804a" strokeWidth={10} />
    <ellipse cx={540} cy={1080} rx={320} ry={110} fill="#6a9a4a" />
    <rect x={260} y={1070} width={560} height={20} rx={8} fill="#c8c0b0" />
    <path d="M 520 1070 L 540 900 L 560 1070 Z" fill="#c8b8a0" />
    {[0, 1].map((i) => { const a = t * 1.2 + i * Math.PI; return <circle key={i} cx={540 + Math.cos(a) * 400} cy={1080 + Math.sin(a) * 190} r={18} fill={i ? GREEN : BLUE} stroke="#fff" strokeWidth={4} />; })}
  </g>
);
const HiHook: React.FC = () => { const { t } = useK(); return (<S><Sky kind="dusk" /><Word x={540} y={800} text="HIPPODROME" s={110} c={GOLD} /><Track t={t} /><Big x={540} y={1460} s={0} c="#fff">.</Big></S>); };
const HiHippos: React.FC = () => { const { t } = useK(); return (<S><Sky kind="day" /><Hills y={1300} c1="#7ab85a" c2="#5a9a3f" /><Word x={540} y={800} text="ἵππος · hippos" s={90} c="#fff" /><Horse x={480} y={1330} s={1.4} t={t} run={false} /></S>); };
const HiDromos: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="day" /><rect y={1150} width={W} height={H} fill="#d8b070" />
      {[0, 1, 2].map((i) => <line key={i} x1={0} y1={1200 + i * 90} x2={W} y2={1200 + i * 90} stroke="#fff" strokeWidth={6} strokeDasharray="40 30" strokeDashoffset={-t * 300} />)}
      <Horse x={300 + ((t * 200) % 700)} y={1300} s={0.9} t={t} />
      <Word x={540} y={800} text="dromos = track" s={80} c="#fff" />
      <Pill x={540} y={950} text="hippos + dromos" s={50} c={GOLD} />
    </S>
  );
};
const HiChariots: React.FC = () => {
  const { t } = useK();
  const x = 760 - ((t * 120) % 900);
  return (
    <S><Sky kind="dusk" /><rect y={1180} width={W} height={H} fill="#d8b070" />
      {new Array(8).fill(0).map((_, i) => <circle key={i} cx={x + 380 + random(`d${i}`) * 200} cy={1360 - random(`e${i}`) * 60} r={30 + i * 4} fill="#e8d0a0" opacity={0.5} />)}
      <g transform={`translate(${x} 0)`}>
        {[0, 1, 2, 3].map((i) => <Horse key={i} x={-60 + (i % 2) * 40} y={1300 + i * 14} s={0.7} t={t + i * 0.1} c={["#8a5a32", "#5a3a22", "#c8a070", "#3a2a1a"][i]} />)}
        <g transform="translate(260 1300)"><path d="M -60 -120 L 60 -120 L 70 0 L -70 0 Z" fill="#c8a040" /><circle cx={0} cy={10} r={50} fill="none" stroke="#6b4a2a" strokeWidth={12} /><line x1={-50} y1={10} x2={50} y2={10} stroke="#6b4a2a" strokeWidth={6} transform={`rotate(${-t * 400} 0 10)`} /></g>
      </g>
    </S>
  );
};
const HiIstanbul: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="dusk" />
      <g fill="#3a2a5a"><path d="M 260 1000 A 200 200 0 0 1 660 1000 Z" />{[160, 240, 680, 760].map((x) => <g key={x}><rect x={x - 10} y={700} width={20} height={300} /><path d={`M ${x - 12} 700 L ${x} 640 L ${x + 12} 700 Z`} /></g>)}<rect x={120} y={1000} width={680} height={60} /></g>
      <rect y={1060} width={W} height={H} fill="#c8a878" />
      <path d="M 880 1260 L 900 860 L 920 1260 Z" fill="#d8c8a8" stroke="#a8946a" strokeWidth={4} />
      <Horse x={420} y={1340} s={0.8} t={t} c="#5a3a22" />
      <Pill x={540} y={1200} text="At Meydanı = Horse Square" s={42} c={GOLD} />
    </S>
  );
};
const HiFans: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="night" /><Stars t={t} n={40} />
      {[0, 1].map((side) => new Array(10).fill(0).map((_, i) => {
        const x = (side ? 600 : 80) + (i % 5) * 90, y = 1050 + Math.floor(i / 5) * 130, up = Math.max(0, Math.sin(t * 7 + i + side * 2)) * 20;
        const c = side ? "#3ab86a" : "#3a7ae0";
        return <g key={`${side}${i}`} transform={`translate(${x} ${y - up})`}><path d="M -32 60 Q -36 0 0 -6 Q 36 0 32 60 Z" fill={c} /><circle cy={-30} r={26} fill="#e8b88a" /><line x1={24} y1={10} x2={44} y2={-50 - up} stroke={c} strokeWidth={12} strokeLinecap="round" /></g>;
      }))}
      <Pill x={300} y={860} text="BLUES" s={60} c={CYAN} /><Pill x={780} y={860} text="GREENS" s={60} c={GREEN} />
    </S>
  );
};
const HiMonuments: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="day" /><rect y={1300} width={W} height={H} fill="#c8b898" />
      <g transform="translate(330 1300)"><rect x={-90} y={-60} width={180} height={60} fill="#b8a888" /><path d="M -60 -60 L -30 -620 L 30 -620 L 60 -60 Z" fill="#d8a880" /><path d="M -30 -620 L 0 -680 L 30 -620 Z" fill="#c89870" />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-12} y={-560 + i * 100} width={24} height={40} fill="#a8785a" opacity={0.5} />)}</g>
      <g transform="translate(760 1300)">{[0, 1, 2].map((i) => <path key={i} d={`M 0 0 ${new Array(10).fill(0).map((_, k) => `Q ${k % 2 ? 40 : -40} ${-k * 40 - 20} 0 ${-k * 40 - 40}`).join(" ")}`} stroke="#5a6a4a" strokeWidth={22} fill="none" transform={`rotate(${(i - 1) * 6})`} />)}</g>
      <Pill x={330} y={1430} text="obelisk" s={40} c="#fff" o={0} /><Pill x={760} y={820} text="Serpent Column" s={40} c={GOLD} /><Pill x={330} y={560} text="Egyptian obelisk" s={40} c={GOLD} />
      <circle cx={900} cy={420} r={70} fill="#fff3b0" opacity={0.8 + 0.2 * Math.sin(t)} />
    </S>
  );
};
const HiHippo: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="day" /><rect y={1180} width={W} height={H} fill="#3a8ab8" />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${-60 + ((t * 40) % 60)} ${1220 + i * 70} ${new Array(10).fill(0).map(() => "q 60 -14 120 0").join(" ")}`} stroke="#bfe7ff" strokeWidth={5} fill="none" opacity={0.6} />)}
      <g transform={`translate(540 ${1200 + Math.sin(t * 2) * 10})`}><ellipse cx={0} cy={0} rx={240} ry={110} fill="#8a7a9a" /><ellipse cx={170} cy={-60} rx={110} ry={80} fill="#8a7a9a" /><ellipse cx={240} cy={-40} rx={60} ry={50} fill="#9a8aaa" /><circle cx={150} cy={-110} r={12} fill="#222" /><circle cx={120} cy={-140} r={20} fill="#7a6a8a" /><circle cx={250} cy={-50} r={8} fill="#5a4a6a" /></g>
      <rect y={1240} width={W} height={H} fill="#3a8ab8" opacity={0.85} />
      <Word x={540} y={800} text="hippos + potamos" s={80} c="#fff" /><Pill x={540} y={930} text="= river horse" s={52} c={GOLD} />
    </S>
  );
};
const HiEnd: React.FC = () => { const { t } = useK(); return (<S><Sky kind="dusk" /><Hills y={1300} c1="#7a9a5a" c2="#5a7a3f" /><Horse x={330} y={1360} s={0.9} t={t} run={false} /><g transform="translate(780 1300)"><ellipse rx={150} ry={70} fill="#8a7a9a" /><ellipse cx={110} cy={-40} rx={70} ry={50} fill="#8a7a9a" /><circle cx={100} cy={-70} r={8} fill="#222" /></g><Big x={540} y={900} s={150} c={GOLD} o={ease((t - 0.4) * 2)}>?</Big></S>); };
export const HippodromeShort = mk("hippodrome", HI_STORY, { hook: HiHook, hippos: HiHippos, dromos: HiDromos, chariots: HiChariots, istanbul: HiIstanbul, fans: HiFans, monuments: HiMonuments, hippo: HiHippo, end: HiEnd });

/* =========================== 3) Hookah =========================== */
const VK = VSEC.hookah;
export const HK_STORY = buildStory([
  ["hook", "Where did it come from?", "come from?", "", "Where did the hookah come from? Its name gives us a clue.", VK.hook],
  ["coconut", "Nargil = coconut", "coconut", "FACT", "Nargile comes from the Persian word nargil, meaning coconut. Early water bowls were made from coconut shells.", VK.coconut],
  ["india", "India or Persia?", "India", "MAYBE", "One popular story places it in 16th century India, though Persia is also a strong candidate.", VK.india],
  ["tobacco", "Tobacco arrives", "Tobacco", "", "It spread with tobacco, which reached the Ottoman Empire around 1600.", VK.tobacco],
  ["ottoman", "Ottoman coffeehouses", "Ottoman", "", "In the Ottomans, the nargile became a symbol of coffeehouses, and even of status.", VK.ottoman],
  ["water", "The gurgle", "gurgle", "", "The smoke passes through water and bubbles up. That's the famous gurgling sound.", VK.water],
  ["myth", "Water ≠ safe", "safe", "MYTH", "But the water doesn't make it safe. One long session can mean breathing in far more smoke than one cigarette.", VK.myth],
  ["today", "Popular today", "today", "", "Today it's popular from the Middle East to Europe, in cafes and lounges.", VK.today],
  ["end", "Nargile = coconut!", "coconut!", "", "So, did you know nargile meant coconut?", VK.end],
] as RawScene[]);
export const HK_FRAMES = storyFrames(HK_STORY);

const Nargile: React.FC<{ x: number; y: number; s?: number; t: number; bubbles?: number; coconut?: boolean; smoke?: number }> = ({ x, y, s = 1, t, bubbles = 0, coconut = false, smoke = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {coconut ? <ellipse cx={0} cy={-90} rx={110} ry={100} fill="#7a4a2a" stroke="#5a3a1a" strokeWidth={6} /> : <path d="M -110 0 Q -140 -110 -40 -190 L 40 -190 Q 140 -110 110 0 Z" fill="#4ab8a8" opacity={0.8} stroke="#fff" strokeWidth={6} />}
    {!coconut && <rect x={-100} y={-90} width={200} height={86} rx={30} fill={CYAN} opacity={0.4} />}
    {bubbles > 0 && new Array(8).fill(0).map((_, i) => { const p = (t * 1.6 + i / 8) % 1; return <circle key={i} cx={-40 + (i % 4) * 26} cy={-10 - p * 80} r={8 + p * 6} fill="none" stroke="#fff" strokeWidth={3} opacity={(1 - p) * bubbles} />; })}
    <rect x={-14} y={-460} width={28} height={280} fill="#c8a040" />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={0} cy={-260 - i * 70} rx={34} ry={12} fill="#d8b050" />)}
    <path d="M -24 -460 L 24 -460 L 40 -520 L -40 -520 Z" fill="#a8683a" />
    <path d="M 20 -260 Q 160 -200 180 -60 Q 190 20 260 20" stroke="#6a3a8a" strokeWidth={16} fill="none" />
    {smoke > 0 && [0, 1, 2].map((i) => { const p = (t * 0.4 + i / 3) % 1; return <ellipse key={i} cx={260 + p * 160} cy={-p * 300} rx={40 + p * 80} ry={30 + p * 50} fill="#ddd" opacity={(1 - p) * 0.5 * smoke} />; })}
  </g>
);
const HkHook: React.FC = () => { const { t } = useK(); return (<S><Sky kind="night" /><Stars t={t} n={50} /><Nargile x={460} y={1400} s={1.1} t={t} bubbles={1} /><Big x={850} y={820} s={150} c={GOLD} o={ease((t - 0.6) * 2)}>?</Big></S>); };
const HkCoconut: React.FC = () => {
  const { t } = useK();
  const p = ease((t - 2.5) * 1.2);
  return (
    <S><Sky kind="day" /><rect y={1300} width={W} height={H} fill="#e8d09a" />
      <g transform="translate(220 1300)"><path d={`M 0 0 Q ${30 + Math.sin(t) * 6} -300 ${20 + Math.sin(t) * 10} -560`} stroke="#8a6a3a" strokeWidth={34} fill="none" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${20 + Math.sin(t) * 10} -560 q ${(i - 2) * 80} -60 ${(i - 2) * 160} 40`} stroke="#3a9a4a" strokeWidth={26} fill="none" />)}<circle cx={10} cy={-520} r={30} fill="#7a4a2a" /><circle cx={50} cy={-510} r={30} fill="#7a4a2a" /></g>
      <Word x={680} y={780} text="nārgīl" s={110} c={GOLD} /><Pill x={680} y={900} text="= coconut" s={52} c="#fff" />
      <g opacity={p}><Nargile x={700} y={1400} s={0.6} t={t} coconut /></g>
    </S>
  );
};
const HkIndia: React.FC = () => {
  useK();
  return (
    <S><Sky kind="dusk" />
      <g transform="translate(290 1250)" fill="#e8d8c8"><path d="M -200 0 L -200 -200 L 200 -200 L 200 0 Z" /><path d="M -120 -200 A 120 120 0 0 1 120 -200 Z" /><path d="M -10 -320 L 0 -360 L 10 -320 Z" /></g>
      <g transform="translate(800 1250)" fill="#5a8ac8"><path d="M -180 0 L -180 -240 L 180 -240 L 180 0 Z" /><path d="M -90 -240 Q 0 -400 90 -240 Z" /><path d="M -60 -150 A 60 60 0 0 1 60 -150 L 60 0 L -60 0 Z" fill="#3a5a98" /></g>
      <Pill x={290} y={1330} text="INDIA?" s={50} c={GOLD} /><Pill x={800} y={1330} text="PERSIA?" s={50} c={CYAN} />
      <Big x={540} y={820} s={110} c="#fff">1500s</Big>
    </S>
  );
};
const HkTobacco: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="dusk" /><rect y={1300} width={W} height={H} fill="#2f6a8a" />
      <g transform={`translate(${-200 + Math.min(t, 4) * 180} 1300)`}><path d="M -160 0 L 160 0 L 120 70 L -120 70 Z" fill="#6b4a2a" /><line x1={0} y1={0} x2={0} y2={-260} stroke="#5a3a24" strokeWidth={10} /><path d="M 6 -250 L 130 -60 L 6 -60 Z" fill={CREAM} /><g transform="translate(-80 -40)">{[0, 1, 2].map((i) => <ellipse key={i} cx={i * 40} cy={0} rx={30} ry={14} fill="#6a8a3a" transform={`rotate(${i * 20 - 20} ${i * 40} 0)`} />)}</g></g>
      <Big x={540} y={820} s={130} c={GOLD}>~1600</Big>
    </S>
  );
};
const HkOttoman: React.FC = () => {
  const { t } = useK();
  return (
    <S><rect width={W} height={H} fill="#3a2418" /><rect y={1320} width={W} height={H} fill="#6b3f22" />
      {[220, 860].map((x) => <path key={x} d={`M ${x - 90} 920 L ${x - 90} 720 A 90 90 0 0 1 ${x + 90} 720 L ${x + 90} 920 Z`} fill="#ffd27a" opacity={0.45} />)}
      <rect x={100} y={1240} width={880} height={80} rx={20} fill="#a83a2a" />
      <Nargile x={540} y={1320} s={0.75} t={t} bubbles={0.6} />
      <g transform="translate(250 1220)"><ellipse rx={50} ry={10} fill="#c8a86a" /><path d="M -26 -40 L 26 -40 L 20 0 L -20 0 Z" fill="#fff" /></g>
    </S>
  );
};
const HkWater: React.FC = () => { const { t } = useK(); return (<S><Sky kind="night" /><g transform="translate(540 1350) scale(2.2)"><path d="M -110 0 Q -140 -110 -40 -190 L 40 -190 Q 140 -110 110 0 Z" fill="#4ab8a8" opacity={0.6} stroke="#fff" strokeWidth={4} /><rect x={-100} y={-100} width={200} height={96} rx={30} fill={CYAN} opacity={0.5} /><line x1={0} y1={-190} x2={0} y2={-40} stroke="#c8a040" strokeWidth={10} />{new Array(10).fill(0).map((_, i) => { const p = (t * 1.8 + i / 10) % 1; return <circle key={i} cx={(i % 3 - 1) * 14} cy={-40 - p * 60} r={5 + p * 5} fill="none" stroke="#fff" strokeWidth={2} opacity={1 - p} />; })}</g><Pill x={540} y={760} text="blub blub" s={52} c={CYAN} /></S>); };
const HkMyth: React.FC = () => {
  const { t } = useK();
  const st = ease((t - 1.5) * 3);
  return (
    <S><Sky kind="night" />
      <g transform="translate(300 1100)"><Nargile x={0} y={200} s={0.55} t={t} smoke={1} /></g>
      <g transform="translate(780 1100)"><rect x={-100} y={60} width={200} height={20} rx={8} fill="#fff" /><rect x={60} y={60} width={40} height={20} fill="#e8904a" />{[0].map((i) => { const p = (t * 0.4) % 1; return <ellipse key={i} cx={-110 - p * 30} cy={60 - p * 80} rx={14 + p * 20} ry={10 + p * 12} fill="#ddd" opacity={(1 - p) * 0.5} />; })}</g>
      <Big x={540} y={1120} s={110} c="#fff">≫</Big>
      <g transform={`translate(540 800) rotate(-8) scale(${2 - st})`} opacity={st}><rect x={-280} y={-70} width={560} height={140} rx={16} fill="#141a33aa" stroke={RED} strokeWidth={12} /><text x={0} y={26} textAnchor="middle" fontFamily={fontFamily} fontSize={66} fontWeight={900} fill={RED}>NOT SAFER</text></g>
    </S>
  );
};
const HkToday: React.FC = () => { const { t } = useK(); return (<S><rect width={W} height={H} fill="#03050f" /><Stars t={t} n={100} /><Globe x={540} y={1080} r={300} t={t} />{[[420, 900], [600, 860], [700, 980], [480, 1020]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={14 + 6 * Math.sin(t * 4 + i)} fill={GOLD} opacity={0.9} />)}</S>); };
const HkEnd: React.FC = () => { const { t } = useK(); return (<S><Sky kind="dusk" /><g transform="translate(320 1300)"><ellipse rx={140} ry={130} fill="#7a4a2a" /><circle cx={-40} cy={-40} r={16} fill="#5a3a1a" /><circle cx={0} cy={-56} r={16} fill="#5a3a1a" /><circle cx={40} cy={-40} r={16} fill="#5a3a1a" /></g><Big x={540} y={1300} s={100} c="#fff">=</Big><Nargile x={790} y={1440} s={0.55} t={t} bubbles={1} /></S>); };
export const HookahShort = mk("hookah", HK_STORY, { hook: HkHook, coconut: HkCoconut, india: HkIndia, tobacco: HkTobacco, ottoman: HkOttoman, water: HkWater, myth: HkMyth, today: HkToday, end: HkEnd });

/* =========================== 4) Florence Nightingale =========================== */
const VN = VSEC.nightingale;
export const FN_STORY = buildStory([
  ["hook", "The nurse in Istanbul", "Istanbul", "", "The most famous nurse in history worked in Istanbul. Her name was Florence Nightingale.", VN.hook],
  ["war", "1854: Scutari", "Scutari", "FACT", "In 1854, in the Crimean War, she came to a hospital in Scutari, today's Uskudar.", VN.war],
  ["dirty", "Disease killed more", "Disease", "", "The wards were dirty and crowded. More soldiers died from disease than from their wounds.", VN.dirty],
  ["clean", "Clean, air, water", "Clean", "", "She pushed for cleaning, fresh air, clean water and better food.", VN.clean],
  ["lamp", "The Lady with the Lamp", "Lamp", "", "At night she walked the wards with a lamp. Soldiers called her the Lady with the Lamp.", VN.lamp],
  ["data", "A data pioneer", "data", "FACT", "She was also a brilliant statistician. Her rose diagrams showed what was really killing the soldiers.", VN.data],
  ["school", "1860: nursing school", "1860", "", "In 1860, she opened a nursing school in London.", VN.school],
  ["day", "May 12: Nurses Day", "May 12", "FACT", "Her birthday, May 12th, is now International Nurses Day.", VN.day],
  ["end", "A museum in Üsküdar", "Üsküdar", "", "And the barracks in Uskudar still has a museum for her. Did you know this?", VN.end],
] as RawScene[]);
export const FN_FRAMES = storyFrames(FN_STORY);

/** Generic cartoon nurse silhouette with a lamp (not a likeness). */
const Nurse: React.FC<{ x: number; y: number; s?: number; t: number; lamp?: number; walk?: boolean }> = ({ x, y, s = 1, t, lamp = 1, walk }) => {
  const b = walk ? Math.sin(t * 6) * 4 : 0;
  return (
    <g transform={`translate(${x} ${y + b}) scale(${s})`}>
      <circle cx={90} cy={-200} r={160} fill="url(#tfire)" opacity={lamp * (0.7 + 0.2 * Math.sin(t * 9))} />
      <path d="M -80 0 Q -90 -200 -40 -280 L 40 -280 Q 90 -200 80 0 Z" fill="#2a3a5a" />
      <path d="M -40 -280 L 40 -280 L 30 -120 L -30 -120 Z" fill="#f4f4f8" />
      <circle cx={0} cy={-320} r={40} fill="#2a2a3a" />
      <path d="M -46 -340 Q 0 -390 46 -340 L 46 -320 L -46 -320 Z" fill="#f4f4f8" />
      <line x1={40} y1={-240} x2={90} y2={-200} stroke="#2a3a5a" strokeWidth={16} strokeLinecap="round" />
      <g transform="translate(90 -200)"><line x1={0} y1={0} x2={0} y2={20} stroke="#8a6a3a" strokeWidth={4} /><path d="M -22 20 L 22 20 L 16 70 L -16 70 Z" fill="#c8a040" /><circle cx={0} cy={46} r={12} fill="#ffe08a" opacity={lamp} /></g>
    </g>
  );
};
const Beds: React.FC<{ n?: number; y: number; dirty?: number; t: number }> = ({ n = 4, y, dirty = 0, t }) => (
  <g>{new Array(n).fill(0).map((_, i) => <g key={i} transform={`translate(${150 + i * 260} ${y})`}><rect x={-100} y={-30} width={200} height={40} rx={10} fill="#8a6a4a" /><rect x={-100} y={-60} width={200} height={34} rx={14} fill={dirty ? "#a8a080" : "#f4f6fa"} /><circle cx={-70} cy={-74} r={24} fill="#e8b88a" />{dirty > 0 && [0, 1].map((k) => <circle key={k} cx={(k - 0.5) * 80 + Math.sin(t * 3 + i + k) * 8} cy={-110 - k * 20} r={14} fill={GREEN} opacity={dirty} />)}</g>)}</g>
);
const FnHook: React.FC = () => { const { t } = useK(); return (<S><Sky kind="night" /><Stars t={t} n={60} /><g fill="#2a1f4a"><path d="M 600 1150 A 180 180 0 0 1 960 1150 Z" />{[560, 1000].map((x) => <rect key={x} x={x - 10} y={820} width={20} height={330} />)}<rect x={0} y={1150} width={W} height={H} /></g><Nurse x={330} y={1430} s={1.1} t={t} /></S>); };
const FnWar: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="dusk" /><rect y={1260} width={W} height={H} fill="#2f6a8a" />
      <g transform="translate(540 1260)"><rect x={-380} y={-300} width={760} height={300} fill="#e8d8b8" stroke="#a8946a" strokeWidth={6} />{[-380, 380].map((x) => <rect key={x} x={x - 50} y={-400} width={100} height={400} fill="#d8c8a8" stroke="#a8946a" strokeWidth={6} />)}{new Array(8).fill(0).map((_, i) => <rect key={i} x={-330 + i * 86} y={-240} width={44} height={70} rx={20} fill="#ffd27a" opacity={0.5 + 0.4 * Math.sin(t * 2 + i)} />)}</g>
      <Pill x={540} y={780} text="Selimiye · Üsküdar" s={52} c={GOLD} /><Big x={540} y={680} s={100} c="#fff">1854</Big>
    </S>
  );
};
const FnDirty: React.FC = () => { const { t } = useK(); return (<S><rect width={W} height={H} fill="#3a3a2a" /><rect y={1100} width={W} height={H} fill="#5a4a32" /><Beds y={1180} dirty={1} t={t} /><Beds y={1380} dirty={1} t={t + 1} /><Pill x={540} y={820} text="disease > wounds" s={56} c={RED} /></S>); };
const FnClean: React.FC = () => {
  const { t } = useK();
  const c = ease((t - 0.4) / 2.5);
  return (
    <S><rect width={W} height={H} fill={`rgb(${58 + 120 * c},${58 + 140 * c},${42 + 170 * c})`} /><rect y={1100} width={W} height={H} fill="#c8b898" />
      <rect x={380} y={720} width={320} height={260} rx={14} fill="#bfe7ff" stroke="#fff" strokeWidth={10} opacity={c} />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${400 + ((t * 120 + i * 90) % 300)} ${780 + i * 60} q 30 -20 60 0`} stroke="#fff" strokeWidth={6} fill="none" opacity={c} />)}
      <Beds y={1260} dirty={1 - c} t={t} />
      {["🧼", "💧", "🍞"].map((e, i) => <text key={i} x={220 + i * 320} y={1110} textAnchor="middle" fontSize={80} opacity={ease((t - 1 - i * 0.6) * 2)}>{e}</text>)}
    </S>
  );
};
const FnLamp: React.FC = () => { const { t } = useK(); return (<S><rect width={W} height={H} fill="#0a0d22" /><rect y={1150} width={W} height={H} fill="#1a1a2a" /><Beds y={1250} t={t} /><Nurse x={200 + ((t * 70) % 800)} y={1450} s={0.9} t={t} walk /></S>); };
const FnData: React.FC = () => {
  const { t } = useK();
  const g = ease((t - 0.3) / 3);
  const seg = [[RED, 0.9], [CYAN, 0.6], [GREEN, 0.45], [CYAN, 0.75], [RED, 0.55], [CYAN, 0.85], [GREEN, 0.35], [CYAN, 0.65], [RED, 0.5], [CYAN, 0.7], [GREEN, 0.4], [CYAN, 0.55]] as [string, number][];
  return (
    <S><Sky kind="night" /><Paper x={540} y={1100} w={760} h={760} lines={0} />
      <g transform="translate(540 1110)">{seg.map(([c, r], i) => { const a0 = (i / 12) * Math.PI * 2, a1 = ((i + 1) / 12) * Math.PI * 2, R = 300 * r * g; return <path key={i} d={`M 0 0 L ${Math.cos(a0) * R} ${Math.sin(a0) * R} A ${R} ${R} 0 0 1 ${Math.cos(a1) * R} ${Math.sin(a1) * R} Z`} fill={c} opacity={0.7} stroke="#fff" strokeWidth={3} />; })}</g>
      <Pill x={540} y={1560} text="" s={0} c="#fff" o={0} />
    </S>
  );
};
const FnSchool: React.FC = () => {
  useK();
  return (
    <S><Sky kind="day" />
      <g transform="translate(540 1300)"><rect x={-360} y={-380} width={720} height={380} fill="#c88a5a" stroke="#8a5a3a" strokeWidth={6} /><path d="M -400 -380 L 0 -520 L 400 -380 Z" fill="#8a3a2a" />{new Array(10).fill(0).map((_, i) => <rect key={i} x={-320 + (i % 5) * 140} y={-330 + Math.floor(i / 5) * 160} width={70} height={100} fill="#bfe7ff" />)}</g>
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${250 + i * 290} 1460)`}><path d="M -40 0 Q -44 -100 0 -110 Q 44 -100 40 0 Z" fill="#2a3a5a" /><circle cy={-140} r={28} fill="#2a2a3a" /><path d="M -32 -150 Q 0 -180 32 -150 Z" fill="#fff" /></g>)}
      <Big x={540} y={700} s={120} c={GOLD}>1860</Big>
    </S>
  );
};
const FnDay: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="dusk" />
      <g transform="translate(540 1080)"><rect x={-220} y={-220} width={440} height={440} rx={30} fill="#fff" /><rect x={-220} y={-220} width={440} height={110} rx={30} fill={RED} /><text x={0} y={-140} textAnchor="middle" fontFamily={fontFamily} fontSize={60} fontWeight={900} fill="#fff">MAY</text><Big x={0} y={120} s={220} c="#141a33">12</Big></g>
      {new Array(6).fill(0).map((_, i) => <text key={i} x={180 + i * 145} y={1440 + Math.sin(t * 3 + i) * 10} fontSize={60} textAnchor="middle">💐</text>)}
    </S>
  );
};
const FnEnd: React.FC = () => { const { t } = useK(); return (<S><Sky kind="night" /><Stars t={t} n={60} /><g fill="#2a1f4a">{[180, 900].map((x) => <rect key={x} x={x - 60} y={800} width={120} height={560} />)}<rect x={120} y={1000} width={840} height={360} /></g>{new Array(7).fill(0).map((_, i) => <rect key={i} x={200 + i * 100} y={1100} width={40} height={60} rx={18} fill="#ffd27a" opacity={0.6 + 0.3 * Math.sin(t * 2 + i)} />)}<Pill x={540} y={1260} text="MUSEUM" s={56} c={GOLD} /></S>); };
export const NightingaleShort = mk("nightingale", FN_STORY, { hook: FnHook, war: FnWar, dirty: FnDirty, clean: FnClean, lamp: FnLamp, data: FnData, school: FnSchool, day: FnDay, end: FnEnd });

/* =========================== 5) Swiss defense =========================== */
const VW = VSEC.swiss_defense;
export const SD_STORY = buildStory([
  ["hook", "Hard to invade", "invade", "", "Switzerland is tiny, but it's one of the hardest countries on Earth to invade. Why?", VW.hook],
  ["napoleon", "Except in 1798", "1798", "FACT", "Napoleon did take it in 1798. But since then, the Swiss prepared like no one else.", VW.napoleon],
  ["alps", "The Alps", "Alps", "", "First, the Alps. Mountains cover most of the country, with narrow valleys and passes.", VW.alps],
  ["redoubt", "The National Redoubt", "Redoubt", "FACT", "In World War Two, the army planned to retreat into a mountain fortress called the National Redoubt.", VW.redoubt],
  ["bridges", "Bridges ready to blow", "Bridges", "", "Many bridges and tunnels were prepared so they could be blown up, blocking every route in.", VW.bridges],
  ["fake", "Fake houses", "Fake", "", "Some bunkers were even disguised as houses, barns and rocks.", VW.fake],
  ["shelters", "A shelter for everyone", "everyone", "FACT", "And by law, there are nuclear shelters with enough space for basically the whole population.", VW.shelters],
  ["army", "A militia army", "militia", "", "Plus a militia army, where most men train and serve for years.", VW.army],
  ["end", "Slow, costly, hard", "hard", "", "An invasion would be slow, costly and very hard. Did you know this?", VW.end],
] as RawScene[]);
export const SD_FRAMES = storyFrames(SD_STORY);

const SwissFlag: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><line x1={0} y1={0} x2={0} y2={-300} stroke="#8a8a98" strokeWidth={10} /><g transform={`translate(0 -300) skewY(${Math.sin(t * 3) * 4})`}><rect width={180} height={180} fill="#d52b1e" /><rect x={75} y={36} width={30} height={108} fill="#fff" /><rect x={36} y={75} width={108} height={30} fill="#fff" /></g></g>
);
const Alps: React.FC<{ y: number }> = ({ y }) => <Mountains y={y} c="#4a5a9a" />;
const SdHook: React.FC = () => { const { t } = useK(); return (<S><Sky kind="day" /><Alps y={1250} /><rect y={1250} width={W} height={H} fill="#5aa85a" /><SwissFlag x={540} y={1300} s={1} t={t} /></S>); };
const SdNapoleon: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="dusk" /><Alps y={1250} /><rect y={1250} width={W} height={H} fill="#5a8a4a" />
      {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${100 + i * 90 + Math.min(t, 3) * 60} 1400)`}><rect x={-14} y={-90} width={28} height={90} fill="#1f3a93" /><circle cy={-108} r={18} fill="#e8b88a" /><path d="M -26 -116 L 26 -116 L 0 -150 Z" fill="#111" /></g>)}
      <Big x={540} y={820} s={130} c={GOLD}>1798</Big>
    </S>
  );
};
const SdAlps: React.FC = () => { const { t } = useK(); return (<S><Sky kind="day" /><Mountains y={1500} c="#3a4a8a" /><path d={`M 540 1500 Q 480 1300 560 1150 Q 640 1000 540 900`} stroke="#c8a878" strokeWidth={18} fill="none" strokeDasharray="30 20" strokeDashoffset={-t * 60} /><Snow t={t} n={30} /></S>); };
const SdRedoubt: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="night" /><Stars t={t} n={40} />
      <path d="M 0 1400 L 260 800 L 540 640 L 820 800 L 1080 1400 Z" fill="#4a5a8a" /><path d="M 440 700 L 540 640 L 640 700 Z" fill="#fff" />
      <path d="M 300 1400 L 300 1100 Q 540 900 780 1100 L 780 1400 Z" fill="#141a33" />
      {[0, 1, 2].map((i) => <rect key={i} x={380 + i * 130} y={1200} width={70} height={46} fill="#ffd27a" opacity={0.5 + 0.4 * Math.sin(t * 2 + i)} />)}
      <Pill x={540} y={1000} text="RÉDUIT" s={56} c={GOLD} />
    </S>
  );
};
const SdBridges: React.FC = () => {
  const { t } = useK();
  const boom = ease((t - 3) * 2);
  return (
    <S><Sky kind="dusk" /><path d="M 0 1200 L 240 1200 L 240 1920 L 0 1920 Z M 840 1200 L 1080 1200 L 1080 1920 L 840 1920 Z" fill="#6a5a4a" /><rect x={240} y={1400} width={600} height={520} fill="#2f6a8a" />
      <g opacity={1 - boom}><rect x={240} y={1180} width={600} height={40} fill="#8a8a98" />{[340, 540, 740].map((x) => <rect key={x} x={x - 14} y={1220} width={28} height={180} fill="#8a8a98" />)}</g>
      {[340, 540, 740].map((x, i) => <g key={i}><rect x={x - 20} y={1240} width={40} height={30} fill={RED} opacity={1 - boom} />{boom > 0 && <circle cx={x} cy={1220} r={40 + boom * 120} fill="#ffb03a" opacity={(1 - boom) * 0.9} />}</g>)}
      <Pill x={540} y={900} text="route blocked" s={52} c={RED} o={boom} />
      {boom > 0.5 && [0, 1, 2, 3].map((i) => <rect key={i} x={300 + i * 150} y={1220 + (boom - 0.5) * 300} width={80} height={24} fill="#8a8a98" transform={`rotate(${i * 30})`} />)}
    </S>
  );
};
const SdFake: React.FC = () => {
  const { t } = useK();
  const o = ease((t - 1.5) * 2);
  return (
    <S><Sky kind="day" /><Hills y={1250} c1="#6ab85a" c2="#4a9a3f" />
      <g transform="translate(540 1320)"><rect x={-220} y={-260} width={440} height={260} fill="#c88a5a" /><path d="M -260 -260 L 0 -420 L 260 -260 Z" fill="#8a3a2a" />
        <rect x={-150} y={-200} width={80} height={80} fill="#bfe7ff" opacity={1 - o} /><rect x={70} y={-200} width={80} height={80} fill="#bfe7ff" opacity={1 - o} />
        <g opacity={o}><rect x={-160} y={-190} width={100} height={40} fill="#141a33" /><rect x={-140} y={-178} width={140} height={16} fill="#5a6a7a" transform={`translate(${-o * 30} 0)`} /><rect x={60} y={-190} width={100} height={40} fill="#141a33" /></g></g>
      <Pill x={540} y={820} text="house… or bunker?" s={52} c={GOLD} />
    </S>
  );
};
const SdShelters: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="day" /><rect y={880} width={W} height={H} fill="#6a5a4a" />
      {[180, 540, 900].map((x) => <g key={x}><rect x={x - 100} y={700} width={200} height={180} fill="#e8d8c8" /><path d={`M ${x - 120} 700 L ${x} 610 L ${x + 120} 700 Z`} fill="#8a3a2a" /></g>)}
      <rect x={100} y={1020} width={880} height={300} rx={30} fill="#3a3a4a" stroke="#8a8a98" strokeWidth={10} />
      {new Array(14).fill(0).map((_, i) => <g key={i} transform={`translate(${170 + (i % 7) * 122} ${1130 + Math.floor(i / 7) * 120})`} opacity={ease((t - 0.5) * 4 - i * 0.3)}><circle cy={-30} r={18} fill="#e8b88a" /><rect x={-18} y={-10} width={36} height={50} rx={10} fill={["#3a7ae0", "#e2553a", "#3ab86a"][i % 3]} /></g>)}
      <circle cx={540} cy={1020} r={44} fill="#e8c020" /><text x={540} y={1038} textAnchor="middle" fontSize={50}>☢</text>
    </S>
  );
};
const SdArmy: React.FC = () => { const { t } = useK(); return (<S><Sky kind="day" /><Alps y={1250} /><rect y={1250} width={W} height={H} fill="#5a8a4a" />{[0, 1, 2, 3, 4].map((i) => <Hiker key={i} x={160 + i * 190} y={1380} s={0.6} t={t + i * 0.3} pose={{ arm: -10 + Math.sin(t * 4 + i) * 20 }} />)}</S>); };
const SdEnd: React.FC = () => { const { t } = useK(); return (<S><Sky kind="dusk" /><Alps y={1250} /><rect y={1250} width={W} height={H} fill="#4a7a3f" /><SwissFlag x={540} y={1340} s={1} t={t} /><Big x={820} y={900} s={140} c={GOLD} o={ease((t - 0.6) * 2)}>?</Big></S>); };
export const SwissDefenseShort = mk("swiss_defense", SD_STORY, { hook: SdHook, napoleon: SdNapoleon, alps: SdAlps, redoubt: SdRedoubt, bridges: SdBridges, fake: SdFake, shelters: SdShelters, army: SdArmy, end: SdEnd });

/* =========================== 6) Russia's bunkers =========================== */
const VR = VSEC.russia_bunkers;
export const RB_STORY = buildStory([
  ["hook", "Russia's hidden bunkers", "hidden", "", "Russia has hidden underground places built for a nuclear war. Some you can even visit.", VR.hook],
  ["cold", "The Cold War", "Cold War", "", "During the Cold War, both sides dug deep shelters for leaders and command centers.", VR.cold],
  ["bunker42", "Bunker-42: 65 m deep", "65 m", "FACT", "Moscow's Bunker-42, 65 meters down, was top secret. Now it's a museum.", VR.bunker42],
  ["metro", "Metro = shelter", "shelter", "", "Some Moscow metro stations are extremely deep, and were also designed as shelters for civilians.", VR.metro],
  ["parkpobedy", "Park Pobedy: ~84 m", "84 m", "FACT", "Park Pobedy station is about 84 meters down, one of the deepest in the world.", VR.parkpobedy],
  ["kosvinsky", "Inside a mountain", "mountain", "", "In the Urals, a command center hides deep inside Kosvinsky Mountain.", VR.kosvinsky],
  ["metro2", "Metro-2?", "Metro-2?", "MAYBE", "And Metro-2? A rumored secret subway, never officially confirmed.", VR.metro2],
  ["why", "Survive the first strike", "first strike", "", "The idea was simple: survive the first strike, and keep control of the country.", VR.why],
  ["end", "Museum or mystery?", "mystery?", "", "Which one would you visit? The museum, or the mystery?", VR.end],
] as RawScene[]);
export const RB_FRAMES = storyFrames(RB_STORY);

const Ground: React.FC<{ y: number; deep?: number }> = ({ y, deep = 1 }) => (
  <g><rect y={y} width={W} height={H - y} fill="#5a4a3a" />{new Array(5).fill(0).map((_, i) => <rect key={i} y={y + 60 + i * 120 * deep} width={W} height={6} fill="#4a3a2a" />)}</g>
);
const Depth: React.FC<{ x: number; y0: number; y1: number; label: string; p: number }> = ({ x, y0, y1, label, p }) => (
  <g><line x1={x} y1={y0} x2={x} y2={y0 + (y1 - y0) * p} stroke={GOLD} strokeWidth={8} strokeDasharray="20 12" /><Pill x={x} y={y0 + (y1 - y0) * p + 60} text={label} s={44} c={GOLD} o={p} /></g>
);
const RbHook: React.FC = () => { const { t } = useK(); return (<S><Sky kind="night" /><Stars t={t} n={50} /><g fill="#2a2f5a"><rect x={160} y={800} width={160} height={340} /><rect x={380} y={700} width={140} height={440} /><path d="M 360 700 L 450 560 L 540 700 Z" /><rect x={600} y={760} width={180} height={380} /><rect x={820} y={860} width={140} height={280} /></g><Ground y={1140} /><rect x={420} y={1300} width={240} height={140} rx={20} fill="#2a2a3a" stroke="#8a8a98" strokeWidth={8} /><rect x={500} y={1340} width={80} height={100} fill="#ffd27a" opacity={0.6 + 0.3 * Math.sin(t * 3)} /></S>); };
const RbCold: React.FC = () => { const { t } = useK(); return (<S><Sky kind="night" /><Globe x={540} y={1050} r={280} t={t} />{[0, 1].map((i) => <circle key={i} cx={i ? 760 : 320} cy={980} r={40 + 10 * Math.sin(t * 4 + i * 3)} fill={RED} opacity={0.4} />)}<Pill x={540} y={680} text="1947–1991" s={56} c={CYAN} /></S>); };
const RbBunker42: React.FC = () => {
  const { t } = useK();
  const p = ease((t - 0.3) / 2.5);
  return (
    <S><Sky kind="dusk" /><rect x={440} y={680} width={200} height={120} fill="#8a8a98" /><Ground y={800} />
      <rect x={500} y={800} width={80} height={330 * p} fill="#2a2a3a" />
      <g opacity={ease((t - 2.5) * 2)}><rect x={200} y={1110} width={680} height={200} rx={100} fill="#3a3a4a" stroke="#8a8a98" strokeWidth={10} />{new Array(6).fill(0).map((_, i) => <circle key={i} cx={280 + i * 104} cy={1150} r={14} fill="#ffd27a" />)}<Pill x={540} y={1230} text="MUSEUM" s={44} c={GOLD} /></g>
      <Depth x={930} y0={800} y1={1000} label="65 m" p={p} />
    </S>
  );
};
const RbMetro: React.FC = () => {
  const { t } = useK();
  return (
    <S><rect width={W} height={H} fill="#2a2030" />
      <path d="M 80 1400 L 80 900 Q 540 640 1000 900 L 1000 1400 Z" fill="#e8d8b8" />
      {[260, 540, 820].map((x) => <g key={x}><path d={`M ${x} 760 l -30 40 l 60 0 Z`} fill={GOLD} /><circle cx={x} cy={820} r={30} fill="#fff6d0" opacity={0.8 + 0.2 * Math.sin(t * 4 + x)} /></g>)}
      <rect x={80} y={1250} width={920} height={150} fill="#8a8a98" />
      <g transform={`translate(${-500 + ((t * 300) % 1600)} 0)`}><rect x={0} y={1110} width={520} height={140} rx={30} fill="#3a7ae0" />{new Array(5).fill(0).map((_, i) => <rect key={i} x={30 + i * 96} y={1140} width={66} height={50} fill="#bfe7ff" />)}</g>
    </S>
  );
};
const RbPark: React.FC = () => {
  const { t } = useK();
  const p = ease((t - 0.3) / 3);
  return (
    <S><Sky kind="day" /><Ground y={760} deep={1.2} />
      <path d={`M 200 760 L ${200 + 500 * p} ${760 + 640 * p}`} stroke="#c8c8d0" strokeWidth={60} />
      {new Array(12).fill(0).map((_, i) => <rect key={i} x={200 + i * 42 * p} y={760 + i * 53.3 * p} width={30} height={12} fill="#555" />)}
      <Hiker x={230 + 480 * ((t * 0.2) % 1) * p} y={790 + 620 * ((t * 0.2) % 1) * p} s={0.3} t={t} />
      <Depth x={880} y0={760} y1={1240} label="~84 m" p={p} />
    </S>
  );
};
const RbKosvinsky: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="night" /><Stars t={t} n={50} />
      <path d="M 0 1500 L 300 820 L 540 700 L 800 860 L 1080 1500 Z" fill="#3a4a6a" /><path d="M 460 740 L 540 700 L 620 750 Z" fill="#fff" />
      <rect x={380} y={1150} width={320} height={180} rx={20} fill="#141a33" stroke={GOLD} strokeWidth={5} />
      {[0, 1, 2].map((i) => <rect key={i} x={410 + i * 100} y={1190} width={60} height={40} fill={GREEN} opacity={0.5 + 0.4 * Math.sin(t * 3 + i)} />)}
      <Pill x={540} y={600} text="Kosvinsky Mountain" s={46} c={CYAN} />
    </S>
  );
};
const RbMetro2: React.FC = () => {
  const { t } = useK();
  return (
    <S><rect width={W} height={H} fill="#06070f" />
      <path d="M 0 1300 Q 540 1150 1080 1300" stroke="#3a3a4a" strokeWidth={180} fill="none" />
      <circle cx={-100 + ((t * 250) % 1300)} cy={1240} r={60} fill="#ffe08a" opacity={0.3} />
      {new Array(30).fill(0).map((_, i) => <circle key={i} cx={random(`m${i}`) * W} cy={700 + random(`n${i}`) * 400} r={2} fill="#fff" opacity={0.3} />)}
      <Big x={540} y={1000} s={300} c={GOLD} o={0.85}>?</Big>
      <Pill x={540} y={760} text="never confirmed" s={46} c="#fff" />
    </S>
  );
};
const RbWhy: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="dusk" /><Ground y={1000} />
      <rect x={340} y={1250} width={400} height={200} rx={24} fill="#2a2a3a" stroke="#8a8a98" strokeWidth={8} />
      <g transform="translate(540 1350)">{[0, 1, 2].map((i) => <circle key={i} r={60 + i * 30} fill="none" stroke={GREEN} strokeWidth={4} opacity={0.6} />)}<line x1={0} y1={0} x2={0} y2={-120} stroke={GREEN} strokeWidth={6} transform={`rotate(${t * 120})`} /></g>
      <circle cx={540} cy={1000} r={80 + ((t * 80) % 200)} fill="none" stroke="#ffb03a" strokeWidth={10} opacity={0.6} />
    </S>
  );
};
const RbEnd: React.FC = () => { const { t } = useK(); return (<S><Sky kind="night" /><Stars t={t} n={60} /><g transform="translate(300 1250)"><rect x={-150} y={-120} width={300} height={200} rx={20} fill="#3a3a4a" stroke={GOLD} strokeWidth={6} /><text x={0} y={-10} textAnchor="middle" fontFamily={fontFamily} fontSize={44} fontWeight={900} fill={GOLD}>MUSEUM</text></g><g transform="translate(780 1250)"><rect x={-150} y={-120} width={300} height={200} rx={20} fill="#141a33" stroke="#8a8a98" strokeWidth={6} /><Big x={0} y={30} s={140} c="#fff">?</Big></g></S>); };
export const RussiaBunkersShort = mk("russia_bunkers", RB_STORY, { hook: RbHook, cold: RbCold, bunker42: RbBunker42, metro: RbMetro, parkpobedy: RbPark, kosvinsky: RbKosvinsky, metro2: RbMetro2, why: RbWhy, end: RbEnd });

/* =========================== 7) Dolly the sheep =========================== */
const VD = VSEC.dolly;
export const DO_STORY = buildStory([
  ["hook", "Meet Dolly", "Dolly", "", "In 1996, a sheep was born in Scotland that shocked the world. Her name was Dolly.", VD.hook],
  ["clone", "The first adult clone", "first", "FACT", "Dolly was the first mammal ever cloned from an adult cell.", VD.clone],
  ["three", "Three mothers", "Three", "FACT", "She had three mothers. One gave a cell, one gave an egg, and one carried her.", VD.three],
  ["how", "Swap the DNA", "DNA", "", "Scientists took the egg's DNA out, and put in DNA from a cell of another sheep.", VD.how],
  ["spark", "A tiny spark", "spark", "", "A tiny electric spark helped the cell start dividing, like a new embryo.", VD.spark],
  ["tries", "277 attempts", "277", "FACT", "It took 277 attempts. Only one became Dolly.", VD.tries],
  ["name", "Why \"Dolly\"?", "Dolly", "", "The cell came from a mammary gland, and that's where her name came from: singer Dolly Parton.", VD.name],
  ["life", "Six lambs", "Six", "", "Dolly lived to six and had six lambs of her own.", VD.life],
  ["end", "Clone a pet?", "pet?", "", "Today you can see her at the National Museum of Scotland. Would you clone a pet?", VD.end],
] as RawScene[]);
export const DO_FRAMES = storyFrames(DO_STORY);

const Sheep: React.FC<{ x: number; y: number; s?: number; t: number; face?: string; flip?: boolean }> = ({ x, y, s = 1, t, face = "#fff", flip }) => {
  const b = Math.sin(t * 3) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {[-70, -30, 40, 80].map((lx, i) => <rect key={i} x={lx - 10} y={-60} width={20} height={70} rx={8} fill="#3a3a4a" />)}
      {new Array(9).fill(0).map((_, i) => <circle key={i} cx={-90 + (i % 5) * 45} cy={-110 - Math.floor(i / 5) * 50 + b * 0.3} r={50} fill="#f4f4f8" />)}
      <ellipse cx={130} cy={-130 + b} rx={50} ry={60} fill={face} stroke="#c8c8d0" strokeWidth={4} />
      <ellipse cx={100} cy={-176 + b} rx={26} ry={12} fill={face} stroke="#c8c8d0" strokeWidth={4} transform={`rotate(-30 100 ${-176 + b})`} />
      <circle cx={145} cy={-140 + b} r={7} fill="#222" />
      <path d={`M 140 ${-106 + b} Q 150 ${-98 + b} 160 ${-106 + b}`} stroke="#6a4a4a" strokeWidth={4} fill="none" />
    </g>
  );
};
const Cell: React.FC<{ x: number; y: number; r?: number; nucleus?: number; c?: string; split?: number }> = ({ x, y, r = 140, nucleus = 1, c = "#ffe0e8", split = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    {split > 0 ? [0, 1, 2, 3].slice(0, split > 0.5 ? 4 : 2).map((i) => <circle key={i} cx={(i % 2 - 0.5) * r * 0.9} cy={(Math.floor(i / 2) - (split > 0.5 ? 0.5 : 0)) * r * 0.9} r={r * 0.55} fill={c} stroke="#e8a0b0" strokeWidth={6} />)
      : <><circle r={r} fill={c} stroke="#e8a0b0" strokeWidth={8} /><circle r={r * 0.35} fill="#a85a8a" opacity={nucleus} /></>}
  </g>
);
const DoHook: React.FC = () => { const { t } = useK(); return (<S><Sky kind="day" /><Hills y={1300} c1="#6ab85a" c2="#4a9a3f" /><Sheep x={480} y={1380} s={1.4} t={t} /><Big x={540} y={820} s={110} c={GOLD}>1996</Big></S>); };
const DoClone: React.FC = () => { const { t } = useK(); const p = ease((t - 0.5) * 1.5); return (<S><Sky kind="night" /><Stars t={t} n={40} /><Sheep x={300} y={1350} s={0.9} t={t} /><g opacity={p}><Sheep x={780} y={1350} s={0.9} t={t} /></g><Big x={540} y={1180} s={90} c={CYAN} o={p}>=</Big><Pill x={540} y={820} text="adult cell → clone" s={50} c={GOLD} /></S>); };
const DoThree: React.FC = () => {
  const { t } = useK();
  const items: [string, string][] = [["cell", "#fff"], ["egg", "#2a2a2a"], ["birth", "#fff"]];
  return (
    <S><Sky kind="day" /><Hills y={1300} c1="#6ab85a" c2="#4a9a3f" />
      {items.map(([l, f], i) => <g key={i} opacity={ease((t - 0.3 - i * 0.7) * 2.5)}><Sheep x={210 + i * 330} y={1340} s={0.55} t={t + i} face={f} /><Pill x={210 + i * 330 + 40} y={1060} text={l} s={44} c={GOLD} /></g>)}
    </S>
  );
};
const DoHow: React.FC = () => {
  const { t } = useK();
  const out = ease((t - 0.5) * 1.5), inn = ease((t - 2.8) * 1.5);
  return (
    <S><Sky kind="night" />
      <Cell x={540} y={1100} r={220} nucleus={0} />
      <g transform={`translate(${-out * 400} ${-out * 200})`} opacity={1 - out * 0.5}><circle cx={540} cy={1100} r={70} fill="#a85a8a" /></g>
      <g transform={`translate(${(1 - inn) * 420} ${(1 - inn) * 200})`} opacity={inn}><circle cx={540} cy={1100} r={70} fill="#5a8ae8" /></g>
      <path d="M 900 760 L 640 1060" stroke="#cfd6e4" strokeWidth={10} opacity={inn > 0 && inn < 1 ? 1 : 0.3} />
      <Pill x={540} y={760} text="swap the DNA" s={48} c={CYAN} />
    </S>
  );
};
const DoSpark: React.FC = () => {
  const { t } = useK();
  const sp = ease((t - 0.6) * 3), sp2 = ease((t - 2.4) * 1.2);
  return (
    <S><Sky kind="night" />
      <Cell x={540} y={1100} r={200} c="#e0e8ff" split={sp2} />
      {sp > 0 && sp < 1 && <path d="M 300 760 L 420 900 L 360 920 L 500 1040" stroke={GOLD} strokeWidth={14} fill="none" />}
      <circle cx={540} cy={1100} r={260} fill="none" stroke={GOLD} strokeWidth={6} opacity={(1 - sp) * (sp > 0 ? 1 : 0)} />
      <Pill x={540} y={760} text="⚡ zap" s={52} c={GOLD} o={sp} />
    </S>
  );
};
const DoTries: React.FC = () => {
  const { t } = useK();
  const n = Math.min(277, Math.floor(t * 70));
  return (
    <S><Sky kind="night" />
      {new Array(60).fill(0).map((_, i) => <circle key={i} cx={150 + (i % 10) * 86} cy={680 + Math.floor(i / 10) * 86} r={30} fill={i === 37 && n >= 277 ? GOLD : "#ffe0e8"} opacity={i * 4.6 < n ? (i === 37 && n >= 277 ? 1 : 0.35) : 0.1} />)}
      <Big x={540} y={1300} s={150} c={GOLD}>{n}</Big>
    </S>
  );
};
const DoName: React.FC = () => {
  const { t } = useK();
  return (
    <S><Sky kind="dusk" />
      <g transform="translate(540 1000)"><rect x={-300} y={-160} width={600} height={320} rx={30} fill="#141a33" stroke={GOLD} strokeWidth={8} />{new Array(10).fill(0).map((_, i) => <circle key={i} cx={-270 + i * 60} cy={-160} r={12} fill={GOLD} opacity={0.5 + 0.5 * Math.sin(t * 6 + i)} />)}<Word x={0} y={40} text="DOLLY" s={130} c={GOLD} /></g>
      <text x={300} y={1290} fontSize={110} textAnchor="middle">🎤</text><text x={780} y={1290} fontSize={110} textAnchor="middle">🐑</text>
    </S>
  );
};
const DoLife: React.FC = () => { const { t } = useK(); return (<S><Sky kind="day" /><Hills y={1300} c1="#6ab85a" c2="#4a9a3f" /><Sheep x={260} y={1360} s={0.8} t={t} />{new Array(6).fill(0).map((_, i) => <g key={i} opacity={ease((t - 0.3 - i * 0.35) * 3)}><Sheep x={560 + (i % 3) * 150} y={1260 + Math.floor(i / 3) * 140} s={0.35} t={t + i} /></g>)}</S>); };
const DoEnd: React.FC = () => {
  const { t } = useK();
  return (
    <S><rect width={W} height={H} fill="#2a2030" /><rect y={1300} width={W} height={H} fill="#4a3a3a" />
      <rect x={260} y={820} width={560} height={600} rx={20} fill="#bfe7ff" opacity={0.25} stroke="#fff" strokeWidth={8} />
      <rect x={300} y={1300} width={480} height={60} fill="#8a6a4a" />
      <Sheep x={500} y={1300} s={0.9} t={0} />
      <circle cx={540} cy={760} r={120} fill="#fff6d0" opacity={0.2 + 0.1 * Math.sin(t * 2)} />
      <Big x={880} y={820} s={130} c={GOLD} o={ease((t - 2) * 2)}>?</Big>
    </S>
  );
};
export const DollyShort = mk("dolly", DO_STORY, { hook: DoHook, clone: DoClone, three: DoThree, how: DoHow, spark: DoSpark, tries: DoTries, name: DoName, life: DoLife, end: DoEnd });

void Fir; void Flame; void H;
