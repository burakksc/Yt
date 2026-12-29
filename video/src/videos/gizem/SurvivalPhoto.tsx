// Survival series, real-photo edition: public-domain NASA photos (landscapes, polar field camp, night sky,
// satellite views) + animated vector overlays. Photos: video/public/survival/ph/credits.json (images.nasa.gov).
// Facts: US Army FM 21-76 Survival (public domain): eating snow lowers body temperature, melt/purify first; three fires
// in a triangle or line = distress; ground-to-air signals; signal mirror. NPS / REI: three whistle blasts = help.
// Rule of threes is a common rough guideline (not exact limits), as the video says.
import React from "react";
import { buildStory, fontFamily, makeLineShort, RawScene, storyFrames } from "./LineKit";
import { VSEC } from "./vsec";
import { ease, Snow } from "./XmasKit";
import { Photo, PhotoScene, Pill, RealBadge, useT } from "./PhotoKit";

const P = (id: string) => `survival/ph/${id}.jpg`;
const GOLD = "#ffcc00", CYAN = "#6fe3ff", RED = "#ff5c5c", ORANGE = "#ff9a3a", GREEN = "#7be0a6";

/* ---------- small drawn helpers ---------- */
const Flame: React.FC<{ x: number; y: number; s?: number; t: number; seed?: number }> = ({ x, y, s = 1, t, seed = 0 }) => {
  const w = 1 + 0.08 * Math.sin(t * 11 + seed) + 0.05 * Math.sin(t * 17 + seed * 2);
  return (
    <g transform={`translate(${x} ${y}) scale(${s} ${s * w})`}>
      <circle cx={0} cy={-40} r={90} fill="url(#xglow)" />
      <path d="M 0 -110 C 30 -70 50 -40 40 -10 C 34 12 16 22 0 22 C -16 22 -34 12 -40 -10 C -50 -40 -20 -60 0 -110 Z" fill={ORANGE} />
      <path d="M 0 -60 C 14 -40 22 -24 18 -6 C 14 8 6 14 0 14 C -6 14 -14 8 -18 -6 C -22 -24 -10 -36 0 -60 Z" fill={GOLD} />
    </g>
  );
};
const Thermo: React.FC<{ x: number; y: number; v: number }> = ({ x, y, v }) => {
  // v: 1 warm .. 0 cold
  const c = v > 0.45 ? "#ff6a3a" : "#4aa8ff";
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-30} y={-420} width={60} height={420} rx={30} fill="#fff" opacity={0.9} />
      <circle cx={0} cy={14} r={52} fill={c} />
      <rect x={-16} y={-60 - 320 * v} width={32} height={70 + 320 * v} rx={16} fill={c} />
    </g>
  );
};
const Bottle: React.FC<{ x: number; y: number; fill: number; s?: number }> = ({ x, y, fill, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-60} y={-200} width={120} height={200} rx={26} fill="none" stroke="#fff" strokeWidth={8} />
    <rect x={-26} y={-240} width={52} height={44} rx={8} fill="none" stroke="#fff" strokeWidth={8} />
    <rect x={-52} y={-8 - 184 * fill} width={104} height={184 * fill} rx={18} fill={CYAN} opacity={0.85} />
  </g>
);
const Waves: React.FC<{ x: number; y: number; t: number; on: boolean; len: number; c?: string }> = ({ x, y, t, on, len, c = GOLD }) => (
  <g opacity={on ? 1 : 0}>
    {[0, 1, 2].map((i) => {
      const r = 60 + ((t * 2.2 + i / 3) % 1) * len;
      return <path key={i} d={`M ${x + r * 0.7} ${y - r * 0.7} A ${r} ${r} 0 0 1 ${x + r * 0.7} ${y + r * 0.7}`} fill="none" stroke={c} strokeWidth={10} strokeLinecap="round" opacity={1 - (r - 60) / len} />;
    })}
  </g>
);
const Whistle: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -150 -40 L 40 -40 A 70 70 0 1 1 -20 60 L -150 60 Z" fill="#ff7a2a" stroke="#fff" strokeWidth={8} />
    <rect x={-120} y={-20} width={60} height={22} rx={6} fill="#141a33" />
    <circle cx={60} cy={30} r={28} fill="#141a33" opacity={0.5} />
  </g>
);
const Heli: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <line x1={-120 * Math.abs(Math.cos(t * 30))} y1={-62} x2={120 * Math.abs(Math.cos(t * 30))} y2={-62} stroke="#fff" strokeWidth={8} />
    <rect x={-6} y={-62} width={12} height={22} fill="#fff" />
    <ellipse cx={0} cy={-10} rx={70} ry={38} fill="#fff" />
    <rect x={50} y={-22} width={110} height={18} rx={9} fill="#fff" />
    <ellipse cx={-28} cy={-14} rx={26} ry={18} fill={CYAN} />
    <line x1={-50} y1={36} x2={50} y2={36} stroke="#fff" strokeWidth={6} />
  </g>
);
const Big: React.FC<{ x: number; y: number; s: number; c?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, c = "#fff", o = 1, children }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={fontFamily} fontSize={s} fontWeight={900} fill={c} opacity={o}
    stroke="#000" strokeWidth={s / 30} paintOrder="stroke">{children}</text>
);

