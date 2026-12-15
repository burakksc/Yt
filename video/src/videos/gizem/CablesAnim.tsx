// Short: "How does the internet cross the ocean?" — undersea cables, fully animated flat-gradient vector style.
// Facts: IEEE Spectrum / History.com / IET (1858 cable, ~16 h message, failed weeks later from high voltage),
// Wikipedia + PBS (Great Eastern 1866, TAT-8 1988 first transatlantic fiber), TeleGeography (~1.3M km),
// ITU / ICPC (most faults from fishing & anchors).
import React from "react";
import { interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";
import { buildStory, clamp, fontFamily, H, makeLineShort, RawScene, storyFrames, W } from "./LineKit";
import { Readability } from "./MixKit";
import { VSEC } from "./vsec";

const V = VSEC.cables;
const RAW: RawScene[] = [
  ["hook", "How the internet crosses oceans", "oceans", "", "How does the internet cross the ocean? Through cables on the sea floor.", V.hook],
  ["y1858", "1858: the first cable", "1858", "FACT", "In 1858, the first Atlantic cable carried Queen Victoria's message. It took sixteen hours.", V.y1858],
  ["fail", "Burned out", "Burned", "FACT", "Weeks later, it died. Too much voltage burned it out.", V.fail],
  ["eastern", "The Great Eastern", "Great Eastern", "FACT", "In 1866, the giant ship Great Eastern laid one that lasted.", V.eastern],
  ["fiber", "1988: light", "light", "FACT", "In 1988 came fiber optics. Data now crosses the ocean as light.", V.fiber],
  ["ship", "Cable ships", "ships", "FACT", "Cable ships unroll thousands of kilometers of it as they sail.", V.ship],
  ["plow", "Buried near shore", "Buried", "FACT", "Near the shore, a plow buries it under the seabed, wrapped in steel armor.", V.plow],
  ["deep", "Thin as a hose", "hose", "FACT", "In the deep ocean, it just rests on the bottom, about as thick as a garden hose.", V.deep],
  ["damage", "Not sharks", "sharks", "MYTH", "Most breaks aren't sharks. They're fishing gear and ship anchors.", V.damage],
  ["end", "1,000,000+ km", "1,000,000+", "", "Today, over a million kilometers of cable circle the world.", V.end],
];
export const CAB_STORY = buildStory(RAW);
export const CAB_FRAMES = storyFrames(CAB_STORY);

const useK = () => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  return { t: f / fps, k: interpolate(f, [0, durationInFrames], [0, 1], clamp) };
};
const ease = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
const CYAN = "#5ee7ff", PINK = "#ff6fb5", GOLD = "#ffcc00";

const Defs: React.FC = () => (
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fc6f0" /><stop offset="1" stopColor="#ffe7c2" /></linearGradient>
    <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a2350" /><stop offset="1" stopColor="#e98d6b" /></linearGradient>
    <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f7bb5" /><stop offset="0.5" stopColor="#0e4479" /><stop offset="1" stopColor="#061a38" /></linearGradient>
    <linearGradient id="abyss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a2550" /><stop offset="1" stopColor="#01050f" /></linearGradient>
    <linearGradient id="shallow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4bb6d6" /><stop offset="1" stopColor="#1b6f99" /></linearGradient>
    <linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#070b24" /><stop offset="1" stopColor="#1e1650" /></linearGradient>
    <linearGradient id="globe" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2f7fc4" /><stop offset="1" stopColor="#163f78" /></linearGradient>
    <linearGradient id="parch" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6e6c4" /><stop offset="1" stopColor="#dcc394" /></linearGradient>
    <radialGradient id="glow"><stop offset="0" stopColor="#5ee7ff" stopOpacity="0.5" /><stop offset="1" stopColor="#5ee7ff" stopOpacity="0" /></radialGradient>
    <radialGradient id="lure"><stop offset="0" stopColor="#d6fff0" /><stop offset="1" stopColor="#7affd6" stopOpacity="0" /></radialGradient>
  </defs>
);

