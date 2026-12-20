// Short: "Point Nemo" — the most remote spot in the ocean, animated flat-gradient vector.
// Sources: History.com, Live Science, Sky at Night, Wikipedia (Spacecraft cemetery), ExplorersWeb.
import React from "react";
import { interpolate } from "remotion";
import { BigQ, buildStory, clamp, makeLineShort, RawScene, storyFrames, W, H } from "./LineKit";
import { VSEC } from "./vsec";
import { ease, GOLD, Scene, Stars, Txt, useK } from "./XmasKit";

const V = VSEC.nemo;
const RAW: RawScene[] = [
  ["hook", "Nearest humans: in space", "space", "FACT", "There's a spot in the ocean where the closest people might be in space.", V.hook],
  ["where", "Point Nemo", "Nemo", "", "It's called Point Nemo, in the South Pacific, about 2,700 kilometers from the nearest land.", V.where],
  ["name", "\"No one\"", "No one", "", "Nemo is Latin for no one. It's also the captain in Jules Verne's famous novel.", V.name],
  ["found", "Found in 1992", "1992", "", "It was only pinpointed in 1992, with computer software.", V.found],
  ["iss", "400 km overhead", "400 km", "FACT", "The space station flies about 400 kilometers overhead, so astronauts can be the nearest humans.", V.iss],
  ["grave", "Spacecraft graveyard", "graveyard", "", "So space agencies use it as a graveyard. About 260 spacecraft have been sunk here.", V.grave],
  ["mir", "Mir came down here", "Mir", "", "In 2001, even Russia's 143-ton Mir space station came down here.", V.mir],
  ["next", "The ISS is next", "next", "", "And around 2030, the International Space Station is planned to join them.", V.next],
  ["end", "Would you go?", "go?", "", "Would you want to visit the loneliest place on Earth?", V.end],
];
export const NEMO_STORY = buildStory(RAW);
export const NEMO_FRAMES = storyFrames(NEMO_STORY);

const SEA_D = "#06223f", CYAN = "#6fe3ff", PINK = "#ff5c8a";

const Defs2: React.FC = () => (
  <defs>
    <linearGradient id="nsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a0f2e" /><stop offset="0.7" stopColor="#3a2a6a" /><stop offset="1" stopColor="#d86a7a" /></linearGradient>
    <linearGradient id="nsea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a6aa0" /><stop offset="1" stopColor={SEA_D} /></linearGradient>
    <linearGradient id="ndeep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0d4a78" /><stop offset="1" stopColor="#020a1a" /></linearGradient>
    <radialGradient id="nfire"><stop offset="0" stopColor="#fff2a0" /><stop offset="0.4" stopColor="#ff9a3a" /><stop offset="1" stopColor="#ff3a2a" stopOpacity="0" /></radialGradient>
    <radialGradient id="nping"><stop offset="0" stopColor={PINK} stopOpacity="0.8" /><stop offset="1" stopColor={PINK} stopOpacity="0" /></radialGradient>
  </defs>
);

const Waves: React.FC<{ t: number; y: number; n?: number }> = ({ t, y, n = 6 }) => (
  <>{new Array(n).fill(0).map((_, i) => {
    const yy = y + 40 + i * 70;
    const off = (t * (30 + i * 8) + i * 90) % 180;
    return <path key={i} d={`M ${-180 + off} ${yy} ${new Array(9).fill(0).map((__, j) => `q 45 -16 90 0 t 90 0`).join(" ")}`}
      stroke="#9fd8ff" strokeWidth={4} fill="none" opacity={0.18 + i * 0.03} />;
  })}</>
);

const Ping: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => {
  const p = (t * 0.8) % 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={30 + p * 110} fill="none" stroke={PINK} strokeWidth={6} opacity={1 - p} />
      <circle r={60} fill="url(#nping)" />
      <circle r={16} fill={PINK} stroke="#fff" strokeWidth={5} />
    </g>
  );
};

