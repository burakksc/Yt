import React from "react";
import { AbsoluteFill, Img, Loop, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FLICKER } from "./flicker";

// Cozy rooftop terrace, NYC skyline at night (user's photo, 1672x941).
// 60 s seamless loop (1800 frames @ 30 fps); every motion uses integer cycles per loop.
// Everything is drawn in image coordinates and scaled to the composition width.
export const ROOF_LOOP = 1800;
const IW = 1672, IH = 941;
const TAU = Math.PI * 2;
const cyc = (f: number, n: number, ph = 0) => Math.sin((TAU * n * f) / ROOF_LOOP + ph);
const hash = (i: number, s = 1) => Math.abs(Math.sin((i + 1) * 12.9898 + s * 78.233) * 43758.5453) % 1;

type Props = { plate?: string };

// TV screen (perspective quad) and where the flames should sit on the drawn logs
const TV_PTS: [number, number][] = [[180, 174], [386, 228], [384, 384], [180, 380]];
const TVB = { x: 170, y: 160, w: 230, h: 240 }; // box that holds the TV screen
// real flame footage (Mixkit 17158, keyed on black, 800x720, 20 s seamless loop); flames rise from the bottom edge
const TV_FIRE: { src: string; cx: number; base: number; k: number; lum: readonly number[] }[] = [
  { src: "cozy-roof/tv_fire_a.mp4", cx: 288, base: 344, k: 0.17, lum: FLICKER.tv_flames },
  { src: "cozy-roof/tv_fire_b.mp4", cx: 318, base: 349, k: 0.125, lum: FLICKER.tv_flames_b },
];
// real candle flame footage (Mixkit 48919, keyed, 180x340, 20 s loop); flame base (85, 300), flame height ~270
const CANDLES: { src: string; cx: number; base: number; h: number; lum: readonly number[]; glow: number }[] = [
  { src: "cozy-roof/candle_flame.mp4", cx: 894, base: 646, h: 40, lum: FLICKER.candle_flame, glow: 1 },
  { src: "cozy-roof/candle_flame_b.mp4", cx: 846, base: 648, h: 18, lum: FLICKER.candle_flame_b, glow: 0.6 },
];

const BULBS: [number, number, number][] = [
  [106, 79, 1.3], [245, 109, 1.1], [361, 115, 1], [431, 151, 0.6], [546, 121, 1], [569, 7, 1.1],
  [652, 112, 1], [800, 93, 1], [1000, 51, 1], [1131, 45, 1],
];
// [x, y, size, strength]
const GLOWS: [number, number, number, number][] = [
  [112, 452, 0.9, 0.8], [352, 492, 0.9, 0.7],
  [1127, 478, 0.8, 0.7], [1204, 486, 0.7, 0.6], [965, 530, 0.7, 0.6],
  [1382, 572, 0.7, 0.6], [1440, 590, 0.7, 0.6], [1618, 768, 0.8, 0.6],
];
const WINDOWS: [number, number][] = [
  [1081, 403], [1186, 336], [892, 424], [1372, 362], [1231, 355], [765, 344], [1272, 384], [1065, 372], [1327, 338], [944, 405],
];

/** Relight: a brighter copy of the plate, revealed in a soft ellipse; opacity follows the light source.
 *  Bounded to its own box (no full-frame layers: 4K renders glitch when many full-size layers stack up). */
const Relight: React.FC<{ src: string; x: number; y: number; rx: number; ry: number; o: number; filter?: string; clip?: [number, number][] }> = ({ src, x, y, rx, ry, o, filter = "brightness(1.55) sepia(0.25) saturate(1.15)", clip }) => {
  const L = Math.floor(x - rx), T = Math.floor(y - ry), W = Math.ceil(2 * rx), H = Math.ceil(2 * ry);
  const m = `radial-gradient(ellipse ${rx}px ${ry}px at ${x - L}px ${y - T}px, #000 0%, rgba(0,0,0,0.5) 45%, transparent 100%)`;
  return (
    <div style={{ position: "absolute", left: L, top: T, width: W, height: H, overflow: "hidden", opacity: o,
      clipPath: clip ? `polygon(${clip.map(([px, py]) => `${px - L}px ${py - T}px`).join(", ")})` : undefined,
      WebkitMaskImage: m, maskImage: m }}>
      <Img src={src} style={{ position: "absolute", left: -L, top: -T, width: IW, height: IH, filter }} />
    </div>
  );
};

