// Short (1080x1920): "The Circleville Letters" — line-art (flat vector) style like KarTanesiShort.
// Narration: public/gizem/circleville/en/<id>.wav (Kokoro am_michael). Bed: Clean Soul (Kevin MacLeod, CC BY 4.0).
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
const GREEN = "#7be0a6";
const PURPLE = "#b9a2ff";
const RED = "#ff6b5c";
const LEAD = 0.3;

type Tag = "FACT" | "MYSTERY" | "";
const TAG_COLOR: Record<Exclude<Tag, "">, string> = { FACT: "#7be0a6", MYSTERY: "#b9a2ff" };

type Id = "hook" | "letters" | "target" | "crash" | "trap" | "suspect" | "prison" | "kept" | "stopped" | "end";
type Scene = { id: Id; title: string; hl?: string; tag: Tag; text: string; vsec: number; sec: number };

const RAW: [Id, string, string, Tag, string, number][] = [
  ["hook", "Who wrote them?", "wrote", "", "In 1977, an Ohio town started getting anonymous letters. No one knows who wrote them all.", 7.71],
  ["letters", "They knew secrets", "secrets", "FACT", "They seemed to know people's private secrets.", 2.8],
  ["target", "A bus driver", "bus", "FACT", "The main target was a school bus driver, Mary Gillispie.", 3.96],
  ["crash", "A fatal crash", "crash", "FACT", "Her husband Ron went to confront the writer. His truck crashed, and he died.", 4.98],
  ["trap", "A trap on her route", "trap", "FACT", "In 1983, Mary found a box on her bus route. Inside was a gun, rigged to fire.", 7.12],
  ["suspect", "A suspect", "suspect", "FACT", "Police traced it to her brother-in-law, Paul Freshour.", 3.32],
  ["prison", "Convicted", "convicted", "FACT", "He was convicted and sent to prison.", 2.72],
  ["kept", "The letters kept coming", "kept", "MYSTERY", "But the letters kept coming, even while he was in isolation.", 4.12],
  ["stopped", "He said: innocent", "innocent", "FACT", "He said he was innocent until he died in 2012.", 3.9],
  ["end", "Still unsolved", "unsolved", "", "So who really wrote the Circleville letters?", 2.78],
];
export const CIRCLE_STORY: Scene[] = RAW.map(([id, title, hl, tag, text, vsec]) => ({
  id, title, hl, tag, text, vsec, sec: Math.round((vsec + 0.8) * 10) / 10,
}));
export const CIRCLE_FPS = 30;
export const CIRCLE_FRAMES = Math.round(CIRCLE_STORY.reduce((s, x) => s + x.sec, 0) * CIRCLE_FPS);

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

// ---------- background: night sky over a small town ----------

const Night: React.FC = () => {
  const t = useSec();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, #0a0f22 0%, #141a33 55%, #1a1d2e 100%)" }} />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        {new Array(40).fill(0).map((_, i) => (
          <circle key={i} cx={random(`sx${i}`) * W} cy={random(`sy${i}`) * 700} r={1.5 + random(`sr${i}`) * 2}
            fill="#dfe9ff" opacity={0.25 + 0.35 * Math.abs(Math.sin(t * (0.5 + random(`st${i}`)) + i))} />
        ))}
        <circle cx={860} cy={200} r={60} fill="#f3ecd2" opacity={0.85} style={{ filter: "drop-shadow(0 0 30px #f3ecd2aa)" }} />
        {/* small-town houses */}
        {new Array(7).fill(0).map((_, i) => {
          const x = i * 160 - 20, w = 140, h = 120 + random(`hh${i}`) * 80, b = 1720;
          const lit = random(`hl${i}`) > 0.4;
          return (
            <g key={i}>
              <polygon points={`${x},${b - h} ${x + w / 2},${b - h - 70} ${x + w},${b - h} ${x + w},${b} ${x},${b}`} fill="#0e1222" />
              <rect x={x + 45} y={b - h + 30} width={34} height={34} fill={lit ? "#ffd77a" : "#1c2238"}
                opacity={lit ? 0.55 + 0.25 * Math.sin(t * 0.8 + i) : 1} />
            </g>
          );
        })}
        {/* church steeple */}
        <polygon points="560,1560 600,1380 640,1560" fill="#0e1222" />
        <rect x={0} y={1715} width={W} height={H - 1715} fill="#0e1222" />
      </svg>
    </AbsoluteFill>
  );
};

