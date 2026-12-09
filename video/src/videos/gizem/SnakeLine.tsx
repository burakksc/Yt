// Short (1080x1920): "Should you suck out snake venom?" — line-art (flat vector) style like KarTanesiShort.
// Narration reuses public/gizem/survival_snake/en/<id>.wav (Kokoro am_michael).
import React from "react";
import { loadFont } from "@remotion/google-fonts/Inter";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  random,
  Sequence,
  Series,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { WordCaptions } from "../../components/WordCaptions";

const { fontFamily } = loadFont("normal", { weights: ["700", "800", "900"], subsets: ["latin"] });

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const W = 1080, H = 1920, CX = W / 2, CY = 980;
const ACCENT = "#ffcc00";
const LINE = "#e8f4ff";
const SNAKE = "#7be0a6";
const RED = "#ff6b5c";
const LEAD = 0.3;

type Tag = "FACT" | "MYTH" | "";
const TAG_COLOR: Record<Exclude<Tag, "">, string> = { FACT: "#7be0a6", MYTH: RED };

type Id = "hook" | "no" | "agencies" | "cut" | "tourniquet" | "ice" | "call" | "calm" | "swell" | "end";
type Scene = { id: Id; title: string; hl?: string; tag: Tag; text: string; vsec: number; sec: number };

const RAW: [Id, string, string, Tag, string, number][] = [
  ["hook", "Suck out the venom?", "venom?", "", "Snake bite? Should you suck out the venom?", 3.33],
  ["no", "A movie myth", "myth", "MYTH", "No. That is a movie myth.", 2.53],
  ["agencies", "Doctors agree", "agree", "FACT", "Health agencies like the CDC and Mayo Clinic agree.", 4.83],
  ["cut", "Don't suck, don't cut", "cut", "FACT", "Do not suck out the venom, and do not cut the bite.", 4.05],
  ["tourniquet", "No tourniquet", "No", "FACT", "Do not use a tourniquet.", 2.45],
  ["ice", "No ice", "No", "FACT", "And do not put ice on it.", 2.45],
  ["call", "Call for help", "help", "FACT", "Instead, call emergency services right away.", 4.08],
  ["calm", "Move away, stay calm", "calm", "FACT", "Move away from the snake, and stay still and calm.", 4.1],
  ["swell", "Before it swells", "swells", "FACT", "Remove rings or tight clothing before swelling starts, and do not drive yourself.", 6.43],
  ["end", "Myth busted", "busted", "", "This is general information, not medical advice. Would you have known?", 5.65],
];
export const SNAKE_STORY: Scene[] = RAW.map(([id, title, hl, tag, text, vsec]) => ({
  id, title, hl, tag, text, vsec, sec: Math.round((vsec + 0.9) * 10) / 10,
}));
export const SNAKE_FPS = 30;
export const SNAKE_FRAMES = Math.round(SNAKE_STORY.reduce((s, x) => s + x.sec, 0) * SNAKE_FPS);

const useSec = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return f / fps;
};
const ramp = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);

// ---------- shared drawing helpers ----------

/** Path that draws itself (p = 0..1). */
const Draw: React.FC<{ d: string; p: number; color?: string; w?: number; fill?: string; glow?: number }> = ({
  d, p, color = LINE, w = 10, fill = "none", glow = 10,
}) => (
  <path
    d={d}
    pathLength={1}
    strokeDasharray={1}
    strokeDashoffset={1 - p}
    stroke={color}
    strokeWidth={w}
    fill={fill}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ filter: `drop-shadow(0 0 ${glow}px ${color}88)` }}
  />
);

/** Red "X" that strikes through an icon. */
const Cross: React.FC<{ x: number; y: number; r: number; p: number }> = ({ x, y, r, p }) => (
  <g>
    <Draw d={`M ${x - r} ${y - r} L ${x + r} ${y + r}`} p={ramp(p, 0, 0.5)} color={RED} w={22} glow={14} />
    <Draw d={`M ${x + r} ${y - r} L ${x - r} ${y + r}`} p={ramp(p, 0.5, 1)} color={RED} w={22} glow={14} />
  </g>
);

const Check: React.FC<{ x: number; y: number; r: number; p: number }> = ({ x, y, r, p }) => (
  <Draw d={`M ${x - r} ${y} L ${x - r * 0.3} ${y + r * 0.7} L ${x + r} ${y - r * 0.8}`} p={p} color={SNAKE} w={22} glow={14} />
);