const ISS: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-150} y={-6} width={300} height={12} fill="#cfd6e4" />
    {[-130, -90, 90, 130].map((px) => (
      <g key={px}>
        <rect x={px - 16} y={-80} width={32} height={68} fill="#2a5fb8" stroke="#9cc0ff" strokeWidth={2} />
        <rect x={px - 16} y={12} width={32} height={68} fill="#2a5fb8" stroke="#9cc0ff" strokeWidth={2} />
      </g>
    ))}
    <rect x={-40} y={-18} width={80} height={36} rx={10} fill="#e8ecf4" />
    <rect x={-12} y={-40} width={24} height={80} rx={8} fill="#d8dde8" />
  </g>
);

const Sky: React.FC<{ t: number; horizon?: number }> = ({ t, horizon = 1150 }) => (
  <>
    <rect width={W} height={horizon} fill="url(#nsky)" />
    <Stars t={t} n={60} />
    <rect y={horizon} width={W} height={H - horizon} fill="url(#nsea)" />
    <Waves t={t} y={horizon} />
  </>
);

const Globe: React.FC<{ t: number; cx: number; cy: number; r: number }> = ({ t, cx, cy, r }) => (
  <g>
    <circle cx={cx} cy={cy} r={r + 30} fill="#6fb6ff" opacity={0.12} />
    <circle cx={cx} cy={cy} r={r} fill="url(#nsea)" />
    <clipPath id="gclip"><circle cx={cx} cy={cy} r={r} /></clipPath>
    <g clipPath="url(#gclip)" fill="#3fae7a">
      {/* Australia / NZ left, South America right, Antarctica bottom */}
      <path d={`M ${cx - r - 20} ${cy - 120} q 120 -40 170 40 q 20 90 -60 120 q -80 10 -110 -40 Z`} />
      <path d={`M ${cx - r + 200} ${cy + 120} l 30 -20 l 16 30 l -30 40 Z`} />
      <path d={`M ${cx + r - 110} ${cy - 260} q 90 20 110 120 l 0 260 q -60 -20 -80 -120 q -40 -140 -30 -260 Z`} />
      <path d={`M ${cx - r} ${cy + r - 70} q ${r} -60 ${2 * r} 0 L ${cx + r} ${cy + r} L ${cx - r} ${cy + r} Z`} fill="#eef4ff" />
    </g>
    {new Array(4).fill(0).map((_, i) => (
      <ellipse key={i} cx={cx} cy={cy} rx={r} ry={r * (0.2 + i * 0.25)} fill="none" stroke="#fff" strokeWidth={2} opacity={0.08} />
    ))}
  </g>
);

// ---------------- scenes ----------------

const HookV: React.FC = () => {
  const { t } = useK();
  const ix = interpolate(t, [0, 6], [-180, 1260], clamp);
  const near = 1 - Math.min(1, Math.abs(ix - 540) / 500);
  return (
    <Scene push={0.05}>
      <Defs2 />
      <Sky t={t} />
      <ISS x={ix} y={740} s={0.6} r={-8} />
      <line x1={540} y1={1180} x2={ix} y2={760} stroke={CYAN} strokeWidth={5} strokeDasharray="14 14" opacity={near} />
      <Ping x={540} y={1200} t={t} />
    </Scene>
  );
};

const WhereV: React.FC = () => {
  const { t } = useK();
  const d = ease((t - 0.8) * 0.7);
  const km = Math.round(2700 * d);
  const isl: [number, number, string][] = [[720, 580, "Ducie Is."], [880, 990, "Motu Nui"], [560, 1215, "Antarctica"]];
  const P: [number, number] = [520, 880];
  return (
    <Scene push={0.04}>
      <Defs2 />
      <rect width={W} height={H} fill="#081430" />
      <Stars t={t} n={40} />
      <Globe t={t} cx={540} cy={880} r={400} />
      {isl.map(([x, y, n], i) => (
        <g key={i} opacity={ease((t - 0.4 - i * 0.3) * 2)}>
          <line x1={P[0]} y1={P[1]} x2={P[0] + (x - P[0]) * d} y2={P[1] + (y - P[1]) * d} stroke={GOLD} strokeWidth={5} strokeDasharray="12 10" />
          <circle cx={x} cy={y} r={11} fill={GOLD} />
          <Txt x={x} y={y - 26} s={34} c={i === 2 ? "#1a2a4a" : "#fff"}>{n}</Txt>
        </g>
      ))}
      <Ping x={P[0]} y={P[1]} t={t} s={0.8} />
      <g opacity={ease((t - 1) * 2)}>
        <rect x={340} y={1300} width={400} height={92} rx={46} fill="#000" opacity={0.45} />
        <Txt x={540} y={1363} s={58} c={GOLD}>{`${km.toLocaleString("en-US")} km`}</Txt>
      </g>
    </Scene>
  );
};

