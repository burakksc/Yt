// "What If" series #3: a tunnel through Earth. Real NASA photos + animated cutaway overlays.
// Photos: NASA (images.nasa.gov) — see video/public/whatif/tunnel/credits.json.
// Facts: fall time ~42 min (uniform density) / ~38 min (realistic density, Klotz 2015) -> "roughly 40 minutes";
// inner core ~5,000+ °C; Kola Superdeep Borehole 12,262 m; Earth diameter 12,742 km.
import React from "react";
import { interpolate } from "remotion";
import { BigQ, buildStory, clamp, fontFamily, makeLineShort, RawScene, storyFrames } from "./LineKit";
import { VSEC } from "./vsec";
import { ease, Stars } from "./XmasKit";
import { Photo, PhotoScene, Pill, RealBadge, useT } from "./PhotoKit";

const V = VSEC.whatif_tunnel;
const RAW: RawScene[] = [
  ["hook", "Jump through Earth?", "through", "", "What if you dug a tunnel straight through Earth, and jumped in?", V.hook],
  ["fall", "About 40 minutes", "40 minutes", "FACT", "With no air in the way, you'd fall all the way through, and reach the other side in roughly 40 minutes.", V.fall],
  ["speed", "Satellite speed", "Satellite", "", "At the center, you'd be moving at least as fast as a satellite in orbit.", V.speed],
  ["back", "Back and forth", "forth", "", "Then you'd slow down, stop at the far surface, and fall back. Back and forth, forever.", V.back],
  ["heat", "Core: ~5,000°C", "5,000°C", "FACT", "There's a problem. Earth's inner core is around 5,000 degrees Celsius, close to the surface of the Sun.", V.heat],
  ["spin", "Hit the wall", "wall", "", "And Earth's spin would slam you into the tunnel wall, unless it ran from pole to pole.", V.spin],
  ["deep", "Deepest hole: 12 km", "12 km", "FACT", "In real life, the deepest hole ever drilled is the Kola Superdeep Borehole in Russia. Just over 12 kilometers.", V.deep],
  ["tiny", "Only 0.1%", "0.1%", "", "That's only about a tenth of a percent of the way through.", V.tiny],
  ["end", "Would you jump?", "jump?", "", "So, would you jump?", V.end],
];
export const WT_STORY = buildStory(RAW);
export const WT_FRAMES = storyFrames(WT_STORY);

const P = (id: string) => `whatif/tunnel/${id}.jpg`;
const PINK = "#ff5c8a", CYAN = "#6fe3ff", GOLD = "#ffcc00", GREEN = "#4ad68a";
const CX = 540, CY = 950, R = 430;
const EARTH = "GSFC_20171208_Archive_e001386";

const Earth: React.FC<{ id?: string; r?: number; rot?: number }> = ({ id = EARTH, r = R, rot = 0 }) => (
  <div style={{ position: "absolute", inset: 0, transform: `rotate(${rot}deg)`, transformOrigin: `${CX}px ${CY}px` }}>
    <Photo src={P(id)} box={{ x: CX - r, y: CY - r, w: 2 * r, h: 2 * r }} zoom={[1.0, 1.0]} round />
  </div>
);

/** Right half cut away to show the layers. */
const Cutaway: React.FC<{ o?: number }> = ({ o = 1 }) => (
  <g opacity={o}>
    <clipPath id="half"><rect x={CX} y={CY - R - 5} width={R + 10} height={2 * R + 10} /></clipPath>
    <g clipPath="url(#half)">
      <circle cx={CX} cy={CY} r={R} fill="#7a4a2a" />
      <circle cx={CX} cy={CY} r={R * 0.95} fill="#c0562a" />
      <circle cx={CX} cy={CY} r={R * 0.55} fill="#ff8a2a" />
      <circle cx={CX} cy={CY} r={R * 0.19} fill="#ffe27a" />
    </g>
  </g>
);

const Tunnel: React.FC<{ len?: number; c?: string }> = ({ len = 1, c = "#0b0b14" }) => (
  <line x1={CX} y1={CY - R - 10} x2={CX} y2={CY - R - 10 + (2 * R + 20) * len} stroke={c} strokeWidth={26} strokeLinecap="round" />
);

const Faller: React.FC<{ y: number; s?: number }> = ({ y, s = 1 }) => (
  <g transform={`translate(${CX} ${y}) scale(${s})`}>
    <circle r={20} fill={GOLD} stroke="#000" strokeWidth={4} />
    <line x1={-26} y1={-14} x2={26} y2={-14} stroke={GOLD} strokeWidth={8} strokeLinecap="round" />
  </g>
);

