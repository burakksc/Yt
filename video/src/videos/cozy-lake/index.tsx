import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, staticFile, useCurrentFrame } from "remotion";

// Seamless 20 s loop at 30 fps. All motion is periodic over LOOP frames.
export const LAKE_FPS = 30;
export const LAKE_FRAMES = 600;
const W = 1344; // source image space
const H = 768;
const S = 1920 / W; // scale to 1080p

const TAU = Math.PI * 2;
// periodic noise in [-1,1]: integer cycles per loop
const noise = (f: number, seed: number) =>
  (Math.sin((TAU * f * (37 + seed)) / LAKE_FRAMES + seed) +
    Math.sin((TAU * f * (61 + seed * 2)) / LAKE_FRAMES + seed * 2.3) * 0.6 +
    Math.sin((TAU * f * (97 + seed * 3)) / LAKE_FRAMES + seed * 4.1) * 0.4) /
  2;
const rnd = (i: number, k: number) => {
  const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const FIRES = [
  { x: 850, y: 520, w: 170, h: 190, seed: 1 }, // main fire pit: base center
  { x: 435, y: 590, w: 110, h: 90, seed: 4 }, // left stone oven
];
const CANDLES = [
  { x: 1270, y: 405, seed: 7, r: 26 },
  { x: 1320, y: 447, seed: 9, r: 20 },
];
const LIGHTS = [
  [805, 250], [897, 240], [978, 203], [1043, 177], [1077, 227],
  [1118, 152], [1185, 222], [1207, 121], [1311, 213],
];

const WATER_Y0 = 368;
const WATER_Y1 = 470;
const WATER_STEP = 2;
const WATER_ROWS = Array.from({ length: Math.ceil((WATER_Y1 - WATER_Y0) / WATER_STEP) }, (_, i) => WATER_Y0 + i * WATER_STEP);

const SRC = staticFile("cozy-lake/B_nofire_4k.jpg");

// Real bonfire footage (Mixkit free licence) screen-blended over the pit; the baked flame is removed from the still.
// Clip frame is 1280x720: flame core centre x~570, base y~680.
const CLIP_CX = 570;
const CLIP_BASE = 680;
const FireClip: React.FC<{ file: string; x: number; y: number; k: number; mirror?: boolean; opacity?: number; clip?: [number, number, number, number] }> = ({
  file, x, y, k, mirror, opacity, clip,
}) => {
  const cx = mirror ? 1280 - CLIP_CX : CLIP_CX;
  const inner = (
    <OffthreadVideo
      src={staticFile(file)}
      muted
      style={{
        position: "absolute", left: x - cx * k - (clip ? clip[0] : 0), top: y - CLIP_BASE * k - (clip ? clip[1] : 0),
        width: 1280 * k, height: 720 * k, mixBlendMode: "screen", opacity: opacity ?? 1,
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

const FireSway: React.FC<{ f: number; fire: (typeof FIRES)[number] }> = ({ f, fire }) => {
  const n1 = noise(f, fire.seed);
  const n3 = noise(f, fire.seed + 5);
  const small = fire.seed === 4; // left stone oven: much softer bloom
  const size = small ? 170 : 380;
  const gain = small ? 0.28 : 1;
  return (
    <div
      style={{
        position: "absolute", left: fire.x - size / 2, top: small ? fire.y - 70 - size / 2 + 30 : fire.y - fire.h - 60, width: size, height: size,
        background: "radial-gradient(circle at 50% 45%, rgba(255,140,40,0.5), rgba(255,90,10,0.1) 45%, transparent 70%)",
        mixBlendMode: "screen",
        opacity: (0.3 + 0.18 * n1 + 0.08 * n3) * gain,
      }}
    />
  );
};

const Embers: React.FC<{ f: number; fire: (typeof FIRES)[number]; n: number; cycles: number }> = ({ f, fire, n, cycles }) => (
  <>
    {Array.from({ length: n }).map((_, i) => {
      const p = (((f / LAKE_FRAMES) * cycles + i / n + rnd(i, fire.seed)) % 1 + 1) % 1;
      const x = fire.x + (rnd(i, 3) - 0.5) * 70 + Math.sin(p * TAU * 2 + i) * 18 * p;
      const y = fire.y - 70 - p * (150 + rnd(i, 5) * 120);
      const o = Math.sin(p * Math.PI) * 0.9;
      const r = 1.2 + rnd(i, 8) * 1.8;
      return (
        <div
          key={i}
          style={{
            position: "absolute", left: x, top: y, width: r * 2, height: r * 2, borderRadius: "50%",
            background: "#ffb347", boxShadow: "0 0 6px 2px rgba(255,140,30,0.8)", opacity: o,
          }}
        />
      );
    })}
  </>
);

const Smoke: React.FC<{ f: number; x: number; y: number; seed: number }> = ({ f, x, y, seed }) => (
  <>
    {Array.from({ length: 5 }).map((_, i) => {
      const p = (((f / LAKE_FRAMES) * 3 + i / 5) % 1 + 1) % 1;
      return (
        <div
          key={i}
          style={{
            position: "absolute",
            left: x - 40 + Math.sin(p * TAU + i + seed) * 24 + p * 40,
            top: y - p * 260,
            width: 80 + p * 90, height: 80 + p * 90, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(200,190,180,0.20), transparent 65%)",
            opacity: Math.sin(p * Math.PI) * 0.55,
            filter: "blur(8px)",
          }}
        />
      );
    })}
  </>
);

type Bird = { points: [number, number][]; t0: number; t1: number; perched: boolean };

const cubic = (p: [number, number][], t: number): [number, number] => {
  const u = 1 - t;
  const x = u * u * u * p[0][0] + 3 * u * u * t * p[1][0] + 3 * u * t * t * p[2][0] + t * t * t * p[3][0];
  const y = u * u * u * p[0][1] + 3 * u * u * t * p[1][1] + 3 * u * t * t * p[2][1] + t * t * t * p[3][1];
  return [x, y];
};

// Bird timelines in frames (loop is 600): all birds are off-screen at frame 0 and 599.
const BIRDS: { land: [number, number]; inT: [number, number]; outT: [number, number]; from: [number, number]; to: [number, number]; size: number }[] = [
  { land: [905, 203], inT: [50, 170], outT: [400, 500], from: [-40, 120], to: [1380, -60], size: 1 },
  { land: [1010, 176], inT: [210, 300], outT: [520, 590], from: [-40, 60], to: [1380, -40], size: 0.9 },
];

const BirdShape: React.FC<{ x: number; y: number; flap: number; perched: boolean; size: number; flip: boolean }> = ({
  x, y, flap, perched, size, flip,
}) => {
  const k = 11 * size;
  const sx = flip ? -1 : 1;
  return (
    <svg
      width={120} height={80}
      viewBox="-60 -40 120 80"
      style={{ position: "absolute", left: x - 60, top: y - 40, overflow: "visible", transform: `scaleX(${sx})` }}
    >
      {perched ? (
        <g fill="#14100d">
          <ellipse cx={0} cy={-k * 0.4} rx={k * 0.75} ry={k * 0.5} />
          <circle cx={k * 0.7} cy={-k * 0.9} r={k * 0.38} />
          <path d={`M ${k * 0.95} ${-k * 0.95} L ${k * 1.4} ${-k * 0.85} L ${k * 0.95} ${-k * 0.75} Z`} />
          <path d={`M ${-k * 0.6} ${-k * 0.3} L ${-k * 1.6} ${-k * 0.1} L ${-k * 0.5} ${-k * 0.05} Z`} />
        </g>
      ) : (
        <g fill="#14100d" stroke="#14100d" strokeLinecap="round">
          <ellipse cx={0} cy={0} rx={k * 0.7} ry={k * 0.3} />
          <circle cx={k * 0.65} cy={-k * 0.1} r={k * 0.26} />
          <path d={`M ${-k * 0.2} 0 Q ${-k * 1.2} ${-k * 1.6 * flap} ${-k * 2.2} ${-k * 0.8 * flap} Q ${-k * 1.2} ${-k * 0.2 * flap} ${-k * 0.1} ${k * 0.1} Z`} />
          <path d={`M ${k * 0.2} 0 Q ${k * 1.0} ${-k * 1.6 * flap} ${k * 1.8} ${-k * 0.8 * flap} Q ${k * 1.0} ${-k * 0.2 * flap} ${k * 0.1} ${k * 0.1} Z`} />
        </g>
      )}
    </svg>
  );
};

const Birds: React.FC<{ f: number }> = ({ f }) => (
  <>
    {BIRDS.map((b, i) => {
      const [i0, i1] = b.inT;
      const [o0, o1] = b.outT;
      let pos: [number, number] | null = null;
      let perched = false;
      let flip = false;
      let flapSpeed = 0.9;
      if (f >= i0 && f < i1) {
        const t = (f - i0) / (i1 - i0);
        const e = 1 - Math.pow(1 - t, 2.2); // decelerate toward landing
        const p0 = b.from;
        const p3 = b.land;
        pos = cubic([p0, [p0[0] + 350, p0[1] + 40], [p3[0] - 260, p3[1] - 140], p3], e);
        flapSpeed = 0.9 - 0.5 * t;
      } else if (f >= i1 && f < o0) {
        pos = b.land;
        perched = true;
      } else if (f >= o0 && f < o1) {
        const t = (f - o0) / (o1 - o0);
        const e = Math.pow(t, 1.6);
        const p0 = b.land;
        const p3 = b.to;
        pos = cubic([p0, [p0[0] + 40, p0[1] - 140], [p3[0] - 400, p3[1] + 80], p3], e);
        flapSpeed = 0.95;
      }
      if (!pos) return null;
      const flap = 0.5 + 0.5 * Math.sin(f * flapSpeed * 1.6 + i * 2);
      const landing = f >= i1 - 12 && f < i1; // fold wings just before touching down
      return (
        <BirdShape
          key={i}
          x={pos[0]} y={pos[1]}
          flap={landing ? flap * 0.3 : flap}
          perched={perched || landing}
          size={b.size * (perched ? 1 : 0.85)}
          flip={flip}
        />
      );
    })}
  </>
);

export const CozyLakeB: React.FC = () => {
  const f = useCurrentFrame() % LAKE_FRAMES;
  const camS = 1.015 + 0.012 * Math.sin((TAU * f) / LAKE_FRAMES);
  const camX = 6 * Math.sin((TAU * f) / LAKE_FRAMES + 1);
  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0a10", overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <defs>
          <filter id="ripple" x="0" y="0" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency={`${0.004 + 0.0008 * Math.sin((TAU * f) / LAKE_FRAMES)} ${0.07 + 0.01 * Math.cos((TAU * f) / LAKE_FRAMES)}`}
              numOctaves={2}
              seed={3}
              result="n"
            />
            <feDisplacementMap in="SourceGraphic" in2="n" scale={7} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
      <div
        style={{
          position: "absolute", left: 0, top: 0, width: W, height: H,
          transformOrigin: "0 0",
          transform: `translate(${960 - (W * S * camS) / 2 + camX * S}px, ${540 - (H * S * camS) / 2}px) scale(${S * camS})`,
        }}
      >
        <Img src={SRC} style={{ position: "absolute", left: 0, top: 0, width: W, height: H }} />

        {/* lake: perspective wave strips travelling toward the viewer (integer cycles per loop) */}
        <div
          style={{
            position: "absolute", left: 0, top: 0, width: W, height: H,
            WebkitMaskImage: `url(${staticFile("cozy-lake/water_mask.png")})`,
            maskImage: `url(${staticFile("cozy-lake/water_mask.png")})`,
            WebkitMaskSize: `${W}px ${H}px`, maskSize: `${W}px ${H}px`,
          }}
        >
          {WATER_ROWS.map((y, i) => {
            const u = (y - WATER_Y0) / (WATER_Y1 - WATER_Y0);
            const th = TAU * (4.5 * Math.pow(u, 0.55)) - (TAU * 5 * f) / LAKE_FRAMES;
            const th2 = TAU * (9 * Math.pow(u, 0.6) + 0.3) - (TAU * 8 * f) / LAKE_FRAMES;
            const amp = 0.5 + 3.4 * u;
            const dx = amp * (Math.sin(th) + 0.45 * Math.sin(th2 + 1.3));
            const dy = 0.7 * u * Math.cos(th);
            const br = 1 + (0.04 + 0.1 * u) * Math.sin(th + 0.8) + 0.03 * Math.sin(th2);
            return (
              <div
                key={i}
                style={{
                  position: "absolute", left: 0, top: y, width: W, height: WATER_STEP + 0.6,
                  backgroundImage: `url(${staticFile("cozy-lake/water_plate_4k.jpg")})`,
                  backgroundSize: `${W}px ${H}px`, backgroundRepeat: "no-repeat",
                  backgroundPosition: `${-dx}px ${-(y + dy)}px`,
                  filter: `brightness(${br})`,
                }}
              />
            );
          })}
        </div>
        {/* sunset glints riding the wave crests */}
        {WATER_ROWS.map((y, i) => {
          if (y > 428 || i % 2) return null;
          const u = (y - WATER_Y0) / (WATER_Y1 - WATER_Y0);
          const th = TAU * (4.5 * Math.pow(u, 0.55)) - (TAU * 5 * f) / LAKE_FRAMES;
          const sv = Math.sin(th);
          if (sv < 0.55) return null;
          const wob = Math.sin(TAU * (2 + (i % 3)) * f / LAKE_FRAMES + i);
          return (
            <div
              key={i}
              style={{
                position: "absolute", left: 330 + rnd(i, 1) * 190 + 6 * wob, top: y,
                width: 16 + rnd(i, 4) * 46, height: 1.3 + u * 1.2,
                background: "linear-gradient(90deg, transparent, #ffd9a8, transparent)",
                opacity: (sv - 0.55) * 1.4 * (0.5 + 0.5 * rnd(i, 2)), filter: "blur(0.7px)",
              }}
            />
          );
        })}

        {/* drifting mist */}
        {[0, 1].map((k) => (
          <div
            key={k}
            style={{
              position: "absolute", left: -120 + 40 * Math.sin((TAU * f) / LAKE_FRAMES + k * 2), top: 292 + k * 26,
              width: 1100, height: 90,
              background: "radial-gradient(ellipse at 50% 50%, rgba(230,215,215,0.20), transparent 70%)",
              opacity: 0.6 + 0.25 * Math.sin((TAU * 2 * f) / LAKE_FRAMES + k),
              filter: "blur(10px)",
            }}
          />
        ))}

        {FIRES.map((fire, i) => (
          <FireSway key={i} f={f} fire={fire} />
        ))}
        <FireClip file="cozy-lake/fire_loopA.mp4" x={850} y={522} k={0.34} />
        <FireClip file="cozy-lake/fire_loopB.mp4" x={437} y={596} k={0.17} mirror opacity={0.72} clip={[385, 520, 105, 82]} />
        <Smoke f={f} x={850} y={430} seed={1} />
        <Embers f={f} fire={FIRES[0]} n={16} cycles={6} />
        <Embers f={f} fire={FIRES[1]} n={7} cycles={5} />

        {/* candles */}
        {CANDLES.map((c, i) => {
          const n = noise(f, c.seed);
          return (
            <React.Fragment key={i}>
              <div
                style={{
                  position: "absolute", left: c.x - c.r * 2, top: c.y - c.r * 2 + 8, width: c.r * 4, height: c.r * 4,
                  background: "radial-gradient(circle, rgba(255,190,100,0.65), transparent 65%)",
                  mixBlendMode: "screen", opacity: 0.5 + 0.3 * n,
                }}
              />
              <div
                style={{
                  position: "absolute", left: c.x - 3, top: c.y - 9, width: 6, height: 16, borderRadius: "50% 50% 40% 40%",
                  background: "linear-gradient(#fff6d8, #ffb24a)", opacity: 0.9,
                  transformOrigin: "50% 100%", transform: `scaleY(${1 + 0.18 * n}) skewX(${4 * noise(f, c.seed + 3)}deg)`,
                  filter: "blur(0.6px)",
                }}
              />
            </React.Fragment>
          );
        })}

        {/* string light twinkle */}
        {LIGHTS.map(([x, y], i) => {
          const o = 0.55 + 0.45 * Math.sin((TAU * (2 + (i % 4)) * f) / LAKE_FRAMES + i * 1.3);
          return (
            <div
              key={i}
              style={{
                position: "absolute", left: x - 16, top: y - 16, width: 32, height: 32,
                background: "radial-gradient(circle, rgba(255,200,110,0.85), transparent 65%)",
                mixBlendMode: "screen", opacity: 0.35 + 0.45 * o,
              }}
            />
          );
        })}

        <Birds f={f} />
      </div>
      {/* gentle vignette */}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(0,0,0,0.35))" }} />
    </AbsoluteFill>
  );
};
