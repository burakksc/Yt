// Short: "Göbekli Tepe" — fully animated flat-gradient vector style.
// Facts: Wikipedia (Göbekli Tepe), German Archaeological Institute (dainst.blog), Archaeology magazine.
import React from "react";
import { interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";
import { ACCENT, BigQ, buildStory, clamp, fontFamily, H, makeLineShort, RawScene, storyFrames, W } from "./LineKit";
import { Readability } from "./MixKit";
import { VSEC } from "./vsec";

const V = VSEC.gobekli;
const RAW: RawScene[] = [
  ["hook", "Older than Stonehenge", "Stonehenge", "", "In southern Turkey stands a stone temple about eleven thousand five hundred years old. It's older than writing.", V.hook],
  ["place", "Göbekli Tepe", "Göbekli", "FACT", "It's called Göbekli Tepe, near Şanlıurfa.", V.place],
  ["found", "Found in 1963", "1963", "FACT", "Found in 1963, it was mistaken for old graves. Digging began in 1995.", V.found],
  ["pillars", "Stone giants", "giants", "FACT", "Its T-shaped pillars stand five and a half meters tall, and weigh around eight tons.", V.pillars],
  ["carvings", "Carved animals", "animals", "FACT", "They're carved with foxes, boars, snakes, vultures and scorpions.", V.carvings],
  ["age", "6,000 years older", "6,000", "FACT", "It's about six thousand years older than Stonehenge.", V.age],
  ["builders", "Before farming", "farming", "FACT", "And its builders likely didn't farm yet. No pottery, no metal tools.", V.builders],
  ["how", "But how?", "how?", "MYSTERY", "So how did they move stones this big? Researchers still debate it.", V.how],
  ["more", "Still buried", "buried", "FACT", "And many more stone circles still lie buried.", V.more],
  ["end", "Who built it?", "it?", "", "So who built Göbekli Tepe?", V.end],
];
export const GOB_STORY = buildStory(RAW);
export const GOB_FRAMES = storyFrames(GOB_STORY);

const useK = () => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  return { t: f / fps, k: interpolate(f, [0, durationInFrames], [0, 1], clamp) };
};

const STONE = "#d8c3a0", STONE_D = "#a88d66", INK = "#5a4630";

const Defs: React.FC = () => (
  <defs>
    <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#241a45" /><stop offset="0.5" stopColor="#8a4f6e" /><stop offset="1" stopColor="#f2a86b" /></linearGradient>
    <linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b0f2a" /><stop offset="0.7" stopColor="#2a2350" /><stop offset="1" stopColor="#4a3560" /></linearGradient>
    <linearGradient id="day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5f9bd6" /><stop offset="1" stopColor="#f4dcb0" /></linearGradient>
    <linearGradient id="hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c99a62" /><stop offset="1" stopColor="#7b5a3a" /></linearGradient>
    <linearGradient id="hillN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5b4560" /><stop offset="1" stopColor="#2a2038" /></linearGradient>
    <linearGradient id="soil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a6440" /><stop offset="1" stopColor="#3e2a1a" /></linearGradient>
    <linearGradient id="pillar" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={STONE} /><stop offset="1" stopColor={STONE_D} /></linearGradient>
    <radialGradient id="sun"><stop offset="0" stopColor="#fff1c4" /><stop offset="0.5" stopColor="#ffd28a" stopOpacity="0.6" /><stop offset="1" stopColor="#ffb36b" stopOpacity="0" /></radialGradient>
    <radialGradient id="fire"><stop offset="0" stopColor="#ffd77a" stopOpacity="0.9" /><stop offset="1" stopColor="#ff8a3d" stopOpacity="0" /></radialGradient>
    <filter id="b6"><feGaussianBlur stdDeviation="6" /></filter>
  </defs>
);

const Stars: React.FC<{ t: number; n?: number }> = ({ t, n = 50 }) => (
  <>{new Array(n).fill(0).map((_, i) => (
    <circle key={i} cx={random(`sx${i}`) * W} cy={random(`sy${i}`) * 900} r={1.4 + random(`sr${i}`) * 1.8} fill="white"
      opacity={0.25 + 0.5 * Math.abs(Math.sin(t * (0.6 + random(`st${i}`)) + i))} />
  ))}</>
);