const NameV: React.FC = () => {
  const { t } = useK();
  const sx = interpolate(t, [0, 6], [1250, -300], clamp);
  const flip = ease((t - 1.2) * 2);
  return (
    <Scene push={0.05}>
      <Defs2 />
      <rect width={W} height={H} fill="url(#ndeep)" />
      {new Array(18).fill(0).map((_, i) => (
        <circle key={i} cx={(i * 137) % W} cy={1400 - ((t * 60 + i * 97) % 1000)} r={5 + (i % 4) * 3} fill="#bfe8ff" opacity={0.25} />
      ))}
      <g transform="translate(540 640)">
        <Txt x={0} y={0} s={190} c="#fff">NEMO</Txt>
        <g opacity={flip}>
          <Txt x={0} y={110} s={70} c={CYAN} w={700}>= "no one"</Txt>
          <Txt x={0} y={175} s={40} c="#cfe6ff" w={500}>Latin</Txt>
        </g>
      </g>
      {/* Verne-style submarine */}
      <g transform={`translate(${sx} ${1150 + Math.sin(t * 1.5) * 12})`}>
        <path d="M -230 0 C -200 -70 160 -70 230 0 C 160 70 -200 70 -230 0 Z" fill="#3a4a5e" />
        <path d="M 230 0 L 300 -30 L 300 30 Z" fill="#2a3648" />
        <rect x={-60} y={-100} width={110} height={52} rx={14} fill="#4a5a70" />
        {[-150, -80, -10, 60, 130].map((x) => <circle key={x} cx={x} cy={0} r={14} fill="#ffd27a" stroke="#2a3648" strokeWidth={5} />)}
        <path d="M -230 0 L -280 -40 L -280 40 Z" fill="#2a3648" />
      </g>
    </Scene>
  );
};

const FoundV: React.FC = () => {
  const { t } = useK();
  const c = ease((t - 0.6) * 0.8);
  const pts: [number, number][] = [[-250, -150], [250, -120], [10, 170]];
  return (
    <Scene push={0.05}>
      <Defs2 />
      <rect width={W} height={H} fill="#1c1630" />
      {/* 1990s CRT monitor */}
      <g transform="translate(540 860)">
        <rect x={-380} y={-330} width={760} height={600} rx={40} fill="#d9d2bf" />
        <rect x={-320} y={-275} width={640} height={470} rx={24} fill="#06140c" />
        {new Array(12).fill(0).map((_, i) => <line key={i} x1={-320} x2={320} y1={-275 + i * 40} y2={-275 + i * 40} stroke="#1f6a3a" strokeWidth={2} opacity={0.4} />)}
        {new Array(16).fill(0).map((_, i) => <line key={i} y1={-275} y2={195} x1={-320 + i * 40} x2={-320 + i * 40} stroke="#1f6a3a" strokeWidth={2} opacity={0.4} />)}
        {pts.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={10} fill="#5dff9a" />
            <circle cx={x} cy={y} r={Math.hypot(x, y - 20) * c} fill="none" stroke="#5dff9a" strokeWidth={3} opacity={0.7} />
          </g>
        ))}
        <g opacity={ease((t - 2.6) * 2)}>
          <line x1={-40} x2={40} y1={-20} y2={-20} stroke={PINK} strokeWidth={6} />
          <line x1={0} x2={0} y1={-60} y2={20} stroke={PINK} strokeWidth={6} />
          <circle cx={0} cy={-20} r={26} fill="none" stroke={PINK} strokeWidth={5} />
        </g>
        <rect x={-120} y={270} width={240} height={70} fill="#c9c1ac" />
        <rect x={-260} y={330} width={520} height={30} rx={10} fill="#bfb7a2" />
      </g>
      <g opacity={ease((t - 0.2) * 2)}>
        <Txt x={540} y={1320} s={110} c={GOLD}>1992</Txt>
      </g>
    </Scene>
  );
};

