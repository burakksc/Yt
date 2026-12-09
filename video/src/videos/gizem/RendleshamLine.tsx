// Short: "The Rendlesham Forest incident" — line-art style (LineKit). Narration: public/gizem/rendlesham/en/<id>.wav.
import React from "react";
import { AbsoluteFill, interpolate, random } from "remotion";
import {
  ACCENT, buildStory, CX, CY, DARK, Draw, GREEN, LINE, makeLineShort, pop, ramp, RawScene, RED, Stars,
  storyFrames, Svg, useSec, W, H, BigQ, PURPLE,
} from "./LineKit";
import { VSEC } from "./vsec";

const V = VSEC.rendlesham;
const RAW: RawScene[] = [
  ["hook", "Britain's Roswell", "Roswell", "", "In December 1980, airmen near an English air base reported strange lights in a forest. It's called Britain's Roswell.", V.hook],
  ["base", "RAF Woodbridge", "Woodbridge", "FACT", "It happened outside RAF Woodbridge, in Suffolk, England.", V.base],
  ["lights", "Lights in the trees", "Lights", "FACT", "Late at night, guards saw glowing lights in the trees beyond the back gate.", V.lights],
  ["patrol", "A patrol goes in", "patrol", "FACT", "A small patrol went into the forest to look.", V.patrol],
  ["marks", "Marks on the ground", "Marks", "FACT", "Later, marks were reported on the ground, and damaged branches.", V.marks],
  ["halt", "The commander goes in", "commander", "FACT", "A few nights later, deputy base commander Charles Halt went in himself, recording on tape.", V.halt],
  ["memo", "\"Unexplained Lights\"", "", "FACT", "He wrote an official memo, titled Unexplained Lights.", V.memo],
  ["skeptic", "A lighthouse?", "lighthouse?", "THEORY", "Skeptics point to a lighthouse flashing on the coast nearby.", V.skeptic],
  ["open", "Something else?", "else?", "MYSTERY", "But some witnesses still say it was something else.", V.open],
  ["end", "What did they see?", "see?", "", "So what did they really see in Rendlesham Forest?", V.end],
];
export const REN_STORY = buildStory(RAW);
export const REN_FRAMES = storyFrames(REN_STORY);

const Pine: React.FC<{ x: number; b: number; h: number; stroke?: string; o?: number }> = ({ x, b, h, stroke, o = 1 }) => (
  <polygon points={`${x - h * 0.28},${b} ${x},${b - h} ${x + h * 0.28},${b}`} fill={stroke ? "none" : "#0a1415"} stroke={stroke}
    strokeWidth={stroke ? 7 : 0} strokeLinejoin="round" opacity={o} />
);

const Background: React.FC = () => {
  const t = useSec();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, #060a16 0%, #0d1426 55%, #0e1a20 100%)" }} />
      <Svg>
        <Stars />
        {new Array(14).fill(0).map((_, i) => <Pine key={i} x={i * 82} b={1725} h={260 + random(`rp${i}`) * 200} />)}
        <rect x={0} y={1715} width={W} height={H - 1715} fill="#0a1415" />
        {[0, 1].map((i) => (
          <rect key={i} x={((t * 30 + i * 640) % 1600) - 500} y={1480 + i * 110} width={900} height={80} rx={40}
            fill="#c8d0e0" opacity={0.06} style={{ filter: "blur(18px)" }} />
        ))}
      </Svg>
    </AbsoluteFill>
  );
};

/** Glowing orb light that pulses between colors. */
const Orb: React.FC<{ x: number; y: number; r?: number; t: number; o?: number }> = ({ x, y, r = 60, t, o = 1 }) => {
  const k = 0.5 + 0.5 * Math.sin(t * 4);
  const c = k > 0.5 ? ACCENT : RED;
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r={r * 2.4} fill={c} opacity={0.08 + 0.06 * k} style={{ filter: "blur(20px)" }} />
      <circle cx={x} cy={y} r={r * (0.9 + 0.15 * k)} fill="none" stroke={c} strokeWidth={10} style={{ filter: `drop-shadow(0 0 18px ${c})` }} />
      <circle cx={x} cy={y} r={r * 0.35} fill={c} />
    </g>
  );
};