const Steam: React.FC<{ f: number }> = ({ f }) => (
  <svg width={200} height={160} viewBox="680 540 200 160" style={{ position: "absolute", left: 680, top: 540 }}>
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

export const CozyRoof: React.FC<Props> = ({ plate = "cozy-roof/roof_plate_v2.png" }) => {
  const f = useCurrentFrame();
  const { width } = useVideoConfig();
  const S = width / IW;
  const pl = staticFile(plate);
  const tvL = (TV_FIRE[0].lum[f % 600] + TV_FIRE[1].lum[f % 600]) / 2;
  const camS = 1.012 + 0.008 * cyc(f, 1);
  const heat = 0.85 + 0.1 * cyc(f, 23) + 0.05 * cyc(f, 41, 0.7);
  const plane = f / 1200; // crosses during the first 40 s, hidden by the mask outside the sky
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: IW, height: IH, transform: `scale(${S})`, transformOrigin: "0 0", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, transform: `scale(${camS})`, transformOrigin: "52% 50%" }}>
          <Img src={pl} style={{ position: "absolute", width: IW, height: IH }} />

          {/* sky: drifting clouds + a distant plane, only where the photo shows sky */}
          <div style={{ position: "absolute", left: 600, top: 0, width: IW - 600, height: 480, overflow: "hidden",
            WebkitMaskImage: `url(${staticFile("cozy-roof/sky_mask.png")})`, maskImage: `url(${staticFile("cozy-roof/sky_mask.png")})`,
            WebkitMaskSize: `${IW}px ${IH}px`, maskSize: `${IW}px ${IH}px`, WebkitMaskPosition: "-600px 0px", maskPosition: "-600px 0px" }}>
            {[0, 1, 2].map((k) => (
              <Img key={k} src={staticFile("cozy-roof/clouds.png")} style={{ position: "absolute", top: 40, width: 1000, height: 260, opacity: 0.32,
                left: (k - 1) * 1000 + (f / ROOF_LOOP) * 1000 }} />
            ))}
            {plane < 1 && (
              <div style={{ position: "absolute", left: 50 + plane * 900, top: 66 - plane * 14 }}>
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

          {/* TV: flames removed from the photo (plate), real flame footage composited on the drawn logs */}
          <Relight src={pl} x={292} y={300} rx={120} ry={110} o={0.35 + 0.45 * tvL} clip={TV_PTS} filter="brightness(2.1) sepia(0.2) saturate(1.2)" />
          <div style={{ position: "absolute", left: TVB.x, top: TVB.y, width: TVB.w, height: TVB.h, overflow: "hidden", mixBlendMode: "screen",
            clipPath: `polygon(${TV_PTS.map(([px, py]) => `${px - TVB.x}px ${py - TVB.y}px`).join(", ")})` }}>
            {TV_FIRE.map((fi, i) => (
              <div key={i} style={{ position: "absolute", left: fi.cx - 400 * fi.k - TVB.x, top: fi.base - 720 * fi.k - TVB.y, width: 800 * fi.k, height: 720 * fi.k, mixBlendMode: "screen",
                transform: "rotate(10.5deg)", transformOrigin: "50% 100%", opacity: 1,
                WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 18%, #000 80%, transparent 100%), radial-gradient(ellipse 55% 100% at 50% 100%, #000 60%, transparent 100%)",
                maskImage: "linear-gradient(to bottom, transparent 0%, #000 18%, #000 80%, transparent 100%), radial-gradient(ellipse 55% 100% at 50% 100%, #000 60%, transparent 100%)",
                WebkitMaskComposite: "source-in", maskComposite: "intersect" }}>
                <Loop durationInFrames={600}>
                  <OffthreadVideo src={staticFile(fi.src)} muted style={{ width: "100%", height: "100%" }} />
                </Loop>
              </div>
            ))}
          </div>
          {/* firelight from the TV on the wall, vines and curtain, in step with the flames */}
          <Relight src={pl} x={285} y={280} rx={230} ry={200} o={0.12 + 0.22 * tvL} />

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
          {/* candles: real flame footage on the cleaned wicks, light on glass/table follows the flame */}
          {CANDLES.map((c, i) => {
            const L = c.lum[f % 600], k = c.h / 270;
            return (
              <React.Fragment key={i}>
                <Relight src={pl} x={c.cx} y={c.base - c.h * 0.4} rx={90 * c.glow} ry={70 * c.glow} o={(0.3 + 0.35 * L) * c.glow} />
                <div style={{ position: "absolute", left: c.cx - 85 * k, top: c.base - 300 * k, width: 180 * k, height: 340 * k, mixBlendMode: "screen" }}>
                  <Loop durationInFrames={600}>
                    <OffthreadVideo src={staticFile(c.src)} muted style={{ width: "100%", height: "100%" }} />
                  </Loop>
                </div>
              </React.Fragment>
            );
          })}

          <Curtain f={f} src={pl} />
          <Steam f={f} />
          <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 62%, rgba(0,0,0,0.28))" }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
