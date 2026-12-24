import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

// Cozy rooftop terrace, NYC skyline at night (user's photo, 1672x941).
// 60 s seamless loop (1800 frames @ 30 fps); every motion uses integer cycles per loop.
// Everything is drawn in image coordinates and scaled to the composition width.
export const ROOF_LOOP = 1800;
const IW = 1672, IH = 941;
const TAU = Math.PI * 2;
const cyc = (f: number, n: number, ph = 0) => Math.sin((TAU * n * f) / ROOF_LOOP + ph);
const hash = (i: number, s = 1) => Math.abs(Math.sin((i + 1) * 12.9898 + s * 78.233) * 43758.5453) % 1;

type Props = { img?: string };

// TV screen (perspective quad) and where the flames should sit on the drawn logs
const TV_QUAD = "180px 174px, 386px 228px, 384px 384px, 180px 380px";
const FIRE_BASE = { x: 292, y: 346 }, FIRE_K = 0.5; // video flame base (600,290)

const BULBS: [number, number, number][] = [
  [106, 79, 1.3], [245, 109, 1.1], [361, 115, 1], [431, 151, 0.6], [546, 121, 1], [569, 7, 1.1],
  [652, 112, 1], [800, 93, 1], [1000, 51, 1], [1131, 45, 1],
];
// [x, y, size, strength]
const GLOWS: [number, number, number, number][] = [
  [895, 630, 1.6, 1], [846, 645, 1.0, 0.9], [112, 452, 0.9, 0.8], [352, 492, 0.9, 0.7],
  [1127, 478, 0.8, 0.7], [1204, 486, 0.7, 0.6], [965, 530, 0.7, 0.6],
  [1382, 572, 0.7, 0.6], [1440, 590, 0.7, 0.6], [1618, 768, 0.8, 0.6],
];
// candle flames that get a real flicker (crop of the photo, scaled from the wick)
const FLAMES: { x: number; y: number; w: number; h: number }[] = [
  { x: 881, y: 604, w: 26, h: 46 },
  { x: 837, y: 628, w: 19, h: 24 },
];
const WINDOWS: [number, number][] = [
  [1081, 403], [1186, 336], [892, 424], [1372, 362], [1231, 355], [765, 344], [1272, 384], [1065, 372], [1327, 338], [944, 405],
];

const Steam: React.FC<{ f: number }> = ({ f }) => (
  <svg width={IW} height={IH} style={{ position: "absolute", inset: 0 }}>
    <defs>
      <filter id="stb" x="-100%" y="-50%" width="300%" height="200%"><feGaussianBlur stdDeviation="3.4" /></filter>
    </defs>
    {Array.from({ length: 6 }, (_, i) => {
      const per = ROOF_LOOP / (10 + i); // integer cycles per loop
      const p = ((f + i * 131) % per) / per;
      const x0 = 768 + (i % 3) * 7, y0 = 674 - p * 55;
      const amp = 4 + p * 12, ph = TAU * (p * 0.9 + i * 0.37);
      const pts = Array.from({ length: 6 }, (_, k) => {
        const yy = y0 - k * 9, a = amp * (0.4 + k * 0.15);
        return `${(x0 + a * Math.sin(ph + k * 0.9)).toFixed(1)} ${yy.toFixed(1)}`;
      });
      const d = `M ${pts[0]} L ${pts.slice(1).join(" L ")}`;
      const o = Math.sin(Math.PI * p) ** 1.5 * 0.3;
      return <path key={i} d={d} stroke="rgba(255,236,220,1)" strokeWidth={6 + p * 10} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o} filter="url(#stb)" />;
    })}
  </svg>
);