const Person: React.FC<{ x: number; y: number; s?: number; o?: number; color?: string }> = ({ x, y, s = 1, o = 1, color = LINE }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} stroke={color} strokeWidth={10} fill="none" strokeLinecap="round">
    <circle cx={0} cy={-120} r={28} />
    <path d="M 0 -90 L 0 10 M 0 -65 L -40 -20 M 0 -65 L 40 -20 M 0 10 L -32 90 M 0 10 L 32 90" />
  </g>
);

const HookV: React.FC = () => {
  const t = useSec();
  return (
    <Svg>
      {new Array(6).fill(0).map((_, i) => <Pine key={i} x={130 + i * 165} b={CY + 260} h={380 + (i % 2) * 70} stroke={GREEN} />)}
      <Orb x={CX + Math.sin(t * 0.8) * 120} y={CY - 40 + Math.cos(t * 1.1) * 40} r={70} t={t} o={ramp(t, 0.4, 1.4)} />
    </Svg>
  );
};

const BaseV: React.FC = () => {
  const t = useSec();
  return (
    <Svg>
      <g opacity={ramp(t, 0.1, 0.6)}>
        <rect x={140} y={CY + 60} width={800} height={14} rx={7} fill="#5a6580" />
        {new Array(8).fill(0).map((_, i) => <rect key={i} x={170 + i * 100} y={CY + 63} width={50} height={8} fill={ACCENT} opacity={0.8} />)}
        <path d={`M 180 ${CY + 60} L 180 ${CY - 120} L 400 ${CY - 120} L 400 ${CY + 60}`} fill={DARK} stroke={LINE} strokeWidth={9} />
        <path d={`M 180 ${CY - 120} Q 290 ${CY - 220} 400 ${CY - 120}`} fill={DARK} stroke={LINE} strokeWidth={9} />
        <path d={`M 760 ${CY + 60} L 760 ${CY - 260} M 720 ${CY - 260} L 800 ${CY - 260} L 790 ${CY - 200} L 730 ${CY - 200} Z`} fill={DARK} stroke={LINE} strokeWidth={9} />
      </g>
      <g opacity={pop(t, 1.0, 12)}>
        <circle cx={760} cy={CY - 230} r={16} fill={GREEN} opacity={0.5 + 0.5 * Math.sin(t * 5)} />
      </g>
      <text x={CX} y={CY + 230} fontSize={56} fontWeight={900} fill="#9fb0c8" textAnchor="middle" opacity={ramp(t, 1.4, 1.9)}>SUFFOLK, ENGLAND</text>
    </Svg>
  );
};

const LightsV: React.FC = () => {
  const t = useSec();
  return (
    <Svg>
      {/* back gate */}
      <g opacity={ramp(t, 0, 0.5)}>
        <path d={`M 120 ${CY + 260} L 120 ${CY - 60} M 420 ${CY + 260} L 420 ${CY - 60}`} stroke={LINE} strokeWidth={14} />
        {new Array(6).fill(0).map((_, i) => <path key={i} d={`M 120 ${CY - 30 + i * 52} L 420 ${CY - 30 + i * 52}`} stroke={LINE} strokeWidth={5} opacity={0.7} />)}
        <path d={`M 120 ${CY - 60} L 420 ${CY + 260} M 420 ${CY - 60} L 120 ${CY + 260}`} stroke={LINE} strokeWidth={4} opacity={0.4} />
      </g>
      {new Array(4).fill(0).map((_, i) => <Pine key={i} x={560 + i * 140} b={CY + 260} h={330 + (i % 2) * 60} stroke={GREEN} o={0.8} />)}
      <Orb x={760 + Math.sin(t * 1.3) * 60} y={CY - 40} r={46} t={t} o={ramp(t, 1.0, 1.6)} />
      <Orb x={900} y={CY + 60 + Math.cos(t * 1.7) * 30} r={26} t={t + 1} o={ramp(t, 2.0, 2.6)} />
    </Svg>
  );
};

