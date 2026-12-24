// "What If" series #1: What if the Moon vanished? Real public-domain NASA photos + animated overlays.
// Photos: NASA (images.nasa.gov) — see video/public/whatif/moon/credits.json.
// Facts: NOAA (sun's tidal force ~half the Moon's), coral spawning after full moon (Great Barrier Reef),
// Moon stabilising Earth's axial tilt (scientific consensus, long-term effect hedged with "scientists think").
import React from "react";
import { interpolate, random } from "remotion";
import { BigQ, buildStory, clamp, makeLineShort, RawScene, storyFrames } from "./LineKit";
import { VSEC } from "./vsec";
import { ease, Stars } from "./XmasKit";
import { Photo, PhotoScene, Pill, RealBadge, useT } from "./PhotoKit";

const V = VSEC.whatif_moon;
const RAW: RawScene[] = [
  ["hook", "What if the Moon vanished?", "vanished?", "", "What if the Moon vanished tonight?", V.hook],
  ["night", "Darker nights", "Darker", "", "First, nights would get much darker. Moonlight would be gone forever.", V.night],
  ["tides", "Tides: about 1/3", "1/3", "FACT", "Tides would shrink to about a third of their size, because the Moon drives most of them.", V.tides],
  ["life", "Life runs on Moon time", "Moon", "", "Many sea creatures time their lives by the Moon. Many corals spawn a few nights after a full moon.", V.life],
  ["tilt", "Earth's tilt: 23°", "23°", "FACT", "The Moon also helps keep Earth's tilt steady, at about 23 degrees.", V.tilt],
  ["wobble", "A wobbling planet", "wobbling", "THEORY", "Without it, scientists think that tilt could swing much more over millions of years.", V.wobble],
  ["seasons", "Extreme seasons", "Extreme", "", "That could make the seasons far more extreme.", V.seasons],
  ["eclipse", "No more eclipses", "No more", "", "And no Moon means no total solar eclipses. Ever.", V.eclipse],
  ["end", "Would you miss it?", "miss it?", "", "Would you miss the Moon?", V.end],
];
export const WM_STORY = buildStory(RAW);
export const WM_FRAMES = storyFrames(WM_STORY);

const P = (id: string) => `whatif/moon/${id}.jpg`;
const PINK = "#ff5c8a", CYAN = "#6fe3ff", GOLD = "#ffcc00";

const HookV: React.FC = () => {
  const { t } = useT();
  const gone = ease((t - 1.5) * 1.6);
  return (
    <PhotoScene credit="NASA / GSFC (LRO)" photos={
      <Photo src={P("GSFC_20171208_Archive_e000868")} box={{ x: -60, y: 400, w: 1200, h: 1200 }} zoom={[1.0, 1.06]} opacity={1 - gone} />
    }>
      <Stars t={t} n={70} />
      {gone > 0 && new Array(60).fill(0).map((_, i) => {
        const a = random(`ma${i}`) * Math.PI * 2, r0 = random(`mr${i}`) * 420;
        const d = gone * (200 + random(`md${i}`) * 500);
        return <circle key={i} cx={540 + Math.cos(a) * (r0 + d)} cy={1000 + Math.sin(a) * (r0 + d)} r={3 + random(`ms${i}`) * 7}
          fill="#d8d8d8" opacity={(1 - gone) * 0.9 + 0.1 * (1 - gone)} />;
      })}
      <RealBadge t={t} start={0.2} y={1690} x={790} />
    </PhotoScene>
  );
};

const NightV: React.FC = () => {
  const { t } = useT();
  const dark = ease((t - 0.8) * 0.8);
  return (
    <PhotoScene credit="NASA (ISS crew photo)" photos={
      <Photo src={P("iss067e302248")} zoom={[1.0, 1.12]} pos="72% 55%" panX={[30, -30]} filter={`brightness(${1.25 - 0.4 * dark})`} />
    }>
      <circle cx={840} cy={560} r={150} fill="url(#xspot)" opacity={1 - dark} />
      <circle cx={840} cy={560} r={62} fill="#f1ede0" opacity={1 - dark} />
      <circle cx={820} cy={545} r={10} fill="#d4cfbe" opacity={1 - dark} />
      <circle cx={858} cy={580} r={8} fill="#d4cfbe" opacity={1 - dark} />
    </PhotoScene>
  );
};

