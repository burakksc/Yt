// Short: "El Charro Negro" — Mexican folk legend, animated flat-gradient vector.
// Story sources: Cultura Colectiva (legend of the Charro Negro), Chilango (leyenda del charro negro).
// Told as folklore ("the story says", "in some versions"); no claim it is real.
import React from "react";
import { interpolate } from "remotion";
import { BigQ, buildStory, clamp, makeLineShort, RawScene, storyFrames, W, H } from "./LineKit";
import { VSEC } from "./vsec";
import { ease, Scene, Stars, useK } from "./XmasKit";

const V = VSEC.charro;
const RAW: RawScene[] = [
  ["hook", "Never say yes", "yes", "", "In Mexico, there's a legend about a rider you should never say yes to.", V.hook],
  ["look", "El Charro Negro", "Negro", "", "He's called El Charro Negro: a horseman in a black charro suit, his face hidden under a wide hat.", V.look],
  ["road", "Lonely roads", "Lonely", "", "He appears at night, on lonely roads, to people traveling alone.", V.road],
  ["horse", "Eyes of fire", "fire", "", "Some say his black horse has eyes that glow red, like fire.", V.horse],
  ["offer", "A bag of gold", "gold", "", "He holds out a bag of gold coins, and offers it to you.", V.offer],
  ["past", "A deal with the devil", "devil", "", "The story says he was once a poor young man, who made a deal with the devil for wealth.", V.past],
  ["flee", "No escape", "escape", "", "When he tried to run from the deal, the devil took his soul.", V.flee],
  ["replace", "Take his place", "place", "", "In some versions, whoever takes his gold takes his place, and becomes the next Charro Negro.", V.replace],
  ["end", "Would you take it?", "take it?", "", "So, if a rider in black offered you gold on a dark road, would you take it?", V.end],
];
export const CHA_STORY = buildStory(RAW);
export const CHA_FRAMES = storyFrames(CHA_STORY);

const NIGHT = "#0a0a1c", DUST = "#3a2a36", BLOOD = "#ff2a2a", SILVER = "#d8dde6";

const RedGlow: React.FC = () => (
  <defs><radialGradient id="redglow"><stop offset="0" stopColor="#ff2a2a" stopOpacity="0.55" /><stop offset="1" stopColor="#ff2a2a" stopOpacity="0" /></radialGradient></defs>
);

const Sky: React.FC<{ t: number; moon?: [number, number] }> = ({ t, moon = [780, 560] }) => (
  <>
    <rect width={W} height={H} fill="url(#xnight)" />
    <rect width={W} height={H} fill={NIGHT} opacity={0.45} />
    <Stars t={t} n={50} />
    <circle cx={moon[0]} cy={moon[1]} r={150} fill="#fff4c9" opacity={0.12} />
    <circle cx={moon[0]} cy={moon[1]} r={90} fill="#f4ecd0" />
    <circle cx={moon[0] - 25} cy={moon[1] - 15} r={14} fill="#ddd2b0" />
    <circle cx={moon[0] + 22} cy={moon[1] + 25} r={10} fill="#ddd2b0" />
  </>
);

const Desert: React.FC<{ y?: number }> = ({ y = 1180 }) => (
  <>
    <path d={`M 0 ${y - 140} L 180 ${y - 260} L 330 ${y - 150} L 520 ${y - 300} L 720 ${y - 160} L 900 ${y - 250} L 1080 ${y - 150} L 1080 ${y} L 0 ${y} Z`} fill="#1a1530" />
    <rect x={0} y={y} width={W} height={H - y} fill={DUST} />
    <path d={`M 470 ${y} L 610 ${y} L 900 ${H} L 180 ${H} Z`} fill="#4a3a40" />
  </>
);

const Cactus: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#121a1a">
    <rect x={-22} y={-260} width={44} height={260} rx={22} />
    <path d="M -22 -140 L -70 -140 L -70 -210" stroke="#121a1a" strokeWidth={34} strokeLinecap="round" fill="none" />
    <path d="M 22 -110 L 68 -110 L 68 -190" stroke="#121a1a" strokeWidth={34} strokeLinecap="round" fill="none" />
  </g>
);

