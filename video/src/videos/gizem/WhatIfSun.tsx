// "What If" series #2: What if the Sun vanished? Real public-domain NASA photos + animated overlays.
// Photos: NASA (images.nasa.gov) — see video/public/whatif/sun/credits.json.
// Facts: sunlight travel time ~8 min 20 s; gravity changes propagate at light speed; surface below freezing within ~a week
// (Caltech, Popular Science, Live Science); deep oceans stay liquid under ice for a long time (Popular Science).
import React from "react";
import { interpolate, random } from "remotion";
import { buildStory, clamp, fontFamily, makeLineShort, RawScene, storyFrames } from "./LineKit";
import { VSEC } from "./vsec";
import { ease, Stars } from "./XmasKit";
import { Photo, PhotoScene, Pill, RealBadge, useT } from "./PhotoKit";

const V = VSEC.whatif_sun;
const RAW: RawScene[] = [
  ["hook", "8 minutes, 20 seconds", "8 minutes,", "", "If the Sun vanished right now, you wouldn't notice for 8 minutes and 20 seconds.", V.hook],
  ["why", "Light takes time", "time", "FACT", "That's how long sunlight takes to reach us. The light already on its way would keep arriving.", V.why],
  ["gravity", "Gravity is late too", "late", "FACT", "Earth would keep orbiting for those minutes too, because changes in gravity also travel at the speed of light.", V.gravity],
  ["dark", "Black sky", "Black", "", "Then the sky turns black, with only stars and slowly fading planets.", V.dark],
  ["fly", "Earth flies away", "flies away", "", "With nothing to circle, Earth would drift off in a straight line into deep space.", V.fly],
  ["cold", "Below freezing in a week", "a week", "", "Within about a week, the average surface temperature would drop below freezing.", V.cold],
  ["plants", "Plants go dark", "Plants", "", "Plants would stop making food, and most would die within weeks.", V.plants],
  ["deep", "Oceans under the ice", "Oceans", "", "But under thick ice, the deep oceans could stay liquid for a very long time, warmed from below.", V.deep],
  ["end", "Your 8 minutes?", "8 minutes?", "", "The Sun can't really vanish. But what would you do in those 8 minutes?", V.end],
];
export const WS_STORY = buildStory(RAW);
export const WS_FRAMES = storyFrames(WS_STORY);

const P = (id: string) => `whatif/sun/${id}.jpg`;
const PINK = "#ff5c8a", CYAN = "#6fe3ff", GOLD = "#ffcc00", ORANGE = "#ff9a3a";

const Timer: React.FC<{ x: number; y: number; secs: number; s?: number; c?: string }> = ({ x, y, secs, s = 1, c = "#fff" }) => {
  const m = Math.floor(secs / 60), ss = Math.floor(secs % 60);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-230} y={-95} width={460} height={150} rx={30} fill="#000" opacity={0.6} />
      <text x={0} y={30} textAnchor="middle" fontFamily={fontFamily} fontSize={120} fontWeight={900} fill={c}>{`${m}:${String(ss).padStart(2, "0")}`}</text>
    </g>
  );
};

const HookV: React.FC = () => {
  const { t } = useT();
  return (
    <PhotoScene credit="NASA / GSFC / SDO" photos={
      <Photo src={P("GSFC_20171208_Archive_e000790")} box={{ x: -80, y: 420, w: 1240, h: 1100 }} zoom={[1.0, 1.08]} />
    }>
      <Stars t={t} n={50} />
      <Timer x={540} y={1300} secs={500 - t} c={GOLD} />
      <RealBadge t={t} start={0.4} x={800} y={1690} />
    </PhotoScene>
  );
};

const WhyV: React.FC = () => {
  const { t } = useT();
  return (
    <PhotoScene credit="NASA (ISS crew photo) · orbital sunrise" photos={
      <Photo src={P("iss072e487315")} zoom={[1.8, 2.0]} pos="62% 50%" />
    }>
      {/* photons streaming from the sun to the right */}
      {new Array(18).fill(0).map((_, i) => {
        const p = (t * 0.45 + i / 18) % 1;
        return <circle key={i} cx={560 + p * 520} cy={900 + Math.sin(i * 1.7) * 160 * p} r={7} fill="#fff6c8" opacity={1 - p * 0.6} />;
      })}
      <Pill x={540} y={1300} text="8 min 20 s" s={56} c={GOLD} />
    </PhotoScene>
  );
};