const HookV: React.FC = () => {
  const { t } = useT();
  const dig = ease((t - 0.4) * 1.0);
  const jump = ease((t - 2.4) * 2);
  return (
    <PhotoScene credit="NASA / NOAA / GSFC / Suomi NPP / Norman Kuring" photos={<Earth />}>
      <Stars t={t} n={60} />
      <Tunnel len={dig} />
      <Faller y={CY - R - 25 + jump * 110} />
      <RealBadge t={t} start={0.3} x={800} y={1690} />
    </PhotoScene>
  );
};

const FallV: React.FC = () => {
  const { t } = useT();
  const p = interpolate(t, [0.6, 7], [0, 1], clamp);
  const y = CY - Math.cos(p * Math.PI) * R;
  return (
    <PhotoScene credit="NASA / NOAA / GSFC / Suomi NPP / Norman Kuring" photos={<Earth />}>
      <Stars t={t} n={60} />
      <Cutaway />
      <Tunnel />
      <Faller y={y} />
      <Pill x={CX} y={1440 - 70} text={`${Math.round(40 * p)} min`} s={58} c={GOLD} w={240} />
    </PhotoScene>
  );
};

const SpeedV: React.FC = () => {
  const { t } = useT();
  return (
    <PhotoScene credit="NASA · ISS seen from Space Shuttle Atlantis (STS-132)" photos={
      <Photo src={P("s132e013215")} zoom={[1.3, 1.5]} pos="50% 45%" panX={[40, -40]} />
    }>
      {new Array(16).fill(0).map((_, i) => {
        const x = ((t * 1800 + i * 210) % 1500) - 300;
        return <line key={i} x1={x} x2={x + 160} y1={480 + ((i * 83) % 760)} y2={480 + ((i * 83) % 760)} stroke="#fff" strokeWidth={4} opacity={0.45} strokeLinecap="round" />;
      })}
      <Pill x={CX} y={1300} text="≥ 8 km per second" s={50} c={CYAN} o={ease((t - 0.8) * 2)} />
    </PhotoScene>
  );
};

const BackV: React.FC = () => {
  const { t } = useT();
  const y = CY - Math.cos(t * 1.2) * R;
  return (
    <PhotoScene credit="NASA / NOAA / GSFC / Suomi NPP / Norman Kuring" photos={<Earth />}>
      <Stars t={t} n={60} />
      <Cutaway o={0.85} />
      <Tunnel />
      <Faller y={y} />
      <path d={`M 700 ${CY - 240} L 700 ${CY + 240}`} stroke={CYAN} strokeWidth={8} markerEnd="" />
      <path d={`M 684 ${CY + 210} L 700 ${CY + 246} L 716 ${CY + 210} Z`} fill={CYAN} />
      <path d={`M 684 ${CY - 210} L 700 ${CY - 246} L 716 ${CY - 210} Z`} fill={CYAN} />
      <Pill x={CX} y={1440 - 70} text="∞" s={70} c={CYAN} w={160} />
    </PhotoScene>
  );
};

const HeatV: React.FC = () => {
  const { t } = useT();
  const glow = 0.7 + 0.3 * Math.sin(t * 4);
  return (
    <PhotoScene credit="NASA / GSFC / SDO (Sun)" photos={
      <Photo src={P("GSFC_20171208_Archive_e000790")} box={{ x: 560, y: 520, w: 560, h: 500 }} zoom={[1.0, 1.06]} />
    }>
      <Stars t={t} n={40} />
      {/* core cut on the left */}
      <g transform="translate(300 760)">
        <circle r={230} fill="#7a4a2a" />
        <circle r={200} fill="#c0562a" />
        <circle r={120} fill="#ff8a2a" />
        <circle r={55} fill="#ffe27a" opacity={glow} />
        <circle r={110} fill="url(#xglow)" opacity={glow} />
      </g>
      <text x={300} y={1060} textAnchor="middle" fontFamily={fontFamily} fontSize={40} fontWeight={800} fill="#fff">Earth's core</text>
      <text x={840} y={1080} textAnchor="middle" fontFamily={fontFamily} fontSize={40} fontWeight={800} fill="#fff">Sun's surface</text>
      <text x={570} y={790} textAnchor="middle" fontFamily={fontFamily} fontSize={80} fontWeight={900} fill={GOLD}>≈</text>
      <Pill x={CX} y={1300} text="~5,000 °C" s={60} c={GOLD} w={340} />
    </PhotoScene>
  );
};

