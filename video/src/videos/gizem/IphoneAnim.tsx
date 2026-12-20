// Short: "How the iPhone won after button phones" — animated flat-gradient vector. Generic phones, no logos.
// Sources: History.com, MacRumors, Wikipedia (iPhone 1st gen), Fortune / iMore (App Store 2008).
import React from "react";
import { interpolate } from "remotion";
import { BigQ, buildStory, clamp, makeLineShort, RawScene, storyFrames, W, H } from "./LineKit";
import { VSEC } from "./vsec";
import { ease, GOLD, Scene, Txt, useK } from "./XmasKit";

const V = VSEC.iphone;
const RAW: RawScene[] = [
  ["hook", "Goodbye, buttons", "buttons", "", "In 2007, phones had buttons. Then one phone made them disappear.", V.hook],
  ["before", "The button era", "button", "", "Back then, Nokia and BlackBerry ruled, with tiny screens and physical keyboards.", V.before],
  ["reveal", "Three in one", "one", "FACT", "In 2007, Steve Jobs announced an iPod, a phone, and an internet communicator. All in one device.", V.reveal],
  ["touch", "No keyboard", "No", "", "It had no keyboard at all, just one big touchscreen you used with your fingers.", V.touch],
  ["doubt", "\"Most expensive phone\"", "expensive", "", "Many laughed. Microsoft's CEO called it the most expensive phone in the world.", V.doubt],
  ["sales", "1 million in 74 days", "74 days", "FACT", "It cost 499 dollars, yet it sold a million in just 74 days.", V.sales],
  ["apps", "The App Store", "App Store", "", "In 2008, the App Store opened with about 500 apps, and the phone became whatever you needed.", V.apps],
  ["copy", "Everyone followed", "followed", "", "Soon, almost every phone maker switched to big touchscreens.", V.copy],
  ["end", "Remember yours?", "yours?", "", "Do you still remember your old button phone?", V.end],
];
export const IP_STORY = buildStory(RAW);
export const IP_FRAMES = storyFrames(IP_STORY);

const PINK = "#ff5c8a", LCD = "#9fbf6a";
const APPC = ["#ff5c8a", "#ffb84a", "#4ad68a", "#4aa8ff", "#a06aff", "#ff7a4a", "#3ad0c8", "#ffd84a"];

const Defs2: React.FC = () => (
  <defs>
    <linearGradient id="ibg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a1440" /><stop offset="1" stopColor="#3a2a6a" /></linearGradient>
    <linearGradient id="iscreen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4a6aff" /><stop offset="1" stopColor="#c04aff" /></linearGradient>
    <linearGradient id="ibody" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2a2a34" /><stop offset="1" stopColor="#4a4a58" /></linearGradient>
  </defs>
);

/** Classic button phone (candybar). pop: 0..1 buttons flying off. */
const ButtonPhone: React.FC<{ x: number; y: number; s?: number; pop?: number; c?: string }> = ({ x, y, s = 1, pop = 0, c = "#5a6a80" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-200} width={180} height={400} rx={40} fill={c} />
    <rect x={-60} y={-160} width={120} height={110} rx={8} fill={LCD} />
    <rect x={-46} y={-140} width={40} height={10} fill="#3a4a2a" opacity={0.6} />
    {new Array(12).fill(0).map((_, i) => {
      const bx = -50 + (i % 3) * 50, by = -10 + Math.floor(i / 3) * 44;
      const fly = pop * (300 + i * 30);
      return <rect key={i} x={bx - 18 + Math.cos(i) * fly} y={by - 14 - fly * 0.8} width={36} height={28} rx={8} fill="#e8ecf4"
        opacity={1 - pop * 0.9} transform={`rotate(${pop * (i % 2 ? 160 : -160)} ${bx + Math.cos(i) * fly} ${by - fly * 0.8})`} />;
    })}
  </g>
);

/** QWERTY keyboard phone. */
const KeyPhone: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-120} y={-200} width={240} height={400} rx={36} fill="#2a2a34" />
    <rect x={-95} y={-170} width={190} height={150} rx={8} fill="#7ab0e0" />
    {new Array(28).fill(0).map((_, i) => (
      <rect key={i} x={-95 + (i % 7) * 27} y={10 + Math.floor(i / 7) * 34} width={22} height={26} rx={6} fill="#d8dde6" />
    ))}
  </g>
);