const IssV: React.FC = () => {
  const { t } = useK();
  const a = interpolate(t, [0, 8], [-25, 25], clamp);
  const ix = 540 + Math.sin((a * Math.PI) / 180) * 1100;
  const iy = 1900 - Math.cos((a * Math.PI) / 180) * 1350;
  const lift = ease((t - 0.8) * 1.5);
  return (
    <Scene push={0.03}>
      <Defs2 />
      <rect width={W} height={H} fill="#050a20" />
      <Stars t={t} n={70} />
      <circle cx={540} cy={1900} r={1350} fill="none" stroke={CYAN} strokeWidth={3} strokeDasharray="6 14" opacity={0.5} />
      <circle cx={540} cy={2200} r={1100} fill="url(#nsea)" />
      <circle cx={540} cy={2200} r={1130} fill="none" stroke="#7fc8ff" strokeWidth={22} opacity={0.18} />
      <Ping x={540} y={1110} t={t} s={0.7} />
      <ISS x={ix} y={iy} s={0.55} r={a} />
      <g opacity={lift}>
        <line x1={540} y1={1080} x2={540} y2={1080 - 520 * lift} stroke={GOLD} strokeWidth={6} />
        <path d={`M 520 ${1100 - 520 * lift} L 540 ${1060 - 520 * lift} L 560 ${1100 - 520 * lift} Z`} fill={GOLD} />
        <rect x={580} y={760} width={250} height={80} rx={40} fill="#000" opacity={0.45} />
        <Txt x={705} y={815} s={50} c={GOLD}>≈400 km</Txt>
      </g>
    </Scene>
  );
};

const Debris: React.FC<{ kind: number }> = ({ kind }) => kind % 3 === 0 ? (
  <g><rect x={-40} y={-24} width={80} height={48} rx={8} fill="#b8c0cc" /><rect x={-110} y={-14} width={60} height={28} fill="#2a5fb8" /><rect x={50} y={-14} width={60} height={28} fill="#2a5fb8" /></g>
) : kind % 3 === 1 ? (
  <g><path d="M -30 40 L -20 -50 L 20 -50 L 30 40 Z" fill="#d8d0c0" /><path d="M -20 -50 L 0 -80 L 20 -50 Z" fill="#c0392b" /></g>
) : (
  <g><circle r={34} fill="#9aa3b2" /><rect x={-6} y={-70} width={12} height={40} fill="#9aa3b2" /></g>
);

const GraveV: React.FC = () => {
  const { t } = useK();
  const n = Math.round(260 * ease((t - 0.8) * 0.45));
  return (
    <Scene push={0.04}>
      <Defs2 />
      <rect width={W} height={H} fill="url(#ndeep)" />
      <rect y={420} width={W} height={20} fill="#7fc8ff" opacity={0.25} />
      {/* seabed */}
      <path d="M 0 1330 Q 270 1290 540 1320 T 1080 1310 L 1080 1920 L 0 1920 Z" fill="#1a1a2a" />
      {new Array(9).fill(0).map((_, i) => {
        const st = 0.3 + i * 0.5;
        const p = Math.min(1, Math.max(0, (t - st) / 2.4));
        const x = 120 + ((i * 113) % 840);
        const y = 460 + p * (840 + (i % 3) * 20);
        return <g key={i} transform={`translate(${x} ${y}) rotate(${p * (i % 2 ? 40 : -35)}) scale(0.9)`} opacity={t > st ? 1 : 0}><Debris kind={i} /></g>;
      })}
      <g opacity={ease((t - 0.6) * 2)}>
        <rect x={360} y={1440 - 300} width={360} height={100} rx={50} fill="#000" opacity={0.5} />
        <Txt x={540} y={1215} s={64} c={GOLD}>{`≈ ${n}`}</Txt>
      </g>
    </Scene>
  );
};