/** Side-view snake: S-curve body that slithers, head + flicking tongue. */
const Snake: React.FC<{ x: number; y: number; s?: number; p?: number; t: number; flip?: boolean }> = ({
  x, y, s = 1, p = 1, t, flip = false,
}) => {
  const k = 26 * Math.sin(t * 3);
  const d = `M -320 ${60 + k} C -220 ${-90 - k}, -120 ${150 + k}, -20 ${20 - k} S 160 ${-110 + k}, 260 ${-20}`;
  const tongue = Math.sin(t * 14) > 0.2 ? 1 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <Draw d={d} p={p} color={SNAKE} w={34} glow={16} />
      <path d={d} pathLength={1} strokeDasharray="0.02 0.05" strokeDashoffset={-t * 0.02} stroke="#0d2a20" strokeWidth={8}
        fill="none" strokeLinecap="round" opacity={0.55 * p} />
      <g opacity={ramp(p, 0.85, 1)}>
        <ellipse cx={285} cy={-28} rx={46} ry={30} fill={SNAKE} transform="rotate(-18 285 -28)" />
        <circle cx={300} cy={-42} r={6} fill="#0a1424" />
        {tongue ? <path d="M 328 -40 L 372 -52 M 360 -49 L 380 -62 M 360 -49 L 382 -42" stroke={RED} strokeWidth={5} strokeLinecap="round" /> : null}
      </g>
    </g>
  );
};

// ---------- background ----------

const Night: React.FC = () => {
  const t = useSec();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, #08111f 0%, #0b1b22 55%, #0d2420 100%)" }} />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        {new Array(40).fill(0).map((_, i) => (
          <circle key={i} cx={random(`sx${i}`) * W} cy={random(`sy${i}`) * 700} r={1.5 + random(`sr${i}`) * 2}
            fill="#dfe9ff" opacity={0.25 + 0.35 * Math.abs(Math.sin(t * (0.5 + random(`st${i}`)) + i))} />
        ))}
        {/* pine silhouettes */}
        {new Array(9).fill(0).map((_, i) => {
          const x = i * 135 - 20, h = 260 + random(`ph${i}`) * 220, b = 1720;
          return <polygon key={i} points={`${x},${b} ${x + 70},${b - h} ${x + 140},${b}`} fill="#0a1a17" />;
        })}
        <rect x={0} y={1715} width={W} height={H - 1715} fill="#0a1a17" />
        {/* fireflies */}
        {new Array(14).fill(0).map((_, i) => {
          const fx = random(`fx${i}`) * W + 30 * Math.sin(t * 0.7 + i);
          const fy = 1250 + random(`fy${i}`) * 420 + 20 * Math.cos(t * 0.9 + i * 2);
          return <circle key={i} cx={fx} cy={fy} r={4} fill="#ffe27a" opacity={0.3 + 0.5 * Math.abs(Math.sin(t * 1.3 + i))}
            style={{ filter: "drop-shadow(0 0 8px #ffe27a)" }} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

// ---------- scene visuals ----------

const HookV: React.FC = () => {
  const t = useSec();
  const p = ramp(t, 0.1, 1.4);
  const q = spring({ frame: Math.round((t - 1.6) * 30), fps: 30, config: { damping: 9 } });
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <Snake x={CX - 20} y={CY + 60} s={1.15} p={p} t={t} />
      <text x={CX + 330} y={CY - 140} fontSize={220} fontWeight={900} fill={ACCENT} textAnchor="middle"
        transform={`scale(1)`} opacity={q} style={{ filter: "drop-shadow(0 0 20px #ffcc0088)" }}>?</text>
    </svg>
  );
};

const NoV: React.FC = () => {
  const t = useSec();
  // film strip with a "hero" mouth icon, then big red NO stamp
  const film = ramp(t, 0, 0.6);
  const st = spring({ frame: Math.round((t - 0.6) * 30), fps: 30, config: { damping: 8, stiffness: 220 } });
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <g opacity={film}>
        <rect x={190} y={760} width={700} height={430} rx={18} fill="none" stroke={LINE} strokeWidth={8} />
        {new Array(8).fill(0).map((_, i) => (
          <g key={i}>
            <rect x={215 + i * 85} y={775} width={40} height={30} rx={6} fill={LINE} opacity={0.6} />
            <rect x={215 + i * 85} y={1145} width={40} height={30} rx={6} fill={LINE} opacity={0.6} />
          </g>
        ))}
        <Snake x={CX - 20} y={CY - 10} s={0.6} t={t} />
      </g>
      <g transform={`translate(${CX} ${CY}) rotate(-12) scale(${interpolate(st, [0, 1], [2.2, 1])})`} opacity={st}>
        <rect x={-230} y={-110} width={460} height={220} rx={22} fill="rgba(10,20,36,0.55)" stroke={RED} strokeWidth={14} />
        <text x={0} y={62} fontSize={170} fontWeight={900} fill={RED} textAnchor="middle">NO</text>
      </g>
    </svg>
  );
};

const Card: React.FC<{ x: number; y: number; label: string; o: number }> = ({ x, y, label, o }) => (
  <g opacity={o} transform={`translate(${x} ${y + (1 - o) * 40})`}>
    <rect x={-190} y={-150} width={380} height={300} rx={28} fill="rgba(232,244,255,0.06)" stroke={LINE} strokeWidth={6} />
    <path d="M -40 -95 h 80 v 40 h 40 v 80 h -40 v 40 h -80 v -40 h -40 v -80 h 40 z" fill="none" stroke={SNAKE} strokeWidth={8}
      transform="translate(0 -5) scale(0.6)" />
    <text x={0} y={95} fontSize={label.length > 6 ? 40 : 52} fontWeight={900} fill="white" textAnchor="middle">{label}</text>
  </g>
);

const AgenciesV: React.FC = () => {
  const t = useSec();
  const a = ramp(t, 0.4, 1.0), b = ramp(t, 1.4, 2.0), c = ramp(t, 2.6, 3.4);
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <Card x={300} y={CY - 40} label="CDC" o={a} />
      <Card x={780} y={CY - 40} label="MAYO CLINIC" o={b} />
      <Check x={300} y={CY + 230} r={50} p={c} />
      <Check x={780} y={CY + 230} r={50} p={c} />
    </svg>
  );
};

