import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, staticFile, useCurrentFrame } from "remotion";

// Seamless 20 s loop at 30 fps. Every motion is periodic over LOOP frames (integer cycles).
export const RIVER_FPS = 30;
export const RIVER_FRAMES = 600;
const W = 1344; // source image space
const H = 768;
const S = 1920 / W;
const TAU = Math.PI * 2;

const noise = (f: number, seed: number) =>
  (Math.sin((TAU * f * (37 + seed)) / RIVER_FRAMES + seed) +
    Math.sin((TAU * f * (61 + seed * 2)) / RIVER_FRAMES + seed * 2.3) * 0.6 +
    Math.sin((TAU * f * (97 + seed * 3)) / RIVER_FRAMES + seed * 4.1) * 0.4) /
  2;
const rnd = (i: number, k: number) => {
  const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const cyc = (f: number, n: number, ph = 0) => Math.sin((TAU * n * f) / RIVER_FRAMES + ph);

type Glow = { x: number; y: number; w: number; h: number; c: string; op: number; seed: number };
type FireDef = { x: number; y: number; k: number; file: string; mirror?: boolean; clip?: [number, number, number, number]; opacity?: number; sx?: number };
type Water = { poly: [number, number][]; y0: number; y1: number; amp: number; step?: number };
type SceneCfg = {
  img: string;
  fires: FireDef[];
  glows: Glow[];
  water: Water[];
  steam?: { x: number; y: number };
  embers?: { x: number; y: number; n: number };
  mist: { y: number; h: number; op: number; c: string }[];
  flies: { n: number; x0: number; x1: number; y0: number; y1: number; c: string };
  stars?: { n: number; x0: number; x1: number; y0: number; y1: number };
  tint?: string;
};

const SCENES: Record<"H" | "K", SceneCfg> = {
  H: {
    img: "cozy-river/H.jpg",
    fires: [{ x: 776, y: 618, k: 0.21, sx: 1.3, file: "cozy-lake/fire_loopA.mp4" }],
    glows: [
      { x: 776, y: 600, w: 460, h: 300, c: "255,130,30", op: 0.85, seed: 1 },
      { x: 776, y: 614, w: 250, h: 70, c: "255,90,20", op: 0.95, seed: 4 },
      { x: 738, y: 462, w: 170, h: 130, c: "255,150,50", op: 0.45, seed: 2 },
    ],
    water: [
      { poly: [[70, 425], [690, 410], [700, 472], [600, 488], [545, 497], [470, 522], [440, 560], [400, 590], [260, 598], [70, 600]], y0: 410, y1: 600, amp: 0.9 },
      { poly: [[1050, 404], [1344, 402], [1344, 438], [1062, 442]], y0: 402, y1: 442, amp: 0.5 },
    ],
    steam: { x: 566, y: 556 },
    embers: { x: 776, y: 600, n: 10 },
    mist: [
      { y: 330, h: 150, op: 0.35, c: "190,225,235" },
      { y: 395, h: 120, op: 0.3, c: "200,230,240" },
      { y: 450, h: 100, op: 0.22, c: "190,220,235" },
    ],
    flies: { n: 14, x0: 540, x1: 1000, y0: 380, y1: 620, c: "220,255,130" },
  },
  K: {
    img: "cozy-river/K.jpg",
    fires: [{ x: 905, y: 392, k: 0.07, file: "cozy-lake/fire_loopB.mp4", clip: [880, 340, 50, 58], opacity: 0.6 }],
    glows: [
      { x: 905, y: 365, w: 260, h: 220, c: "255,150,50", op: 0.4, seed: 3 },
      { x: 487, y: 405, w: 110, h: 110, c: "255,190,100", op: 0.7, seed: 5 },
      { x: 642, y: 394, w: 100, h: 100, c: "255,190,100", op: 0.7, seed: 6 },
      { x: 1155, y: 540, w: 190, h: 190, c: "255,170,60", op: 0.5, seed: 7 },
    ],
    water: [
      { poly: [[272, 512], [990, 508], [985, 570], [950, 620], [935, 690], [900, 768], [300, 768], [280, 700], [292, 640], [276, 600]], y0: 508, y1: 768, amp: 0.7 },
    ],
    steam: { x: 1215, y: 520 },
    mist: [{ y: 405, h: 90, op: 0.14, c: "170,175,200" }],
    flies: { n: 18, x0: 300, x1: 1150, y0: 360, y1: 510, c: "235,240,120" },
    stars: { n: 26, x0: 430, x1: 960, y0: 5, y1: 150 },
  },
};

const FireClip: React.FC<FireDef> = ({ file, x, y, k, mirror, opacity, clip, sx }) => {
  const CX = mirror ? 1280 - 570 : 570;
  const inner = (
    <OffthreadVideo
      src={staticFile(file)}
      muted
      style={{
        position: "absolute", left: x - CX * k - (clip ? clip[0] : 0), top: y - 680 * k - (clip ? clip[1] : 0),
        width: 1280 * k, height: 720 * k, mixBlendMode: "screen", opacity: opacity ?? 1,
        transform: sx ? `scaleX(${sx})` : undefined, transformOrigin: `${CX * k}px ${680 * k}px`,
        filter: "contrast(1.55) brightness(0.9) saturate(1.1)",
        WebkitMaskImage: "linear-gradient(to bottom, #000 0%, #000 62%, transparent 86%)",
        maskImage: "linear-gradient(to bottom, #000 0%, #000 62%, transparent 86%)",
      }}
    />
  );
  if (!clip) return inner;
  return (
    <div style={{ position: "absolute", left: clip[0], top: clip[1], width: clip[2], height: clip[3], overflow: "hidden" }}>
      {inner}
    </div>
  );
};

const WaterBand: React.FC<{ f: number; w: Water; src: string }> = ({ f, w, src }) => {
  const step = w.step ?? 2;
  const rows = Array.from({ length: Math.ceil((w.y1 - w.y0) / step) }, (_, i) => w.y0 + i * step);
  const clip = `polygon(${w.poly.map(([x, y]) => `${x}px ${y}px`).join(",")})`;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, clipPath: clip }}>
      {rows.map((y, i) => {
        const u = (y - w.y0) / (w.y1 - w.y0);
        const th = TAU * (4.5 * Math.pow(u, 0.55)) - (TAU * 5 * f) / RIVER_FRAMES;
        const th2 = TAU * (9 * Math.pow(u, 0.6) + 0.3) - (TAU * 8 * f) / RIVER_FRAMES;
        const amp = (0.35 + 3.6 * u) * w.amp;
        const dx = amp * (Math.sin(th) + 0.45 * Math.sin(th2 + 1.3));
        const dy = 0.6 * u * Math.cos(th) * w.amp;
        const br = 1 + (0.03 + 0.08 * u) * Math.sin(th + 0.8) + 0.025 * Math.sin(th2);
        return (
          <div
            key={i}
            style={{
              position: "absolute", left: 0, top: y, width: W, height: step + 0.6,
              backgroundImage: `url(${src})`, backgroundSize: `${W}px ${H}px`, backgroundRepeat: "no-repeat",
              backgroundPosition: `${-dx}px ${-(y + dy)}px`, filter: `brightness(${br})`,
            }}
          />
        );
      })}
    </div>
  );
};