const MirV: React.FC = () => {
  const { t } = useK();
  const p = interpolate(t, [0.2, 3.6], [0, 1], clamp);
  const x = 1000 - p * 460, y = 380 + p * 780;
  const splash = ease((t - 3.6) * 2.5);
  return (
    <Scene push={0.05}>
      <Defs2 />
      <Sky t={t} horizon={1180} />
      {p < 1 && (
        <g>
          {new Array(10).fill(0).map((_, i) => (
            <circle key={i} cx={x + i * 34} cy={y - i * 58} r={60 - i * 5} fill="url(#nfire)" opacity={0.9 - i * 0.08} />
          ))}
          <g transform={`translate(${x} ${y}) rotate(${-30 + t * 40}) scale(0.7)`}>
            <rect x={-90} y={-24} width={180} height={48} rx={14} fill="#cfd6e4" />
            <rect x={-24} y={-90} width={48} height={180} rx={14} fill="#bfc6d4" />
            <rect x={-190} y={-14} width={90} height={28} fill="#2a5fb8" />
            <rect x={100} y={-14} width={90} height={28} fill="#2a5fb8" />
          </g>
        </g>
      )}
      {splash > 0 && new Array(9).fill(0).map((_, i) => {
        const a = Math.PI + (i / 8) * Math.PI;
        return <circle key={i} cx={540 + Math.cos(a) * 160 * splash} cy={1180 + Math.sin(a) * 200 * splash} r={18 * (1 - splash * 0.5)} fill="#cfeaff" opacity={1 - splash * 0.6} />;
      })}
      {splash > 0 && <ellipse cx={540} cy={1185} rx={240 * splash} ry={40 * splash} fill="none" stroke="#cfeaff" strokeWidth={6} opacity={1 - splash * 0.5} />}
      <g opacity={ease((t - 0.4) * 2)}>
        <Txt x={250} y={560} s={84} c={GOLD}>2001</Txt>
        <Txt x={250} y={640} s={50} c="#fff">143 tons</Txt>
      </g>
    </Scene>
  );
};

const NextV: React.FC = () => {
  const { t } = useK();
  const d = ease((t - 0.8) * 0.7);
  return (
    <Scene push={0.05}>
      <Defs2 />
      <Sky t={t} horizon={1200} />
      <ISS x={720} y={560} s={0.8} r={-10 + Math.sin(t) * 2} />
      <path d={`M 720 600 Q 760 ${900} 540 1200`} stroke={CYAN} strokeWidth={6} strokeDasharray="16 14" fill="none"
        strokeDashoffset={-t * 40} opacity={d} pathLength={1} />
      <Ping x={540} y={1215} t={t} s={0.7} />
      <g opacity={ease((t - 0.3) * 2)}>
        <rect x={110} y={780} width={330} height={120} rx={60} fill="#000" opacity={0.45} />
        <Txt x={275} y={865} s={90} c={GOLD}>2030</Txt>
      </g>
    </Scene>
  );
};

const EndV: React.FC = () => {
  const { t } = useK();
  return (
    <Scene push={0.05}>
      <Defs2 />
      <rect width={W} height={1150} fill="#050a22" />
      <Stars t={t} n={90} />
      <circle cx={760} cy={620} r={110} fill="#f4ecd0" />
      <circle cx={760} cy={620} r={170} fill="#fff4c9" opacity={0.1} />
      <rect y={1150} width={W} height={H - 1150} fill="url(#nsea)" />
      <Waves t={t} y={1150} />
      <path d="M 700 1150 L 820 1150 L 800 1400 L 720 1400 Z" fill="#fff4c9" opacity={0.08} />
      <Ping x={540} y={1210} t={t} s={0.6} />
      <BigQ t={t} start={1.0} x={300} y={760} size={170} />
    </Scene>
  );
};

export const NemoAnimShort = makeLineShort({
  story: NEMO_STORY,
  visuals: { hook: HookV, where: WhereV, name: NameV, found: FoundV, iss: IssV, grave: GraveV, mir: MirV, next: NextV, end: EndV },
  voiceDir: "gizem/nemo/en",
  bed: "gizem/bed_clean_soul.m4a",
  Background: () => null,
  bg: "#050a22",
});
