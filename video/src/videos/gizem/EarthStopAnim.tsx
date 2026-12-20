// Short: "What if Earth stopped spinning for one second?" — animated flat-gradient vector.
// Sources: Space.com, Live Science, Astronomy.com (what if Earth stopped spinning); CORDIS / Sky at Night (day length +~1.8 ms per century).
import React from "react";
import { BigQ, buildStory, makeLineShort, RawScene, storyFrames, W, H } from "./LineKit";
import { VSEC } from "./vsec";
import { ease, GOLD, Scene, Stars, Txt, useK } from "./XmasKit";

const V = VSEC.earthstop;
const RAW: RawScene[] = [
  ["hook", "Earth stops for 1 second", "1 second", "", "What if Earth stopped spinning, for just one second?", V.hook],
  ["speed", "1,670 km/h", "1,670", "FACT", "Right now, at the equator, the ground beneath you moves at about 1,670 kilometers per hour.", V.speed],
  ["feel", "Why you don't feel it", "feel", "", "You don't feel it, because everything moves with you: the air, the oceans, and you.", V.feel],
  ["stop", "The ground stops. You don't.", "You don't.", "", "But if the ground suddenly stopped, you wouldn't. You'd keep flying east at that speed.", V.stop],
  ["wind", "Supersonic winds", "winds", "", "So would the air. Winds far faster than any hurricane would sweep the planet.", V.wind],
  ["ocean", "Oceans on the move", "Oceans", "", "The oceans would keep moving too, crashing onto land as giant waves.", V.ocean],
  ["pole", "Safest place: the poles", "poles", "", "The safest place? Near the poles, where the ground barely moves at all.", V.pole],
  ["slow", "Earth IS slowing down", "slowing", "FACT", "Don't worry. Earth is slowing down, but a day only gets about two milliseconds longer every century.", V.slow],
  ["end", "Where would you be?", "you be?", "", "So, where would you want to be when it stops?", V.end],
];
export const ES_STORY = buildStory(RAW);
export const ES_FRAMES = storyFrames(ES_STORY);

const CYAN = "#6fe3ff", PINK = "#ff5c8a", LAND = "#3fae7a";

const Defs2: React.FC = () => (
  <defs>
    <linearGradient id="esea" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3a8fd8" /><stop offset="1" stopColor="#123d7a" /></linearGradient>
    <linearGradient id="esky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4aa0e8" /><stop offset="1" stopColor="#bfe4ff" /></linearGradient>
    <linearGradient id="estorm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a2f4a" /><stop offset="1" stopColor="#6a6f8a" /></linearGradient>
    <linearGradient id="ewave" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fd0ff" /><stop offset="1" stopColor="#0d3f7a" /></linearGradient>
    <radialGradient id="eshade" cx="0.35" cy="0.3"><stop offset="0" stopColor="#fff" stopOpacity="0.18" /><stop offset="1" stopColor="#000" stopOpacity="0.35" /></radialGradient>
  </defs>
);

const BLOBS: [number, number, number, number][] = [
  // lon(deg), lat y-offset (fraction of r), w, h
  [0, -0.35, 0.32, 0.3], [40, 0.25, 0.22, 0.4], [110, -0.3, 0.45, 0.28], [150, 0.35, 0.2, 0.18],
  [215, -0.1, 0.18, 0.5], [280, -0.4, 0.3, 0.22], [300, 0.3, 0.16, 0.26],
];