const Mouth: React.FC<{ x: number; y: number; o: number }> = ({ x, y, o }) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <path d="M -120 0 Q 0 -90 120 0 Q 0 110 -120 0 Z" fill="none" stroke={LINE} strokeWidth={10} strokeLinejoin="round" />
    <path d="M -120 0 Q 0 30 120 0" fill="none" stroke={LINE} strokeWidth={8} />
  </g>
);
const Knife: React.FC<{ x: number; y: number; o: number }> = ({ x, y, o }) => (
  <g transform={`translate(${x} ${y}) rotate(-35)`} opacity={o}>
    <path d="M -30 -170 L 30 -170 L 30 30 L -30 30 Z M -30 -170 Q 0 -230 30 -170" fill="none" stroke={LINE} strokeWidth={10} strokeLinejoin="round" />
    <rect x={-40} y={30} width={80} height={130} rx={18} fill="none" stroke={ACCENT} strokeWidth={10} />
  </g>
);

const CutV: React.FC = () => {
  const t = useSec();
  const a = ramp(t, 0.2, 0.7), xa = ramp(t, 1.1, 1.7), b = ramp(t, 1.9, 2.4), xb = ramp(t, 2.8, 3.4);
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <Mouth x={300} y={CY} o={a} />
      <Cross x={300} y={CY} r={150} p={xa} />
      <Knife x={780} y={CY + 20} o={b} />
      <Cross x={780} y={CY} r={150} p={xb} />
    </svg>
  );
};

const Arm: React.FC<{ o: number }> = ({ o }) => (
  <g opacity={o}>
    <path d="M 160 1080 L 760 1080 Q 900 1080 920 960 L 950 870 M 160 900 L 740 900 Q 800 900 830 860 L 880 800"
      fill="none" stroke={LINE} strokeWidth={10} strokeLinecap="round" />
    {/* two bite dots */}
    <circle cx={600} cy={990} r={10} fill={RED} />
    <circle cx={640} cy={990} r={10} fill={RED} />
  </g>
);

const TourniquetV: React.FC = () => {
  const t = useSec();
  const a = ramp(t, 0.1, 0.5), strap = ramp(t, 0.6, 1.1), x = ramp(t, 1.3, 1.9);
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <Arm o={a} />
      <g opacity={strap}>
        <rect x={380} y={870} width={70} height={240} rx={14} fill="none" stroke={ACCENT} strokeWidth={10} />
        <rect x={395} y={850} width={40} height={40} rx={6} fill={ACCENT} />
      </g>
      <Cross x={415} y={990} r={170} p={x} />
    </svg>
  );
};

const IceV: React.FC = () => {
  const t = useSec();
  const a = ramp(t, 0.1, 0.6), x = ramp(t, 1.1, 1.8);
  const cube = (cx: number, cy: number, s: number) =>
    `M ${cx - s} ${cy - s * 0.5} L ${cx} ${cy - s} L ${cx + s} ${cy - s * 0.5} L ${cx + s} ${cy + s * 0.6} L ${cx} ${cy + s * 1.1} L ${cx - s} ${cy + s * 0.6} Z M ${cx - s} ${cy - s * 0.5} L ${cx} ${cy} L ${cx + s} ${cy - s * 0.5} M ${cx} ${cy} L ${cx} ${cy + s * 1.1}`;
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <Draw d={cube(CX - 120, CY - 30, 120)} p={a} color="#bfe3ff" w={10} />
      <Draw d={cube(CX + 130, CY + 30, 100)} p={a} color="#bfe3ff" w={10} />
      <Cross x={CX} y={CY + 10} r={220} p={x} />
    </svg>
  );
};

