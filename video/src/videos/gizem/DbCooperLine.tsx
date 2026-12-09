// Short: "D.B. Cooper" — line-art style (LineKit). Narration: public/gizem/dbcooper/en/<id>.wav.
import React from "react";
import { AbsoluteFill, interpolate, random } from "remotion";
import {
  ACCENT, buildStory, clamp, CX, CY, DARK, Draw, GREEN, LINE, makeLineShort, pop, ramp, RawScene, RED, Stars,
  storyFrames, Svg, useSec, W, H, BigQ, Cross,
} from "./LineKit";
import { VSEC } from "./vsec";

const V = VSEC.dbcooper;
const RAW: RawScene[] = [
  ["hook", "He jumped and vanished", "vanished", "", "In 1971, a man hijacked a plane, took the money, and jumped out into the night. He was never found.", V.hook],
  ["ticket", "Dan Cooper", "Cooper", "FACT", "He bought his ticket as Dan Cooper. A news mix-up made him D.B. Cooper.", V.ticket],
  ["note", "A note mid-flight", "note", "FACT", "On the flight, he handed a note to a flight attendant. He said he had a bomb.", V.note],
  ["demand", "$200,000", "$200,000", "FACT", "He demanded two hundred thousand dollars and four parachutes.", V.demand],
  ["swap", "Passengers for cash", "cash", "FACT", "In Seattle, he let the passengers go in exchange for the money.", V.swap],
  ["jump", "Into the night", "night", "FACT", "Then, over dark forests, he jumped from the plane's rear stairs.", V.jump],
  ["search", "Nothing found", "Nothing", "FACT", "A huge search found no body and no parachute.", V.search],
  ["money", "Cash on a beach", "beach", "FACT", "In 1980, a boy found about six thousand dollars of the ransom on a river beach.", V.money],
  ["closed", "Case closed?", "closed?", "FACT", "In 2016, the FBI stopped actively investigating.", V.closed],
  ["end", "Still a mystery", "mystery", "", "So who was D.B. Cooper, and did he survive the jump?", V.end],
];
export const DBC_STORY = buildStory(RAW);
export const DBC_FRAMES = storyFrames(DBC_STORY);

const Background: React.FC = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #070c1c 0%, #0f1830 60%, #101c26 100%)" }} />
    <Svg>
      <Stars />
      {new Array(11).fill(0).map((_, i) => {
        const x = i * 105 - 30, h = 200 + random(`pf${i}`) * 180, b = 1720;
        return <polygon key={i} points={`${x},${b} ${x + 55},${b - h} ${x + 110},${b}`} fill="#0a1420" />;
      })}
      <rect x={0} y={1715} width={W} height={H - 1715} fill="#0a1420" />
    </Svg>
  </AbsoluteFill>
);

