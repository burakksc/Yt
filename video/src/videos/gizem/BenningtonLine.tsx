// Short: "The Bennington Triangle" — line-art style (LineKit). Narration: public/gizem/bennington/en/<id>.wav.
import React from "react";
import { AbsoluteFill, interpolate, random } from "remotion";
import {
  ACCENT, buildStory, CX, CY, Draw, GREEN, LINE, makeLineShort, pop, ramp, RawScene, Stars,
  storyFrames, Svg, useSec, W, H, BigQ, PURPLE,
} from "./LineKit";
import { VSEC } from "./vsec";

const V = VSEC.bennington;
const RAW: RawScene[] = [
  ["hook", "They walked in and vanished", "vanished", "", "In the 1940s, people started vanishing in the woods of Vermont. Most were never found.", V.hook],
  ["place", "Glastenbury Mountain", "Glastenbury", "FACT", "It happened around Glastenbury Mountain, near Bennington.", V.place],
  ["rivers", "1945: a hunting guide", "1945:", "FACT", "In 1945, a seventy-four-year-old hunting guide, Middie Rivers, disappeared on a hunting trip.", V.rivers],
  ["search", "Almost nothing found", "nothing", "FACT", "Searchers found almost nothing.", V.search],
  ["paula", "1946: a student's hike", "1946:", "FACT", "In 1946, Paula Welden, an eighteen-year-old student, went for a hike nearby.", V.paula],
  ["gone", "Never seen again", "Never", "FACT", "She was never seen again, despite a huge search.", V.gone],
  ["more", "More disappearances", "More", "FACT", "Over the next few years, more people vanished in the same area.", V.more],
  ["name", "The Bennington Triangle", "Triangle", "FACT", "Writer Joseph Citro later called it the Bennington Triangle.", V.name],
  ["theories", "Wilderness or more?", "more?", "THEORY", "Some say it is just rugged, dangerous wilderness. Others aren't so sure.", V.theories],
  ["end", "Still unsolved", "unsolved", "", "What do you think happened in those woods?", V.end],
];
export const BEN_STORY = buildStory(RAW);
export const BEN_FRAMES = storyFrames(BEN_STORY);

const Pine: React.FC<{ x: number; b: number; h: number; fill?: string; stroke?: string; o?: number }> = ({ x, b, h, fill = "#0a1712", stroke, o = 1 }) => (
  <g opacity={o}>
    <polygon points={`${x - h * 0.28},${b} ${x},${b - h} ${x + h * 0.28},${b}`} fill={fill} stroke={stroke} strokeWidth={stroke ? 7 : 0} strokeLinejoin="round" />
  </g>
);

const Background: React.FC = () => {
  const t = useSec();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, #070d14 0%, #0d1a1c 55%, #0f201a 100%)" }} />
      <Svg>
        <Stars n={30} maxY={600} />
        <path d="M 0 1300 L 260 1050 L 470 1180 L 700 900 L 900 1120 L 1080 1000 L 1080 1720 L 0 1720 Z" fill="#0b1615" />
        {new Array(14).fill(0).map((_, i) => <Pine key={i} x={i * 82} b={1725} h={240 + random(`bp${i}`) * 200} />)}
        <rect x={0} y={1715} width={W} height={H - 1715} fill="#0a1712" />
        {/* drifting fog */}
        {[0, 1].map((i) => (
          <rect key={i} x={((t * 25 + i * 600) % 1600) - 500} y={1450 + i * 120} width={900} height={90} rx={45}
            fill="#c8d6d0" opacity={0.06} style={{ filter: "blur(18px)" }} />
        ))}
      </Svg>
    </AbsoluteFill>
  );
};

const Person: React.FC<{ x: number; y: number; s?: number; o?: number; color?: string }> = ({ x, y, s = 1, o = 1, color = LINE }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} stroke={color} strokeWidth={10} fill="none" strokeLinecap="round">
    <circle cx={0} cy={-120} r={28} />
    <path d="M 0 -90 L 0 10 M 0 -65 L -40 -20 M 0 -65 L 40 -20 M 0 10 L -32 90 M 0 10 L 32 90" />
  </g>
);

const Trail: React.FC<{ p: number; color?: string }> = ({ p, color = ACCENT }) => (
  <Draw d={`M 120 ${CY + 330} C 320 ${CY + 260}, 300 ${CY + 60}, 520 ${CY + 20} S 820 ${CY - 140}, 900 ${CY - 220}`} p={p} color={color} w={8} />
);