/** Generic touchscreen phone. scr: 0..1 screen glow; children drawn on screen (local coords, screen 260x520 centered). */
const TouchPhone: React.FC<{ x: number; y: number; s?: number; scr?: number; children?: React.ReactNode }> = ({ x, y, s = 1, scr = 1, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-160} y={-320} width={320} height={640} rx={48} fill="url(#ibody)" />
    <rect x={-140} y={-280} width={280} height={560} rx={20} fill="#0a0a12" />
    <rect x={-140} y={-280} width={280} height={560} rx={20} fill="url(#iscreen)" opacity={scr} />
    <circle cx={0} cy={298} r={14} fill="none" stroke="#6a6a7a" strokeWidth={4} />
    <rect x={-30} y={-302} width={60} height={8} rx={4} fill="#6a6a7a" />
    {children}
  </g>
);

const AppGrid: React.FC<{ n: number; t: number }> = ({ n, t }) => (
  <>{new Array(16).fill(0).map((_, i) => (
    <rect key={i} x={-112 + (i % 4) * 58} y={-250 + Math.floor(i / 4) * 70} width={46} height={46} rx={12} fill={APPC[i % APPC.length]}
      opacity={i < n ? 1 : 0} transform={`scale(${i < n ? 1 : 0.5})`} style={{ transformOrigin: `${-89 + (i % 4) * 58}px ${-227 + Math.floor(i / 4) * 70}px` }} />
  ))}</>
);

// ---------------- scenes ----------------

const HookV: React.FC = () => {
  const { t } = useK();
  const pop = ease((t - 1.6) * 1.2);
  const morph = ease((t - 3.0) * 1.5);
  return (
    <Scene push={0.05}>
      <Defs2 />
      <rect width={W} height={H} fill="url(#ibg)" />
      <g opacity={1 - morph}><ButtonPhone x={540} y={900} s={1.3} pop={pop} /></g>
      <g opacity={morph} transform={`translate(540 900) scale(${0.6 + 0.4 * morph}) translate(-540 -900)`}>
        <TouchPhone x={540} y={900} s={0.95}><AppGrid n={16} t={t} /></TouchPhone>
      </g>
    </Scene>
  );
};

const BeforeV: React.FC = () => {
  const { t } = useK();
  const b = Math.sin(t * 2) * 8;
  return (
    <Scene push={0.04}>
      <Defs2 />
      <rect width={W} height={H} fill="url(#ibg)" />
      <ButtonPhone x={320} y={900 + b} s={1.05} c="#3a5a8a" />
      <KeyPhone x={770} y={900 - b} s={1.05} />
      <g opacity={ease((t - 0.6) * 2)}>
        <rect x={380} y={1190} width={320} height={96} rx={48} fill="#000" opacity={0.45} />
        <Txt x={540} y={1258} s={64} c={GOLD}>2007</Txt>
      </g>
    </Scene>
  );
};

const RevealV: React.FC = () => {
  const { t } = useK();
  const m = ease((t - 4.2) * 1.2);
  const icons: [number, React.ReactNode][] = [
    [0, <g key="m"><circle r={90} fill={PINK} /><path d="M -20 30 L -20 -40 L 35 -52 L 35 18" stroke="#fff" strokeWidth={12} fill="none" /><circle cx={-32} cy={32} r={16} fill="#fff" /><circle cx={23} cy={20} r={16} fill="#fff" /></g>],
    [1, <g key="p"><circle r={90} fill="#4ad68a" /><path d="M -40 -30 Q -45 -50 -25 -55 L -10 -25 L -22 -12 Q -5 15 18 25 L 30 12 L 58 28 Q 55 50 35 50 Q -30 40 -40 -30 Z" fill="#fff" /></g>],
    [2, <g key="g"><circle r={90} fill="#4aa8ff" /><circle r={50} fill="none" stroke="#fff" strokeWidth={8} /><ellipse rx={22} ry={50} fill="none" stroke="#fff" strokeWidth={6} /><line x1={-50} x2={50} y1={0} y2={0} stroke="#fff" strokeWidth={6} /></g>],
  ];
  return (
    <Scene push={0.04}>
      <Defs2 />
      <rect width={W} height={H} fill="url(#ibg)" />
      {icons.map(([i, node]) => {
        const show = ease((t - 0.4 - (i as number) * 1.3) * 2.5);
        const x0 = 230 + (i as number) * 310;
        const x = x0 + (540 - x0) * m, y = 900 - 0 * m;
        return <g key={i as number} transform={`translate(${x} ${y}) scale(${show * (1 - 0.6 * m)})`} opacity={1 - m}>{node}</g>;
      })}
      <g opacity={m} transform={`translate(540 900) scale(${0.5 + 0.5 * m}) translate(-540 -900)`}>
        <TouchPhone x={540} y={900} s={0.9}><AppGrid n={12} t={t} /></TouchPhone>
      </g>
    </Scene>
  );
};