const GravityV: React.FC = () => {
  const { t } = useT();
  const sunGone = ease((t - 1.2) * 2);
  const a = t * 0.55;
  const ex = 540 + Math.cos(a) * 340, ey = 980 + Math.sin(a) * 340;
  return (
    <PhotoScene credit="NASA (ISS crew photo, Terry Virts)" photos={
      <Photo src={P("iss043e193779")} zoom={[1.7, 1.8]} pos="50% 95%" filter="brightness(0.6)" />
    }>
      <circle cx={540} cy={980} r={340} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="12 12" opacity={0.6} />
      <circle cx={540} cy={980} r={110} fill={ORANGE} opacity={1 - sunGone} />
      <circle cx={540} cy={980} r={200} fill="url(#xglow)" opacity={1 - sunGone} />
      <circle cx={540} cy={980} r={110} fill="none" stroke={ORANGE} strokeWidth={4} strokeDasharray="10 10" opacity={sunGone} />
      <circle cx={ex} cy={ey} r={30} fill="#3a8fd8" stroke="#fff" strokeWidth={4} />
      <Pill x={540} y={1430 - 120} text="c = speed of light" s={42} c={CYAN} o={ease((t - 2) * 2)} />
    </PhotoScene>
  );
};

const DarkV: React.FC = () => {
  const { t } = useT();
  const dim = ease(t / 3);
  const planets: [number, number, string, number][] = [[260, 700, "Venus", 2.0], [800, 640, "Jupiter", 3.4], [640, 1150, "Saturn", 4.6]];
  return (
    <PhotoScene credit="NASA (ISS crew photo, Terry Virts)" photos={
      <Photo src={P("iss043e193779")} zoom={[1.7, 1.75]} pos="50% 95%" filter={`brightness(${0.55 - 0.35 * dim})`} />
    }>
      <Stars t={t} n={120} />
      {planets.map(([x, y, n, fade], i) => {
        const o = 1 - ease((t - fade) * 1.2);
        return (
          <g key={i} opacity={o}>
            <circle cx={x} cy={y} r={14} fill="#fff4c9" />
            <circle cx={x} cy={y} r={40} fill="url(#xspot)" />
            <text x={x} y={y - 34} textAnchor="middle" fontFamily={fontFamily} fontSize={30} fontWeight={800} fill="#fff">{n}</text>
          </g>
        );
      })}
    </PhotoScene>
  );
};

const FlyV: React.FC = () => {
  const { t } = useT();
  const z = interpolate(t, [0, 6], [3.2, 1.6], clamp);
  return (
    <PhotoScene credit="NASA (Artemis II crew photo)" photos={
      <Photo src={P("art002e014225")} zoom={[z, z]} pos="52% 55%" filter="brightness(1.4)" />
    }>
      <Stars t={t} n={40} />
      <line x1={140} y1={1260} x2={940} y2={640} stroke={CYAN} strokeWidth={5} strokeDasharray="18 14" strokeDashoffset={-t * 60} opacity={0.8} />
      <path d="M 900 640 L 950 630 L 925 676 Z" fill={CYAN} />
      <circle cx={540} cy={960} r={420} fill="none" stroke="#fff" strokeWidth={3} strokeDasharray="6 16" opacity={0.25} />
    </PhotoScene>
  );
};