/** Free-hanging part of the sheer curtain: horizontal strips nudged by a gentle breeze (bulge, top/bottom fixed). */
const Curtain: React.FC<{ f: number; src: string }> = ({ f, src }) => {
  const X = 540, Y = 150, W = 165, H = 280, N = 28, sh = H / N;
  const amp = 1.8 * (0.6 * cyc(f, 3) + 0.4 * cyc(f, 7, 1.3));
  return (
    <div style={{ position: "absolute", left: X, top: Y, width: W, height: H,
      WebkitMaskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, #000 60%, transparent 100%)",
      maskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, #000 60%, transparent 100%)" }}>
      {Array.from({ length: N }, (_, i) => {
        const dx = amp * Math.sin((Math.PI * (i + 0.5)) / N);
        return (
          <div key={i} style={{ position: "absolute", left: 0, top: i * sh, width: W, height: sh + 0.6, overflow: "hidden" }}>
            <Img src={src} style={{ position: "absolute", left: -X + dx, top: -Y - i * sh, width: IW, height: IH }} />
          </div>
        );
      })}
    </div>
  );
};

export const CozyRoof: React.FC<Props> = ({ img = "cozy-roof/roof.png" }) => {
  const f = useCurrentFrame();
  const { width } = useVideoConfig();
  const S = width / IW;
  const src = staticFile(img);
  const camS = 1.012 + 0.008 * cyc(f, 1);
  const tvFl = 0.8 + 0.12 * cyc(f, 61) + 0.08 * cyc(f, 97, 1.1);
  const heat = 0.85 + 0.1 * cyc(f, 23) + 0.05 * cyc(f, 41, 0.7);
  const plane = f / 1200; // crosses during the first 40 s, hidden by the mask outside the sky
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: IW, height: IH, transform: `scale(${S})`, transformOrigin: "0 0", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, transform: `scale(${camS})`, transformOrigin: "52% 50%" }}>
          <Img src={src} style={{ position: "absolute", width: IW, height: IH }} />

          {/* sky: drifting clouds + a distant plane, only where the photo shows sky */}
          <div style={{ position: "absolute", inset: 0,
            WebkitMaskImage: `url(${staticFile("cozy-roof/sky_mask.png")})`, maskImage: `url(${staticFile("cozy-roof/sky_mask.png")})`,
            WebkitMaskSize: `${IW}px ${IH}px`, maskSize: `${IW}px ${IH}px` }}>
            {[0, 1, 2].map((k) => (
              <Img key={k} src={staticFile("cozy-roof/clouds.png")} style={{ position: "absolute", top: 40, width: 1000, height: 260, opacity: 0.32,
                left: 600 + (k - 1) * 1000 + (f / ROOF_LOOP) * 1000 }} />
            ))}
            {plane < 1 && (
              <div style={{ position: "absolute", left: 650 + plane * 900, top: 66 - plane * 14 }}>
                <div style={{ position: "absolute", width: 2.2, height: 2.2, borderRadius: 2, background: "#fff", boxShadow: "0 0 3px 1px rgba(255,255,255,0.7)" }} />
                <div style={{ position: "absolute", left: -3, top: 0.5, width: 1.8, height: 1.8, borderRadius: 2, background: "#ff3030",
                  boxShadow: "0 0 4px 1px rgba(255,40,40,0.9)", opacity: f % 30 < 4 ? 1 : 0 }} />
              </div>
            )}
          </div>

          {/* city: a few windows switch off and on again; aviation light on the tall spire */}
          {WINDOWS.map(([x, y], i) => {
            const n = 1 + (i % 3), off = Math.max(0, cyc(f, n, hash(i) * TAU) - 0.55) / 0.45;
            return <div key={i} style={{ position: "absolute", left: x - 2, top: y - 1.5, width: 4, height: 3, background: "rgb(10,12,22)", opacity: 0.85 * Math.min(1, off * 1.5) }} />;
          })}
          <div style={{ position: "absolute", left: 1313 - 3, top: 188 - 3, width: 6, height: 6, borderRadius: 6, background: "#ff2a2a",
            boxShadow: "0 0 8px 3px rgba(255,40,40,0.8)", opacity: 0.25 + 0.75 * Math.max(0, cyc(f, 40)) }} />

          {/* TV: real fire footage inside the screen */}
          <div style={{ position: "absolute", inset: 0, clipPath: `polygon(${TV_QUAD})` }}>
            <Img src={src} style={{ position: "absolute", width: IW, height: IH, filter: "brightness(0.55)" }} />
            <OffthreadVideo src={staticFile("cozy-lake/fire_loopA.mp4")} muted
              style={{ position: "absolute", left: FIRE_BASE.x - 600 * FIRE_K, top: FIRE_BASE.y - 290 * FIRE_K, width: 1280 * FIRE_K, height: 720 * FIRE_K,
                mixBlendMode: "screen", filter: "contrast(1.2) brightness(1.1)",
                WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 7%, #000 34%, transparent 42%)",
                maskImage: "linear-gradient(to bottom, transparent 0%, #000 7%, #000 34%, transparent 42%)" }} />
            <div style={{ position: "absolute", left: 200, top: 300, width: 190, height: 90, mixBlendMode: "screen", opacity: 0.5 * tvFl,
              background: "radial-gradient(ellipse at 50% 60%, rgba(255,120,30,0.8), transparent 70%)" }} />
          </div>
          {/* firelight spill from the TV onto the wall and vines */}
          <div style={{ position: "absolute", left: 120, top: 120, width: 360, height: 340, mixBlendMode: "screen", opacity: 0.22 * tvFl,
            background: "radial-gradient(ellipse at 50% 55%, rgba(255,130,40,0.6), transparent 70%)" }} />

          {/* heater tube glow pulse + light on the deck */}
          <div style={{ position: "absolute", left: 1440, top: 170, width: 200, height: 400, mixBlendMode: "screen", opacity: 0.35 * heat,
            background: "radial-gradient(ellipse 40% 50% at 50% 50%, rgba(255,150,60,0.7), transparent 75%)" }} />
          <div style={{ position: "absolute", left: 1330, top: 600, width: 340, height: 200, mixBlendMode: "screen", opacity: 0.18 * heat,
            background: "radial-gradient(ellipse at 50% 30%, rgba(255,150,60,0.6), transparent 70%)" }} />

          {/* string-light bulbs: gentle breathing, never in step */}
          {BULBS.map(([x, y, s], i) => {
            const b = 0.82 + 0.1 * cyc(f, 5 + i, i * 1.7) + 0.06 * cyc(f, 13 + i * 2, i);
            return <div key={i} style={{ position: "absolute", left: x - 30 * s, top: y - 30 * s, width: 60 * s, height: 60 * s, borderRadius: "50%",
              mixBlendMode: "screen", opacity: 0.45 * b, background: "radial-gradient(circle, rgba(255,200,110,0.75), rgba(255,160,60,0.12) 45%, transparent 70%)" }} />;
          })}

          {/* candle / lantern glows */}
          {GLOWS.map(([x, y, s, k], i) => {
            const c = 0.72 + 0.16 * cyc(f, 71 + i * 13, i) + 0.12 * cyc(f, 131 + i * 7, i * 2.1);
            return <div key={i} style={{ position: "absolute", left: x - 34 * s, top: y - 34 * s, width: 68 * s, height: 68 * s, borderRadius: "50%",
              mixBlendMode: "screen", opacity: 0.5 * k * c, background: "radial-gradient(circle, rgba(255,190,100,0.8), rgba(255,140,50,0.15) 45%, transparent 70%)" }} />;
          })}
          {/* real flame flicker: the flame pixels themselves stretch and sway from the wick */}
          {FLAMES.map((fl, i) => {
            const sy = 1 + 0.07 * cyc(f, 97 + i * 31, i) + 0.04 * cyc(f, 173, i * 1.9);
            const sk = 3 * cyc(f, 59 + i * 17, i * 0.8);
            return (
              <div key={i} style={{ position: "absolute", left: fl.x, top: fl.y, width: fl.w, height: fl.h, overflow: "hidden",
                WebkitMaskImage: "radial-gradient(ellipse 50% 50% at 50% 55%, #000 55%, transparent 100%)",
                maskImage: "radial-gradient(ellipse 50% 50% at 50% 55%, #000 55%, transparent 100%)" }}>
                <div style={{ position: "absolute", inset: 0, transform: `scaleY(${sy}) skewX(${sk}deg)`, transformOrigin: "50% 100%" }}>
                  <Img src={src} style={{ position: "absolute", left: -fl.x, top: -fl.y, width: IW, height: IH }} />
                </div>
              </div>
            );
          })}

          <Curtain f={f} src={src} />
          <Steam f={f} />
          <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 62%, rgba(0,0,0,0.28))" }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
