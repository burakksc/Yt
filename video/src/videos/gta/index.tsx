// "GTA started with a bug" — ~45 s vertical Short. Original AI scenes only (SDXL first frame → Wan 2.2):
// NO Rockstar footage, logos, characters, maps or music. English narration (Chatterbox) + captions.
// Facts: gamesradar making-of, Time Extension, Gary Penn (Gamasutra 2011) on the police AI bug, Tom's Guide (GTA VI 19 Nov 2026).
import React from "react";
import { loadFont } from "@remotion/google-fonts/Inter";
import { Audio, Video } from "@remotion/media";
import {
  AbsoluteFill,
  getStaticFiles,
  Img,
  interpolate,
  Series,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import VOICE from "./scenes.json";

const { fontFamily } = loadFont("normal", {
  weights: ["600", "800", "900"],
  subsets: ["latin", "latin-ext"],
});

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const GOLD = "#ffcc00";

type Scene = { id: string; sec: number; chip: string; text: string; hook?: string };

export const GTA_SCENES: Scene[] = VOICE.map((v) => ({
  id: v.id,
  sec: v.sec,
  chip: v.chip,
  text: "text" in v ? (v.text as string) : "",
  hook: "hook" in v ? (v.hook as string) : undefined,
}));

export const GTA_FPS = 30;
const voiceSec = (id: string) => (VOICE.find((v) => v.id === id) as { voiceSec?: number } | undefined)?.voiceSec ?? 0;
// Scene lasts at least as long as its clip, longer if the narration needs it (+0.6 s breathing room).
const sceneFrames = (s: Scene) => Math.round(Math.max(s.sec, voiceSec(s.id) + 0.6) * GTA_FPS);
export const GTA_FRAMES = GTA_SCENES.reduce((n, x) => n + sceneFrames(x), 0);

const hasClip = (id: string) => getStaticFiles().some((f) => f.name === `gta/${id}.mp4`);

const Chip: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [3, 12], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", top: 170, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: o }}>
      <div style={{ background: "rgba(0,0,0,0.65)", color: GOLD, fontSize: 40, fontWeight: 800, padding: "10px 26px", borderRadius: 14, letterSpacing: 2 }}>
        {text}
      </div>
    </div>
  );
};

const Caption: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 8, fps, config: { damping: 14 } });
  return (
    <div
      style={{
        position: "absolute",
        top: 1440,
        left: 70,
        right: 70,
        textAlign: "center",
        color: "white",
        fontSize: 62,
        fontWeight: 800,
        lineHeight: 1.18,
        opacity: s,
        transform: `translateY(${(1 - s) * 24}px)`,
        WebkitTextStroke: "10px rgba(0,0,0,0.85)",
        paintOrder: "stroke fill",
      }}
    >
      {text}
    </div>
  );
};

const Hook: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 4, fps, config: { damping: 11, stiffness: 160 } });
  return (
    <div
      style={{
        position: "absolute",
        top: 1300,
        left: 50,
        right: 50,
        textAlign: "center",
        color: "white",
        fontSize: 100,
        fontWeight: 900,
        lineHeight: 1.02,
        transform: `scale(${0.85 + s * 0.15})`,
        opacity: s,
        WebkitTextStroke: "16px #000",
        paintOrder: "stroke fill",
      }}
    >
      {text}
    </div>
  );
};

const ScenePage: React.FC<{ scene: Scene }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const frames = sceneFrames(scene);
  // Slow the clip down (never speed it up) so it fills the scene.
  const rate = Math.min(1, ((scene.sec - 0.1) * fps) / frames);
  const fade = interpolate(frame, [0, 5, frames - 5, frames], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <AbsoluteFill style={{ opacity: fade }}>
        {hasClip(scene.id) ? (
          <Video src={staticFile(`gta/${scene.id}.mp4`)} muted objectFit="cover" playbackRate={rate} style={{ width: "100%", height: "100%" }} />
        ) : (
          // Draft: first frame with a slow zoom until the AI clip arrives.
          <Img
            src={staticFile(`gta/raw/${scene.id}.webp`)}
            style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1 + (frame / frames) * 0.08})` }}
          />
        )}
        <Audio src={staticFile(`gta/voice/${scene.id}.wav`)} />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.6) 100%)",
        }}
      />
      <Chip text={scene.chip} />
      {scene.hook ? <Hook text={scene.hook} /> : <Caption text={scene.text} />}
    </AbsoluteFill>
  );
};

export const GtaShort: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ fontFamily, backgroundColor: "black" }}>
      <Series>
        {GTA_SCENES.map((s) => (
          <Series.Sequence key={s.id} durationInFrames={sceneFrames(s)} premountFor={fps}>
            <ScenePage scene={s} />
          </Series.Sequence>
        ))}
      </Series>
      <div style={{ position: "absolute", top: 60, right: 40, fontSize: 22, fontWeight: 600, color: "rgba(255,255,255,0.7)" }}>
        AI reconstruction
      </div>
      <Audio src={staticFile("gta/music.mp3")} volume={0.35} />
    </AbsoluteFill>
  );
};