/* =========================== 1) Eat snow for water? =========================== */
const VS = VSEC.survival_snow;
const SNOW_RAW: RawScene[] = [
  ["hook", "Eat snow for water?", "snow", "MYTH", "Lost in the snow and thirsty? Eating snow looks like an easy fix.", VS.hook],
  ["heat", "It steals heat", "heat", "FACT", "But your body has to melt it, and that steals precious heat.", VS.heat],
  ["hypo", "Hypothermia risk", "Hypothermia", "", "In the cold, that can push you closer to hypothermia.", VS.hypo],
  ["air", "Snow is mostly air", "air", "FACT", "And snow is mostly air. A big pile makes only a little water.", VS.air],
  ["melt", "Melt it first", "Melt", "", "The safer move: melt it first, over a stove, a fire, or in a bottle kept inside your jacket.", VS.melt],
  ["boil", "Boil if you can", "Boil", "", "If you can, boil it too. Snow can hold dirt and germs.", VS.boil],
  ["breath", "Every breath costs water", "breath", "FACT", "Don't skip it, though. In cold air you lose water with every breath.", VS.breath],
  ["end", "Melt it. Don't eat it.", "Melt it.", "", "Melt it, don't eat it. Did you know this one?", VS.end],
];
export const SNOW_STORY = buildStory(SNOW_RAW);
export const SNOW_FRAMES = storyFrames(SNOW_STORY);