const Fog: React.FC<{ t: number; y: number; o?: number }> = ({ t, y, o = 0.35 }) => (
  <>{[0, 1, 2].map((i) => (
    <ellipse key={i} cx={((t * (20 + i * 10) + i * 400) % 1600) - 260} cy={y + i * 40} rx={420} ry={50} fill="#b8b8d0" opacity={o} />
  ))}</>
);

/** Rider on horse, silhouette, facing left. eyes: red glow strength. */
const Rider: React.FC<{ x: number; y: number; s?: number; t: number; eyes?: number; gallop?: number; color?: string }> = ({ x, y, s = 1, t, eyes = 1, gallop = 0.3, color = "#050508" }) => {
  const g = Math.sin(t * 10) * gallop;
  return (
    <g transform={`translate(${x} ${y + Math.abs(g) * -12}) scale(${s})`} fill={color}>
      {/* legs */}
      {[-90, -55, 60, 95].map((lx, i) => (
        <rect key={i} x={lx - 9} y={-70} width={18} height={90} rx={8} transform={`rotate(${(i % 2 ? 1 : -1) * g * 25} ${lx} -70)`} />
      ))}
      <ellipse cx={0} cy={-100} rx={130} ry={55} />
      {/* neck & head */}
      <path d="M -100 -120 L -150 -230 L -200 -240 L -215 -205 L -170 -190 L -120 -90 Z" />
      <path d="M -160 -235 L -150 -270 L -140 -232 Z" />
      <circle cx={-180} cy={-222} r={7} fill={BLOOD} opacity={eyes} style={{ filter: `drop-shadow(0 0 10px ${BLOOD})` }} />
      {/* tail */}
      <path d={`M 125 -115 Q ${175 + g * 20} -60 ${160 + g * 30} 0`} stroke={color} strokeWidth={20} fill="none" strokeLinecap="round" />
      {/* rider */}
      <path d="M -30 -150 L -20 -260 L 40 -260 L 50 -150 Z" />
      <circle cx={10} cy={-290} r={26} />
      <ellipse cx={10} cy={-308} rx={95} ry={16} />
      <path d="M -25 -310 Q 10 -370 45 -310 Z" />
      {[0, 1, 2].map((i) => <circle key={i} cx={40} cy={-240 + i * 28} r={5} fill={SILVER} />)}
    </g>
  );
};

/** Charro close-up: hat brim shading face, silver buttons. */
const CharroClose: React.FC<{ t: number }> = ({ t }) => (
  <g transform={`translate(540 1300)`}>
    <path d="M -300 0 C -280 -250 -200 -380 0 -400 C 200 -380 280 -250 300 0 Z" fill="#08080c" />
    <path d="M -120 -380 L 0 -200 L 120 -380" stroke={SILVER} strokeWidth={6} fill="none" />
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <circle cx={-170} cy={-300 + i * 70} r={11} fill={SILVER} />
        <circle cx={170} cy={-300 + i * 70} r={11} fill={SILVER} />
      </g>
    ))}
    <path d="M -50 -400 L -40 -470 L 40 -470 L 50 -400 Z" fill="#08080c" />
    <ellipse cx={0} cy={-540} rx={95} ry={110} fill="#0d0d14" />
    {/* glinting eyes in the shadow */}
    <circle cx={-30} cy={-545} r={6} fill={BLOOD} opacity={0.6 + 0.4 * Math.sin(t * 2)} style={{ filter: `drop-shadow(0 0 8px ${BLOOD})` }} />
    <circle cx={30} cy={-545} r={6} fill={BLOOD} opacity={0.6 + 0.4 * Math.sin(t * 2)} style={{ filter: `drop-shadow(0 0 8px ${BLOOD})` }} />
    {/* sombrero */}
    <ellipse cx={0} cy={-610} rx={330} ry={62} fill="#050508" />
    <path d="M -330 -610 Q 0 -560 330 -610" stroke={SILVER} strokeWidth={8} fill="none" />
    <path d="M -110 -615 Q -100 -760 0 -770 Q 100 -760 110 -615 Z" fill="#050508" />
    <path d="M -108 -640 Q 0 -620 108 -640" stroke={SILVER} strokeWidth={10} fill="none" />
  </g>
);