/** T-shaped pillar standing on y (base), height h (px). */
const TPillar: React.FC<{ x: number; y: number; h: number; o?: number; carve?: boolean }> = ({ x, y, h, o = 1, carve }) => {
  const w = h * 0.2, cap = h * 0.62;
  return (
    <g opacity={o}>
      <rect x={x - w / 2} y={y - h} width={w} height={h} fill="url(#pillar)" />
      <rect x={x - cap / 2} y={y - h - h * 0.13} width={cap} height={h * 0.17} rx={h * 0.02} fill="url(#pillar)" />
      {carve && <path d={`M ${x - w * 0.25} ${y - h * 0.75} l ${w * 0.5} 0 M ${x - w * 0.25} ${y - h * 0.6} l ${w * 0.5} 0`} stroke={INK} strokeWidth={3} opacity={0.5} />}
    </g>
  );
};

const Hill: React.FC<{ y: number; fill?: string }> = ({ y, fill = "url(#hill)" }) => (
  <path d={`M -40 ${y + 80} Q 260 ${y - 60} 540 ${y - 40} Q 820 ${y - 20} 1120 ${y + 80} L 1120 ${H} L -40 ${H} Z`} fill={fill} />
);

const Scene: React.FC<{ children: React.ReactNode; push?: number }> = ({ children, push = 0.06 }) => {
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

const Label: React.FC<{ text: string; top: number; size?: number; color?: string; o?: number }> = ({ text, top, size = 110, color = ACCENT, o = 1 }) => (
  <div style={{ position: "absolute", top, width: W, textAlign: "center", fontFamily, fontSize: size, fontWeight: 900, color, opacity: o,
    textShadow: "0 6px 30px rgba(0,0,0,0.6)" }}>{text}</div>
);

// circle of pillars seen from slightly above
const Ring: React.FC<{ cx: number; cy: number; r: number; h: number; rise?: number }> = ({ cx, cy, r, h, rise = 1 }) => {
  const items = new Array(10).fill(0).map((_, i) => {
    const a = (i / 10) * Math.PI * 2;
    return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r * 0.32, s: 0.7 + 0.3 * ((Math.sin(a) + 1) / 2), i };
  }).sort((a, b) => a.y - b.y);
  return (
    <>
      <ellipse cx={cx} cy={cy} rx={r + 40} ry={(r + 40) * 0.32} fill="#00000033" />
      {items.slice(0, 5).map((p) => <TPillar key={p.i} x={p.x} y={p.y} h={h * 0.6 * p.s * Math.min(1, rise * 1.4 - p.i * 0.04)} />)}
      <TPillar x={cx - 50} y={cy} h={h * rise} carve />
      <TPillar x={cx + 50} y={cy} h={h * rise} carve />
      {items.slice(5).map((p) => <TPillar key={p.i} x={p.x} y={p.y} h={h * 0.6 * p.s * Math.min(1, rise * 1.4 - p.i * 0.04)} />)}
    </>
  );
};

// ---------- scenes ----------
const HookV: React.FC = () => {
  const { t, k } = useK();
  const rise = interpolate(k, [0.05, 0.55], [0, 1], clamp);
  return (
    <Scene>
      <rect width={W} height={H} fill="url(#dusk)" />
      <Stars t={t} n={30} />
      <circle cx={540} cy={1080 + 80 * k} r={360} fill="url(#sun)" />
      <Hill y={1150} />
      <Ring cx={540} cy={1250} r={330} h={360} rise={rise} />
    </Scene>
  );
};