const SnHook: React.FC = () => {
  const { t } = useT();
  return (
    <PhotoScene credit="NASA / JPL-Caltech · Greenland field camp" photos={<Photo src={P("PIA24169")} zoom={[1.6, 1.75]} pos="62% 60%" />}>
      <Snow t={t} n={70} />
      <RealBadge t={t} start={0.4} x={780} y={720} />
      <Big x={540} y={1200} s={190} c={GOLD} o={ease((t - 0.8) * 2)}>?</Big>
    </PhotoScene>
  );
};
const SnHeat: React.FC = () => {
  const { t } = useT();
  const v = 1 - 0.75 * ease((t - 0.6) / 2.5);
  return (
    <PhotoScene credit="NASA · snowpack from the air" photos={<Photo src={P("PIA17774")} zoom={[1.5, 1.7]} filter="brightness(0.75)" />}>
      <Snow t={t} n={40} />
      {[0, 1, 2, 3].map((i) => {
        const p = (t * 0.6 + i / 4) % 1;
        return <path key={i} d={`M ${330 + i * 25} ${1180 - p * 300} q 20 -30 0 -60 q -20 -30 0 -60`} fill="none" stroke={RED} strokeWidth={8} strokeLinecap="round" opacity={(1 - p) * 0.9} />;
      })}
      <Thermo x={780} y={1260} v={v} />
      <Pill x={400} y={760} text="body heat ↓" s={52} c={RED} o={ease((t - 1) * 2)} />
    </PhotoScene>
  );
};
const SnHypo: React.FC = () => {
  const { t } = useT();
  const shake = Math.sin(t * 40) * 6 * ease((t - 0.8) * 2);
  return (
    <PhotoScene credit="NASA / GSFC · blizzard from orbit" photos={<Photo src={P("GSFC_20171208_Archive_e000807")} zoom={[1.6, 1.9]} />}>
      <Snow t={t} n={110} />
      <g transform={`translate(${shake} 0)`}><Pill x={540} y={1060} text="HYPOTHERMIA" s={76} c={RED} o={ease((t - 0.5) * 2)} /></g>
      <Thermo x={880} y={1300} v={0.1} />
    </PhotoScene>
  );
};
const SnAir: React.FC = () => {
  const { t } = useT();
  const m = ease((t - 0.8) / 2.4);
  return (
    <PhotoScene credit="NASA / JPL-Caltech · Greenland field camp" shade={1} photos={<Photo src={P("PIA24169")} zoom={[2.2, 2.3]} pos="50% 85%" filter="blur(6px) brightness(0.5)" />}>
      {/* big snow pile shrinking into a little water */}
      <path d={`M ${300 + 120 * m} 1250 Q 300 ${1250 - 420 * (1 - m)} 540 ${1250 - 520 * (1 - m) - 10} Q 780 ${1250 - 420 * (1 - m)} ${780 - 120 * m} 1250 Z`} fill="#f4f8ff" opacity={1 - m * 0.9} />
      <Bottle x={540} y={1280} fill={0.28 * m} s={0.9} />
      <Pill x={540} y={720} text="big pile → little water" s={50} c={CYAN} o={ease((t - 1.2) * 2)} />
    </PhotoScene>
  );
};
const SnMelt: React.FC = () => {
  const { t } = useT();
  const m = ease((t - 0.5) / 3);
  return (
    <PhotoScene credit="NASA / Glenn Benson · night sky" photos={<Photo src={P("KSC-20191031-PH-GEB01_0003")} zoom={[1.3, 1.4]} pos="50% 80%" />}>
      {/* pot on fire: snow melts to water */}
      <Flame x={340} y={1290} s={1.1} t={t} />
      <path d="M 220 1120 L 460 1120 L 440 1230 L 240 1230 Z" fill="#9aa6b8" stroke="#fff" strokeWidth={6} />
      <ellipse cx={340} cy={1120} rx={120} ry={22} fill={m < 0.5 ? "#f4f8ff" : CYAN} />
      <path d={`M 250 1120 Q 340 ${1050 + 70 * m} 430 1120`} fill="#f4f8ff" opacity={1 - m} />
      {/* bottle under the jacket */}
      <g opacity={ease((t - 1.6) * 2)}>
        <path d="M 660 1300 L 660 980 Q 760 900 860 980 L 860 1300 Z" fill="#3a6b4a" stroke="#fff" strokeWidth={6} />
        <Bottle x={760} y={1250} fill={0.2 + 0.5 * m} s={0.7} />
        <circle cx={760} cy={1150} r={120} fill="url(#xglow)" />
      </g>
    </PhotoScene>
  );
};
const SnBoil: React.FC = () => {
  const { t } = useT();
  const k = ease((t - 0.8) / 2.5);
  return (
    <PhotoScene credit="NASA / Glenn Benson · night sky" photos={<Photo src={P("KSC-20191031-PH-GEB01_0003")} zoom={[1.5, 1.6]} pos="50% 85%" />}>
      <Flame x={540} y={1300} s={1.4} t={t} />
      <path d="M 380 1080 L 700 1080 L 675 1220 L 405 1220 Z" fill="#9aa6b8" stroke="#fff" strokeWidth={6} />
      {new Array(9).fill(0).map((_, i) => {
        const p = (t * 1.3 + i / 9) % 1;
        return <circle key={i} cx={410 + i * 32} cy={1075 - p * 60} r={9} fill="#fff" opacity={(1 - p) * 0.9} />;
      })}
      {new Array(7).fill(0).map((_, i) => (
        <g key={i} opacity={1 - k} transform={`translate(${300 + i * 80} ${880 + (i % 3) * 50})`}>
          <circle r={18} fill={GREEN} /><circle r={30} fill="none" stroke={GREEN} strokeWidth={4} strokeDasharray="6 6" />
        </g>
      ))}
      <Pill x={540} y={760} text="germs ✕" s={52} c={GREEN} o={ease((t - 1.5) * 2)} />
    </PhotoScene>
  );
};
const SnBreath: React.FC = () => {
  const { t } = useT();
  return (
    <PhotoScene credit="NASA / JPL-Caltech · Greenland field camp" photos={<Photo src={P("PIA24169")} zoom={[2.4, 2.6]} pos="55% 62%" />}>
      {[0, 1, 2].map((i) => {
        const p = ((t + i * 0.9) % 2.7) / 2.7;
        return <ellipse key={i} cx={640 - p * 260} cy={820 - p * 120} rx={40 + p * 120} ry={24 + p * 60} fill="#fff" opacity={(1 - p) * 0.45} />;
      })}
      <Pill x={540} y={1240} text="water lost with every breath" s={40} c={CYAN} o={ease((t - 0.8) * 2)} />
    </PhotoScene>
  );
};
const SnEnd: React.FC = () => {
  const { t } = useT();
  return (
    <PhotoScene credit="NASA / JPL-Caltech · Greenland field camp" photos={<Photo src={P("PIA24169")} zoom={[1.75, 1.6]} pos="62% 60%" />}>
      <Snow t={t} n={60} />
      <Pill x={540} y={1120} text="MELT  ✓     EAT  ✕" s={60} c={GOLD} o={ease((t - 0.3) * 2)} />
    </PhotoScene>
  );
};
export const SurvivalSnowShort = makeLineShort({
  story: SNOW_STORY,
  visuals: { hook: SnHook, heat: SnHeat, hypo: SnHypo, air: SnAir, melt: SnMelt, boil: SnBoil, breath: SnBreath, end: SnEnd },
  voiceDir: "gizem/survival_snow/en", bed: "gizem/bed_clean_soul.m4a", Background: () => null, bg: "#03060f",
});