// ---------- drawing helpers ----------

/** Envelope at (x,y), width w. */
const Envelope: React.FC<{ x: number; y: number; w?: number; o?: number; rot?: number; color?: string }> = ({
  x, y, w = 300, o = 1, rot = 0, color = LINE,
}) => {
  const h = w * 0.62;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.04} fill="#141a33" stroke={color} strokeWidth={w * 0.03} />
      <path d={`M ${-w / 2} ${-h / 2} L 0 ${h * 0.12} L ${w / 2} ${-h / 2}`} fill="none" stroke={color} strokeWidth={w * 0.03} strokeLinejoin="round" />
    </g>
  );
};

const Bus: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-300} y={-150} width={600} height={240} rx={30} fill="rgba(255,204,0,0.08)" stroke={ACCENT} strokeWidth={10} />
    {new Array(5).fill(0).map((_, i) => (
      <rect key={i} x={-270 + i * 105} y={-120} width={80} height={80} rx={10} fill="none" stroke={ACCENT} strokeWidth={7} />
    ))}
    <text x={0} y={40} fontSize={46} fontWeight={900} fill={ACCENT} textAnchor="middle" letterSpacing={4}>SCHOOL BUS</text>
    <circle cx={-180} cy={100} r={45} fill="#141a33" stroke={LINE} strokeWidth={10} />
    <circle cx={180} cy={100} r={45} fill="#141a33" stroke={LINE} strokeWidth={10} />
  </g>
);

const Truck: React.FC<{ x: number; y: number; rot?: number; o?: number }> = ({ x, y, rot = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o}>
    <path d="M -200 60 L -200 -70 L 40 -70 L 40 60 Z M 40 60 L 40 -40 L 130 -40 L 190 10 L 190 60 Z" fill="#141a33" stroke={LINE} strokeWidth={10} strokeLinejoin="round" />
    <path d="M 60 -25 L 120 -25 L 160 10 L 60 10 Z" fill="none" stroke={LINE} strokeWidth={6} />
    <circle cx={-130} cy={70} r={36} fill="#141a33" stroke={LINE} strokeWidth={10} />
    <circle cx={120} cy={70} r={36} fill="#141a33" stroke={LINE} strokeWidth={10} />
  </g>
);

// ---------- scene visuals ----------

const HookV: React.FC = () => {
  const t = useSec();
  const e = spring({ frame: Math.round(t * 30), fps: 30, config: { damping: 12 } });
  const q = spring({ frame: Math.round((t - 1.2) * 30), fps: 30, config: { damping: 9 } });
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <Envelope x={CX} y={CY + (1 - e) * 300} w={520} o={e} rot={-4 + Math.sin(t * 1.5) * 2} />
      <text x={CX} y={CY + 80} fontSize={240} fontWeight={900} fill={ACCENT} textAnchor="middle" opacity={q}
        transform={`translate(${CX} ${CY}) scale(${0.6 + 0.4 * q}) translate(${-CX} ${-CY})`}
        style={{ filter: "drop-shadow(0 0 20px #ffcc0088)" }}>?</text>
    </svg>
  );
};