const PlaceV: React.FC = () => {
  const { t } = useK();
  const drop = interpolate(t, [0.4, 1.0], [-500, 0], clamp);
  return (
    <Scene push={0.05}>
      <rect width={W} height={H} fill="url(#day)" />
      <circle cx={830} cy={560} r={90} fill="#fff4cf" />
      {[0, 1, 2].map((i) => <rect key={i} x={((i * 430 + t * (16 + i * 6)) % 1500) - 300} y={620 + i * 90} width={330} height={34} rx={17} fill="white" opacity={0.55} />)}
      <path d={`M -40 1120 Q 200 1020 420 1080 Q 700 1150 1120 1040 L 1120 1920 L -40 1920 Z`} fill="#b88956" />
      <Hill y={1240} />
      <Ring cx={540} cy={1330} r={240} h={250} />
      <g transform={`translate(540 ${960 + drop})`}>
        <path d="M 0 90 C -70 0 -80 -40 -80 -70 A 80 80 0 1 1 80 -70 C 80 -40 70 0 0 90 Z" fill="#e24b4b" />
        <circle cy={-70} r={30} fill="white" />
      </g>
      <text x={540} y={1150} textAnchor="middle" fill="white" fontSize={60} fontWeight={900} fontFamily={fontFamily}
        opacity={interpolate(t, [1.0, 1.4], [0, 1], clamp)} style={{ paintOrder: "stroke" }} stroke="#5a4630" strokeWidth={8}>ŞANLIURFA · TÜRKİYE</text>
    </Scene>
  );
};

const FoundV: React.FC = () => {
  const { t, k } = useK();
  const year = k < 0.55 ? 1963 : 1995;
  const reveal = interpolate(k, [0.55, 0.95], [0, 1], clamp);
  return (
    <>
      <Scene push={0.05}>
        <rect width={W} height={H} fill="url(#day)" />
        <Hill y={1100} />
        {/* scattered stones on the surface (thought to be graves) */}
        {new Array(7).fill(0).map((_, i) => (
          <rect key={i} x={180 + i * 110} y={1130 + (i % 3) * 30} width={70} height={36} rx={8} fill={STONE} transform={`rotate(${-15 + i * 7} ${215 + i * 110} ${1148 + (i % 3) * 30})`}
            opacity={1 - reveal * 0.6} />
        ))}
        {/* excavation trench revealing a T pillar */}
        <rect x={300} y={1180} width={480} height={540 * reveal} fill="url(#soil)" />
        <g opacity={reveal}><TPillar x={540} y={1180 + 520 * reveal} h={480 * reveal} carve /></g>
        {/* shovel */}
        {reveal > 0 && <g transform={`translate(830 ${1120 + 30 * Math.abs(Math.sin(t * 5))}) rotate(-30)`}>
          <rect x={-6} y={-220} width={12} height={220} fill="#7a5a3a" /><path d="M -40 0 L 40 0 L 30 70 L -30 70 Z" fill="#9aa3b5" />
        </g>}
      </Scene>
      <Label text={String(year)} top={640} size={170} />
    </>
  );
};

const PillarsV: React.FC = () => {
  const { t } = useK();
  const grow = interpolate(t, [0.2, 1.6], [0, 1], clamp);
  const ph = 560 * grow;
  return (
    <>
      <Scene push={0.04}>
        <rect width={W} height={H} fill="url(#day)" />
        <rect x={0} y={1400} width={W} height={520} fill="#b88956" />
        <TPillar x={480} y={1400} h={ph} carve />
        {/* human silhouette for scale (no face) */}
        <g transform="translate(760 1400) scale(0.62)">
          <rect x={-22} y={-250} width={44} height={170} rx={20} fill="#3e3550" />
          <rect x={-18} y={-90} width={14} height={90} rx={6} fill="#3e3550" /><rect x={4} y={-90} width={14} height={90} rx={6} fill="#3e3550" />
          <circle cy={-285} r={32} fill="#3e3550" />
        </g>
        {/* height bar */}
        <path d={`M 250 1400 L 250 ${1400 - ph - 90 * grow}`} stroke={ACCENT} strokeWidth={8} />
        <path d={`M 225 1400 L 275 1400 M 225 ${1400 - ph - 90 * grow} L 275 ${1400 - ph - 90 * grow}`} stroke={ACCENT} strokeWidth={8} />
      </Scene>
      <Label text="5.5 m" top={520} size={100} o={interpolate(t, [1.2, 1.6], [0, 1], clamp)} />
      <Label text="≈ 8 tons" top={640} size={60} color="white" o={interpolate(t, [2.2, 2.6], [0, 1], clamp)} />
    </>
  );
};