const HookV: React.FC = () => {
  const t = useSec();
  const walk = ramp(t, 0.3, 4.5);
  const fade = 1 - ramp(t, 3.6, 4.6);
  return (
    <Svg>
      {new Array(6).fill(0).map((_, i) => <Pine key={i} x={130 + i * 165} b={CY + 230} h={360 + (i % 2) * 80} fill="none" stroke={GREEN} />)}
      <Trail p={1} color="#5a6580" />
      <Person x={interpolate(walk, [0, 1], [180, 620])} y={CY + 230 - walk * 220} s={0.8 - walk * 0.3} o={fade} />
      <g opacity={ramp(t, 4.6, 5.2)}><BigQ t={t} start={4.6} x={620} y={CY + 60} size={200} /></g>
    </Svg>
  );
};

const PlaceV: React.FC = () => {
  const t = useSec();
  return (
    <Svg>
      <Draw d={`M 80 ${CY + 250} L 380 ${CY - 120} L 520 ${CY + 20} L 700 ${CY - 260} L 1000 ${CY + 250}`} p={ramp(t, 0.1, 1.6)} color={LINE} w={10} />
      <g opacity={pop(t, 1.8, 12)}>
        <path d={`M 700 ${CY - 260} L 700 ${CY - 380} L 790 ${CY - 350} L 700 ${CY - 320}`} fill={ACCENT} stroke={ACCENT} strokeWidth={6} strokeLinejoin="round" />
      </g>
      <text x={CX} y={CY + 380} fontSize={56} fontWeight={900} fill="#9fb0c8" textAnchor="middle" opacity={ramp(t, 2.2, 2.7)}>VERMONT, USA</text>
    </Svg>
  );
};

const RiversV: React.FC = () => {
  const t = useSec();
  const fade = 1 - ramp(t, 4.0, 5.2);
  return (
    <Svg>
      {new Array(5).fill(0).map((_, i) => <Pine key={i} x={150 + i * 200} b={CY + 260} h={380} fill="none" stroke={GREEN} o={0.8} />)}
      <g opacity={fade}>
        <Person x={CX} y={CY + 170} s={1.1} />
        {/* hunter's cap */}
        <path d={`M ${CX - 40} ${CY + 20} Q ${CX} ${CY - 20} ${CX + 40} ${CY + 20} L ${CX + 70} ${CY + 24}`} fill="none" stroke={ACCENT} strokeWidth={10} strokeLinecap="round" />
      </g>
      <text x={CX} y={CY - 300} fontSize={70} fontWeight={900} fill={LINE} textAnchor="middle" opacity={pop(t, 0.6, 12)}>AGE 74</text>
    </Svg>
  );
};

const SearchV: React.FC = () => {
  const t = useSec();
  return (
    <Svg>
      {new Array(5).fill(0).map((_, i) => {
        const a = -60 + i * 30 + 20 * Math.sin(t * 1.2 + i);
        return (
          <g key={i} transform={`translate(${140 + i * 200} ${CY + 300}) rotate(${a})`} opacity={0.5}>
            <path d="M 0 0 L -60 -520 L 60 -520 Z" fill="rgba(255,236,160,0.12)" />
          </g>
        );
      })}
      {new Array(5).fill(0).map((_, i) => <Person key={i} x={140 + i * 200} y={CY + 300} s={0.55} />)}
      <g opacity={pop(t, 1.2, 12)} transform={`translate(${CX} ${CY - 180}) rotate(-8)`}>
        <rect x={-90} y={-70} width={180} height={140} rx={8} fill="none" stroke={LINE} strokeWidth={6} />
        <path d="M -90 -70 L 90 70" stroke={LINE} strokeWidth={4} opacity={0.5} />
      </g>
    </Svg>
  );
};

const PaulaV: React.FC = () => {
  const t = useSec();
  const walk = ramp(t, 0.6, 5.0);
  return (
    <Svg>
      <Trail p={ramp(t, 0, 1.2)} color={ACCENT} />
      {new Array(4).fill(0).map((_, i) => <Pine key={i} x={260 + i * 220} b={CY - 120 + i * 80} h={300} fill="none" stroke={GREEN} o={0.8} />)}
      <g opacity={1 - ramp(t, 4.6, 5.4)}>
        <Person x={interpolate(walk, [0, 1], [160, 860])} y={CY + 330 - walk * 520} s={0.85 - walk * 0.4} color={PURPLE} />
      </g>
      <text x={260} y={CY - 160} fontSize={70} fontWeight={900} fill={LINE} textAnchor="middle" opacity={pop(t, 0.4, 12)}>AGE 18</text>
    </Svg>
  );
};