/** Globe seen from the side, rotating by `rot` degrees. */
const Globe: React.FC<{ cx: number; cy: number; r: number; rot: number; id: string }> = ({ cx, cy, r, rot, id }) => (
  <g>
    <circle cx={cx} cy={cy} r={r + 26} fill="#6fb6ff" opacity={0.15} />
    <circle cx={cx} cy={cy} r={r} fill="url(#esea)" />
    <clipPath id={id}><circle cx={cx} cy={cy} r={r} /></clipPath>
    <g clipPath={`url(#${id})`}>
      {BLOBS.map(([lon, ly, bw, bh], i) => {
        const a = ((lon + rot) * Math.PI) / 180;
        const c = Math.cos(a);
        if (c <= 0) return null;
        return <ellipse key={i} cx={cx + Math.sin(a) * r * 0.92} cy={cy + ly * r} rx={bw * r * c} ry={bh * r} fill={LAND} />;
      })}
      {[0, 30, 60, 90, 120, 150].map((lon) => {
        const a = (((lon + rot) % 180) * Math.PI) / 180;
        return <ellipse key={lon} cx={cx} cy={cy} rx={Math.abs(Math.cos(a)) * r} ry={r} fill="none" stroke="#fff" strokeWidth={2} opacity={0.12} />;
      })}
      <line x1={cx - r} x2={cx + r} y1={cy} y2={cy} stroke={GOLD} strokeWidth={4} strokeDasharray="14 10" opacity={0.7} />
      <circle cx={cx} cy={cy} r={r} fill="url(#eshade)" />
    </g>
  </g>
);

const Person: React.FC<{ x: number; y: number; s?: number; lean?: number; c?: string }> = ({ x, y, s = 1, lean = 0, c = "#ffd27a" }) => (
  <g transform={`translate(${x} ${y}) rotate(${lean}) scale(${s})`} stroke={c} strokeWidth={14} strokeLinecap="round" fill="none">
    <circle cx={0} cy={-150} r={26} fill={c} stroke="none" />
    <line x1={0} y1={-122} x2={0} y2={-50} />
    <line x1={0} y1={-105} x2={-40} y2={-70} /><line x1={0} y1={-105} x2={40} y2={-70} />
    <line x1={0} y1={-50} x2={-28} y2={0} /><line x1={0} y1={-50} x2={28} y2={0} />
  </g>
);

