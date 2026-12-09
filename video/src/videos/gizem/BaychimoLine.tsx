// Short: "SS Baychimo, the ghost ship" — line-art style (LineKit). Narration: public/gizem/baychimo/en/<id>.wav.
import React from "react";
import { AbsoluteFill, interpolate, random } from "remotion";
import {
  ACCENT, buildStory, clamp, CX, CY, DARK, Draw, GREEN, ICE, LINE, makeLineShort, pop, ramp, RawScene, RED, Stars,
  storyFrames, Svg, useSec, W, H, BigQ, Cross, PURPLE,
} from "./LineKit";
import { VSEC } from "./vsec";

const V = VSEC.baychimo;
const RAW: RawScene[] = [
  ["hook", "The ghost ship", "ghost", "", "In 1931, a ship was left behind in Arctic ice. For decades, people kept seeing it drifting alone.", V.hook],
  ["ship", "SS Baychimo", "Baychimo", "FACT", "The Baychimo was a cargo ship trading furs in the Arctic.", V.ship],
  ["ice", "Trapped in ice", "ice", "FACT", "In late 1931, it got trapped in ice near Alaska.", V.ice],
  ["camp", "Waiting out winter", "winter", "FACT", "The crew built a shelter nearby to wait out the winter.", V.camp],
  ["storm", "Then it vanished", "vanished", "FACT", "Then a blizzard hit. When it cleared, the ship was gone.", V.storm],
  ["seen", "Found, then left", "left", "FACT", "Days later, it was spotted miles away. The crew saved what cargo they could, and left it.", V.seen],
  ["decades", "It wouldn't sink", "sink", "MYSTERY", "But the Baychimo didn't sink. It was sighted again and again for years.", V.decades],
  ["last", "Last seen: 1969", "1969", "FACT", "The last reported sighting was in 1969, frozen in pack ice.", V.last],
  ["search", "No wreck found", "No", "FACT", "Searches have never found a wreck.", V.search],
  ["end", "Still out there?", "there?", "", "Is the ghost ship still out there?", V.end],
];
export const BAY_STORY = buildStory(RAW);
export const BAY_FRAMES = storyFrames(BAY_STORY);