const TidesV: React.FC = () => {
  const { t } = useT();
  const shrink = ease((t - 1.0) * 0.8);
  const h = 420 - 280 * shrink;
  const wav = Math.sin(t * 3) * 10;
  return (
    <PhotoScene credit="NASA (ISS crew photo) · King Sound, Australia" photos={
      <Photo src={P("iss040e089959")} zoom={[1.5, 1.7]} pos="35% 40%" panX={[0, -80]} />
    }>
      <g transform="translate(860 1320)">
        <rect x={-70} y={-440} width={140} height={440} rx={18} fill="#000" opacity={0.5} />
        <rect x={-50} y={-h + wav} width={100} height={h - wav - 20} rx={10} fill={CYAN} opacity={0.9} />
        <line x1={-80} x2={80} y1={-420} y2={-420} stroke="#fff" strokeWidth={4} strokeDasharray="10 8" />
        <text x={-100} y={-410} textAnchor="end" fontSize={30} fontWeight={800} fill="#fff" fontFamily="sans-serif">today</text>
      </g>
      <Pill x={330} y={1250} text={`${Math.round(100 - 67 * shrink)}%`} s={64} c={CYAN} w={260} />
    </PhotoScene>
  );
};

const LifeV: React.FC = () => {
  const { t } = useT();
  return (
    <PhotoScene credit="NASA / GSFC / LaRC / JPL, MISR Team · Great Barrier Reef" photos={
      <Photo src={P("PIA03401")} zoom={[1.2, 1.45]} pos="60% 40%" panY={[40, -60]} />
    }>
      {/* full moon above, coral "spawn" rising */}
      <circle cx={830} cy={560} r={70} fill="#f1ede0" />
      <circle cx={830} cy={560} r={140} fill="url(#xspot)" />
      {new Array(40).fill(0).map((_, i) => {
        const p = (t * 0.35 + random(`cs${i}`)) % 1;
        return <circle key={i} cx={150 + random(`cx${i}`) * 780 + Math.sin(t + i) * 12} cy={1350 - p * 700} r={4 + random(`cr${i}`) * 6}
          fill={i % 3 ? "#ffc4d6" : "#fff2b0"} opacity={0.85 * (1 - p)} />;
      })}
    </PhotoScene>
  );
};

const Axis: React.FC<{ ang: number; cx: number; cy: number; len: number; c?: string }> = ({ ang, cx, cy, len, c = GOLD }) => {
  const r = (ang * Math.PI) / 180;
  const dx = Math.sin(r) * len, dy = -Math.cos(r) * len;
  return (
    <g>
      <line x1={cx - dx} y1={cy - dy} x2={cx + dx} y2={cy + dy} stroke={c} strokeWidth={8} strokeLinecap="round" />
      <circle cx={cx + dx} cy={cy + dy} r={12} fill={c} />
    </g>
  );
};

const TiltV: React.FC = () => {
  const { t } = useT();
  const a = 23.4 * ease((t - 0.6) * 1.5);
  return (
    <PhotoScene credit="NASA / NOAA / GSFC / Suomi NPP / Norman Kuring" photos={
      <Photo src={P("GSFC_20171208_Archive_e001386")} box={{ x: 90, y: 500, w: 900, h: 900 }} zoom={[1.0, 1.04]} round />
    }>
      <Stars t={t} n={50} />
      <line x1={540} y1={470} x2={540} y2={1430} stroke="#fff" strokeWidth={3} strokeDasharray="10 10" opacity={0.6} />
      <Axis ang={a} cx={540} cy={950} len={540} />
      <path d={`M 540 520 A 430 430 0 0 1 ${540 + Math.sin((a * Math.PI) / 180) * 430} ${950 - Math.cos((a * Math.PI) / 180) * 430}`} stroke={GOLD} strokeWidth={5} fill="none" />
      <Pill x={860} y={600} text="23.4°" s={52} w={230} o={ease((t - 1) * 2)} />
    </PhotoScene>
  );
};