const ANIMALS: Record<string, string> = {
  fox: "M -60 20 L -30 -30 L -20 -10 L 20 -10 L 30 -30 L 50 10 L 20 30 L -20 30 Z M 50 10 Q 90 0 100 -30",
  boar: "M -70 10 Q -60 -40 0 -40 Q 60 -40 70 0 L 90 10 L 70 20 L 60 40 L -50 40 Z M 75 5 l 15 -15",
  snake: "M -90 20 Q -60 -30 -30 20 Q 0 70 30 20 Q 60 -30 90 10 l 10 -5",
  vulture: "M 0 0 L -90 -40 L -60 0 L -100 10 L -30 20 L 0 50 L 30 20 L 100 10 L 60 0 L 90 -40 Z",
  scorpion: "M -40 30 L 40 30 M -30 10 Q 0 -10 30 10 M -50 40 l -20 15 M 50 40 l 20 15 M 0 10 Q 10 -50 40 -60 Q 60 -55 50 -40",
};

const CarvingsV: React.FC = () => {
  const { t } = useK();
  const keys = Object.keys(ANIMALS);
  return (
    <Scene push={0.05}>
      <rect width={W} height={H} fill="#2a2038" />
      <rect x={190} y={540} width={700} height={1300} rx={20} fill="url(#pillar)" />
      {new Array(30).fill(0).map((_, i) => <circle key={i} cx={210 + random(`px${i}`) * 660} cy={580 + random(`py${i}`) * 1060} r={3 + random(`pr${i}`) * 5} fill="#9c835e" opacity={0.5} />)}
      {keys.map((a, i) => {
        const p = interpolate(t, [0.3 + i * 0.55, 0.9 + i * 0.55], [0, 1], clamp);
        const x = i % 2 === 0 ? 390 : 690, y = 660 + i * 150;
        return (
          <g key={a} transform={`translate(${x} ${y}) scale(1.25)`}>
            <path d={ANIMALS[a]} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round"
              pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} />
            <path d={ANIMALS[a]} fill="none" stroke={ACCENT} strokeWidth={3} opacity={0.6 * p * (0.6 + 0.4 * Math.sin(t * 3 + i))} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} />
          </g>
        );
      })}
    </Scene>
  );
};

const AgeV: React.FC = () => {
  const { t } = useK();
  // timeline from 10000 BCE to 2000 CE across x 120..960
  const X = (yr: number) => 120 + ((yr + 10000) / 12000) * 840;
  const pts = [
    { yr: -9500, label: "GÖBEKLI TEPE", sub: "~9500 BC", c: ACCENT, at: 0.3 },
    { yr: -3000, label: "STONEHENGE", sub: "~3000 BC", c: "#bfe3ff", at: 0.9 },
    { yr: -2560, label: "PYRAMIDS", sub: "~2560 BC", c: "#ffb38a", at: 1.6 },
    { yr: 2026, label: "TODAY", sub: "", c: "white", at: 2.2 },
  ];
  return (
    <Scene push={0.03}>
      <rect width={W} height={H} fill="url(#night)" />
      <Stars t={t} n={40} />
      <path d={`M 120 1100 L ${120 + 840 * interpolate(t, [0, 0.8], [0, 1], clamp)} 1100`} stroke="white" strokeWidth={8} strokeLinecap="round" />
      {pts.map((p, i) => {
        const o = interpolate(t, [p.at, p.at + 0.3], [0, 1], clamp), up = i % 2 === 0;
        return (
          <g key={p.label} opacity={o}>
            <circle cx={X(p.yr)} cy={1100} r={22} fill={p.c} />
            <path d={`M ${X(p.yr)} 1100 L ${X(p.yr)} ${up ? 960 : 1240}`} stroke={p.c} strokeWidth={4} />
            <text x={Math.min(Math.max(X(p.yr), 170), 910)} y={up ? 930 : 1300} textAnchor="middle" fill={p.c} fontSize={42} fontWeight={900} fontFamily={fontFamily}>{p.label}</text>
            {p.sub && <text x={Math.min(Math.max(X(p.yr), 170), 910)} y={up ? 885 : 1345} textAnchor="middle" fill="white" opacity={0.8} fontSize={32} fontWeight={800} fontFamily={fontFamily}>{p.sub}</text>}
          </g>
        );
      })}
      {/* 6,000-year bracket */}
      {(() => {
        const o = interpolate(t, [1.1, 1.4], [0, 1], clamp);
        return <g opacity={o}><path d={`M ${X(-9500)} 1180 L ${X(-9500)} 1200 L ${X(-3000)} 1200 L ${X(-3000)} 1180`} stroke={ACCENT} strokeWidth={6} fill="none" /></g>;
      })()}
    </Scene>
  );
};