const TouchV: React.FC = () => {
  const { t } = useK();
  const sw = interpolate(t, [0.8, 2.2], [120, -120], clamp);
  const tap = (t * 1.2) % 1;
  return (
    <Scene push={0.05}>
      <Defs2 />
      <rect width={W} height={H} fill="url(#ibg)" />
      <TouchPhone x={540} y={900} s={1.05}>
        <g transform={`translate(${t > 2.2 ? 0 : sw - 120} 0)`}><AppGrid n={16} t={t} /></g>
        <circle cx={-40} cy={100} r={20 + tap * 60} fill="none" stroke="#fff" strokeWidth={6} opacity={(1 - tap) * (t > 2.4 ? 1 : 0)} />
      </TouchPhone>
      {/* finger */}
      <g transform={`translate(${t < 2.2 ? 540 + sw : 500} ${1000 + (t > 2.4 ? Math.sin(t * 7.5) * 10 : 0)})`}>
        <rect x={-34} y={0} width={68} height={240} rx={34} fill="#e8b48a" />
        <ellipse cx={0} cy={20} rx={22} ry={16} fill="#f4d0b0" />
      </g>
      <g opacity={ease((t - 0.3) * 2)} transform="translate(860 1330)">
        <rect x={-120} y={-40} width={240} height={80} rx={14} fill="#d8dde6" opacity={0.25} />
        {new Array(6).fill(0).map((_, i) => <rect key={i} x={-110 + i * 38} y={-24} width={30} height={48} rx={6} fill="#d8dde6" opacity={0.5} />)}
        <line x1={-140} y1={50} x2={140} y2={-50} stroke={PINK} strokeWidth={12} strokeLinecap="round" />
      </g>
    </Scene>
  );
};

const DoubtV: React.FC = () => {
  const { t } = useK();
  return (
    <Scene push={0.05}>
      <Defs2 />
      <rect width={W} height={H} fill="url(#ibg)" />
      <TouchPhone x={540} y={980} s={0.8}><AppGrid n={16} t={t} /></TouchPhone>
      {["HA!", "HA HA", "LOL", "HA!"].map((w, i) => {
        const p = ease((t - 0.3 - i * 0.4) * 3);
        const x = [210, 860, 240, 850][i], y = [620, 700, 1180, 1220][i];
        return (
          <g key={i} transform={`translate(${x} ${y + Math.sin(t * 4 + i) * 8}) scale(${p})`}>
            <rect x={-110} y={-55} width={220} height={110} rx={30} fill="#fff" />
            <path d="M -20 50 L 0 85 L 20 50 Z" fill="#fff" />
            <Txt x={0} y={20} s={54} c={PINK}>{w}</Txt>
          </g>
        );
      })}
      <g opacity={ease((t - 2.4) * 2)} transform={`translate(540 1340) rotate(${-6 + Math.sin(t * 3) * 3})`}>
        <path d="M -150 -50 L 120 -50 L 170 0 L 120 50 L -150 50 Z" fill={GOLD} />
        <circle cx={120} cy={0} r={12} fill="#1a1440" />
        <Txt x={-20} y={18} s={48} c="#1a1440">$$$ ?</Txt>
      </g>
    </Scene>
  );
};

