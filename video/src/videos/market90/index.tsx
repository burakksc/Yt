// "Eğer 90'larda Kendi Marketini Açsaydın?" — ~50 s vertical Short, Turkish narration (Chatterbox, MIT).
// Each scene plays public/market90/<id>.mp4 (AI clip, 1080×1920) when it exists; otherwise a draft card
// (animatic) is shown, so the same composition works before and after the clips arrive.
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
import { WordCaptions } from "../../components/WordCaptions";
import SCENES from "./scenes.json";

const { fontFamily } = loadFont("normal", {
  weights: ["700", "800", "900"],
  subsets: ["latin", "latin-ext"],
});

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const GAP = 0.7; // seconds of breathing room after each line
const CLIP_SEC = 4.9; // usable length of a Wan clip (5.06 s, minus a safety margin)
export const MARKET_FPS = 30;
const sceneFrames = (voiceSec: number) => Math.round((voiceSec + GAP) * MARKET_FPS);
export const MARKET_FRAMES = SCENES.reduce((s, x) => s + sceneFrames(x.voiceSec), 0);

const DRAFT: Record<string, { icon: string; bg: string }> = {
  "m1-open": { icon: "🏪🎉", bg: "#7a4b2a" },
  "m2-shutter": { icon: "🌅🍞🥛", bg: "#2e4a6b" },
  "m3-shelves": { icon: "📦🥫", bg: "#6b5a2e" },
  "m4-hal": { icon: "🍅🛻", bg: "#7a2e2e" },
  "m5-veresiye": { icon: "📒🧮", bg: "#4a3a2a" },
  "m6-labels": { icon: "🏷️📈", bg: "#5a2e5a" },
  "m7-count": { icon: "🌙💵", bg: "#1e2438" },
  "m8-chain": { icon: "🏬😟", bg: "#3a3a3a" },
};

const hasClip = (id: string) =>
  getStaticFiles().some((f) => f.name === `market90/${id}.mp4`);

const hasStill = (id: string) =>
  getStaticFiles().some((f) => f.name === `market90/raw/${id}.webp`);

const DraftCard: React.FC<{ id: string }> = ({ id }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const d = DRAFT[id];
  const s = spring({ frame, fps, config: { damping: 12 } });
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 40%, ${d.bg} 0%, #120c08 85%)`,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{ fontSize: 260, transform: `scale(${0.7 + s * 0.3}) translateY(${-120 + Math.sin(frame / 12) * 8}px)` }}>
        {d.icon}
      </div>
    </AbsoluteFill>
  );
};

type Scene = (typeof SCENES)[number];

const ScenePage: React.FC<{ scene: Scene; index: number }> = ({ scene, index }) => {
  const frame = useCurrentFrame();
  const frames = sceneFrames(scene.voiceSec);
  const fade = interpolate(frame, [0, 5, frames - 5, frames], [0, 1, 1, 0], clamp);
  const clip = hasClip(scene.id);
  const chip = interpolate(frame, [3, 12], [0, 1], clamp);
  return (
    <AbsoluteFill lang="tr" style={{ backgroundColor: "#120c08" }}>
      <AbsoluteFill style={{ opacity: fade }}>
        {clip ? (
          // AI clips are ~5 s; slow them down so each fills its (voice-length) scene without a black tail.
          <Video
            src={staticFile(`market90/${scene.id}.mp4`)}
            muted
            objectFit="cover"
            playbackRate={Math.min(1, (CLIP_SEC * MARKET_FPS) / frames)}
            style={{ width: "100%", height: "100%" }}
          />
        ) : (
          hasStill(scene.id) ? (
            // Preview: approved first frame with a slow zoom until the AI clip arrives.
            <Img
              src={staticFile(`market90/raw/${scene.id}.webp`)}
              style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1 + (frame / frames) * 0.08})` }}
            />
          ) : (
            <DraftCard id={scene.id} />
          )
        )}
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 62%, rgba(0,0,0,0.65) 100%)",
        }}
      />
      <div style={{ position: "absolute", top: 170, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: chip }}>
        <div style={{ background: "rgba(0,0,0,0.68)", color: "#ffcc00", fontSize: 46, fontWeight: 800, padding: "12px 28px", borderRadius: 16 }}>
          {scene.caption}
        </div>
      </div>
      {!clip && !hasStill(scene.id) && (
        <div style={{ position: "absolute", top: 1000, left: 60, right: 60, textAlign: "center", color: "rgba(255,255,255,0.55)", fontSize: 30, fontWeight: 700 }}>
          TASLAK · sahne {index + 1}/{SCENES.length} · görsel yakında
        </div>
      )}
      <WordCaptions text={scene.narration} durationInFrames={Math.round(scene.voiceSec * MARKET_FPS)} fontSize={74} />
      <Audio src={staticFile(`market90/voice/${scene.id}.wav`)} />
    </AbsoluteFill>
  );
};

export const MarketShort: React.FC = () => (
  <AbsoluteFill style={{ fontFamily, backgroundColor: "#120c08" }}>
    <Series>
      {SCENES.map((s, i) => (
        <Series.Sequence key={s.id} durationInFrames={sceneFrames(s.voiceSec)} premountFor={MARKET_FPS}>
          <ScenePage scene={s} index={i} />
        </Series.Sequence>
      ))}
    </Series>
    <Audio src={staticFile("market90/music.mp3")} volume={0.18} />
  </AbsoluteFill>
);