const Scene: React.FC<{ children: React.ReactNode; push?: number }> = ({ children, push = 0.05 }) => {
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

const Txt: React.FC<{ x: number; y: number; s: number; c?: string; o?: number; children: React.ReactNode; w?: number }> = ({ x, y, s, c = "#fff", o = 1, children, w = 900 }) => (
  <text x={x} y={y} fontFamily={fontFamily} fontSize={s} fontWeight={w} fill={c} opacity={o} textAnchor="middle">{children}</text>
);

const Stars: React.FC<{ t: number; n?: number }> = ({ t, n = 40 }) => (
  <>{new Array(n).fill(0).map((_, i) => (
    <circle key={i} cx={random(`cx${i}`) * W} cy={random(`cy${i}`) * 1250} r={1.3 + random(`cr${i}`) * 1.7} fill="white"
      opacity={0.2 + 0.5 * Math.abs(Math.sin(t * (0.6 + random(`ct${i}`)) + i))} />
  ))}</>
);

const Waves: React.FC<{ y: number; t: number; fill?: string }> = ({ y, t, fill = "#8fd3ff" }) => (
  <path d={`M 0 ${y + Math.sin(t * 2) * 8} Q 270 ${y - 25 + Math.sin(t * 2 + 1) * 10} 540 ${y} T 1080 ${y + Math.sin(t * 2 + 2) * 8} L 1080 0 L 0 0 Z`} fill={fill} />
);

const Bubbles: React.FC<{ t: number; n?: number; top?: number; bottom?: number }> = ({ t, n = 12, top = 620, bottom = 1500 }) => (
  <>{new Array(n).fill(0).map((_, i) => {
    const x = random(`bx${i}`) * W, sp = 40 + random(`bs${i}`) * 60;
    const y = bottom - ((t * sp + random(`by${i}`) * (bottom - top)) % (bottom - top));
    return <circle key={i} cx={x + Math.sin(t * 2 + i) * 8} cy={y} r={4 + random(`br${i}`) * 6} fill="none" stroke="#cfefff" strokeWidth={2} opacity={0.5} />;
  })}</>
);

const Fish: React.FC<{ t: number; y: number; i: number; c: string; sp?: number }> = ({ t, y, i, c, sp = 70 }) => {
  const x = ((t * sp + i * 380) % 1300) - 110;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse rx={34} ry={16} fill={c} />
      <path d="M -32 0 L -56 -16 L -56 16 Z" fill={c} />
      <circle cx={18} cy={-4} r={4} fill="#222" />
    </g>
  );
};

/** Flat world map blobs (very simplified). */
const Continents: React.FC<{ fill?: string }> = ({ fill = "#3fa36a" }) => (
  <g fill={fill}>
    <path d="M 60 700 C 150 640 300 660 330 740 C 350 820 290 880 250 960 C 220 1020 160 1000 140 930 C 120 860 40 800 60 700 Z" />
    <path d="M 230 1010 C 290 1000 330 1060 320 1140 C 310 1220 270 1280 240 1260 C 220 1180 200 1090 230 1010 Z" />
    <path d="M 480 690 C 560 650 640 680 650 740 C 640 790 590 800 560 840 C 600 900 610 1000 560 1080 C 520 1060 490 980 470 900 C 450 820 440 740 480 690 Z" />
    <path d="M 640 680 C 760 640 940 660 1010 740 C 1040 800 980 860 900 880 C 840 900 780 860 720 860 C 680 820 640 760 640 680 Z" />
    <path d="M 880 1050 C 940 1030 1000 1070 990 1120 C 960 1150 900 1140 880 1110 Z" />
  </g>
);