/* =========================== 2) Rule of threes =========================== */
const VT = VSEC.survival_three;
const THREE_RAW: RawScene[] = [
  ["hook", "The Rule of Threes", "Threes", "", "One simple rule tells you what matters first when you're lost.", VT.hook],
  ["air", "3 minutes: air", "3 minutes", "", "You can survive about three minutes without air.", VT.air],
  ["shelter", "3 hours: shelter", "3 hours", "", "About three hours without shelter in harsh weather.", VT.shelter],
  ["water", "3 days: water", "3 days", "", "About three days without water.", VT.water],
  ["food", "3 weeks: food", "3 weeks", "", "And about three weeks without food.", VT.food],
  ["rough", "Rough guides", "Rough", "", "These are rough guides, not exact limits.", VT.rough],
  ["order", "So: the order", "order", "", "But they show the order: breathe, stay warm, find water, and only then worry about food.", VT.order],
  ["end", "What would you find first?", "first?", "", "It's called the rule of threes. What would you look for first?", VT.end],
];
export const THREE_STORY = buildStory(THREE_RAW);
export const THREE_FRAMES = storyFrames(THREE_STORY);

const Card: React.FC<{ t: number; num: string; unit: string; c: string }> = ({ t, num, unit, c }) => {
  const p = ease((t - 0.3) * 2.5);
  return (
    <g transform={`translate(540 1130) scale(${0.6 + 0.4 * p})`} opacity={p}>
      <rect x={-300} y={-200} width={600} height={330} rx={40} fill="#000" opacity={0.6} />
      <Big x={0} y={40} s={230} c={c}>{num}</Big>
      <text x={0} y={105} textAnchor="middle" fontFamily={fontFamily} fontSize={58} fontWeight={900} fill="#fff" letterSpacing={6}>{unit}</text>
    </g>
  );
};
const ThHook: React.FC = () => {
  const { t } = useT();
  return (
    <PhotoScene credit="NASA / Glenn Benson · night sky" photos={<Photo src={P("KSC-20191031-PH-GEB01_0004")} zoom={[1.1, 1.2]} />}>
      <RealBadge t={t} start={0.4} x={780} y={720} />
      <Big x={540} y={1260} s={300} c={GOLD} o={ease((t - 0.7) * 2)}>3</Big>
    </PhotoScene>
  );
};
const ThAir: React.FC = () => {
  const { t } = useT();
  return (
    <PhotoScene credit="NASA · snowpack from the air" photos={<Photo src={P("PIA17774")} zoom={[1.5, 1.7]} filter="brightness(0.7)" />}>
      {[0, 1, 2].map((i) => {
        const p = ((t * 0.7 + i / 3) % 1);
        return <circle key={i} cx={540} cy={1130} r={160 + p * 260} fill="none" stroke={CYAN} strokeWidth={6} opacity={(1 - p) * 0.7} />;
      })}
      <Card t={t} num="3" unit="MINUTES · AIR" c={CYAN} />
    </PhotoScene>
  );
};
const ThShelter: React.FC = () => {
  const { t } = useT();
  return (
    <PhotoScene credit="NASA / JPL-Caltech · Greenland field camp" photos={<Photo src={P("PIA24169")} zoom={[1.6, 1.75]} pos="62% 60%" />}>
      <Snow t={t} n={50} o={0.6} />
      <Card t={t} num="3" unit="HOURS · SHELTER" c={ORANGE} />
    </PhotoScene>
  );
};
const ThWater: React.FC = () => {
  const { t } = useT();
  return (
    <PhotoScene credit="NASA Ames · desert field site" photos={<Photo src={P("ARC-2007-ACD09-0255-002")} zoom={[1.5, 1.65]} pos="50% 60%" />}>
      <Card t={t} num="3" unit="DAYS · WATER" c={CYAN} />
    </PhotoScene>
  );
};
const ThFood: React.FC = () => {
  const { t } = useT();
  return (
    <PhotoScene credit="NASA / Glenn Benson · night sky" photos={<Photo src={P("KSC-20191031-PH-GEB01_0003")} zoom={[1.3, 1.4]} pos="50% 80%" />}>
      <Flame x={540} y={1330} s={0.8} t={t} />
      <Card t={t} num="3" unit="WEEKS · FOOD" c={GREEN} />
    </PhotoScene>
  );
};
const ThRough: React.FC = () => {
  const { t } = useT();
  return (
    <PhotoScene credit="NASA (ISS photo) · Andes from orbit" photos={<Photo src={P("iss074e0546820")} zoom={[1.4, 1.55]} />}>
      <Big x={540} y={1180} s={260} c={GOLD} o={ease((t - 0.3) * 2)}>≈</Big>
      <Pill x={540} y={1300} text="not exact limits" s={48} c="#fff" o={ease((t - 0.8) * 2)} />
    </PhotoScene>
  );
};
const ThOrder: React.FC = () => {
  const { t } = useT();
  const items: [string, string][] = [["1  AIR", CYAN], ["2  SHELTER", ORANGE], ["3  WATER", CYAN], ["4  FOOD", GREEN]];
  return (
    <PhotoScene credit="NASA / GSFC · blizzard from orbit" photos={<Photo src={P("GSFC_20171208_Archive_e000807")} zoom={[1.7, 1.8]} filter="brightness(0.45) blur(3px)" />}>
      {items.map(([s, c], i) => {
        const p = ease((t - 0.4 - i * 0.9) * 2.5);
        return (
          <g key={i} opacity={p} transform={`translate(${(1 - p) * -200} 0)`}>
            <rect x={230} y={620 + i * 175} width={620} height={130} rx={30} fill="#000" opacity={0.55} />
            <text x={290} y={710 + i * 175} fontFamily={fontFamily} fontSize={78} fontWeight={900} fill={c}>{s}</text>
          </g>
        );
      })}
    </PhotoScene>
  );
};
const ThEnd: React.FC = () => {
  const { t } = useT();
  return (
    <PhotoScene credit="NASA / JPL-Caltech · Greenland field camp" photos={<Photo src={P("PIA24169")} zoom={[1.45, 1.35]} pos="62% 60%" />}>
      <Big x={540} y={1240} s={220} c={GOLD} o={ease((t - 0.3) * 2)}>?</Big>
    </PhotoScene>
  );
};
export const SurvivalThreeShort = makeLineShort({
  story: THREE_STORY,
  visuals: { hook: ThHook, air: ThAir, shelter: ThShelter, water: ThWater, food: ThFood, rough: ThRough, order: ThOrder, end: ThEnd },
  voiceDir: "gizem/survival_three/en", bed: "gizem/bed_clean_soul.m4a", Background: () => null, bg: "#03060f",
});