const ColdV: React.FC = () => {
  const { t } = useT();
  const drop = ease((t - 0.6) * 0.5);
  const temp = Math.round(15 - 33 * drop);
  return (
    <PhotoScene credit="NASA / GSFC · Operation IceBridge" photos={
      <Photo src={P("GSFC_20171208_Archive_e000909")} zoom={[1.1, 1.25]} pos="40% 50%" filter={`saturate(${1 - 0.4 * drop})`} />
    }>
      <g transform="translate(880 1300)">
        <rect x={-34} y={-520} width={68} height={520} rx={34} fill="#fff" opacity={0.9} />
        <circle cx={0} cy={14} r={58} fill={temp > 0 ? "#ff6a3a" : "#4aa8ff"} />
        <rect x={-18} y={-260 - temp * 8} width={36} height={270 + temp * 8} rx={18} fill={temp > 0 ? "#ff6a3a" : "#4aa8ff"} />
        <line x1={-60} x2={60} y1={-260} y2={-260} stroke="#0b1033" strokeWidth={4} />
        <text x={-75} y={-250} textAnchor="end" fontFamily={fontFamily} fontSize={34} fontWeight={800} fill="#fff">0°C</text>
      </g>
      <Pill x={360} y={1300} text={`${temp}°C`} s={70} c={temp > 0 ? GOLD : CYAN} w={300} />
    </PhotoScene>
  );
};

const PlantsV: React.FC = () => {
  const { t } = useT();
  const g = ease((t - 0.5) * 0.5);
  return (
    <PhotoScene credit="NASA (ISS crew photo) · Bighorn National Forest, USA" photos={
      <Photo src={P("iss073e0420598")} zoom={[1.4, 1.6]} pos="55% 50%" filter={`grayscale(${g}) brightness(${1 - 0.35 * g})`} />
    }>
      {new Array(16).fill(0).map((_, i) => {
        const p = ((t * 0.3 + random(`lf${i}`)) % 1);
        const x = 120 + random(`lx${i}`) * 840 + Math.sin(t * 2 + i) * 40;
        return <path key={i} d="M 0 0 C 12 -18 30 -18 36 0 C 30 18 12 18 0 0 Z" fill={g > 0.5 ? "#8a7a4a" : "#4ac06a"}
          transform={`translate(${x} ${500 + p * 900}) rotate(${t * 120 + i * 40})`} opacity={0.9 * (1 - p)} />;
      })}
    </PhotoScene>
  );
};

const DeepV: React.FC = () => {
  const { t } = useT();
  return (
    <PhotoScene credit="NASA / GSFC · Operation IceBridge" photos={
      <Photo src={P("GSFC_20171208_Archive_e001527")} zoom={[1.6, 1.8]} pos="50% 55%" />
    }>
      {new Array(6).fill(0).map((_, i) => {
        const p = (t * 0.5 + i / 6) % 1;
        const x = 200 + i * 140;
        return (
          <g key={i} opacity={1 - p}>
            <line x1={x} y1={1380 - p * 300} x2={x} y2={1300 - p * 300} stroke={ORANGE} strokeWidth={10} strokeLinecap="round" />
            <path d={`M ${x - 18} ${1306 - p * 300} L ${x} ${1276 - p * 300} L ${x + 18} ${1306 - p * 300} Z`} fill={ORANGE} />
          </g>
        );
      })}
      <Pill x={540} y={600} text="liquid below" s={50} c={CYAN} o={ease((t - 1) * 2)} />
    </PhotoScene>
  );
};

const EndV: React.FC = () => {
  const { t } = useT();
  const back = ease((t - 0.3) * 1.2);
  return (
    <PhotoScene credit="NASA / GSFC / SDO" photos={
      <Photo src={P("GSFC_20171208_Archive_e000790")} box={{ x: -80, y: 420, w: 1240, h: 1100 }} zoom={[1.08, 1.0]} opacity={back} />
    }>
      <Stars t={t} n={50} />
      <Timer x={540} y={1300} secs={500} c={PINK} />
    </PhotoScene>
  );
};

export const WhatIfSunShort = makeLineShort({
  story: WS_STORY,
  visuals: { hook: HookV, why: WhyV, gravity: GravityV, dark: DarkV, fly: FlyV, cold: ColdV, plants: PlantsV, deep: DeepV, end: EndV },
  voiceDir: "gizem/whatif_sun/en",
  bed: "gizem/bed_clean_soul.m4a",
  Background: () => null,
  bg: "#03060f",
});