const GoneV: React.FC = () => {
  const t = useSec();
  return (
    <Svg>
      <g opacity={ramp(t, 0, 0.4)}>
        <rect x={CX - 260} y={CY - 340} width={520} height={680} rx={14} fill="#f3ecd2" />
        <text x={CX} y={CY - 240} fontSize={92} fontWeight={900} fill="#2a2418" textAnchor="middle">MISSING</text>
        <rect x={CX - 150} y={CY - 180} width={300} height={300} fill="none" stroke="#2a2418" strokeWidth={8} />
        <circle cx={CX} cy={CY - 70} r={60} fill="none" stroke="#2a2418" strokeWidth={8} />
        <path d={`M ${CX - 110} ${CY + 120} Q ${CX} ${CY - 10} ${CX + 110} ${CY + 120}`} fill="none" stroke="#2a2418" strokeWidth={8} />
        <text x={CX} y={CY + 210} fontSize={50} fontWeight={900} fill="#2a2418" textAnchor="middle">DEC 1, 1946</text>
        <rect x={CX - 180} y={CY + 250} width={360} height={18} rx={9} fill="#7a7466" />
      </g>
      <g opacity={ramp(t, 1.5, 2.2)}>
        <path d={`M ${CX - 260} ${CY + 340} L ${CX + 260} ${CY + 340} L ${CX + 260} ${CY + 290} Q ${CX} ${CY + 360} ${CX - 260} ${CY + 290} Z`} fill="#0a1712" opacity={0.4} />
      </g>
    </Svg>
  );
};

const MoreV: React.FC = () => {
  const t = useSec();
  return (
    <Svg>
      {new Array(6).fill(0).map((_, i) => {
        const x = 200 + (i % 3) * 340, y = CY - 140 + Math.floor(i / 3) * 360;
        const on = ramp(t, 0.3 + i * 0.4, 0.6 + i * 0.4);
        const off = ramp(t, 1.0 + i * 0.4, 1.6 + i * 0.4);
        return (
          <g key={i}>
            <Person x={x} y={y + 90} s={0.8} o={on * (1 - off)} />
            <circle cx={x} cy={y} r={20} fill={ACCENT} opacity={off} />
          </g>
        );
      })}
    </Svg>
  );
};

const NameV: React.FC = () => {
  const t = useSec();
  const p = ramp(t, 0.3, 2.0);
  return (
    <Svg>
      <Draw d={`M ${CX} ${CY - 330} L ${CX + 340} ${CY + 260} L ${CX - 340} ${CY + 260} Z`} p={p} color={ACCENT} w={14} glow={16} />
      {new Array(3).fill(0).map((_, i) => <Pine key={i} x={CX - 160 + i * 160} b={CY + 220} h={260 - (i % 2) * 60} fill="none" stroke={GREEN} o={ramp(t, 1.6, 2.2)} />)}
      {[[CX - 120, CY + 20], [CX + 90, CY - 60], [CX + 30, CY + 150]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={16} fill={ACCENT} opacity={pop(t, 2.2 + i * 0.25, 12)} />
      ))}
    </Svg>
  );
};

const TheoriesV: React.FC = () => {
  const t = useSec();
  const a = ramp(t, 0.2, 0.7), b = ramp(t, 2.8, 3.3);
  return (
    <Svg>
      <g opacity={a}>
        <Draw d={`M 120 ${CY + 120} L 260 ${CY - 120} L 360 ${CY + 20} L 470 ${CY - 200} L 520 ${CY + 120}`} p={a} color={LINE} w={10} />
        <path d={`M 140 ${CY + 200} q 40 -30 80 0 t 80 0 t 80 0 t 80 0`} stroke="#bfe3ff" strokeWidth={8} fill="none" />
        <text x={320} y={CY + 320} fontSize={48} fontWeight={900} fill={LINE} textAnchor="middle">WILDERNESS</text>
      </g>
      <g opacity={b}>
        <BigQ t={t} start={2.8} x={800} y={CY + 120} size={300} />
        <text x={800} y={CY + 320} fontSize={48} fontWeight={900} fill={ACCENT} textAnchor="middle">SOMETHING ELSE?</text>
      </g>
    </Svg>
  );
};

const EndV: React.FC = () => {
  const t = useSec();
  return (
    <Svg>
      {new Array(6).fill(0).map((_, i) => <Pine key={i} x={130 + i * 165} b={CY + 300} h={380 + (i % 2) * 60} fill="none" stroke={GREEN} o={0.7} />)}
      <BigQ t={t} start={0.3} y={CY + 60} size={300} />
    </Svg>
  );
};

export const BenningtonShort = makeLineShort({
  story: BEN_STORY,
  visuals: { hook: HookV, place: PlaceV, rivers: RiversV, search: SearchV, paula: PaulaV, gone: GoneV, more: MoreV, name: NameV, theories: TheoriesV, end: EndV },
  voiceDir: "gizem/bennington/en",
  bed: "gizem/bed_clean_soul.m4a",
  Background,
  bg: "#070d14",
});