/* =========================== 3) Signal for help: three =========================== */
const VG = VSEC.survival_signal;
const SIG_RAW: RawScene[] = [
  ["hook", "Remember one number", "number", "", "If you're ever lost, remember one number: three.", VG.hook],
  ["three", "3 = HELP", "HELP", "FACT", "Three of anything is a widely known signal for help.", VG.three],
  ["whistle", "3 blasts, pause, repeat", "3 blasts", "", "Three blasts on a whistle, a pause, then three more.", VG.whistle],
  ["why", "Louder than your voice", "Louder", "", "A whistle carries much farther than your voice, and it won't wear you out.", VG.why],
  ["fires", "3 fires at night", "3 fires", "", "At night, survival manuals describe three fires in a triangle or a line.", VG.fires],
  ["ground", "Big shapes on the ground", "ground", "", "In open ground, make big shapes like SOS that can be seen from the air.", VG.ground],
  ["mirror", "Flash a mirror", "mirror", "", "On a sunny day, a mirror flash can be seen from many miles away.", VG.mirror],
  ["end", "Three blasts.", "Three", "", "Three blasts. Now you know. Send this to someone who hikes.", VG.end],
];
export const SIG_STORY = buildStory(SIG_RAW);
export const SIG_FRAMES = storyFrames(SIG_STORY);