const CallV: React.FC = () => {
  const t = useSec();
  const a = ramp(t, 0.1, 0.6);
  const ring = Math.sin(t * 30) * 6 * ramp(t, 0.6, 0.8);
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <g opacity={a} transform={`translate(${CX} ${CY}) rotate(${ring})`}>
        <rect x={-130} y={-240} width={260} height={480} rx={40} fill="rgba(232,244,255,0.05)" stroke={LINE} strokeWidth={10} />
        <rect x={-100} y={-190} width={200} height={340} rx={12} fill="none" stroke={LINE} strokeWidth={5} opacity={0.6} />
        <text x={0} y={-20} fontSize={44} fontWeight={900} fill={RED} textAnchor="middle">SOS</text>
        <circle cx={0} cy={60} r={42} fill={SNAKE} />
        <path d="M -18 48 q 6 -16 14 -4 l -6 8 q 6 14 18 20 l 8 -6 q 12 8 -4 14 q -30 -6 -30 -32 z" fill="#0a1424" />
      </g>
      {new Array(3).fill(0).map((_, i) => {
        const k = ((t * 0.9 + i / 3) % 1);
        return (
          <g key={i} opacity={(1 - k) * a}>
            <path d={`M ${CX + 170 + k * 120} ${CY - 120 - k * 60} q ${60 + k * 40} 120 0 ${240 + k * 120}`} fill="none" stroke={ACCENT} strokeWidth={9} strokeLinecap="round" />
            <path d={`M ${CX - 170 - k * 120} ${CY - 120 - k * 60} q ${-60 - k * 40} 120 0 ${240 + k * 120}`} fill="none" stroke={ACCENT} strokeWidth={9} strokeLinecap="round" />
          </g>
        );
      })}
    </svg>
  );
};

const Person: React.FC<{ x: number; y: number; o?: number }> = ({ x, y, o = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={o} stroke={LINE} strokeWidth={12} fill="none" strokeLinecap="round">
    <circle cx={0} cy={-210} r={45} />
    <path d="M 0 -160 L 0 10 M 0 -120 L -70 -40 M 0 -120 L 70 -40 M 0 10 L -55 150 M 0 10 L 55 150" />
  </g>
);

const CalmV: React.FC = () => {
  const t = useSec();
  const a = ramp(t, 0.1, 0.6);
  const walk = interpolate(t, [0.5, 2.2], [560, 800], clamp);
  const pulse = 0.5 + 0.5 * Math.sin(t * 2.2);
  const g = ramp(t, 2.2, 2.8);
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <Snake x={260} y={CY + 200} s={0.55} t={t} p={a} />
      <Person x={walk} y={CY + 90} o={a} />
      <Draw d={`M 470 ${CY + 330} L ${walk - 40} ${CY + 330}`} p={ramp(t, 0.6, 2.2)} color={ACCENT} w={8} />
      <circle cx={800} cy={CY - 120} r={110 + 30 * pulse} fill="none" stroke={SNAKE} strokeWidth={6} opacity={g * (0.7 - 0.4 * pulse)} />
    </svg>
  );
};

const SwellV: React.FC = () => {
  const t = useSec();
  const a = ramp(t, 0.1, 0.6);
  const off = interpolate(t, [1.0, 2.4], [0, -200], clamp);
  const car = ramp(t, 3.4, 3.9), x = ramp(t, 4.4, 5.0);
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <g opacity={a}>
        {/* hand: palm + four fingers, ring on the ring finger slides off */}
        <path d="M 150 1250 L 150 1000 Q 150 960 185 960 L 185 760 Q 185 720 220 720 Q 255 720 255 760 L 255 940 L 255 700 Q 255 660 290 660 Q 325 660 325 700 L 325 940 L 325 720 Q 325 680 360 680 Q 395 680 395 720 L 395 960 L 395 790 Q 395 755 428 755 Q 460 755 460 790 L 460 1100 Q 460 1250 330 1250 Z"
          fill="none" stroke={LINE} strokeWidth={11} strokeLinejoin="round" />
        <ellipse cx={360} cy={900 + off} rx={44} ry={16} fill="none" stroke={ACCENT} strokeWidth={12} />
        <circle cx={360} cy={882 + off} r={11} fill={ACCENT} />
      </g>
      <g opacity={car} transform={`translate(760 ${CY})`}>
        <path d="M -190 40 L -150 -50 Q -140 -80 -100 -80 L 100 -80 Q 140 -80 150 -50 L 190 40 L 190 110 L -190 110 Z" fill="none" stroke={LINE} strokeWidth={10} strokeLinejoin="round" />
        <circle cx={-110} cy={120} r={38} fill="none" stroke={LINE} strokeWidth={10} />
        <circle cx={110} cy={120} r={38} fill="none" stroke={LINE} strokeWidth={10} />
      </g>
      <Cross x={760} y={CY + 20} r={190} p={x} />
    </svg>
  );
};