const SpinV: React.FC = () => {
  const { t } = useT();
  const hit = ease((t - 1.4) * 3);
  const good = ease((t - 3.4) * 2);
  const ang = t * 18;
  return (
    <PhotoScene credit="NASA / GSFC / Reto Stöckli" photos={<Earth id="GSFC_20171208_Archive_e002130" rot={ang} />}>
      <Stars t={t} n={60} />
      <g transform={`rotate(${ang} ${CX} ${CY})`} opacity={1 - good}>
        <line x1={CX - R * 0.7} y1={CY - R * 0.7} x2={CX + R * 0.7} y2={CY + R * 0.7} stroke="#0b0b14" strokeWidth={26} strokeLinecap="round" />
      </g>
      <g opacity={hit * (1 - good)}>
        <circle cx={CX + 40} cy={CY - 40} r={70} fill={PINK} opacity={0.5} />
        <text x={CX + 40} y={CY - 20} textAnchor="middle" fontFamily={fontFamily} fontSize={60} fontWeight={900} fill="#fff">BAM!</text>
      </g>
      <g opacity={good}>
        <line x1={CX} y1={CY - R - 40} x2={CX} y2={CY + R + 40} stroke={GREEN} strokeWidth={14} strokeLinecap="round" strokeDasharray="20 14" />
        <text x={CX + 40} y={CY - R - 20} fontFamily={fontFamily} fontSize={36} fontWeight={800} fill={GREEN}>N</text>
        <text x={CX + 40} y={CY + R + 50} fontFamily={fontFamily} fontSize={36} fontWeight={800} fill={GREEN}>S</text>
      </g>
    </PhotoScene>
  );
};

const DeepV: React.FC = () => {
  const { t } = useT();
  const d = ease((t - 1.0) * 0.6);
  return (
    <PhotoScene credit="NASA / NOAA / GSFC / Suomi NPP / Norman Kuring" photos={
      <Photo src={P(EARTH)} box={{ x: -900, y: 560, w: 2880, h: 2880 }} zoom={[1.0, 1.0]} round />
    } shade={0.8}>
      <Stars t={t} n={40} />
      {/* surface line and drill */}
      <rect x={520} y={560} width={40} height={10 + 24 * d} fill={GOLD} />
      <path d={`M 510 ${570 + 24 * d} L 540 ${600 + 24 * d} L 570 ${570 + 24 * d} Z`} fill={GOLD} />
      <Pill x={CX} y={760} text="12.3 km" s={50} c={GOLD} w={240} o={ease((t - 1.5) * 2)} />
      <Pill x={CX} y={1300} text="Earth: 12,742 km" s={46} c="#fff" w={420} />
      <line x1={CX} y1={800} x2={CX} y2={1220} stroke="#fff" strokeWidth={4} strokeDasharray="10 10" opacity={0.6} />
    </PhotoScene>
  );
};

const TinyV: React.FC = () => {
  const { t } = useT();
  const z = interpolate(t, [0, 3.6], [1, 0.25], clamp);
  return (
    <PhotoScene credit="NASA / NOAA / GSFC / Suomi NPP / Norman Kuring" photos={
      <Photo src={P(EARTH)} box={{ x: CX - R * z * 2.2, y: CY - R * z * 2.2, w: R * z * 4.4, h: R * z * 4.4 }} zoom={[1.0, 1.0]} round />
    }>
      <Stars t={t} n={60} />
      <line x1={CX} y1={CY - R * z * 2.2} x2={CX} y2={CY - R * z * 2.2 + 4} stroke={GOLD} strokeWidth={10} />
      <Pill x={CX} y={1330} text="0.1%" s={80} c={GOLD} w={280} />
    </PhotoScene>
  );
};

const EndV: React.FC = () => {
  const { t } = useT();
  return (
    <PhotoScene credit="NASA / NOAA / GSFC / Suomi NPP / Norman Kuring" photos={<Earth />}>
      <Stars t={t} n={60} />
      <Tunnel />
      <Faller y={CY - R - 25} />
      <BigQ t={t} start={0.3} x={820} y={620} size={160} />
    </PhotoScene>
  );
};

export const WhatIfTunnelShort = makeLineShort({
  story: WT_STORY,
  visuals: { hook: HookV, fall: FallV, speed: SpeedV, back: BackV, heat: HeatV, spin: SpinV, deep: DeepV, tiny: TinyV, end: EndV },
  voiceDir: "gizem/whatif_tunnel/en",
  bed: "gizem/bed_clean_soul.m4a",
  Background: () => null,
  bg: "#03060f",
});