const Embers: React.FC<{ f: number; x: number; y: number; n: number }> = ({ f, x, y, n }) => (
  <>
    {Array.from({ length: n }).map((_, i) => {
      const p = (((f / RIVER_FRAMES) * 6 + i / n + rnd(i, 1)) % 1 + 1) % 1;
      const px = x + (rnd(i, 3) - 0.5) * 50 + Math.sin(p * TAU * 2 + i) * 14 * p;
      const py = y - 40 - p * (110 + rnd(i, 5) * 90);
      const o = Math.sin(p * Math.PI) * 0.9;
      const r = 1 + rnd(i, 8) * 1.4;
      return (
        <div key={i} style={{ position: "absolute", left: px, top: py, width: r * 2, height: r * 2, borderRadius: "50%", background: "#ffb347", boxShadow: "0 0 5px 2px rgba(255,140,30,0.8)", opacity: o }} />
      );
    })}
  </>
);

const Steam: React.FC<{ f: number; x: number; y: number }> = ({ f, x, y }) => (
  <>
    {Array.from({ length: 7 }).map((_, i) => {
      const p = (((f / RIVER_FRAMES) * 4 + i / 7) % 1 + 1) % 1;
      const sz = 14 + p * 46;
      return (
        <div
          key={i}
          style={{
            position: "absolute", left: x - sz / 2 + Math.sin(p * TAU * 1.5 + i * 1.3) * (6 + 16 * p) + p * 10, top: y - p * 120 - sz / 2,
            width: sz, height: sz, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(235,240,245,0.55), transparent 68%)",
            opacity: Math.sin(p * Math.PI) * 0.7, filter: "blur(4px)",
          }}
        />
      );
    })}
  </>
);