const Tree: React.FC<{ x: number; y: number; bend?: number; s?: number }> = ({ x, y, bend = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M 0 0 Q ${bend * 40} -80 ${bend * 120} -150`} stroke="#6a4a2a" strokeWidth={18} fill="none" strokeLinecap="round" />
    <ellipse cx={bend * 150} cy={-180 + bend * 40} rx={70 + bend * 30} ry={60 - bend * 20} fill="#2f8a55" />
  </g>
);

const SpeedLines: React.FC<{ t: number; y0: number; y1: number; n?: number; o?: number; sp?: number }> = ({ t, y0, y1, n = 14, o = 0.6, sp = 2400 }) => (
  <>{new Array(n).fill(0).map((_, i) => {
    const y = y0 + ((i * 97) % (y1 - y0));
    const x = ((t * sp + i * 233) % 1600) - 300;
    return <line key={i} x1={x} x2={x + 180 + (i % 3) * 60} y1={y} y2={y} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={o} />;
  })}</>
);

// ---------------- scenes ----------------

const HookV: React.FC = () => {
  const { t } = useK();
  const stopAt = 1.6;
  const rot = t < stopAt ? t * 60 : stopAt * 60;
  const flash = t > stopAt ? Math.max(0, 1 - (t - stopAt) * 2.5) : 0;
  const shake = t > stopAt && t < stopAt + 0.6 ? Math.sin(t * 90) * 10 * (1 - (t - stopAt) / 0.6) : 0;
  return (
    <Scene push={0.05}>
      <Defs2 />
      <rect width={W} height={H} fill="#050a22" />
      <Stars t={t} n={80} />
      <g transform={`translate(${shake} 0)`}><Globe cx={540} cy={900} r={390} rot={rot} id="g1" /></g>
      <g opacity={ease((t - stopAt) * 3)} transform="translate(890 1260)">
        <circle r={90} fill="#fff" />
        <circle r={78} fill="#0b1033" />
        <line x1={0} y1={0} x2={0} y2={-60} stroke={PINK} strokeWidth={8} strokeLinecap="round" />
        <rect x={-14} y={-112} width={28} height={22} rx={6} fill="#fff" />
        <Txt x={0} y={52} s={34} c="#fff">1 s</Txt>
      </g>
      <rect width={W} height={H} fill="#fff" opacity={flash * 0.6} />
    </Scene>
  );
};

const SpeedV: React.FC = () => {
  const { t } = useK();
  const v = Math.round(1670 * ease((t - 0.8) * 0.5));
  const rot = t * 40;
  return (
    <Scene push={0.04}>
      <Defs2 />
      <rect width={W} height={H} fill="#050a22" />
      <Stars t={t} n={60} />
      <Globe cx={540} cy={880} r={370} rot={rot} id="g2" />
      <path d="M 200 1300 Q 540 1380 880 1300" stroke={GOLD} strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d="M 860 1280 L 900 1300 L 862 1325 Z" fill={GOLD} />
      <g opacity={ease((t - 0.5) * 2)}>
        <rect x={300} y={1180} width={480} height={100} rx={50} fill="#000" opacity={0.5} />
        <Txt x={540} y={1250} s={62} c={GOLD}>{`${v.toLocaleString("en-US")} km/h`}</Txt>
      </g>
    </Scene>
  );
};

const Ground: React.FC<{ y?: number }> = ({ y = 1240 }) => (
  <>
    <rect y={y} width={W} height={H - y} fill="#3f8a4a" />
    <rect y={y} width={W} height={18} fill="#5fb06a" />
  </>
);

const FeelV: React.FC = () => {
  const { t } = useK();
  const drift = (t * 60) % 300;
  return (
    <Scene push={0.04}>
      <Defs2 />
      <rect width={W} height={H} fill="url(#esky)" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${((i * 380 + drift) % 1400) - 200} ${560 + i * 90})`}>
          <ellipse rx={110} ry={42} fill="#fff" opacity={0.9} /><ellipse cx={60} cy={-20} rx={70} ry={40} fill="#fff" opacity={0.9} />
        </g>
      ))}
      <Ground />
      <path d="M 640 1240 L 1080 1240 L 1080 1258 L 640 1258 Z" fill="#2f7fc4" />
      <Tree x={200} y={1240} s={0.9} />
      <Person x={480} y={1240} s={1} />
      {/* "everything moves together" arrows */}
      {[640, 820, 980].map((y, i) => (
        <g key={i} opacity={ease((t - 0.6 - i * 0.4) * 2)}>
          <line x1={680} x2={900} y1={y} y2={y} stroke={CYAN} strokeWidth={10} strokeLinecap="round" />
          <path d={`M 900 ${y - 22} L 940 ${y} L 900 ${y + 22} Z`} fill={CYAN} />
        </g>
      ))}
      <g opacity={ease((t - 0.5) * 2)}>
        <Txt x={300} y={655} s={50} c="#0b1033" w={900}>air</Txt>
        <Txt x={300} y={835} s={50} c="#0b1033" w={900}>oceans</Txt>
        <Txt x={300} y={995} s={50} c="#0b1033" w={900}>you</Txt>
      </g>
    </Scene>
  );
};