const Background: React.FC = () => {
  const t = useSec();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, #050b18 0%, #0c1a2c 55%, #13263a 100%)" }} />
      <Svg>
        <Stars />
        {/* aurora ribbons */}
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M -50 ${420 + i * 60} Q 270 ${300 + i * 50 + 40 * Math.sin(t * 0.4 + i)} 540 ${400 + i * 60} T 1130 ${380 + i * 70}`}
            fill="none" stroke={i === 1 ? PURPLE : GREEN} strokeWidth={26 - i * 6} opacity={0.16 + 0.06 * Math.sin(t * 0.7 + i * 2)}
            style={{ filter: "blur(6px)" }} />
        ))}
        <rect x={0} y={1640} width={W} height={H - 1640} fill="#0b1726" />
        <path d={`M 0 1640 L ${W} 1640`} stroke={ICE} strokeWidth={4} opacity={0.4} />
        {/* snow */}
        {new Array(50).fill(0).map((_, i) => {
          const x = (random(`snx${i}`) * W + Math.sin(t + i) * 20) % W, y = (random(`sny${i}`) * H + t * (40 + random(`sv${i}`) * 50)) % H;
          return <circle key={i} cx={x} cy={y} r={2 + random(`ss${i}`) * 3} fill="white" opacity={0.5} />;
        })}
      </Svg>
    </AbsoluteFill>
  );
};

/** Side-view steamship: hull, deck house, one funnel, two masts. Bow to the right. */
const Ship: React.FC<{ x: number; y: number; s?: number; o?: number; rot?: number; color?: string; ghost?: number }> = ({
  x, y, s = 1, o = 1, rot = 0, color = LINE, ghost = 0,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}
    style={ghost ? { filter: `drop-shadow(0 0 ${12 * ghost}px ${ICE})` } : undefined}>
    <path d="M -300 0 L 320 0 L 260 90 L -260 90 Z" fill={DARK} stroke={color} strokeWidth={9} strokeLinejoin="round" />
    <path d="M -150 0 L -150 -70 L 120 -70 L 120 0" fill={DARK} stroke={color} strokeWidth={8} />
    {new Array(5).fill(0).map((_, i) => <rect key={i} x={-125 + i * 50} y={-50} width={26} height={22} rx={4} fill="none" stroke={color} strokeWidth={5} />)}
    <path d="M -20 -70 L -20 -170 L 40 -170 L 40 -70" fill={DARK} stroke={color} strokeWidth={8} />
    <path d="M -20 -150 L 40 -150" stroke={RED} strokeWidth={10} />
    <path d="M -230 0 L -230 -230 M 230 0 L 230 -230 M -230 -230 L -20 -170 M 230 -230 L 40 -170 M -230 -230 L -300 0 M 230 -230 L 320 0" stroke={color} strokeWidth={5} opacity={0.75} />
    {new Array(6).fill(0).map((_, i) => <circle key={i} cx={-240 + i * 100} cy={45} r={10} fill="none" stroke={color} strokeWidth={4} />)}
  </g>
);

const Floe: React.FC<{ x: number; y: number; w: number; o?: number }> = ({ x, y, w, o = 1 }) => (
  <path d={`M ${x - w / 2} ${y} L ${x - w / 2 + 30} ${y - 26} L ${x + w / 2 - 40} ${y - 30} L ${x + w / 2} ${y} Z`}
    fill="rgba(191,227,255,0.15)" stroke={ICE} strokeWidth={6} strokeLinejoin="round" opacity={o} />
);

const HookV: React.FC = () => {
  const t = useSec();
  const drift = interpolate(t, [0, 9], [-80, 80], clamp);
  const fl = 0.55 + 0.25 * Math.sin(t * 2.3);
  return (
    <Svg>
      <Ship x={CX + drift} y={CY + 40 + Math.sin(t * 1.2) * 8} s={1} rot={Math.sin(t * 0.8) * 2} o={fl} ghost={1} color={ICE} />
      {[180, 520, 860].map((x, i) => <Floe key={i} x={x - drift * 0.4} y={CY + 170 + i * 12} w={240} />)}
    </Svg>
  );
};

const ShipV: React.FC = () => {
  const t = useSec();
  const a = ramp(t, 0.1, 0.8);
  return (
    <Svg>
      <Draw d={`M 0 ${CY + 120} Q 270 ${CY + 100} 540 ${CY + 120} T 1080 ${CY + 120}`} p={1} color={ICE} w={6} glow={0} />
      <Ship x={CX} y={CY + 30} s={1} o={a} />
      {new Array(3).fill(0).map((_, i) => {
        const o = pop(t, 1.4 + i * 0.4, 12);
        return (
          <g key={i} opacity={o} transform={`translate(${280 + i * 260} ${CY - 330}) scale(${o})`}>
            <rect x={-80} y={-55} width={160} height={110} rx={12} fill="#2a2418" stroke="#c9a46a" strokeWidth={8} />
            <text x={0} y={18} fontSize={44} fontWeight={900} fill="#c9a46a" textAnchor="middle">FUR</text>
          </g>
        );
      })}
    </Svg>
  );
};

const IceV: React.FC = () => {
  const t = useSec();
  const close = ramp(t, 0.4, 2.6);
  return (
    <Svg>
      <Ship x={CX} y={CY + 30} s={0.9} />
      <path d={`M ${-40 + close * 260} ${CY + 70} L ${-40 + close * 260} ${CY + 200} L -40 ${CY + 200} L -40 ${CY + 70} Z`} fill="rgba(191,227,255,0.18)" stroke={ICE} strokeWidth={7} />
      <path d={`M ${1120 - close * 260} ${CY + 70} L ${1120 - close * 260} ${CY + 200} L 1120 ${CY + 200} L 1120 ${CY + 70} Z`} fill="rgba(191,227,255,0.18)" stroke={ICE} strokeWidth={7} />
      {new Array(8).fill(0).map((_, i) => (
        <Draw key={i} d={`M ${120 + i * 120} ${CY + 130} l ${30 - (i % 2) * 60} 60 l 30 40`} p={ramp(t, 2.4 + i * 0.08, 2.9 + i * 0.08)} color={ICE} w={5} glow={6} />
      ))}
      <text x={CX} y={CY - 300} fontSize={64} fontWeight={900} fill={ICE} textAnchor="middle" opacity={ramp(t, 1.2, 1.7)}>ALASKA · 1931</text>
    </Svg>
  );
};

const CampV: React.FC = () => {
  const t = useSec();
  const a = ramp(t, 0.2, 0.8);
  const smoke = (k: number) => `M 300 ${CY - 10 - k * 160} q ${20 * Math.sin(t * 2 + k * 5)} -30 0 -60`;
  return (
    <Svg>
      <Ship x={790} y={CY + 30} s={0.55} o={0.8} />
      <g opacity={a}>
        <path d={`M 160 ${CY + 120} L 160 ${CY + 10} L 290 ${CY - 70} L 420 ${CY + 10} L 420 ${CY + 120} Z`} fill={DARK} stroke={LINE} strokeWidth={10} strokeLinejoin="round" />
        <rect x={260} y={CY + 40} width={60} height={80} fill="#ffd77a" opacity={0.6 + 0.2 * Math.sin(t * 3)} />
        <rect x={340} y={CY - 60} width={30} height={60} fill={DARK} stroke={LINE} strokeWidth={7} />
      </g>
      {[0, 0.33, 0.66].map((k, i) => (
        <path key={i} d={smoke(((t * 0.4 + k) % 1))} transform="translate(55 -20)" stroke="#9fb0c8" strokeWidth={8} fill="none"
          strokeLinecap="round" opacity={0.5 * (1 - ((t * 0.4 + k) % 1)) * a} />
      ))}
      <Floe x={CX} y={CY + 140} w={1100} />
    </Svg>
  );
};

const StormV: React.FC = () => {
  const t = useSec();
  const blz = ramp(t, 0.2, 1.0) * (1 - ramp(t, 2.6, 3.4));
  const gone = ramp(t, 2.0, 2.6);
  return (
    <Svg>
      <Ship x={CX} y={CY + 30} s={0.9} o={1 - gone} />
      <Draw d={`M ${CX - 330} ${CY + 130} Q ${CX} ${CY + 100} ${CX + 330} ${CY + 130}`} p={gone} color={ACCENT} w={8} />
      <g opacity={blz}>
        {new Array(60).fill(0).map((_, i) => {
          const y = random(`by${i}`) * H, x = ((random(`bx${i}`) * W + t * 1400) % (W + 200)) - 100;
          return <path key={i} d={`M ${x} ${y} l 120 18`} stroke="white" strokeWidth={4} opacity={0.6} strokeLinecap="round" />;
        })}
      </g>
      <text x={CX} y={CY - 260} fontSize={150} fontWeight={900} fill={ACCENT} textAnchor="middle" opacity={ramp(t, 3.0, 3.4)}>?</text>
    </Svg>
  );
};

const SeenV: React.FC = () => {
  const t = useSec();
  const route = ramp(t, 0.3, 2.4);
  return (
    <Svg>
      <g opacity={ramp(t, 0, 0.4)}>
        <rect x={110} y={CY - 330} width={860} height={620} rx={24} fill="rgba(191,227,255,0.05)" stroke={ICE} strokeWidth={6} />
        <path d={`M 110 ${CY - 60} Q 300 ${CY - 140} 480 ${CY - 70} T 970 ${CY - 120}`} stroke={LINE} strokeWidth={6} fill="none" opacity={0.6} />
      </g>
      <circle cx={260} cy={CY + 120} r={18} fill={RED} />
      <Draw d={`M 260 ${CY + 120} C 420 ${CY + 200}, 620 ${CY - 10}, 800 ${CY + 60}`} p={route} color={ACCENT} w={8} />
      <g transform={`translate(800 ${CY + 60}) scale(0.22)`} opacity={ramp(t, 2.2, 2.6)}>
        <Ship x={0} y={0} />
      </g>
      {new Array(3).fill(0).map((_, i) => {
        const k = ramp(t, 3.0 + i * 0.4, 4.4 + i * 0.4);
        return (
          <g key={i} opacity={k * (1 - ramp(k, 0.8, 1))} transform={`translate(${800 - k * 520} ${CY + 60 - Math.sin(k * Math.PI) * 140})`}>
            <rect x={-40} y={-28} width={80} height={56} rx={8} fill="#2a2418" stroke="#c9a46a" strokeWidth={6} />
          </g>
        );
      })}
    </Svg>
  );
};

const DecadesV: React.FC = () => {
  const t = useSec();
  const years = [1933, 1934, 1935, 1939, 1962];
  return (
    <Svg>
      <Ship x={CX + Math.sin(t * 0.6) * 160} y={CY + 60 + Math.sin(t * 1.3) * 10} s={0.75} o={0.5 + 0.25 * Math.sin(t * 2)} color={ICE} ghost={1} />
      {years.map((y, i) => {
        const o = pop(t, 0.4 + i * 0.5, 12);
        return (
          <text key={y} x={160 + (i % 3) * 380} y={CY - 280 + Math.floor(i / 3) * 110} fontSize={72} fontWeight={900}
            fill={i === years.length - 1 ? ACCENT : LINE} textAnchor="middle" opacity={o}>{y}</text>
        );
      })}
    </Svg>
  );
};

const LastV: React.FC = () => {
  const t = useSec();
  return (
    <Svg>
      {new Array(6).fill(0).map((_, i) => <Floe key={i} x={90 + i * 180} y={CY + 160 + (i % 2) * 20} w={200} />)}
      <Ship x={CX} y={CY + 70} s={0.8} color={ICE} rot={-6} o={ramp(t, 0.2, 0.8)} />
      <g opacity={pop(t, 1.0, 12)}>
        <rect x={CX - 210} y={CY - 340} width={420} height={170} rx={24} fill={DARK} stroke={ACCENT} strokeWidth={10} />
        <text x={CX} y={CY - 225} fontSize={110} fontWeight={900} fill={ACCENT} textAnchor="middle">1969</text>
      </g>
    </Svg>
  );
};

const SearchV: React.FC = () => {
  const t = useSec();
  const sweep = (t * 120) % 360;
  return (
    <Svg>
      <g transform={`translate(${CX} ${CY})`}>
        {[100, 200, 300].map((r) => <circle key={r} r={r} fill="none" stroke={GREEN} strokeWidth={5} opacity={0.5} />)}
        <path d="M -320 0 L 320 0 M 0 -320 L 0 320" stroke={GREEN} strokeWidth={4} opacity={0.4} />
        <path d={`M 0 0 L ${320 * Math.cos((sweep * Math.PI) / 180)} ${320 * Math.sin((sweep * Math.PI) / 180)}`} stroke={GREEN} strokeWidth={10}
          style={{ filter: `drop-shadow(0 0 10px ${GREEN})` }} />
      </g>
      <Cross x={CX} y={CY} r={110} p={ramp(t, 1.6, 2.4)} />
    </Svg>
  );
};

const EndV: React.FC = () => {
  const t = useSec();
  return (
    <Svg>
      <Ship x={CX + Math.sin(t * 0.7) * 60} y={CY + 140} s={0.6} o={0.35 + 0.2 * Math.sin(t * 2.5)} color={ICE} ghost={1} />
      <BigQ t={t} start={0.3} y={CY - 70} size={300} />
    </Svg>
  );
};

export const BaychimoShort = makeLineShort({
  story: BAY_STORY,
  visuals: { hook: HookV, ship: ShipV, ice: IceV, camp: CampV, storm: StormV, seen: SeenV, decades: DecadesV, last: LastV, search: SearchV, end: EndV },
  voiceDir: "gizem/baychimo/en",
  bed: "gizem/bed_cristales.m4a",
  Background,
  bg: "#050b18",
});