/** whistle pattern: blast 0.35 s, gap 0.25 s, x3, then 1.2 s pause */
const blastOn = (t: number) => { const c = t % 3.0; return c < 1.8 && c % 0.6 < 0.35; };

const SgHook: React.FC = () => {
  const { t } = useT();
  return (
    <PhotoScene credit="NASA / Glenn Benson · night sky" photos={<Photo src={P("KSC-20191031-PH-GEB01_0004")} zoom={[1.1, 1.2]} />}>
      <RealBadge t={t} start={0.4} x={780} y={720} />
      <Big x={540} y={1260} s={320} c={GOLD} o={ease((t - 0.6) * 2)}>3</Big>
    </PhotoScene>
  );
};
const SgThree: React.FC = () => {
  const { t } = useT();
  return (
    <PhotoScene credit="NASA / Ben Smegelsky · full moon" photos={<Photo src={P("KSC-20220612-PH-JBS01_0034")} zoom={[1.6, 1.7]} pos="50% 40%" />}>
      {[0, 1, 2].map((i) => {
        const p = ease((t - 0.4 - i * 0.35) * 3);
        const pulse = 1 + 0.08 * Math.sin(t * 6 + i);
        return <circle key={i} cx={300 + i * 240} cy={1060} r={80 * p * pulse} fill={RED} stroke="#fff" strokeWidth={8} />;
      })}
      <Pill x={540} y={1290} text="= HELP" s={70} c={GOLD} o={ease((t - 1.6) * 2)} />
    </PhotoScene>
  );
};
const SgWhistle: React.FC = () => {
  const { t } = useT();
  const on = blastOn(t);
  const n = t % 3.0 < 1.8 ? Math.min(3, Math.floor((t % 3.0) / 0.6) + 1) : 3;
  return (
    <PhotoScene credit="NASA · snowpack from the air" photos={<Photo src={P("PIA17774")} zoom={[1.6, 1.8]} filter="brightness(0.6)" />}>
      <g transform={`translate(0 ${on ? -6 : 0})`}><Whistle x={420} y={1080} s={1.2} /></g>
      <Waves x={540} y={1080} t={t} on={on} len={260} />
      {[0, 1, 2].map((i) => <circle key={i} cx={420 + i * 110} cy={1300} r={30} fill={i < n ? GOLD : "#fff"} opacity={i < n ? 1 : 0.3} />)}
      <Pill x={540} y={780} text={t % 3.0 < 1.8 ? "BLAST" : "pause…"} s={56} c={GOLD} />
    </PhotoScene>
  );
};
const SgWhy: React.FC = () => {
  const { t } = useT();
  const v = ease((t - 0.3) * 1.5), w = ease((t - 1.3) * 0.8);
  return (
    <PhotoScene credit="NASA (ISS photo) · Andes from orbit" photos={<Photo src={P("iss074e0546820")} zoom={[1.5, 1.6]} filter="brightness(0.6)" />}>
      <text x={110} y={930} fontFamily={fontFamily} fontSize={44} fontWeight={900} fill="#fff">VOICE</text>
      <rect x={110} y={955} width={860} height={34} rx={17} fill="#fff" opacity={0.15} />
      <rect x={110} y={955} width={260 * v} height={34} rx={17} fill="#fff" />
      <text x={110} y={1130} fontFamily={fontFamily} fontSize={44} fontWeight={900} fill={GOLD}>WHISTLE</text>
      <rect x={110} y={1155} width={860} height={34} rx={17} fill="#fff" opacity={0.15} />
      <rect x={110} y={1155} width={860 * w} height={34} rx={17} fill={GOLD} />
    </PhotoScene>
  );
};
const SgFires: React.FC = () => {
  const { t } = useT();
  const pts: [number, number][] = [[540, 980], [380, 1240], [700, 1240]];
  return (
    <PhotoScene credit="NASA / Glenn Benson · night sky" photos={<Photo src={P("KSC-20191031-PH-GEB01_0003")} zoom={[1.3, 1.4]} pos="50% 80%" />}>
      <path d="M 540 980 L 380 1240 L 700 1240 Z" fill="none" stroke={GOLD} strokeWidth={5} strokeDasharray="14 12" opacity={ease((t - 2) * 2)} />
      {pts.map(([x, y], i) => <g key={i} opacity={ease((t - 0.4 - i * 0.5) * 3)}><Flame x={x} y={y} s={0.9} t={t} seed={i * 2} /></g>)}
    </PhotoScene>
  );
};
const SgGround: React.FC = () => {
  const { t } = useT();
  const letters = ["S", "O", "S"];
  return (
    <PhotoScene credit="NASA Ames · desert field site" photos={<Photo src={P("ARC-2007-ACD09-0255-002")} zoom={[1.5, 1.65]} pos="50% 60%" />}>
      {letters.map((l, i) => (
        <g key={i} opacity={ease((t - 0.4 - i * 0.6) * 3)}>
          <Big x={300 + i * 240} y={1230} s={250} c={ORANGE}>{l}</Big>
        </g>
      ))}
      <Heli x={540 + Math.sin(t * 0.8) * 40} y={720} s={0.9} t={t} />
    </PhotoScene>
  );
};
const SgMirror: React.FC = () => {
  const { t } = useT();
  const flash = 0.5 + 0.5 * Math.sin(t * 9);
  return (
    <PhotoScene credit="NASA Ames · desert field site" photos={<Photo src={P("ARC-2007-ACD09-0255-002")} zoom={[1.7, 1.8]} pos="50% 40%" />}>
      <circle cx={260} cy={1150} r={36} fill="#fff" opacity={0.6 + 0.4 * flash} />
      <circle cx={260} cy={1150} r={150} fill="url(#xspot)" opacity={flash} />
      <line x1={260} y1={1150} x2={840} y2={700} stroke="#fff" strokeWidth={10} opacity={0.4 + 0.6 * flash} strokeLinecap="round" />
      <Heli x={860} y={690} s={0.7} t={t} />
      <Pill x={540} y={1330} text="seen for miles" s={50} c={GOLD} o={ease((t - 1) * 2)} />
    </PhotoScene>
  );
};
const SgEnd: React.FC = () => {
  const { t } = useT();
  const on = blastOn(t);
  return (
    <PhotoScene credit="NASA / Glenn Benson · night sky" photos={<Photo src={P("KSC-20191031-PH-GEB01_0004")} zoom={[1.2, 1.1]} />}>
      <g transform={`translate(0 ${on ? -6 : 0})`}><Whistle x={420} y={1180} s={1} /></g>
      <Waves x={530} y={1180} t={t} on={on} len={220} />
      <Heli x={700 + Math.sin(t * 0.7) * 60} y={760} s={0.7} t={t} />
    </PhotoScene>
  );
};
export const SurvivalSignalShort = makeLineShort({
  story: SIG_STORY,
  visuals: { hook: SgHook, three: SgThree, whistle: SgWhistle, why: SgWhy, fires: SgFires, ground: SgGround, mirror: SgMirror, end: SgEnd },
  voiceDir: "gizem/survival_signal/en", bed: "gizem/bed_clean_soul.m4a", Background: () => null, bg: "#03060f",
});