const PatrolV: React.FC = () => {
  const t = useSec();
  const walk = ramp(t, 0.3, 3.2);
  return (
    <Svg>
      {new Array(5).fill(0).map((_, i) => <Pine key={i} x={160 + i * 190} b={CY + 280} h={380} stroke={GREEN} o={0.8} />)}
      {[0, 1, 2].map((i) => {
        const x = 140 + i * 110 + walk * 300;
        return (
          <g key={i}>
            <path d={`M ${x + 40} ${CY + 80} L ${x + 520} ${CY - 120} L ${x + 520} ${CY + 40} Z`} fill="rgba(255,236,160,0.10)" />
            <Person x={x} y={CY + 200} s={0.75} />
            <rect x={x + 30} y={CY + 70} width={26} height={16} rx={4} fill={ACCENT} />
          </g>
        );
      })}
    </Svg>
  );
};

const MarksV: React.FC = () => {
  const t = useSec();
  return (
    <Svg>
      <path d={`M 80 ${CY + 120} Q 540 ${CY + 60} 1000 ${CY + 120} L 1000 ${CY + 300} L 80 ${CY + 300} Z`} fill="#16201a" stroke="#5a6580" strokeWidth={6} />
      {[[360, CY + 160], [720, CY + 160], [540, CY + 240]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx={48} ry={18} fill="none" stroke={ACCENT} strokeWidth={9} opacity={pop(t, 0.6 + i * 0.45, 12)}
          style={{ filter: `drop-shadow(0 0 10px ${ACCENT})` }} />
      ))}
      <Draw d={`M 540 ${CY + 200} L 360 ${CY + 160} L 720 ${CY + 160} Z`} p={ramp(t, 2.2, 3.0)} color={ACCENT} w={4} glow={4} />
      {/* broken branch */}
      <g opacity={ramp(t, 2.8, 3.3)}>
        <path d={`M 900 ${CY - 320} L 900 ${CY + 120}`} stroke={LINE} strokeWidth={16} />
        <path d={`M 900 ${CY - 120} L 1010 ${CY - 200} M 900 ${CY - 40} L 800 ${CY + 10}`} stroke={LINE} strokeWidth={10} strokeLinecap="round" />
        <path d={`M 990 ${CY - 190} L 1030 ${CY - 150}`} stroke={RED} strokeWidth={8} strokeLinecap="round" />
      </g>
    </Svg>
  );
};

const HaltV: React.FC = () => {
  const t = useSec();
  const spin = t * 180;
  return (
    <Svg>
      <g opacity={ramp(t, 0.1, 0.6)} transform={`translate(${CX} ${CY - 20})`}>
        <rect x={-260} y={-170} width={520} height={340} rx={30} fill={DARK} stroke={LINE} strokeWidth={10} />
        <rect x={-190} y={-90} width={380} height={150} rx={20} fill="none" stroke={LINE} strokeWidth={6} />
        {[-95, 95].map((x) => (
          <g key={x} transform={`translate(${x} -15) rotate(${spin})`}>
            <circle r={52} fill="none" stroke={ACCENT} strokeWidth={8} />
            <path d="M -52 0 L 52 0 M 0 -52 L 0 52" stroke={ACCENT} strokeWidth={6} />
          </g>
        ))}
        <circle cx={-200} cy={120} r={16} fill={RED} opacity={0.5 + 0.5 * Math.sin(t * 6)} />
        <text x={-160} y={132} fontSize={40} fontWeight={900} fill={RED}>REC</text>
      </g>
      {new Array(3).fill(0).map((_, i) => {
        const k = (t * 0.8 + i / 3) % 1;
        return <path key={i} d={`M ${CX + 300 + k * 80} ${CY - 120 - k * 30} q ${40 + k * 30} 100 0 ${200 + k * 60}`} fill="none" stroke={PURPLE} strokeWidth={8} opacity={1 - k} />;
      })}
    </Svg>
  );
};