const StopV: React.FC = () => {
  const { t } = useK();
  const go = ease((t - 1.2) * 1.2);
  const px = 480 + go * 700;
  return (
    <Scene push={0.04}>
      <Defs2 />
      <rect width={W} height={H} fill="url(#esky)" />
      <Ground />
      <Tree x={200} y={1240} s={0.9} />
      {go > 0 && <SpeedLines t={t} y0={900} y1={1220} n={10} o={0.7 * go} />}
      <Person x={px} y={1240 - go * 220} s={1} lean={go * 70} />
      {/* chair and ball flying too */}
      <g transform={`translate(${720 + go * 650} ${1240 - go * 150}) rotate(${go * 160})`}>
        <rect x={-40} y={-80} width={12} height={80} fill="#8a5a2a" /><rect x={-40} y={-30} width={80} height={12} fill="#8a5a2a" /><rect x={28} y={-30} width={12} height={30} fill="#8a5a2a" />
      </g>
      <circle cx={360 + go * 900} cy={1215 - go * 260} r={26} fill={PINK} />
      <g opacity={1 - go} transform="translate(540 700)">
        <rect x={-200} y={-70} width={400} height={110} rx={30} fill={PINK} />
        <Txt x={0} y={10} s={70} c="#fff">STOP!</Txt>
      </g>
      <g opacity={go} transform="translate(540 720)">
        <Txt x={0} y={0} s={64} c="#0b1033">→ EAST</Txt>
      </g>
    </Scene>
  );
};

const WindV: React.FC = () => {
  const { t } = useK();
  const b = 0.6 + 0.25 * Math.sin(t * 6);
  return (
    <Scene push={0.05}>
      <Defs2 />
      <rect width={W} height={H} fill="url(#estorm)" />
      <Ground />
      {[160, 420, 700, 940].map((x, i) => <Tree key={i} x={x} y={1240} bend={b + i * 0.05} s={0.95} />)}
      <SpeedLines t={t} y0={450} y1={1220} n={26} o={0.55} sp={3200} />
      {new Array(10).fill(0).map((_, i) => {
        const x = ((t * 1400 + i * 260) % 1500) - 200;
        return <rect key={i} x={x} y={700 + ((i * 131) % 480)} width={26} height={10} rx={4} fill="#c9b27a" transform={`rotate(${t * 400 + i * 40} ${x} ${700 + ((i * 131) % 480)})`} />;
      })}
      {/* swirl */}
      <path d={`M 300 560 C 500 ${480 + Math.sin(t * 3) * 40} 700 ${640 - Math.sin(t * 3) * 40} 950 560`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.5} strokeLinecap="round" />
    </Scene>
  );
};

const OceanV: React.FC = () => {
  const { t } = useK();
  const p = ease(t / 4.5);
  const wx = -500 + p * 900;
  return (
    <Scene push={0.05}>
      <Defs2 />
      <rect width={W} height={H} fill="url(#estorm)" />
      {/* city on the coast */}
      {[620, 700, 780, 860, 950].map((x, i) => (
        <g key={i}>
          <rect x={x} y={1240 - 140 - (i % 3) * 90} width={70} height={140 + (i % 3) * 90} fill="#3a4060" />
          {[0, 1, 2].map((r) => <rect key={r} x={x + 15} y={1240 - 110 - (i % 3) * 90 + r * 40} width={14} height={14} fill="#ffd27a" opacity={0.7} />)}
        </g>
      ))}
      <rect y={1240} width={W} height={H - 1240} fill="#2a3a2a" />
      {/* giant wave rushing in from the left */}
      <path d={`M ${wx - 700} 1920 L ${wx - 700} 1100 Q ${wx - 300} 1060 ${wx - 80} 800 Q ${wx + 120} 600 ${wx + 260} 760 Q ${wx + 140} 740 ${wx + 100} 900 Q ${wx + 220} 1100 ${wx + 420} 1240 L ${wx + 420} 1920 Z`} fill="url(#ewave)" />
      <path d={`M ${wx - 80} 800 Q ${wx + 120} 600 ${wx + 260} 760`} stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.85} />
      {new Array(8).fill(0).map((_, i) => (
        <circle key={i} cx={wx + 200 + Math.cos(t * 3 + i) * 70} cy={720 + Math.sin(t * 2 + i) * 50} r={10 + (i % 3) * 6} fill="#fff" opacity={0.7} />
      ))}
    </Scene>
  );
};