const Ship: React.FC<{ x: number; y: number; s?: number; t: number; big?: boolean }> = ({ x, y, s = 1, t, big }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 2.2) * 5}) rotate(${Math.sin(t * 1.6) * 1.5}) scale(${s})`}>
    {big ? (
      <>
        {/* Great Eastern: long black hull, 5 funnels, 6 masts, paddle wheel */}
        <path d="M -330 0 L 330 0 L 300 70 L -300 70 Z" fill="#1e1e26" />
        <rect x={-320} y={-14} width={640} height={16} fill="#8a2a2a" />
        {[-200, -100, 0, 100, 200].map((fx, i) => (
          <g key={i}>
            <rect x={fx - 14} y={-110} width={28} height={96} fill="#2a2a32" />
            {[0, 1, 2].map((j) => <circle key={j} cx={fx + 10 + ((t * 30 + j * 30) % 90)} cy={-130 - ((t * 40 + j * 30) % 90)} r={14 + j * 4} fill="#888" opacity={0.35} />)}
          </g>
        ))}
        {[-290, -150, -50, 50, 150, 280].map((mx, i) => <rect key={i} x={mx - 4} y={-220} width={8} height={206} fill="#5a3a24" />)}
        <circle cx={-40} cy={20} r={52} fill="#5a3a24" />
        <g transform={`rotate(${t * 120} -40 20)`}>
          {[0, 1, 2, 3].map((i) => <rect key={i} x={-44} y={-30} width={8} height={100} fill="#3a2414" transform={`rotate(${i * 45} -40 20)`} />)}
        </g>
      </>
    ) : (
      <>
        {/* modern cable ship */}
        <path d="M -300 0 L 300 0 L 270 80 L -280 80 Z" fill="#d23a3a" />
        <rect x={-300} y={-10} width={600} height={14} fill="#fff" />
        <rect x={60} y={-120} width={200} height={110} rx={8} fill="#f4f4f4" />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={78 + i * 44} y={-100} width={28} height={22} rx={3} fill="#5ab0e6" />)}
        <rect x={150} y={-170} width={30} height={50} fill="#333" />
        <path d="M -280 -10 L -320 -80 L -300 -84 L -262 -10 Z" fill="#888" />
        <circle cx={-310} cy={-80} r={18} fill="#555" />
      </>
    )}
  </g>
);

// ---------------- scenes ----------------

const HookV: React.FC = () => {
  const { t } = useK();
  const routes: string[] = [
    "M 300 760 C 400 720 460 720 520 740", "M 290 840 C 400 900 480 900 560 880", "M 250 980 C 350 1060 450 1060 560 1040",
    "M 650 740 C 600 600 400 600 300 720", "M 900 860 C 980 950 960 1040 920 1090", "M 1000 760 C 1060 700 1080 640 1080 620",
    "M 60 760 C 20 720 0 700 0 690", "M 560 1060 C 700 1080 820 1080 890 1080",
  ];
  return (
    <Scene push={0.07}>
      <rect width={W} height={H} fill="url(#sea)" />
      <Bubbles t={t} n={14} top={500} bottom={1500} />
      <Continents fill="#3d9a64" />
      {routes.map((d, i) => (
        <g key={i}>
          <path d={d} stroke="#0b1d33" strokeWidth={9} fill="none" />
          <path d={d} stroke={i % 2 ? PINK : CYAN} strokeWidth={5} fill="none" strokeDasharray="14 22" strokeDashoffset={-t * 80 - i * 10}
            style={{ filter: `drop-shadow(0 0 6px ${i % 2 ? PINK : CYAN})` }} />
        </g>
      ))}
    </Scene>
  );
};

const Y1858V: React.FC = () => {
  const { t } = useK();
  const draw = ease((t - 0.3) * 0.8);
  const hours = Math.round(interpolate(t, [2.8, 6.6], [0, 16], clamp));
  const tap = Math.sin(t * 18) > 0.3;
  return (
    <Scene push={0.04}>
      <rect width={W} height={H} fill="url(#sea)" />
      {/* Newfoundland left, Ireland right */}
      <path d="M 0 640 C 90 660 160 720 150 820 C 140 900 80 940 0 960 Z" fill="#3d9a64" />
      <path d="M 1080 660 C 990 680 930 740 940 820 C 950 880 1010 920 1080 920 Z" fill="#3d9a64" />
      <Txt x={200} y={1010} s={32} c="#fff">NEWFOUNDLAND</Txt>
      <Txt x={920} y={970} s={32} c="#fff">IRELAND</Txt>
      <path d="M 150 800 C 400 880 680 880 940 800" stroke="#1d1d1d" strokeWidth={10} fill="none" strokeDasharray={`${draw * 900} 900`} />
      {/* morse dots/dashes travelling slowly from Ireland to America */}
      {draw > 0.95 && new Array(7).fill(0).map((_, i) => {
        const p = ((t * 0.12 + i * 0.13) % 1);
        const x = 940 - 790 * p, y = 800 + Math.sin(p * Math.PI) * 60;
        return i % 2 ? <rect key={i} x={x - 18} y={y - 6} width={36} height={12} rx={6} fill={GOLD} /> : <circle key={i} cx={x} cy={y} r={8} fill={GOLD} />;
      })}
      {/* telegraph key */}
      <g transform="translate(330 1180)">
        <rect x={-120} y={0} width={240} height={30} rx={6} fill="#5a3a24" />
        <rect x={-90} y={tap ? -26 : -38} width={180} height={14} rx={6} fill="#b98a3a" transform={`rotate(${tap ? 2 : -4} -90 -20)`} />
        <circle cx={80} cy={tap ? -34 : -46} r={18} fill="#222" />
      </g>
      {/* clock */}
      <g transform="translate(760 1160)">
        <circle r={90} fill="url(#parch)" stroke="#5a3a24" strokeWidth={8} />
        <line x1={0} y1={0} x2={0} y2={-60} stroke="#222" strokeWidth={6} transform={`rotate(${t * 360})`} />
        <line x1={0} y1={0} x2={40} y2={0} stroke="#222" strokeWidth={8} transform={`rotate(${t * 30})`} />
        <Txt x={0} y={150} s={52} c="#fff">{hours} HRS</Txt>
      </g>
    </Scene>
  );
};

const FailV: React.FC = () => {
  const { t } = useK();
  const v = interpolate(t, [0.2, 1.6], [0, 1], clamp);
  const burn = ease((t - 1.6) * 3);
  return (
    <Scene push={0.04}>
      <rect width={W} height={H} fill="url(#abyss)" />
      <path d="M 0 1220 Q 270 1190 540 1215 T 1080 1205 L 1080 1920 L 0 1920 Z" fill="#3a3326" />
      <path d="M -20 1200 Q 300 1170 540 1195 T 1100 1185" stroke={burn > 0.2 ? "#2a1a10" : "#1d1d1d"} strokeWidth={14} fill="none" />
      {/* sparks along cable */}
      {burn > 0 && new Array(8).fill(0).map((_, i) => {
        const x = 120 + i * 120, fl = Math.abs(Math.sin(t * 30 + i * 3));
        return <path key={i} d={`M ${x} 1190 L ${x - 20} ${1150 - fl * 30} L ${x + 5} 1170 L ${x + 15} ${1130 - fl * 40} Z`} fill={i % 2 ? "#ffd34d" : "#ff8a3d"} opacity={burn * (0.5 + fl * 0.5)} />;
      })}
      {burn > 0 && [0, 1, 2, 3].map((i) => <circle key={i} cx={300 + i * 160} cy={1120 - ((t * 50 + i * 40) % 200)} r={30 + i * 6} fill="#777" opacity={0.25 * burn} />)}
      {/* voltage meter */}
      <g transform="translate(540 760)">
        <path d="M -220 0 A 220 220 0 0 1 220 0" fill="none" stroke="#2c3a66" strokeWidth={40} />
        <path d="M 120 -184 A 220 220 0 0 1 220 0" fill="none" stroke="#e0202a" strokeWidth={40} />
        <line x1={0} y1={0} x2={0} y2={-190} stroke="#fff" strokeWidth={10} strokeLinecap="round" transform={`rotate(${-80 + 160 * v + (v > 0.95 ? Math.sin(t * 40) * 4 : 0)})`} />
        <circle r={20} fill="#fff" />
        <Txt x={0} y={90} s={56} c={v > 0.9 ? "#ff6b5c" : "#fff"}>VOLTAGE</Txt>
      </g>
    </Scene>
  );
};

const EasternV: React.FC = () => {
  const { t } = useK();
  const x = interpolate(t, [0, 6], [700, 420], clamp);
  return (
    <Scene push={0.04}>
      <rect width={W} height={H} fill="url(#dusk)" />
      <circle cx={880} cy={720} r={70} fill="#ffd9a0" opacity={0.85} />
      <rect x={0} y={1000} width={W} height={920} fill="url(#sea)" />
      <Ship x={x} y={990} s={0.95} t={t} big />
      {/* cable trailing from stern into the sea */}
      <path d={`M ${x + 300} 1010 C ${x + 380} 1060 ${x + 420} 1200 ${x + 480} 1400`} stroke="#111" strokeWidth={8} fill="none" />
      <path d="M 0 1000 Q 270 985 540 1000 T 1080 1000" stroke="#b9e4ff" strokeWidth={4} fill="none" opacity={0.6} />
      <g opacity={ease((t - 2.2) * 2)}>
        <Txt x={540} y={1330} s={50} c="#fff">1866 · IT WORKED</Txt>
      </g>
    </Scene>
  );
};

const FiberV: React.FC = () => {
  const { t } = useK();
  return (
    <Scene push={0.05}>
      <rect width={W} height={H} fill="url(#night)" />
      <circle cx={540} cy={820} r={420} fill="url(#glow)" />
      {/* cable cross-section */}
      <g transform="translate(540 820)">
        <circle r={230} fill="#1d1d24" />
        <circle r={200} fill="#c9c9d2" />
        <circle r={170} fill="#2b2b34" />
        <circle r={140} fill="#e0a040" />
        <circle r={110} fill="#14141a" />
        {new Array(8).fill(0).map((_, i) => {
          const a = (i / 8) * Math.PI * 2, gl = 0.5 + 0.5 * Math.sin(t * 6 + i);
          return <circle key={i} cx={Math.cos(a) * 60} cy={Math.sin(a) * 60} r={18} fill={i % 2 ? CYAN : PINK} opacity={0.6 + 0.4 * gl} style={{ filter: `drop-shadow(0 0 ${10 + gl * 12}px ${i % 2 ? CYAN : PINK})` }} />;
        })}
      </g>
      {/* light pulses along a fiber */}
      <line x1={0} y1={1200} x2={W} y2={1200} stroke="#2a3a6a" strokeWidth={10} />
      {new Array(6).fill(0).map((_, i) => {
        const x = ((t * 500 + i * 190) % 1200) - 60;
        return <rect key={i} x={x} y={1192} width={70} height={16} rx={8} fill={CYAN} style={{ filter: `drop-shadow(0 0 12px ${CYAN})` }} />;
      })}
    </Scene>
  );
};

const ShipV: React.FC = () => {
  const { t } = useK();
  return (
    <Scene push={0.04}>
      <rect width={W} height={H} fill="url(#sky)" />
      <rect x={0} y={960} width={W} height={960} fill="url(#sea)" />
      <Ship x={600} y={950} s={0.95} t={t} />
      {/* cable paying out from the stern */}
      <path d={`M 290 870 C 250 960 230 1080 ${190 + Math.sin(t * 2) * 10} 1400`} stroke="#111" strokeWidth={8} fill="none" strokeDasharray="30 10" strokeDashoffset={t * 120} />
      <Bubbles t={t} n={10} top={1000} bottom={1600} />
      <g opacity={ease((t - 1.0) * 2)}>
        <Txt x={720} y={1300} s={48} c="#fff">THOUSANDS OF KM</Txt>
      </g>
    </Scene>
  );
};

const PlowV: React.FC = () => {
  const { t } = useK();
  const x = interpolate(t, [0, 5.5], [880, 380], clamp);
  return (
    <Scene push={0.04}>
      <rect width={W} height={H} fill="url(#shallow)" />
      <Waves y={560} t={t} fill="#a9e0ff" />
      <Fish t={t} y={760} i={0} c="#ffb347" />
      <Fish t={t} y={860} i={1} c="#ffd34d" sp={90} />
      {/* seabed */}
      <path d="M 0 1120 L 1080 1100 L 1080 1920 L 0 1920 Z" fill="#d8b47a" />
      {/* buried armored cable behind the plow */}
      <path d={`M ${x + 90} 1180 L 1100 1180`} stroke="#555" strokeWidth={22} />
      <path d={`M ${x + 90} 1180 L 1100 1180`} stroke="#999" strokeWidth={22} strokeDasharray="10 10" opacity={0.7} />
      <path d={`M ${x + 60} 1110 L 1100 1110`} stroke="#c09a62" strokeWidth={10} opacity={0.8} />
      {/* cable from above */}
      <path d={`M ${x - 40} 600 C ${x - 20} 800 ${x + 40} 1000 ${x + 40} 1140`} stroke="#111" strokeWidth={8} fill="none" />
      {/* tow line */}
      <line x1={x - 80} y1={1060} x2={x - 300} y2={600} stroke="#333" strokeWidth={6} />
      {/* plow sled */}
      <g transform={`translate(${x} 1100)`}>
        <rect x={-110} y={-70} width={220} height={70} rx={10} fill={GOLD} />
        <path d="M -30 0 L 0 90 L 30 0 Z" fill="#555" />
        {[0, 1, 2].map((i) => <circle key={i} cx={-130 - i * 30} cy={-10 - ((t * 40 + i * 20) % 60)} r={10 + i * 3} fill="#c8a46a" opacity={0.5} />)}
      </g>
      <g opacity={ease((t - 1.6) * 2)}>
        <Txt x={760} y={1300} s={46} c="#3a2a14">STEEL ARMOR</Txt>
      </g>
    </Scene>
  );
};

const DeepV: React.FC = () => {
  const { t } = useK();
  const fx = interpolate(t, [0, 6], [900, 380], clamp);
  return (
    <Scene push={0.05}>
      <rect width={W} height={H} fill="url(#abyss)" />
      {new Array(30).fill(0).map((_, i) => (
        <circle key={i} cx={random(`sn${i}`) * W} cy={(random(`sy${i}`) * 1100 + t * 20) % 1100 + 350} r={2} fill="#cfefff" opacity={0.35} />
      ))}
      {/* anglerfish */}
      <g transform={`translate(${fx} ${820 + Math.sin(t * 1.5) * 20})`}>
        <circle cx={-110} cy={-90} r={60} fill="url(#lure)" opacity={0.7 + 0.3 * Math.sin(t * 5)} />
        <path d="M -30 -60 Q -90 -140 -110 -90" stroke="#4a3a5a" strokeWidth={5} fill="none" />
        <circle cx={-110} cy={-90} r={12} fill="#d6fff0" />
        <ellipse cx={20} cy={0} rx={90} ry={66} fill="#3a2f4a" />
        <path d="M 100 0 L 150 -40 L 150 40 Z" fill="#3a2f4a" />
        <path d="M -60 10 L -20 30 L -60 40" stroke="#e8e8e8" strokeWidth={4} fill="none" />
        <circle cx={-20} cy={-20} r={9} fill="#d6fff0" />
      </g>
      {/* seabed + thin cable */}
      <path d="M 0 1210 Q 270 1180 540 1205 T 1080 1195 L 1080 1920 L 0 1920 Z" fill="#1d1a2a" />
      <path d="M -20 1196 Q 300 1172 540 1192 T 1100 1182" stroke="#2a2a32" strokeWidth={9} fill="none" />
      {new Array(4).fill(0).map((_, i) => {
        const p = (t * 0.35 + i / 4) % 1;
        return <circle key={i} cx={-20 + 1120 * p} cy={1190 - 10 * Math.sin(p * Math.PI * 2)} r={6} fill={CYAN} style={{ filter: `drop-shadow(0 0 10px ${CYAN})` }} />;
      })}
      {/* garden hose comparison */}
      <g opacity={ease((t - 2.2) * 2)} transform="translate(820 1270)">
        <circle r={36} fill="none" stroke="#3fb55a" strokeWidth={16} />
        <Txt x={0} y={80} s={38} c="#bff5c8">≈ GARDEN HOSE</Txt>
      </g>
    </Scene>
  );
};

const DamageV: React.FC = () => {
  const { t } = useK();
  const no = ease((t - 0.8) * 3);
  const anc = ease((t - 2.0) * 1.5);
  const ax = interpolate(t, [2.0, 4.6], [1000, 560], clamp);
  return (
    <Scene push={0.04}>
      <rect width={W} height={H} fill="url(#sea)" />
      <Waves y={560} t={t} fill="#8fd3ff" />
      <path d="M 0 1220 Q 270 1190 540 1215 T 1080 1205 L 1080 1920 L 0 1920 Z" fill="#c8a46a" />
      <path d={`M -20 1200 Q 300 1172 ${ax > 600 ? 540 : ax} ${1195 - (anc > 0.9 ? 30 : 0)} T 1100 1185`} stroke="#1d1d1d" strokeWidth={12} fill="none" />
      {/* shark crossed out */}
      <g transform={`translate(${300 + Math.sin(t * 1.4) * 40} 820)`} opacity={1 - anc * 0.6}>
        <path d="M -140 0 C -60 -60 80 -60 140 0 C 80 40 -60 40 -140 0 Z" fill="#7d8ea6" />
        <path d="M -10 -40 L 20 -110 L 40 -40 Z" fill="#7d8ea6" />
        <path d="M 130 0 L 190 -50 L 180 0 L 190 50 Z" fill="#7d8ea6" />
        <circle cx={-90} cy={-8} r={6} fill="#111" />
        <g opacity={no}>
          <line x1={-170} y1={-110} x2={200} y2={90} stroke="#e0202a" strokeWidth={16} strokeLinecap="round" />
          <line x1={-170} y1={90} x2={200} y2={-110} stroke="#e0202a" strokeWidth={16} strokeLinecap="round" />
        </g>
      </g>
      {/* anchor dragging */}
      <g opacity={anc}>
        <line x1={ax + 250} y1={540} x2={ax + 30} y2={1110} stroke="#333" strokeWidth={8} strokeDasharray="20 8" />
        <g transform={`translate(${ax} 1150) rotate(-25)`}>
          <rect x={-10} y={-120} width={20} height={150} fill="#444" />
          <circle cx={0} cy={-130} r={20} fill="none" stroke="#444" strokeWidth={10} />
          <path d="M -80 0 Q 0 80 80 0" stroke="#444" strokeWidth={20} fill="none" strokeLinecap="round" />
          <rect x={-50} y={-90} width={100} height={16} rx={8} fill="#444" />
        </g>
      </g>
      {/* fishing net */}
      <g opacity={anc} transform={`translate(${ax - 300} 980)`}>
        <path d="M 0 0 L 220 0 L 180 140 L 40 140 Z" fill="none" stroke="#e8e0c8" strokeWidth={4} />
        {[1, 2, 3].map((i) => <line key={i} x1={i * 55} y1={0} x2={30 + i * 40} y2={140} stroke="#e8e0c8" strokeWidth={3} />)}
        {[1, 2].map((i) => <line key={i} x1={i * 12} y1={i * 46} x2={220 - i * 12} y2={i * 46} stroke="#e8e0c8" strokeWidth={3} />)}
      </g>
    </Scene>
  );
};

const EndV: React.FC = () => {
  const { t } = useK();
  const km = Math.round(interpolate(t, [0.3, 3.0], [0, 1000000], clamp));
  return (
    <Scene push={0.06}>
      <rect width={W} height={H} fill="url(#night)" />
      <Stars t={t} n={60} />
      <circle cx={540} cy={880} r={440} fill="url(#glow)" />
      <g transform="translate(540 880)">
        <circle r={330} fill="url(#globe)" />
        <g transform={`rotate(${t * 10})`}>
          <path d="M -180 -160 C -90 -210 0 -130 -50 -70 C -110 -10 -200 -50 -180 -160 Z" fill="#3fa36a" />
          <path d="M 40 10 C 150 -30 210 80 140 150 C 80 200 10 110 40 10 Z" fill="#3fa36a" />
          <path d="M -230 90 C -170 70 -140 140 -190 180 C -240 170 -260 120 -230 90 Z" fill="#3fa36a" />
        </g>
        {new Array(7).fill(0).map((_, i) => (
          <ellipse key={i} rx={340} ry={60 + i * 18} fill="none" stroke={i % 2 ? PINK : CYAN} strokeWidth={4}
            strokeDasharray="18 16" strokeDashoffset={-t * 60 * (i % 2 ? 1 : -1)} transform={`rotate(${-60 + i * 20})`} opacity={0.85} />
        ))}
      </g>
      <Txt x={540} y={1340} s={74} c={GOLD}>{km.toLocaleString("en-US")}{km >= 1000000 ? "+" : ""} KM</Txt>
    </Scene>
  );
};

export const CablesAnimShort = makeLineShort({
  story: CAB_STORY,
  visuals: { hook: HookV, y1858: Y1858V, fail: FailV, eastern: EasternV, fiber: FiberV, ship: ShipV, plow: PlowV, deep: DeepV, damage: DamageV, end: EndV },
  voiceDir: "gizem/cables/en",
  bed: "gizem/bed_clean_soul.m4a",
  Background: () => null,
  bg: "#070b24",
});