const Fireflies: React.FC<{ f: number; cfg: SceneCfg["flies"] }> = ({ f, cfg }) => (
  <>
    {Array.from({ length: cfg.n }).map((_, i) => {
      const bx = cfg.x0 + rnd(i, 11) * (cfg.x1 - cfg.x0);
      const by = cfg.y0 + rnd(i, 12) * (cfg.y1 - cfg.y0);
      const x = bx + 26 * cyc(f, 1 + (i % 3), i * 1.7) + 10 * cyc(f, 3 + (i % 2), i);
      const y = by + 18 * cyc(f, 2 + (i % 2), i * 2.3) + 6 * cyc(f, 4, i);
      const blink = Math.pow(Math.max(0, cyc(f, 3 + (i % 4), i * 2.9)), 3);
      return (
        <div
          key={i}
          style={{
            position: "absolute", left: x - 4, top: y - 4, width: 8, height: 8, borderRadius: "50%",
            background: `radial-gradient(circle, rgba(${cfg.c},1), rgba(${cfg.c},0.35) 45%, transparent 72%)`,
            opacity: blink * 0.95, mixBlendMode: "screen",
          }}
        />
      );
    })}
  </>
);

export const CozyRiver: React.FC<{ scene: "H" | "K" }> = ({ scene }) => {
  const f = useCurrentFrame() % RIVER_FRAMES;
  const cfg = SCENES[scene];
  const src = staticFile(cfg.img);
  const camS = 1.015 + 0.012 * Math.sin((TAU * f) / RIVER_FRAMES);
  const camX = 6 * Math.sin((TAU * f) / RIVER_FRAMES + 1);
  return (
    <AbsoluteFill style={{ backgroundColor: "#06070c", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute", left: 0, top: 0, width: W, height: H, transformOrigin: "0 0",
          transform: `translate(${960 - (W * S * camS) / 2 + camX * S}px, ${540 - (H * S * camS) / 2}px) scale(${S * camS})`,
        }}
      >
        <Img src={src} style={{ position: "absolute", left: 0, top: 0, width: W, height: H }} />

        {cfg.water.map((w, i) => (
          <WaterBand key={i} f={f} w={w} src={src} />
        ))}

        {cfg.mist.map((m, k) => (
          <div
            key={k}
            style={{
              position: "absolute", left: -260 + 90 * cyc(f, 1, k * 2.1), top: m.y + 8 * cyc(f, 2, k), width: 1800, height: m.h,
              background: `radial-gradient(ellipse at 50% 50%, rgba(${m.c},${m.op}), transparent 70%)`,
              opacity: 0.75 + 0.25 * cyc(f, 2, k * 1.3), filter: "blur(14px)",
            }}
          />
        ))}

        {cfg.stars?.n
          ? Array.from({ length: cfg.stars.n }).map((_, i) => {
              const s = cfg.stars!;
              const x = s.x0 + rnd(i, 21) * (s.x1 - s.x0);
              const y = s.y0 + rnd(i, 22) * (s.y1 - s.y0);
              const o = 0.25 + 0.75 * Math.pow(Math.max(0, cyc(f, 2 + (i % 5), i * 1.9)), 2);
              return <div key={i} style={{ position: "absolute", left: x, top: y, width: 2, height: 2, borderRadius: "50%", background: "#fff6e0", opacity: o * 0.8, boxShadow: "0 0 3px 1px rgba(255,240,210,0.7)" }} />;
            })
          : null}

        {cfg.glows.map((g, i) => {
          const n = noise(f, g.seed);
          const n2 = noise(f, g.seed + 5);
          return (
            <div
              key={i}
              style={{
                position: "absolute", left: g.x - g.w / 2, top: g.y - g.h / 2, width: g.w, height: g.h,
                background: `radial-gradient(ellipse at 50% 50%, rgba(${g.c},${g.op}), rgba(${g.c},0.1) 50%, transparent 72%)`,
                mixBlendMode: "screen", opacity: 0.6 + 0.3 * n + 0.1 * n2,
              }}
            />
          );
        })}

        {scene === "K" && (
          <>
            {[[905, 660, 0.30, 220], [482, 590, 0.35, 140], [640, 575, 0.30, 120]].map(([x, y, o, h], i) => {
              const n = noise(f, 8 + i);
              return (
                <div
                  key={i}
                  style={{
                    position: "absolute", left: x - 22, top: y - h / 2, width: 44, height: h,
                    background: "radial-gradient(ellipse at 50% 50%, rgba(255,190,100,0.9), transparent 70%)",
                    mixBlendMode: "screen", opacity: (o as number) * (0.7 + 0.5 * n), filter: "blur(3px)",
                  }}
                />
              );
            })}
          </>
        )}

        {cfg.fires.map((fi, i) => (
          <FireClip key={i} {...fi} />
        ))}
        {cfg.embers && <Embers f={f} {...cfg.embers} />}
        {cfg.steam && <Steam f={f} {...cfg.steam} />}
        <Fireflies f={f} cfg={cfg.flies} />
      </div>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 58%, rgba(0,0,0,0.38))" }} />
    </AbsoluteFill>
  );
};

export const CozyRiverH: React.FC = () => <CozyRiver scene="H" />;
export const CozyRiverK: React.FC = () => <CozyRiver scene="K" />;