/** Side-view jet (727-like), nose to the right. stair = 0..1 lowers the rear airstair. */
const Jet: React.FC<{ x: number; y: number; s?: number; stair?: number; o?: number }> = ({ x, y, s = 1, stair = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M -330 -10 Q -340 -40 -300 -45 L 260 -45 Q 330 -45 350 0 Q 330 40 260 40 L -280 40 Q -330 40 -330 -10 Z"
      fill={DARK} stroke={LINE} strokeWidth={9} strokeLinejoin="round" />
    <path d="M -300 -45 L -360 -170 L -300 -170 L -200 -45" fill={DARK} stroke={LINE} strokeWidth={9} strokeLinejoin="round" />
    <path d="M -40 10 L -150 130 L -90 130 L 60 10" fill={DARK} stroke={LINE} strokeWidth={9} strokeLinejoin="round" />
    {new Array(9).fill(0).map((_, i) => <circle key={i} cx={-180 + i * 48} cy={-12} r={9} fill={ACCENT} opacity={0.8} />)}
    <path d="M 270 -30 Q 305 -28 320 -8" fill="none" stroke={LINE} strokeWidth={6} />
    <g transform={`rotate(${stair * 38} -280 40)`}>
      <path d="M -280 40 L -150 40" stroke={ACCENT} strokeWidth={12} strokeLinecap="round" />
      {new Array(5).fill(0).map((_, i) => <path key={i} d={`M ${-270 + i * 26} 40 L ${-270 + i * 26} 54`} stroke={ACCENT} strokeWidth={5} />)}
    </g>
  </g>
);

const Chute: React.FC<{ x: number; y: number; s?: number; o?: number; open?: number }> = ({ x, y, s = 1, o = 1, open = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <g transform={`scale(${0.2 + 0.8 * open} 1)`}>
      <path d="M -120 0 Q 0 -150 120 0 Q 90 -20 60 0 Q 30 -20 0 0 Q -30 -20 -60 0 Q -90 -20 -120 0 Z" fill="rgba(255,204,0,0.12)"
        stroke={ACCENT} strokeWidth={8} strokeLinejoin="round" />
      <path d="M -120 0 L 0 140 M 120 0 L 0 140 M -60 0 L 0 140 M 60 0 L 0 140" stroke={LINE} strokeWidth={3} opacity={0.7} />
    </g>
    <circle cx={0} cy={150} r={16} fill="none" stroke={LINE} strokeWidth={7} />
    <path d="M 0 166 L 0 220 M 0 180 L -24 205 M 0 180 L 24 205 M 0 220 L -18 260 M 0 220 L 18 260" stroke={LINE} strokeWidth={7} strokeLinecap="round" />
  </g>
);

const Bill: React.FC<{ x: number; y: number; rot?: number; o?: number; s?: number }> = ({ x, y, rot = 0, o = 1, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-110} y={-50} width={220} height={100} rx={8} fill="#132a20" stroke={GREEN} strokeWidth={7} />
    <circle cx={0} cy={0} r={28} fill="none" stroke={GREEN} strokeWidth={5} />
    <text x={0} y={14} fontSize={36} fontWeight={900} fill={GREEN} textAnchor="middle">$</text>
    <text x={-80} y={-20} fontSize={22} fontWeight={900} fill={GREEN} textAnchor="middle">20</text>
  </g>
);

const Person: React.FC<{ x: number; y: number; s?: number; o?: number; color?: string }> = ({ x, y, s = 1, o = 1, color = LINE }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} stroke={color} strokeWidth={10} fill="none" strokeLinecap="round">
    <circle cx={0} cy={-120} r={28} />
    <path d="M 0 -90 L 0 10 M 0 -65 L -40 -20 M 0 -65 L 40 -20 M 0 10 L -32 90 M 0 10 L 32 90" />
  </g>
);

const HookV: React.FC = () => {
  const t = useSec();
  const fly = interpolate(t, [0, 6], [-120, 160], clamp);
  const fall = ramp(t, 2.2, 7);
  return (
    <Svg>
      <Jet x={CX + fly} y={760} s={0.95} stair={ramp(t, 0.8, 1.8)} />
      <Chute x={CX - 260 + fly * 0.3} y={820 + fall * 380} s={0.8} o={ramp(t, 2.0, 2.4)} open={ramp(t, 2.6, 3.4)} />
    </Svg>
  );
};

const TicketV: React.FC = () => {
  const t = useSec();
  const a = pop(t, 0.1, 12);
  const db = ramp(t, 2.2, 2.7);
  return (
    <Svg>
      <g transform={`translate(${CX} ${CY}) rotate(${-5 + (1 - a) * 20}) scale(${0.6 + 0.4 * a})`} opacity={a}>
        <rect x={-330} y={-170} width={660} height={340} rx={24} fill={DARK} stroke={LINE} strokeWidth={10} />
        <path d="M 150 -170 L 150 170" stroke={LINE} strokeWidth={6} strokeDasharray="18 14" />
        <text x={-300} y={-100} fontSize={34} fontWeight={800} fill="#9fb0c8">PASSENGER</text>
        <text x={-300} y={-20} fontSize={64} fontWeight={900} fill="white" opacity={1 - db * 0.6}>DAN COOPER</text>
        <text x={-300} y={70} fontSize={34} fontWeight={800} fill="#9fb0c8">PORTLAND → SEATTLE</text>
        <text x={-300} y={130} fontSize={34} fontWeight={800} fill="#9fb0c8">NOV 24, 1971</text>
        <text x={240} y={-40} fontSize={34} fontWeight={800} fill="#9fb0c8" textAnchor="middle">FLIGHT</text><text x={240} y={30} fontSize={64} fontWeight={900} fill={ACCENT} textAnchor="middle">305</text>
      </g>
      <g opacity={db} transform={`translate(${CX - 120} ${CY - 150}) rotate(-10) scale(${0.7 + 0.3 * db})`}>
        <text x={0} y={0} fontSize={110} fontWeight={900} fill={RED} textAnchor="middle" style={{ filter: `drop-shadow(0 0 14px ${RED})` }}>D.B.?</text>
      </g>
    </Svg>
  );
};

const NoteV: React.FC = () => {
  const t = useSec();
  const slide = interpolate(t, [0.2, 1.4], [-400, 0], { ...clamp, easing: (k) => 1 - Math.pow(1 - k, 3) });
  const warn = ramp(t, 2.8, 3.3), pulse = 0.5 + 0.5 * Math.sin(t * 6);
  return (
    <Svg>
      <g transform={`translate(${CX + slide} ${CY - 20}) rotate(4)`}>
        <rect x={-210} y={-260} width={420} height={500} rx={12} fill="#f3ecd2" stroke={LINE} strokeWidth={6} />
        {new Array(7).fill(0).map((_, i) => (
          <rect key={i} x={-160} y={-190 + i * 60} width={i % 3 === 2 ? 200 : 320} height={16} rx={8} fill="#7a7466"
            opacity={ramp(t, 0.8 + i * 0.18, 1.0 + i * 0.18)} />
        ))}
      </g>
      <g opacity={warn} transform={`translate(${CX + 260} ${CY - 280}) scale(${1 + 0.06 * pulse})`}>
        <path d="M 0 -95 L 95 75 L -95 75 Z" fill={DARK} stroke={RED} strokeWidth={12} strokeLinejoin="round"
          style={{ filter: `drop-shadow(0 0 ${8 + 10 * pulse}px ${RED})` }} />
        <text x={0} y={55} fontSize={110} fontWeight={900} fill={RED} textAnchor="middle">!</text>
      </g>
    </Svg>
  );
};

const DemandV: React.FC = () => {
  const t = useSec();
  return (
    <Svg>
      {new Array(8).fill(0).map((_, i) => (
        <Bill key={i} x={330 + (i % 2) * 40} y={CY + 180 - i * 42} rot={(random(`b${i}`) - 0.5) * 10} o={ramp(t, 0.1 + i * 0.12, 0.3 + i * 0.12)} />
      ))}
      {new Array(4).fill(0).map((_, i) => {
        const o = pop(t, 2.0 + i * 0.35, 11);
        return (
          <g key={i} opacity={o} transform={`translate(${700 + (i % 2) * 190} ${CY - 120 + Math.floor(i / 2) * 260}) scale(${0.6 * o})`}>
            <rect x={-90} y={-110} width={180} height={220} rx={30} fill={DARK} stroke={ACCENT} strokeWidth={12} />
            <path d="M -60 -60 L 60 -60 M -60 0 L 60 0" stroke={ACCENT} strokeWidth={8} />
            <path d="M -60 110 L -60 150 M 60 110 L 60 150" stroke={LINE} strokeWidth={10} />
          </g>
        );
      })}
      <text x={795} y={CY + 340} fontSize={52} fontWeight={900} fill={ACCENT} textAnchor="middle" opacity={ramp(t, 3.4, 3.8)}>×4</text>
    </Svg>
  );
};

const SwapV: React.FC = () => {
  const t = useSec();
  return (
    <Svg>
      <Jet x={CX + 60} y={CY - 250} s={0.75} />
      <Draw d={`M 0 ${CY + 200} L ${W} ${CY + 200}`} p={1} color="#5a6580" w={6} glow={0} />
      {new Array(5).fill(0).map((_, i) => {
        const k = ramp(t, 0.4 + i * 0.3, 2.6 + i * 0.3);
        return <Person key={i} x={420 - k * 380 + i * 30} y={CY + 110} s={0.8} o={1 - ramp(k, 0.85, 1)} />;
      })}
      <g transform={`translate(${interpolate(t, [1.2, 3.2], [W + 120, 700], clamp)} ${CY + 80})`}>
        <path d="M -70 -60 Q -90 70 0 80 Q 90 70 70 -60 Q 40 -80 0 -80 Q -40 -80 -70 -60 Z" fill="#132a20" stroke={GREEN} strokeWidth={9} />
        <path d="M -40 -90 L 40 -90" stroke={GREEN} strokeWidth={10} strokeLinecap="round" />
        <text x={0} y={30} fontSize={80} fontWeight={900} fill={GREEN} textAnchor="middle">$</text>
      </g>
    </Svg>
  );
};

const JumpV: React.FC = () => {
  const t = useSec();
  const fall = ramp(t, 1.0, 4.8);
  return (
    <Svg>
      <Jet x={CX + 220 + t * 40} y={620} s={0.85} stair={1} />
      <Chute x={300 - fall * 40} y={700 + fall * 520} s={0.9} open={ramp(t, 1.8, 2.6)} o={ramp(t, 0.8, 1.1)} />
      {/* rain streaks */}
      {new Array(26).fill(0).map((_, i) => {
        const x = random(`rx${i}`) * W, y = ((random(`ry${i}`) * H + t * 900) % H);
        return <path key={i} d={`M ${x} ${y} l -14 44`} stroke="#8fa6c8" strokeWidth={3} opacity={0.35} />;
      })}
    </Svg>
  );
};

const SearchV: React.FC = () => {
  const t = useSec();
  const mx = CX + Math.sin(t * 1.3) * 260, my = CY + Math.cos(t * 1.7) * 120;
  return (
    <Svg>
      {new Array(7).fill(0).map((_, i) => (
        <polygon key={i} points={`${100 + i * 140},${CY + 280} ${170 + i * 140},${CY + 20} ${240 + i * 140},${CY + 280}`}
          fill="none" stroke={GREEN} strokeWidth={8} opacity={ramp(t, i * 0.1, 0.3 + i * 0.1)} />
      ))}
      <g transform={`translate(${mx} ${my - 120})`}>
        <circle cx={0} cy={0} r={120} fill="rgba(255,204,0,0.06)" stroke={ACCENT} strokeWidth={12} />
        <path d="M 85 85 L 180 180" stroke={ACCENT} strokeWidth={22} strokeLinecap="round" />
      </g>
      <Cross x={CX} y={CY - 260} r={90} p={ramp(t, 2.4, 3.1)} />
    </Svg>
  );
};

const MoneyV: React.FC = () => {
  const t = useSec();
  const dig = ramp(t, 1.5, 2.6);
  return (
    <Svg>
      <path d={`M 0 ${CY + 40} Q 270 ${CY + 10} 540 ${CY + 40} T 1080 ${CY + 40} L 1080 ${CY + 160} L 0 ${CY + 160} Z`} fill="rgba(191,227,255,0.12)" stroke="#bfe3ff" strokeWidth={6} />
      {new Array(3).fill(0).map((_, i) => (
        <path key={i} d={`M ${(i * 360 + t * 60) % 1200 - 100} ${CY + 90} q 60 -20 120 0`} stroke="#bfe3ff" strokeWidth={5} fill="none" opacity={0.6} />
      ))}
      <path d={`M 0 ${CY + 160} L 1080 ${CY + 160} L 1080 ${CY + 420} L 0 ${CY + 420} Z`} fill="#2a2418" stroke="#c9a46a" strokeWidth={6} />
      {new Array(3).fill(0).map((_, i) => <Bill key={i} x={420 + i * 120} y={CY + 280 - dig * 30} rot={-12 + i * 12} s={0.8} o={dig} />)}
      <text x={CX} y={CY - 230} fontSize={150} fontWeight={900} fill="white" textAnchor="middle" opacity={pop(t, 0.2, 12)}>1980</text>
      <text x={CX} y={CY - 90} fontSize={60} fontWeight={900} fill={GREEN} textAnchor="middle" opacity={ramp(t, 3.0, 3.5)}>≈ $5,800</text>
    </Svg>
  );
};

const ClosedV: React.FC = () => {
  const t = useSec();
  const st = pop(t, 1.0, 8);
  return (
    <Svg>
      <g opacity={ramp(t, 0, 0.4)}>
        <path d={`M ${CX - 300} ${CY - 240} L ${CX - 80} ${CY - 240} L ${CX - 40} ${CY - 200} L ${CX + 300} ${CY - 200} L ${CX + 300} ${CY + 240} L ${CX - 300} ${CY + 240} Z`}
          fill="#2a2418" stroke="#c9a46a" strokeWidth={10} strokeLinejoin="round" />
        <text x={CX - 250} y={CY - 110} fontSize={52} fontWeight={900} fill="#c9a46a">FBI · NORJAK</text>
      </g>
      <g opacity={st} transform={`translate(${CX} ${CY + 40}) rotate(-12) scale(${interpolate(st, [0, 1], [2.2, 1])})`}>
        <rect x={-230} y={-80} width={460} height={160} rx={18} fill="rgba(10,20,36,0.4)" stroke={RED} strokeWidth={12} />
        <text x={0} y={-8} fontSize={70} fontWeight={900} fill={RED} textAnchor="middle">INACTIVE</text>
        <text x={0} y={58} fontSize={50} fontWeight={900} fill={RED} textAnchor="middle">2016</text>
      </g>
    </Svg>
  );
};

const EndV: React.FC = () => {
  const t = useSec();
  return (
    <Svg>
      <Chute x={CX} y={CY - 330 + Math.sin(t * 1.5) * 20} s={1} />
      <BigQ t={t} start={0.4} y={CY + 330} size={260} />
    </Svg>
  );
};

export const DbCooperShort = makeLineShort({
  story: DBC_STORY,
  visuals: { hook: HookV, ticket: TicketV, note: NoteV, demand: DemandV, swap: SwapV, jump: JumpV, search: SearchV, money: MoneyV, closed: ClosedV, end: EndV },
  voiceDir: "gizem/dbcooper/en",
  bed: "gizem/bed_clean_soul.m4a",
  Background,
});