const PoleV: React.FC = () => {
  const { t } = useK();
  const rot = t * 25;
  return (
    <Scene push={0.04}>
      <Defs2 />
      <rect width={W} height={H} fill="#050a22" />
      <Stars t={t} n={60} />
      {/* globe seen from above the North Pole */}
      <g transform={`translate(540 880) rotate(${rot})`}>
        <circle r={400} fill="url(#esea)" />
        {[0, 72, 144, 216, 288].map((a, i) => (
          <ellipse key={i} cx={Math.cos((a * Math.PI) / 180) * 250} cy={Math.sin((a * Math.PI) / 180) * 250} rx={90} ry={60} fill={LAND}
            transform={`rotate(${a} ${Math.cos((a * Math.PI) / 180) * 250} ${Math.sin((a * Math.PI) / 180) * 250})`} />
        ))}
        <circle r={150} fill="#eef4ff" />
        {[380, 280, 180].map((rr, i) => (
          <path key={i} d={`M ${rr} 0 A ${rr} ${rr} 0 0 1 0 ${rr}`} stroke={GOLD} strokeWidth={10 - i * 3} fill="none" strokeLinecap="round" opacity={0.85} />
        ))}
      </g>
      {/* flag at the pole */}
      <g transform="translate(540 880)">
        <line x1={0} y1={0} x2={0} y2={-120} stroke="#fff" strokeWidth={8} />
        <path d="M 0 -120 L 80 -100 L 0 -80 Z" fill={PINK} />
        <circle r={12} fill={PINK} />
      </g>
      <g opacity={ease((t - 1) * 2)}>
        <rect x={190} y={1300} width={300} height={80} rx={40} fill="#000" opacity={0.5} />
        <Txt x={340} y={1355} s={44} c={GOLD}>edge: fast</Txt>
        <rect x={590} y={1300} width={300} height={80} rx={40} fill="#000" opacity={0.5} />
        <Txt x={740} y={1355} s={44} c={CYAN}>pole: ≈ 0</Txt>
      </g>
    </Scene>
  );
};

const SlowV: React.FC = () => {
  const { t } = useK();
  const rot = t * 12;
  const grow = ease((t - 1) * 0.6);
  return (
    <Scene push={0.04}>
      <Defs2 />
      <rect width={W} height={H} fill="#050a22" />
      <Stars t={t} n={60} />
      <Globe cx={540} cy={840} r={230} rot={rot} id="g3" />
      {/* day bar */}
      <g transform="translate(140 1150)">
        <rect width={800} height={60} rx={30} fill="#1e2a55" />
        <rect width={780} height={60} rx={30} fill={CYAN} />
        <rect x={780} width={4 + grow * 16} height={60} fill={PINK} />
        <Txt x={400} y={-24} s={40} c="#fff" w={700}>1 day</Txt>
        <g opacity={grow}>
          <Txt x={640} y={130} s={46} c={PINK}>+ ~2 ms / century</Txt>
        </g>
      </g>
    </Scene>
  );
};

const EndV: React.FC = () => {
  const { t } = useK();
  return (
    <Scene push={0.05}>
      <Defs2 />
      <rect width={W} height={H} fill="#050a22" />
      <Stars t={t} n={80} />
      <Globe cx={540} cy={880} r={360} rot={t * 30} id="g4" />
      <g transform="translate(540 520)"><circle r={18} fill={CYAN} stroke="#fff" strokeWidth={5} /></g>
      <g transform="translate(900 880)"><circle r={18} fill={PINK} stroke="#fff" strokeWidth={5} /></g>
      <BigQ t={t} start={0.8} x={540} y={880} size={190} />
    </Scene>
  );
};

export const EarthStopAnimShort = makeLineShort({
  story: ES_STORY,
  visuals: { hook: HookV, speed: SpeedV, feel: FeelV, stop: StopV, wind: WindV, ocean: OceanV, pole: PoleV, slow: SlowV, end: EndV },
  voiceDir: "gizem/earthstop/en",
  bed: "gizem/bed_clean_soul.m4a",
  Background: () => null,
  bg: "#050a22",
});
