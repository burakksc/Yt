// Shared kit for line-art (flat vector) Shorts: helpers, title, scene shell and a story -> component factory.
import React from "react";
import { loadFont } from "@remotion/google-fonts/Inter";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill, interpolate, random, Sequence, Series, spring, staticFile, useCurrentFrame, useVideoConfig,
} from "remotion";
import { WordCaptions } from "../../components/WordCaptions";

export const { fontFamily } = loadFont("normal", { weights: ["700", "800", "900"], subsets: ["latin"] });

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const W = 1080, H = 1920, CX = W / 2, CY = 980;
export const ACCENT = "#ffcc00";
export const LINE = "#e8f4ff";
export const GREEN = "#7be0a6";
export const RED = "#ff6b5c";
export const PURPLE = "#b9a2ff";
export const ICE = "#bfe3ff";
export const DARK = "#141a33";
export const FPS = 30;
const LEAD = 0.3;

export type Tag = "FACT" | "MYTH" | "MYSTERY" | "THEORY" | "";
const TAG_COLOR: Record<Exclude<Tag, "">, string> = { FACT: GREEN, MYTH: RED, MYSTERY: PURPLE, THEORY: ACCENT };

export type LineScene = { id: string; title: string; hl?: string; tag: Tag; text: string; vsec: number; sec: number };
export type RawScene = [string, string, string, Tag, string, number];

export const buildStory = (raw: RawScene[]): LineScene[] =>
  raw.map(([id, title, hl, tag, text, vsec]) => ({ id, title, hl, tag, text, vsec, sec: Math.round((vsec + 0.8) * 10) / 10 }));
export const storyFrames = (s: LineScene[]) => Math.round(s.reduce((a, x) => a + x.sec, 0) * FPS);

export const useSec = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return f / fps;
};
export const ramp = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);
export const pop = (t: number, start: number, damping = 10) =>
  spring({ frame: Math.round((t - start) * FPS), fps: FPS, config: { damping } });

/** Path that draws itself (p = 0..1). */
export const Draw: React.FC<{ d: string; p: number; color?: string; w?: number; fill?: string; glow?: number }> = ({
  d, p, color = LINE, w = 10, fill = "none", glow = 10,
}) => (
  <path d={d} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} stroke={color} strokeWidth={w} fill={fill}
    strokeLinecap="round" strokeLinejoin="round" style={glow ? { filter: `drop-shadow(0 0 ${glow}px ${color}88)` } : undefined} />
);

export const Cross: React.FC<{ x: number; y: number; r: number; p: number }> = ({ x, y, r, p }) => (
  <g>
    <Draw d={`M ${x - r} ${y - r} L ${x + r} ${y + r}`} p={ramp(p, 0, 0.5)} color={RED} w={22} glow={14} />
    <Draw d={`M ${x + r} ${y - r} L ${x - r} ${y + r}`} p={ramp(p, 0.5, 1)} color={RED} w={22} glow={14} />
  </g>
);

export const BigQ: React.FC<{ t: number; start?: number; x?: number; y?: number; size?: number }> = ({
  t, start = 0.3, x = CX, y = CY + 110, size = 320,
}) => {
  const q = pop(t, start, 9);
  return (
    <text x={x} y={y} fontSize={size} fontWeight={900} fill={ACCENT} textAnchor="middle" opacity={q}
      style={{ filter: "drop-shadow(0 0 24px #ffcc0088)" }}>?</text>
  );
};

export const Stars: React.FC<{ n?: number; maxY?: number }> = ({ n = 40, maxY = 700 }) => {
  const t = useSec();
  return (
    <>
      {new Array(n).fill(0).map((_, i) => (
        <circle key={i} cx={random(`sx${i}`) * W} cy={random(`sy${i}`) * maxY} r={1.5 + random(`sr${i}`) * 2}
          fill="#dfe9ff" opacity={0.25 + 0.35 * Math.abs(Math.sin(t * (0.5 + random(`st${i}`)) + i))} />
      ))}
    </>
  );
};

const Title: React.FC<{ scene: LineScene }> = ({ scene }) => {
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
          <span key={i} style={{ color: hl && w.replace(/[^A-Z0-9.]/g, "") === hl.replace(/[^A-Z0-9.]/g, "") ? ACCENT : undefined }}>
            {w}{i < words.length - 1 ? " " : ""}
          </span>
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

/** Full-frame svg wrapper for scene visuals. */
export const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={W} height={H} style={{ position: "absolute" }}>{children}</svg>
);

export const makeLineShort = (opts: {
  story: LineScene[]; visuals: Record<string, React.FC>; voiceDir: string; bed: string; Background: React.FC; bg?: string;
}): React.FC => {
  const ScenePage: React.FC<{ scene: LineScene }> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const frames = scene.sec * fps;
    const V = opts.visuals[scene.id];
    const fade = scene.id === "hook" ? 1 : interpolate(frame, [0, 6, frames - 6, frames], [0, 1, 1, 0], clamp);
    return (
      <AbsoluteFill>
        <AbsoluteFill style={{ opacity: fade }}>
          <V />
          <Title scene={scene} />
        </AbsoluteFill>
        <Sequence from={Math.round(LEAD * fps)} layout="none">
          <Audio src={staticFile(`${opts.voiceDir}/${scene.id}.wav`)} />
          <WordCaptions text={scene.text} durationInFrames={Math.round(scene.vsec * fps)} top={1440} highlight={ACCENT} locale="en-US" />
        </Sequence>
      </AbsoluteFill>
    );
  };
  const Short: React.FC = () => {
    const { fps } = useVideoConfig();
    return (
      <AbsoluteFill style={{ fontFamily, backgroundColor: opts.bg ?? "#08111f" }}>
        <opts.Background />
        <Series>
          {opts.story.map((scene) => (
            <Series.Sequence key={scene.id} durationInFrames={Math.round(scene.sec * fps)} premountFor={fps}>
              <ScenePage scene={scene} />
            </Series.Sequence>
          ))}
        </Series>
        <Audio src={staticFile(opts.bed)} volume={0.5} loop />
      </AbsoluteFill>
    );
  };
  return Short;
};