const LettersV: React.FC = () => {
  const t = useSec();
  const eye = ramp(t, 1.0, 1.6);
  const blink = Math.abs(Math.sin(t * 1.4)) > 0.05 ? 1 : 0.1;
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      {new Array(6).fill(0).map((_, i) => {
        const o = ramp(t, i * 0.25, i * 0.25 + 0.4);
        const x = 200 + (i % 3) * 340 + 20 * Math.sin(t + i), y = 820 + Math.floor(i / 3) * 330 + 15 * Math.cos(t * 1.2 + i);
        return <Envelope key={i} x={x} y={y} w={230} o={o * (1 - eye * 0.5)} rot={(random(`r${i}`) - 0.5) * 30} />;
      })}
      <g opacity={eye} transform={`translate(${CX} ${CY}) scale(1 ${blink})`}>
        <path d="M -230 0 Q 0 -170 230 0 Q 0 170 -230 0 Z" fill="#0a0f22" stroke={PURPLE} strokeWidth={12} />
        <circle cx={0} cy={0} r={70} fill="none" stroke={PURPLE} strokeWidth={12} />
        <circle cx={0} cy={0} r={28} fill={PURPLE} />
      </g>
    </svg>
  );
};

const TargetV: React.FC = () => {
  const t = useSec();
  const x = interpolate(t, [0, 2.5], [-350, CX], { ...clamp, easing: (k) => 1 - Math.pow(1 - k, 3) });
  const env = ramp(t, 2.4, 3.0);
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <Draw d={`M 0 ${CY + 200} L ${W} ${CY + 200}`} p={1} color="#5a6580" w={6} glow={0} />
      <Bus x={x} y={CY + 40} s={0.9} />
      <Envelope x={CX + 220} y={CY - 230} w={170} o={env} rot={10} color={RED} />
    </svg>
  );
};

