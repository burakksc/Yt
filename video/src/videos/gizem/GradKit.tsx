// "Flat gradient" Shorts (user choice 2026-12-09): SDXL flat-vector images + motion so it never feels like a slideshow.
// Each scene: slow push/pan on the image, a soft parallax foreground layer, and a scene effect (snow, fog, aurora, glow, blizzard).
import React from "react";
import { AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, H, W } from "./LineKit";

export type Fx = "snow" | "blizzard" | "fog" | "aurora" | "glow" | "none";
export type Move = "in" | "out" | "left" | "right" | "up";

const Snow: React.FC<{ n: number; speed: number; wind: number; t: number }> = ({ n, speed, wind, t }) => (
  <svg width={W} height={H} style={{ position: "absolute" }}>
    {new Array(n).fill(0).map((_, i) => {
      const s = 0.5 + random(`ss${i}`);
      const x = (((random(`sx${i}`) * W + t * wind * s + Math.sin(t * 1.3 + i) * 18) % W) + W) % W;
      const y = (random(`sy${i}`) * H + t * speed * s) % H;
      return <circle key={i} cx={x} cy={y} r={2 + s * 3.5} fill="white" opacity={0.35 + 0.4 * random(`so${i}`)} />;
    })}
  </svg>
);

const FxLayer: React.FC<{ fx: Fx; t: number }> = ({ fx, t }) => {
  if (fx === "snow") return <Snow n={70} speed={90} wind={25} t={t} />;
  if (fx === "blizzard") return (
    <>
      <Snow n={160} speed={260} wind={520} t={t} />
      <AbsoluteFill style={{ background: "rgba(220,235,255,0.18)", opacity: 0.6 + 0.4 * Math.sin(t * 2.2) }} />
    </>
  );
  if (fx === "fog") return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={((t * (30 + i * 12) + i * 500) % 1700) - 600} y={1050 + i * 180} width={1100} height={200} rx={100}
          fill="#e8f0ff" opacity={0.10} style={{ filter: "blur(30px)" }} />
      ))}
    </svg>
  );
  if (fx === "aurora") return (
    <svg width={W} height={H} style={{ position: "absolute", mixBlendMode: "screen" }}>
      {[0, 1].map((i) => (
        <path key={i} d={`M -80 ${360 + i * 90} Q 300 ${250 + 60 * Math.sin(t * 0.5 + i)} 560 ${380 + i * 70} T 1160 ${340 + i * 90}`}
          fill="none" stroke={i ? "#b9a2ff" : "#7be0a6"} strokeWidth={60 - i * 20} opacity={0.18 + 0.08 * Math.sin(t * 0.8 + i)}
          style={{ filter: "blur(18px)" }} />
      ))}
    </svg>
  );
  if (fx === "glow") return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, rgba(255,230,170,0.22), transparent 55%)",
      opacity: 0.6 + 0.4 * Math.sin(t * 1.8) }} />
  );
  return null;
};

/** Image scene with camera move + effect. `sec` = scene length (for move easing). */
export const makeImgScene = (src: string, move: Move, fx: Fx, sec: number, src2?: string, at = 0.6): React.FC => {
  const C: React.FC = () => {
    const f = useCurrentFrame();
    const { fps } = useVideoConfig();
    const t = f / fps;
    const k = interpolate(t, [0, sec], [0, 1], clamp);
    const e = k * k * (3 - 2 * k);
    let s = 1.1, x = 0, y = 0;
    if (move === "in") s = 1.06 + 0.14 * e;
    if (move === "out") s = 1.22 - 0.14 * e;
    if (move === "left") x = 50 - 100 * e;
    if (move === "right") x = -50 + 100 * e;
    if (move === "up") y = 50 - 100 * e;
    return (
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <Img src={staticFile(src)} style={{ width: W, height: H, objectFit: "cover", transform: `translate(${x}px, ${y}px) scale(${s})` }} />
        {src2 ? (
          <Img src={staticFile(src2)} style={{ position: "absolute", width: W, height: H, objectFit: "cover",
            transform: `translate(${x}px, ${y}px) scale(${s})`, opacity: interpolate(k, [at - 0.08, at + 0.08], [0, 1], clamp) }} />
        ) : null}
        <FxLayer fx={fx} t={t} />
        {/* soft dark bands so title and captions stay readable */}
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(5,10,24,0.65) 0%, rgba(5,10,24,0) 28%, rgba(5,10,24,0) 66%, rgba(5,10,24,0.7) 100%)" }} />
      </AbsoluteFill>
    );
  };
  return C;
};

export const NoBg: React.FC = () => null;