const SalesV: React.FC = () => {
  const { t } = useK();
  const c = Math.round(1000000 * ease((t - 1.6) * 0.5));
  const days = Math.round(74 * ease((t - 1.6) * 0.5));
  return (
    <Scene push={0.04}>
      <Defs2 />
      <rect width={W} height={H} fill="url(#ibg)" />
      <g transform={`translate(300 720) rotate(-8)`} opacity={ease((t - 0.2) * 2.5)}>
        <path d="M -170 -70 L 120 -70 L 190 0 L 120 70 L -170 70 Z" fill={GOLD} />
        <circle cx={130} cy={0} r={14} fill="#1a1440" />
        <Txt x={-20} y={24} s={70} c="#1a1440">$499</Txt>
      </g>
      <g transform="translate(790 720)" opacity={ease((t - 1.2) * 2.5)}>
        <rect x={-130} y={-120} width={260} height={240} rx={24} fill="#fff" />
        <rect x={-130} y={-120} width={260} height={64} rx={24} fill={PINK} />
        <rect x={-130} y={-80} width={260} height={24} fill={PINK} />
        <Txt x={0} y={60} s={96} c="#1a1440">{days}</Txt>
        <Txt x={0} y={102} s={30} c="#6a6a7a">days</Txt>
      </g>
      {/* stack of boxes growing */}
      {new Array(Math.min(12, Math.floor(c / 83334))).fill(0).map((_, i) => (
        <rect key={i} x={250 + (i % 6) * 100} y={1200 - Math.floor(i / 6) * 90} width={86} height={80} rx={10} fill="#e8ecf4" stroke="#b8c0d0" strokeWidth={4} />
      ))}
      <g opacity={ease((t - 1.6) * 2)}>
        <rect x={290} y={940} width={500} height={100} rx={50} fill="#000" opacity={0.45} />
        <Txt x={540} y={1010} s={64} c={GOLD}>{c.toLocaleString("en-US")}</Txt>
      </g>
    </Scene>
  );
};

const AppsV: React.FC = () => {
  const { t } = useK();
  const n = Math.min(16, Math.floor(t * 4));
  const cnt = Math.round(500 * ease((t - 0.6) * 0.5));
  return (
    <Scene push={0.05}>
      <Defs2 />
      <rect width={W} height={H} fill="url(#ibg)" />
      <TouchPhone x={540} y={880} s={0.95}><AppGrid n={n} t={t} /></TouchPhone>
      {new Array(10).fill(0).map((_, i) => {
        const p = ((t * 0.6 + i * 0.1) % 1);
        const a = i * 0.63;
        return <rect key={i} x={540 + Math.cos(a) * (420 - p * 300) - 30} y={880 + Math.sin(a) * (520 - p * 380) - 30} width={60} height={60} rx={16}
          fill={APPC[i % APPC.length]} opacity={p < 0.9 ? 0.9 : 0} />;
      })}
      <g opacity={ease((t - 0.6) * 2)}>
        <rect x={350} y={1210} width={380} height={96} rx={48} fill="#000" opacity={0.5} />
        <Txt x={540} y={1278} s={58} c={GOLD}>{`≈ ${cnt} apps`}</Txt>
      </g>
    </Scene>
  );
};

const CopyV: React.FC = () => {
  const { t } = useK();
  return (
    <Scene push={0.04}>
      <Defs2 />
      <rect width={W} height={H} fill="url(#ibg)" />
      {new Array(5).fill(0).map((_, i) => {
        const f = ease((t - 0.4 - i * 0.45) * 3);
        const x = 140 + i * 200, y = 920;
        return (
          <g key={i}>
            <g opacity={1 - f}><ButtonPhone x={x} y={y} s={0.72} c={["#5a6a80", "#8a4a4a", "#3a5a8a", "#4a7a5a", "#6a5a8a"][i]} /></g>
            <g opacity={f}><TouchPhone x={x} y={y} s={0.5}><AppGrid n={16} t={t} /></TouchPhone></g>
          </g>
        );
      })}
    </Scene>
  );
};

const EndV: React.FC = () => {
  const { t } = useK();
  return (
    <Scene push={0.05}>
      <Defs2 />
      <rect width={W} height={H} fill="url(#ibg)" />
      <rect y={1150} width={W} height={H - 1150} fill="#6a4a3a" />
      <rect y={1150} width={W} height={16} fill="#8a6a5a" />
      <g transform={`rotate(-12 420 1000)`}><ButtonPhone x={420} y={1000} s={0.75} c="#3a5a8a" /></g>
      <BigQ t={t} start={0.6} x={790} y={860} size={180} />
    </Scene>
  );
};

export const IphoneAnimShort = makeLineShort({
  story: IP_STORY,
  visuals: { hook: HookV, before: BeforeV, reveal: RevealV, touch: TouchV, doubt: DoubtV, sales: SalesV, apps: AppsV, copy: CopyV, end: EndV },
  voiceDir: "gizem/iphone/en",
  bed: "gizem/bed_clean_soul.m4a",
  Background: () => null,
  bg: "#1a1440",
});