const MemoV: React.FC = () => {
  const t = useSec();
  const st = pop(t, 1.4, 9);
  return (
    <Svg>
      <g opacity={ramp(t, 0, 0.4)} transform={`translate(${CX} ${CY}) rotate(-3)`}>
        <rect x={-260} y={-330} width={520} height={660} rx={10} fill="#f3ecd2" />
        <text x={0} y={-250} fontSize={34} fontWeight={900} fill="#2a2418" textAnchor="middle">SUBJECT:</text>
        <text x={0} y={-190} fontSize={40} fontWeight={900} fill="#2a2418" textAnchor="middle">UNEXPLAINED LIGHTS</text>
        {new Array(8).fill(0).map((_, i) => (
          <rect key={i} x={-200} y={-120 + i * 50} width={i % 3 === 2 ? 260 : 400} height={14} rx={7} fill="#7a7466" opacity={ramp(t, 0.4 + i * 0.1, 0.6 + i * 0.1)} />
        ))}
      </g>
      <g opacity={st} transform={`translate(${CX + 120} ${CY + 230}) rotate(-14) scale(${interpolate(st, [0, 1], [2, 1])})`}>
        <rect x={-150} y={-55} width={300} height={110} rx={14} fill="none" stroke={RED} strokeWidth={10} />
        <text x={0} y={22} fontSize={56} fontWeight={900} fill={RED} textAnchor="middle">OFFICIAL</text>
      </g>
    </Svg>
  );
};

const SkepticV: React.FC = () => {
  const t = useSec();
  const beam = (t * 70) % 360;
  const on = Math.cos((beam * Math.PI) / 180) > 0.85 ? 1 : 0.25;
  return (
    <Svg>
      <path d={`M 0 ${CY + 200} Q 270 ${CY + 180} 540 ${CY + 200} T 1080 ${CY + 200}`} stroke="#bfe3ff" strokeWidth={6} fill="none" opacity={0.6} />
      <g opacity={ramp(t, 0.1, 0.6)}>
        <path d={`M 760 ${CY + 200} L 790 ${CY - 140} L 850 ${CY - 140} L 880 ${CY + 200} Z`} fill={DARK} stroke={LINE} strokeWidth={9} strokeLinejoin="round" />
        {[0, 1, 2].map((i) => <path key={i} d={`M ${775 + i * 4} ${CY + 80 - i * 110} L ${865 - i * 4} ${CY + 80 - i * 110}`} stroke={RED} strokeWidth={14} />)}
        <rect x={780} y={CY - 210} width={80} height={70} fill={DARK} stroke={LINE} strokeWidth={8} />
        <path d={`M 770 ${CY - 210} L 820 ${CY - 260} L 870 ${CY - 210}`} fill={DARK} stroke={LINE} strokeWidth={8} />
        <circle cx={820} cy={CY - 175} r={22} fill={ACCENT} opacity={on} style={{ filter: `drop-shadow(0 0 20px ${ACCENT})` }} />
      </g>
      <g transform={`translate(820 ${CY - 175}) rotate(${beam + 180})`} opacity={0.5 * ramp(t, 0.6, 1.0)}>
        <path d="M 0 0 L 760 -90 L 760 90 Z" fill="rgba(255,204,0,0.14)" />
      </g>
      {new Array(3).fill(0).map((_, i) => <Pine key={i} x={120 + i * 150} b={CY + 210} h={300} stroke={GREEN} o={0.7} />)}
    </Svg>
  );
};

const OpenV: React.FC = () => {
  const t = useSec();
  return (
    <Svg>
      {[0, 1, 2].map((i) => <Person key={i} x={260 + i * 280} y={CY + 230} s={0.85} o={ramp(t, 0.1 + i * 0.2, 0.5 + i * 0.2)} />)}
      <Orb x={CX} y={CY - 210} r={60} t={t} o={ramp(t, 1.0, 1.6)} />
    </Svg>
  );
};

const EndV: React.FC = () => {
  const t = useSec();
  return (
    <Svg>
      {new Array(6).fill(0).map((_, i) => <Pine key={i} x={130 + i * 165} b={CY + 300} h={380 + (i % 2) * 60} stroke={GREEN} o={0.7} />)}
      <Orb x={CX - 250} y={CY - 250} r={30} t={t} o={0.6} />
      <BigQ t={t} start={0.3} y={CY + 60} size={300} />
    </Svg>
  );
};

export const RendleshamShort = makeLineShort({
  story: REN_STORY,
  visuals: { hook: HookV, base: BaseV, lights: LightsV, patrol: PatrolV, marks: MarksV, halt: HaltV, memo: MemoV, skeptic: SkepticV, open: OpenV, end: EndV },
  voiceDir: "gizem/rendlesham/en",
  bed: "gizem/bed_cristales.m4a",
  Background,
  bg: "#060a16",
});