const CrashV: React.FC = () => {
  const t = useSec();
  const drive = interpolate(t, [0.3, 2.6], [-260, 600], { ...clamp, easing: (k) => k * k });
  const hit = ramp(t, 2.6, 2.9);
  const rot = 18 * hit;
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <Draw d={`M 0 ${CY + 190} L ${W} ${CY + 190}`} p={1} color="#5a6580" w={6} glow={0} />
      {/* tree */}
      <g>
        <rect x={830} y={CY - 60} width={50} height={250} fill="none" stroke={LINE} strokeWidth={10} />
        <circle cx={855} cy={CY - 150} r={130} fill="none" stroke={GREEN} strokeWidth={10} />
      </g>
      <Truck x={drive} y={CY + 80} rot={rot} />
      {/* impact star */}
      <g opacity={hit * (1 - ramp(t, 3.6, 4.4))} transform={`translate(800 ${CY + 40}) scale(${0.6 + hit * 0.6})`}>
        <path d="M 0 -90 L 22 -28 L 85 -28 L 34 10 L 52 75 L 0 36 L -52 75 L -34 10 L -85 -28 L -22 -28 Z"
          fill="none" stroke={RED} strokeWidth={10} strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 14px ${RED})` }} />
      </g>
      <text x={300} y={CY + 400} fontSize={56} fontWeight={800} fill="#9fb0c8" textAnchor="middle" opacity={ramp(t, 3.4, 4.0)}>
        ruled an accident
      </text>
    </svg>
  );
};

const TrapV: React.FC = () => {
  const t = useSec();
  const post = ramp(t, 0.2, 0.8), box = ramp(t, 1.0, 1.6), warn = ramp(t, 3.0, 3.6);
  const pulse = 0.5 + 0.5 * Math.sin(t * 6);
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <Draw d={`M 0 ${CY + 260} L ${W} ${CY + 260}`} p={1} color="#5a6580" w={6} glow={0} />
      {/* road sign on a post */}
      <Draw d={`M ${CX} ${CY + 260} L ${CX} ${CY - 260}`} p={post} w={12} />
      <g opacity={post}>
        <rect x={CX - 170} y={CY - 380} width={340} height={140} rx={16} fill="#141a33" stroke={LINE} strokeWidth={10} />
        <text x={CX} y={CY - 290} fontSize={56} fontWeight={900} fill={LINE} textAnchor="middle">ROUTE</text>
      </g>
      {/* box tied to the post */}
      <g opacity={box}>
        <rect x={CX - 120} y={CY - 60} width={240} height={180} rx={10} fill="#141a33" stroke={ACCENT} strokeWidth={10} />
        <path d={`M ${CX - 120} ${CY - 10} L ${CX + 120} ${CY - 10}`} stroke={ACCENT} strokeWidth={6} />
        <path d={`M ${CX - 140} ${CY + 30} L ${CX + 140} ${CY + 30}`} stroke="#c9a46a" strokeWidth={10} strokeLinecap="round" />
      </g>
      <g opacity={warn} transform={`translate(${CX + 260} ${CY - 20}) scale(${1 + 0.06 * pulse})`}>
        <path d="M 0 -95 L 95 75 L -95 75 Z" fill="none" stroke={RED} strokeWidth={12} strokeLinejoin="round"
          style={{ filter: `drop-shadow(0 0 ${8 + 10 * pulse}px ${RED})` }} />
        <text x={0} y={55} fontSize={110} fontWeight={900} fill={RED} textAnchor="middle">!</text>
      </g>
    </svg>
  );
};

const SuspectV: React.FC = () => {
  const t = useSec();
  const card = ramp(t, 0.2, 0.7);
  const mx = interpolate(t, [0.6, 2.6], [CX - 180, CX + 60], clamp);
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <g opacity={card}>
        <rect x={CX - 280} y={CY - 200} width={560} height={360} rx={24} fill="#141a33" stroke={LINE} strokeWidth={10} />
        <circle cx={CX - 140} cy={CY - 50} r={60} fill="none" stroke={LINE} strokeWidth={9} />
        <path d={`M ${CX - 220} ${CY + 90} Q ${CX - 140} ${CY - 10} ${CX - 60} ${CY + 90}`} fill="none" stroke={LINE} strokeWidth={9} />
        <rect x={CX - 20} y={CY - 100} width={220} height={22} rx={11} fill="#5a6580" />
        <rect x={CX - 20} y={CY - 40} width={170} height={22} rx={11} fill="#5a6580" />
        <rect x={CX - 20} y={CY + 20} width={200} height={22} rx={11} fill="#5a6580" />
        <text x={CX} y={CY + 250} fontSize={50} fontWeight={900} fill={ACCENT} textAnchor="middle" letterSpacing={3}>SUSPECT</text>
      </g>
      <g opacity={card} transform={`translate(${mx} ${CY - 30})`}>
        <circle cx={0} cy={0} r={110} fill="rgba(255,204,0,0.06)" stroke={ACCENT} strokeWidth={12} />
        <path d="M 78 78 L 170 170" stroke={ACCENT} strokeWidth={22} strokeLinecap="round" />
      </g>
    </svg>
  );
};

const PrisonV: React.FC = () => {
  const t = useSec();
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <rect x={CX - 330} y={CY - 330} width={660} height={620} rx={20} fill="#0e1222" stroke={LINE} strokeWidth={10}
        opacity={ramp(t, 0, 0.4)} />
      {new Array(7).fill(0).map((_, i) => {
        const x = CX - 270 + i * 90;
        return <Draw key={i} d={`M ${x} ${CY - 330} L ${x} ${CY + 290}`} p={ramp(t, 0.2 + i * 0.12, 0.6 + i * 0.12)} w={16} glow={6} />;
      })}
      <Draw d={`M ${CX - 330} ${CY - 20} L ${CX + 330} ${CY - 20}`} p={ramp(t, 1.2, 1.7)} w={14} glow={6} />
    </svg>
  );
};

const KeptV: React.FC = () => {
  const t = useSec();
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      {/* small barred window (isolation) */}
      <g opacity={ramp(t, 0, 0.4)}>
        <rect x={130} y={CY - 200} width={300} height={300} rx={14} fill="#0e1222" stroke={LINE} strokeWidth={9} />
        {new Array(4).fill(0).map((_, i) => (
          <path key={i} d={`M ${180 + i * 66} ${CY - 200} L ${180 + i * 66} ${CY + 100}`} stroke={LINE} strokeWidth={10} />
        ))}
      </g>
      {/* mailbox */}
      <g opacity={ramp(t, 0.2, 0.6)}>
        <path d={`M 700 ${CY + 20} L 700 ${CY - 120} Q 700 ${CY - 220} 800 ${CY - 220} L 900 ${CY - 220} Q 1000 ${CY - 220} 1000 ${CY - 120} L 1000 ${CY + 20} Z`}
          fill="#141a33" stroke={LINE} strokeWidth={10} />
        <path d={`M 850 ${CY + 20} L 850 ${CY + 300}`} stroke={LINE} strokeWidth={14} />
        <path d={`M 1000 ${CY - 140} L 1040 ${CY - 140} L 1040 ${CY - 200} L 1070 ${CY - 200}`} fill="none" stroke={RED} strokeWidth={10} />
      </g>
      {/* letters keep arriving despite the bars */}
      {new Array(4).fill(0).map((_, i) => {
        const k = ((t - 0.6) * 0.55 - i * 0.25);
        if (k < 0 || k > 1) return null;
        const x = interpolate(k, [0, 1], [300, 850]), y = CY - 280 - Math.sin(k * Math.PI) * 220;
        return <Envelope key={i} x={x} y={y} w={140} o={1 - ramp(k, 0.85, 1)} rot={k * 40 - 20} color={PURPLE} />;
      })}
    </svg>
  );
};

const StoppedV: React.FC = () => {
  const t = useSec();
  const a = ramp(t, 0.1, 0.5);
  const yr = Math.round(interpolate(t, [0.4, 2.6], [1994, 2012], clamp));
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <g opacity={a}>
        <rect x={CX - 230} y={CY - 260} width={460} height={440} rx={28} fill="#141a33" stroke={LINE} strokeWidth={10} />
        <rect x={CX - 230} y={CY - 260} width={460} height={110} rx={28} fill={RED} opacity={0.85} />
        <circle cx={CX - 120} cy={CY - 270} r={16} fill={LINE} />
        <circle cx={CX + 120} cy={CY - 270} r={16} fill={LINE} />
        <text x={CX} y={CY + 80} fontSize={160} fontWeight={900} fill="white" textAnchor="middle">{yr}</text>
      </g>
    </svg>
  );
};

const EndV: React.FC = () => {
  const t = useSec();
  const q = spring({ frame: Math.round((t - 0.3) * 30), fps: 30, config: { damping: 9 } });
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      {new Array(5).fill(0).map((_, i) => (
        <Envelope key={i} x={CX + Math.cos(t * 0.6 + (i * 2 * Math.PI) / 5) * 330} y={CY + Math.sin(t * 0.6 + (i * 2 * Math.PI) / 5) * 330}
          w={150} o={ramp(t, 0.1, 0.6)} rot={i * 15 - 30} />
      ))}
      <text x={CX} y={CY + 110} fontSize={320} fontWeight={900} fill={ACCENT} textAnchor="middle" opacity={q}
        style={{ filter: "drop-shadow(0 0 24px #ffcc0088)" }}>?</text>
    </svg>
  );
};

const VISUAL: Record<Id, React.FC> = {
  hook: HookV, letters: LettersV, target: TargetV, crash: CrashV, trap: TrapV,
  suspect: SuspectV, prison: PrisonV, kept: KeptV, stopped: StoppedV, end: EndV,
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
        <Audio src={staticFile(`gizem/circleville/en/${scene.id}.wav`)} />
        <WordCaptions text={scene.text} durationInFrames={Math.round(scene.vsec * fps)} top={1440} highlight={ACCENT} locale="en-US" />
      </Sequence>
    </AbsoluteFill>
  );
};

export const CircleLineShort: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ fontFamily, backgroundColor: "#08111f" }}>
      <Night />
      <Series>
        {CIRCLE_STORY.map((scene) => (
          <Series.Sequence key={scene.id} durationInFrames={Math.round(scene.sec * fps)} premountFor={fps}>
            <ScenePage scene={scene} />
          </Series.Sequence>
        ))}
      </Series>
      <Audio src={staticFile("gizem/bed_clean_soul.m4a")} volume={1} loop />
    </AbsoluteFill>
  );
};