const WobbleV: React.FC = () => {
  const { t } = useT();
  const a = 23.4 + Math.sin(t * 2.2) * 24 * ease((t - 0.5) * 0.8);
  return (
    <PhotoScene credit="NASA / NOAA / GSFC / Suomi NPP / Norman Kuring" photos={
      <div style={{ position: "absolute", inset: 0, transform: `rotate(${(a - 23.4) * 0.5}deg)` }}>
        <Photo src={P("GSFC_20171208_Archive_e001386")} box={{ x: 90, y: 500, w: 900, h: 900 }} zoom={[1.0, 1.0]} round />
      </div>
    }>
      <Stars t={t} n={50} />
      <Axis ang={a} cx={540} cy={950} len={540} c={PINK} />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M ${540 - 200 - i * 60} ${400 + i * 10} Q 540 ${330 - i * 20} ${740 + i * 60} ${400 + i * 10}`} stroke={PINK} strokeWidth={5} fill="none" opacity={0.5 - i * 0.12} />
      ))}
      <Pill x={540} y={1290} text="? °" s={56} c={PINK} w={200} />
    </PhotoScene>
  );
};

const SeasonsV: React.FC = () => {
  const { t } = useT();
  const sw = Math.sin(t * 3);
  return (
    <PhotoScene credit="NASA / GSFC / Reto Stöckli" photos={
      <Photo src={P("GSFC_20171208_Archive_e002130")} box={{ x: 140, y: 560, w: 800, h: 800 }} zoom={[1.0, 1.05]} round />
    }>
      <Stars t={t} n={40} />
      {/* thermometer swinging hot/cold */}
      <g transform="translate(900 1260)">
        <rect x={-30} y={-420} width={60} height={420} rx={30} fill="#fff" />
        <circle cx={0} cy={10} r={52} fill={sw > 0 ? "#ff4a3a" : "#4aa8ff"} />
        <rect x={-16} y={-200 - sw * 190} width={32} height={210 + sw * 190} rx={16} fill={sw > 0 ? "#ff4a3a" : "#4aa8ff"} />
      </g>
      <text x={220} y={600} fontSize={110} opacity={Math.max(0, sw)}>☀️</text>
      <text x={220} y={600} fontSize={110} opacity={Math.max(0, -sw)}>❄️</text>
    </PhotoScene>
  );
};

const EclipseV: React.FC = () => {
  const { t } = useT();
  const x = ease((t - 1.6) * 0.9);
  return (
    <PhotoScene credit="NASA / Carla Thomas · 2017 total solar eclipse" photos={
      <Photo src={P("AFRC2017-0233-009")} zoom={[2.2, 2.5]} pos="48% 45%" />
    }>
      <g opacity={x} transform="translate(540 960)">
        <line x1={-260} y1={-260} x2={260} y2={260} stroke={PINK} strokeWidth={28} strokeLinecap="round" />
        <line x1={260} y1={-260} x2={-260} y2={260} stroke={PINK} strokeWidth={28} strokeLinecap="round" />
      </g>
      <RealBadge t={t} start={0.3} x={540} y={1240} />
    </PhotoScene>
  );
};

const EndV: React.FC = () => {
  const { t } = useT();
  const fade = interpolate(t, [0.4, 2.2], [1, 0.25], clamp);
  return (
    <PhotoScene credit="NASA · Apollo 17 Earthrise" photos={
      <Photo src={P("as17-152-23272")} zoom={[1.1, 1.2]} pos="40% 50%" opacity={fade + 0.2} />
    }>
      <BigQ t={t} start={0.5} x={800} y={760} size={170} />
    </PhotoScene>
  );
};

export const WhatIfMoonShort = makeLineShort({
  story: WM_STORY,
  visuals: { hook: HookV, night: NightV, tides: TidesV, life: LifeV, tilt: TiltV, wobble: WobbleV, seasons: SeasonsV, eclipse: EclipseV, end: EndV },
  voiceDir: "gizem/whatif_moon/en",
  bed: "gizem/bed_clean_soul.m4a",
  Background: () => null,
  bg: "#03060f",
});