const GoldBag: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 2) * 6}) scale(${s})`}>
    <circle r={160} fill="url(#xglow)" />
    <path d="M -80 -40 C -130 20 -110 110 0 110 C 110 110 130 20 80 -40 Z" fill="#8a6a3a" />
    <path d="M -50 -40 L -70 -90 L 70 -90 L 50 -40 Z" fill="#7a5a2a" />
    <rect x={-60} y={-52} width={120} height={14} rx={7} fill="#3a2a14" />
    <circle cx={0} cy={30} r={34} fill="url(#xgold)" />
    <text x={0} y={44} textAnchor="middle" fontSize={40} fontWeight={900} fill="#7a4a0a">$</text>
    {new Array(5).fill(0).map((_, i) => {
      const a = t * 2 + i * 1.3;
      return <path key={i} d="M 0 -10 L 3 -3 L 10 0 L 3 3 L 0 10 L -3 3 L -10 0 L -3 -3 Z" fill="#fff6c8"
        transform={`translate(${Math.cos(a) * 120} ${Math.sin(a) * 90}) scale(${0.6 + 0.6 * Math.abs(Math.sin(t * 4 + i))})`} />;
    })}
  </g>
);

// ---------------- scenes ----------------

const HookV: React.FC = () => {
  const { t } = useK();
  const s = interpolate(t, [0, 5], [0.35, 0.75], clamp);
  return (
    <Scene push={0.04}>
      <Sky t={t} />
      <Desert />
      <Cactus x={160} y={1240} s={0.9} />
      <Cactus x={930} y={1260} s={0.7} />
      <Rider x={560} y={1180 + s * 100} s={s} t={t} />
      <Fog t={t} y={1200} />
    </Scene>
  );
};

const LookV: React.FC = () => {
  const { t } = useK();
  return (
    <Scene push={0.07}>
      <rect width={W} height={H} fill="url(#xnight)" />
      <rect width={W} height={H} fill={NIGHT} opacity={0.5} />
      <circle cx={540} cy={800} r={460} fill="#6a6aa0" opacity={0.12} />
      <CharroClose t={t} />
      <Fog t={t} y={1300} o={0.25} />
    </Scene>
  );
};

const RoadV: React.FC = () => {
  const { t } = useK();
  const wx = interpolate(t, [0, 5], [420, 560], clamp);
  return (
    <Scene>
      <Sky t={t} moon={[240, 600]} />
      <Desert />
      <Cactus x={900} y={1260} />
      {/* lone traveler with lantern, walking away */}
      <g transform={`translate(${wx} 1360)`}>
        <path d="M -30 0 L -22 -120 L 22 -120 L 30 0 Z" fill="#2a2a3a" />
        <circle cx={0} cy={-150} r={26} fill="#2a2a3a" />
        <g transform={`translate(40 ${-70 + Math.sin(t * 5) * 4})`}>
          <circle r={80} fill="url(#xglow)" />
          <rect x={-12} y={-18} width={24} height={30} rx={5} fill="#ffd27a" />
        </g>
      </g>
      {/* distant rider appearing */}
      <g opacity={ease((t - 2.2) * 2)}>
        <Rider x={600} y={1100} s={0.22} t={t} gallop={0} />
      </g>
      <Fog t={t} y={1240} o={0.3} />
    </Scene>
  );
};

const HorseV: React.FC = () => {
  const { t } = useK();
  const glow = ease((t - 0.8) * 2.5);
  const breath = (t * 0.7) % 1;
  return (
    <Scene push={0.07}>
      <rect width={W} height={H} fill="url(#xnight)" />
      <rect width={W} height={H} fill={NIGHT} opacity={0.55} />
      {/* big horse head facing left */}
      <g transform="translate(560 1250) scale(1.5)">
        <path d="M 200 200 C 180 40 120 -120 40 -200 L -40 -230 C -120 -230 -220 -170 -250 -110 C -270 -70 -250 -40 -210 -40 L -110 -50 C -60 -40 -20 40 0 200 Z" fill="#06060a" />
        <path d="M 10 -210 L 30 -290 L 70 -200 Z" fill="#06060a" />
        <path d="M 40 -200 C 120 -150 180 0 210 200 L 240 200 C 210 0 160 -160 70 -220 Z" fill="#14141f" />
        <circle cx={-90} cy={-150} r={16} fill={BLOOD} opacity={glow} style={{ filter: `drop-shadow(0 0 ${16 + 10 * Math.sin(t * 4)}px ${BLOOD})` }} />
        <circle cx={-90} cy={-150} r={46} fill={BLOOD} opacity={0.18 * glow} />
        <ellipse cx={-235} cy={-70} rx={8} ry={5} fill="#222" />
      </g>
      {/* breath steam */}
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={170 - (breath + i * 0.2) * 160} cy={1150 - (breath + i * 0.2) * 40} r={20 + (breath + i * 0.2) * 40} fill="#ccd" opacity={0.25 * (1 - breath)} />
      ))}
    </Scene>
  );
};

const OfferV: React.FC = () => {
  const { t } = useK();
  const reach = ease((t - 0.2) * 1.6);
  return (
    <Scene push={0.06}>
      <rect width={W} height={H} fill="url(#xnight)" />
      <rect width={W} height={H} fill={NIGHT} opacity={0.5} />
      {/* black-gloved arm reaching from the dark */}
      <path d={`M 1100 ${700 - 40 * reach} Q ${900 - 120 * reach} 820 ${760 - 140 * reach} 900`} stroke="#050508" strokeWidth={90} strokeLinecap="round" fill="none" />
      {[0, 1, 2].map((i) => <circle key={i} cx={1000 - i * 70 - 120 * reach} cy={760 + i * 30} r={7} fill={SILVER} />)}
      <GoldBag x={700 - 140 * reach} y={1010} s={1.1} t={t} />
    </Scene>
  );
};

const PastV: React.FC = () => {
  const { t } = useK();
  const devil = ease((t - 1.6) * 2);
  const sign = interpolate(t, [3.0, 5.0], [0, 1], clamp);
  return (
    <Scene push={0.05}>
      <rect width={W} height={H} fill="url(#xwarm)" />
      <circle cx={760} cy={880} r={420} fill={BLOOD} opacity={0.18 * devil} />
      {/* poor young man */}
      <g transform="translate(300 1300)">
        <path d="M -70 0 L -55 -230 L 55 -230 L 70 0 Z" fill="#e8dcc0" />
        <circle cx={0} cy={-275} r={44} fill="#c99a72" />
        <ellipse cx={0} cy={-305} rx={90} ry={16} fill="#d8b878" />
        <path d="M -36 -308 Q 0 -360 36 -308 Z" fill="#d8b878" />
        <rect x={-50} y={-120} width={22} height={60} fill="#b8a888" />
      </g>
      {/* devil silhouette with horns */}
      <g opacity={devil} transform="translate(780 1300)">
        <path d="M -110 0 C -100 -250 -60 -330 0 -340 C 60 -330 100 -250 110 0 Z" fill="#1a0508" />
        <circle cx={0} cy={-390} r={58} fill="#1a0508" />
        <path d="M -40 -430 Q -70 -500 -30 -520 Q -50 -480 -20 -440 Z" fill="#1a0508" />
        <path d="M 40 -430 Q 70 -500 30 -520 Q 50 -480 20 -440 Z" fill="#1a0508" />
        <circle cx={-18} cy={-395} r={7} fill={BLOOD} /><circle cx={18} cy={-395} r={7} fill={BLOOD} />
      </g>
      {/* contract */}
      <g opacity={ease((t - 2.6) * 2)} transform="translate(540 800)">
        <rect x={-150} y={-110} width={300} height={220} rx={10} fill="url(#xparch)" />
        {[0, 1, 2].map((i) => <rect key={i} x={-110} y={-70 + i * 40} width={220} height={10} rx={5} fill="#5a3a1a" opacity={0.6} />)}
        <path d={`M -100 70 q 30 -30 60 0 t 60 0 t 60 0`} stroke={BLOOD} strokeWidth={6} fill="none" strokeDasharray={`${sign * 220} 400`} />
      </g>
      {/* coins rain */}
      {sign > 0.6 && new Array(8).fill(0).map((_, i) => (
        <circle key={i} cx={180 + i * 100} cy={600 + ((t * 300 + i * 70) % 700)} r={18} fill="url(#xgold)" />
      ))}
    </Scene>
  );
};

const FleeV: React.FC = () => {
  const { t } = useK();
  const x = interpolate(t, [0, 4.6], [900, 260], clamp);
  const catchP = ease((t - 2.2) * 1.5);
  return (
    <Scene push={0.04}>
      <RedGlow />
      <Sky t={t} moon={[820, 560]} />
      <Desert />
      <Rider x={x} y={1320} s={0.85} t={t} gallop={1} color="#14141c" />
      {/* red shadow closing in */}
      <circle cx={x + 520 - 380 * catchP} cy={1180} r={260 + 80 * catchP} fill="url(#redglow)" />
      {new Array(5).fill(0).map((_, i) => {
        const a = t * 1.5 + i * 1.25;
        return <path key={i} d={`M ${x + 560 - 380 * catchP} 1180 Q ${x + 440 - 360 * catchP + Math.cos(a) * 80} ${1060 + Math.sin(a) * 120} ${x + 330 - 300 * catchP} ${1120 + Math.sin(a + 1) * 140}`}
          stroke={BLOOD} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.35 + 0.3 * catchP} />;
      })}
      {new Array(6).fill(0).map((_, i) => (
        <circle key={i} cx={x + 160 + i * 40 + ((t * 200) % 40)} cy={1340 - (i % 3) * 14} r={16 + i * 3} fill="#5a4a50" opacity={0.4} />
      ))}
    </Scene>
  );
};

const ReplaceV: React.FC = () => {
  const { t } = useK();
  const pass = ease((t - 0.6) * 1.8);
  const turn = ease((t - 2.8) * 1.5);
  const hat = ease((t - 4.2) * 2.5);
  const coat = turn;
  return (
    <Scene push={0.05}>
      <Sky t={t} moon={[200, 560]} />
      <Desert />
      {/* the traveler */}
      <g transform="translate(560 1360)">
        <path d="M -80 0 L -60 -260 L 60 -260 L 80 0 Z" fill={coat > 0.5 ? "#08080c" : "#6a7a9a"} opacity={1} />
        <path d="M -80 0 L -60 -260 L 60 -260 L 80 0 Z" fill="#08080c" opacity={coat} />
        {coat > 0.3 && [0, 1, 2].map((i) => <circle key={i} cx={-40} cy={-220 + i * 60} r={8} fill={SILVER} opacity={coat} />)}
        <circle cx={0} cy={-300} r={46} fill={turn > 0.5 ? "#141420" : "#c99a72"} />
        <g opacity={hat} transform={`translate(0 ${-30 * (1 - hat)})`}>
          <ellipse cx={0} cy={-338} rx={150} ry={26} fill="#050508" />
          <path d="M -55 -340 Q -50 -420 0 -425 Q 50 -420 55 -340 Z" fill="#050508" />
          <path d="M -150 -338 Q 0 -310 150 -338" stroke={SILVER} strokeWidth={6} fill="none" />
          <circle cx={-16} cy={-300} r={5} fill={BLOOD} /><circle cx={16} cy={-300} r={5} fill={BLOOD} />
        </g>
      </g>
      {/* gold bag moving into his hands */}
      <GoldBag x={900 - 260 * pass} y={1180 - 40 * pass} s={0.6} t={t} />
      {/* the old charro fading */}
      <g opacity={1 - turn}>
        <Rider x={920} y={1220} s={0.55} t={t} gallop={0} />
      </g>
    </Scene>
  );
};

const EndV: React.FC = () => {
  const { t } = useK();
  return (
    <Scene push={0.05}>
      <Sky t={t} moon={[540, 700]} />
      <Desert />
      <g transform="translate(540 960)">
        <Rider x={0} y={0} s={0.9} t={t} gallop={0} />
      </g>
      <GoldBag x={230} y={1300} s={0.6} t={t} />
      <Fog t={t} y={1180} o={0.3} />
      <BigQ t={t} start={1.0} x={860} y={1100} size={150} />
    </Scene>
  );
};

export const CharroAnimShort = makeLineShort({
  story: CHA_STORY,
  visuals: { hook: HookV, look: LookV, road: RoadV, horse: HorseV, offer: OfferV, past: PastV, flee: FleeV, replace: ReplaceV, end: EndV },
  voiceDir: "gizem/charro/en",
  bed: "gizem/bed_clean_soul.m4a",
  Background: () => null,
  bg: "#0a0a1c",
});