const EndV: React.FC = () => {
  const t = useSec();
  const rows: [string, boolean][] = [
    ["Suck the venom", false], ["Cut the bite", false], ["Tourniquet", false], ["Ice", false],
    ["Call for help", true], ["Move away, stay calm", true],
  ];
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      {rows.map(([label, ok], i) => {
        const o = ramp(t, 0.2 + i * 0.45, 0.5 + i * 0.45);
        const y = 700 + i * 112;
        return (
          <g key={i} opacity={o} transform={`translate(${(1 - o) * -40} 0)`}>
            {ok ? <Check x={200} y={y} r={30} p={o} /> : <Cross x={200} y={y} r={26} p={o} />}
            <text x={270} y={y + 20} fontSize={58} fontWeight={800} fill={ok ? "white" : "#9fb0c8"}>{label}</text>
          </g>
        );
      })}
    </svg>
  );
};

const VISUAL: Record<Id, React.FC> = {
  hook: HookV, no: NoV, agencies: AgenciesV, cut: CutV, tourniquet: TourniquetV,
  ice: IceV, call: CallV, calm: CalmV, swell: SwellV, end: EndV,
};

// ---------- scene shell ----------

const Title: React.FC<{ scene: Scene }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14 } });
  const words = scene.title.toUpperCase().split(" ");
  const hl = (scene.hl || "").toUpperCase();
  return (
    <div style={{ position: "absolute", top: 290, left: 60, right: 60, textAlign: "center", opacity: s,
      transform: `translateY(${(1 - s) * -30}px)` }}>
      <div style={{ fontSize: 84, fontWeight: 900, color: "white", lineHeight: 1.05, textShadow: "0 4px 24px rgba(0,0,0,0.6)" }}>
        {words.map((w, i) => (
          <span key={i} style={{ color: w === hl ? ACCENT : undefined }}>{w}{i < words.length - 1 ? " " : ""}</span>
        ))}
      </div>
      {scene.tag && (
        <div style={{ display: "inline-block", marginTop: 22, padding: "6px 24px", border: `5px solid ${TAG_COLOR[scene.tag]}`,
          borderRadius: 12, color: TAG_COLOR[scene.tag], fontSize: 40, fontWeight: 900, letterSpacing: 5,
          transform: `rotate(-4deg) scale(${interpolate(spring({ frame: frame - 0.6 * fps, fps, config: { damping: 9, stiffness: 200 } }), [0, 1], [2, 1])})`,
          background: "rgba(10,14,24,0.4)" }}>
          {scene.tag}
        </div>
      )}
    </div>
  );
};

const ScenePage: React.FC<{ scene: Scene }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const frames = scene.sec * fps;
  const V = VISUAL[scene.id];
  const fade = scene.id === "hook" ? 1 : interpolate(frame, [0, 6, frames - 6, frames], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: fade }}>
        <V />
        <Title scene={scene} />
      </AbsoluteFill>
      <Sequence from={Math.round(LEAD * fps)} layout="none">
        <Audio src={staticFile(`gizem/survival_snake/en/${scene.id}.wav`)} />
        <WordCaptions text={scene.text} durationInFrames={Math.round(scene.vsec * fps)} top={1440} highlight={ACCENT} locale="en-US" />
      </Sequence>
    </AbsoluteFill>
  );
};

export const SnakeLineShort: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ fontFamily, backgroundColor: "#08111f" }}>
      <Night />
      <Series>
        {SNAKE_STORY.map((scene) => (
          <Series.Sequence key={scene.id} durationInFrames={Math.round(scene.sec * fps)} premountFor={fps}>
            <ScenePage scene={scene} />
          </Series.Sequence>
        ))}
      </Series>
      <Audio src={staticFile("gizem/bed_relax_beat.m4a")} volume={1} loop />
    </AbsoluteFill>
  );
};