const BuildersV: React.FC = () => {
  const { t } = useK();
  const x1 = interpolate(t, [1.6, 2.0], [0, 1], clamp), x2 = interpolate(t, [2.2, 2.6], [0, 1], clamp);
  return (
    <Scene push={0.05}>
      <rect width={W} height={H} fill="url(#night)" />
      <Stars t={t} />
      <Hill y={1250} fill="url(#hillN)" />
      <circle cx={540} cy={1330} r={260 + 20 * Math.sin(t * 9)} fill="url(#fire)" />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${510 + i * 30} 1360 Q ${500 + i * 30 + 20 * Math.sin(t * 8 + i)} ${1290 - i * 10} ${525 + i * 30} ${1230 + 15 * Math.sin(t * 6 + i)} Q ${545 + i * 30} 1300 ${540 + i * 30} 1360 Z`} fill={i === 1 ? "#ffd77a" : "#ff8a3d"} />)}
      {/* hunters around the fire (silhouettes, no faces) */}
      {[-1, 1].map((d) => [0, 1].map((j) => (
        <g key={`${d}${j}`} transform={`translate(${540 + d * (170 + j * 130)} ${1380 + j * 10})`}>
          <rect x={-20} y={-150} width={40} height={110} rx={18} fill="#1a1428" />
          <circle cy={-175} r={26} fill="#1a1428" />
          {j === 1 && <path d={`M ${d * 30} -40 L ${d * 60} -260`} stroke="#1a1428" strokeWidth={8} />}
        </g>
      )))}
      {/* crossed-out pot and wheat */}
      <g transform="translate(300 760)">
        <path d="M -60 -50 Q -80 40 -40 70 L 40 70 Q 80 40 60 -50 Z" fill="#c78a5a" />
        <path d={`M -90 -80 L ${-90 + 180 * x1} ${-80 + 180 * x1}`} stroke="#e24b4b" strokeWidth={14} strokeLinecap="round" />
      </g>
      <g transform="translate(780 760)">
        <path d="M 0 80 L 0 -80 M 0 -60 l -30 -20 M 0 -30 l -30 -20 M 0 0 l -30 -20 M 0 -60 l 30 -20 M 0 -30 l 30 -20 M 0 0 l 30 -20" stroke="#f2c96b" strokeWidth={9} strokeLinecap="round" />
        <path d={`M -90 -90 L ${-90 + 180 * x2} ${-90 + 180 * x2}`} stroke="#e24b4b" strokeWidth={14} strokeLinecap="round" />
      </g>
    </Scene>
  );
};

const HowV: React.FC = () => {
  const { t, k } = useK();
  const mv = interpolate(k, [0, 1], [-80, 60]);
  return (
    <>
      <Scene push={0.04}>
        <rect width={W} height={H} fill="url(#dusk)" />
        <circle cx={540} cy={1150} r={320} fill="url(#sun)" />
        <rect x={0} y={1380} width={W} height={540} fill="#9b7448" />
        {/* rollers */}
        {[0, 1, 2, 3].map((i) => <circle key={i} cx={((120 + i * 150 + mv) % 760) + 120} cy={1365} r={18} fill="#6b4a2c" />)}
        {/* lying T pillar on rollers */}
        <g transform={`translate(${170 + mv} 1280)`}>
          <rect x={0} y={20} width={520} height={60} fill="url(#pillar)" />
          <rect x={480} y={-30} width={90} height={160} rx={8} fill="url(#pillar)" />
        </g>
        {/* ropes + pullers (silhouettes) */}
        {[0, 1, 2].map((i) => {
          const x = 760 + mv + i * 90, lean = 8 * Math.sin(t * 4 + i);
          return (
            <g key={i}>
              <path d={`M ${740 + mv} 1300 L ${x} ${1300 - 40}`} stroke="#4a3520" strokeWidth={5} />
              <g transform={`translate(${x} 1380) rotate(${20 + lean})`}>
                <rect x={-18} y={-140} width={36} height={100} rx={16} fill="#2a1d30" />
                <circle cy={-165} r={24} fill="#2a1d30" />
                <rect x={-14} y={-45} width={12} height={45} fill="#2a1d30" /><rect x={2} y={-45} width={12} height={45} fill="#2a1d30" />
              </g>
            </g>
          );
        })}
        <BigQ t={t} start={0.4} x={540} y={840} size={240} />
      </Scene>
    </>
  );
};

const MoreV: React.FC = () => {
  const { t, k } = useK();
  const scan = interpolate(k, [0.05, 0.75], [0, 1], clamp);
  return (
    <Scene push={0.05}>
      <rect width={W} height={H} fill="url(#night)" />
      <Stars t={t} n={30} />
      <Hill y={900} fill="url(#hillN)" />
      <rect x={0} y={1000} width={W} height={920} fill="url(#soil)" opacity={0.85} />
      {/* buried rings revealed by the scan */}
      {[[260, 1250], [560, 1180], [840, 1300], [400, 1480], [720, 1520], [180, 1650], [940, 1660]].map(([x, y], i) => {
        const vis = interpolate(scan * 1100, [x - 60, x + 60], [0, 1], clamp);
        return (
          <g key={i} opacity={vis}>
            <ellipse cx={x} cy={y} rx={110} ry={40} fill="none" stroke="#7be0a6" strokeWidth={5} strokeDasharray="14 10" />
            {new Array(6).fill(0).map((_, j) => <rect key={j} x={x - 90 + j * 34} y={y - 30 + (j % 2) * 30} width={10} height={30} fill="#7be0a6" opacity={0.8} />)}
          </g>
        );
      })}
      {/* scan line */}
      <rect x={scan * 1100 - 20} y={1000} width={14} height={920} fill="#7be0a6" opacity={0.8} style={{ filter: "drop-shadow(0 0 18px #7be0a6)" }} />
      <Ring cx={560} cy={980} r={150} h={150} />
    </Scene>
  );
};

const EndV: React.FC = () => {
  const { t } = useK();
  return (
    <Scene push={0.06}>
      <rect width={W} height={H} fill="url(#night)" />
      <Stars t={t} n={70} />
      <Hill y={1150} fill="url(#hillN)" />
      <circle cx={540} cy={1260} r={300 + 25 * Math.sin(t * 7)} fill="url(#fire)" opacity={0.6} />
      <Ring cx={540} cy={1260} r={330} h={360} />
      <BigQ t={t} start={0.3} x={540} y={760} size={240} />
    </Scene>
  );
};

export const GobekliAnimShort = makeLineShort({
  story: GOB_STORY,
  visuals: { hook: HookV, place: PlaceV, found: FoundV, pillars: PillarsV, carvings: CarvingsV, age: AgeV, builders: BuildersV, how: HowV, more: MoreV, end: EndV },
  voiceDir: "gizem/gobekli/en",
  bed: "gizem/bed_cristales.m4a",
  Background: () => null,
  bg: "#0b0f2a",
});
