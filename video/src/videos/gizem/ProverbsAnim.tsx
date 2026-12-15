// Short: "Where do sayings come from?" — 4 proverb origins, fully animated flat-gradient vector style.
// Facts: Wikipedia + Merriam-Webster + phrases.org.uk (care killed the cat, Jonson 1598),
// phrases.org.uk / Grammarphobia (gift horse, St Jerome c. 400), Wikipedia (The Milkmaid and Her Pail; Howell 1570),
// Wikipedia (Daruma doll).
import React from "react";
import { interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";
import { BigQ, buildStory, clamp, fontFamily, H, makeLineShort, RawScene, storyFrames, W } from "./LineKit";
import { Readability } from "./MixKit";
import { VSEC } from "./vsec";

const V = VSEC.proverbs;
const RAW: RawScene[] = [
  ["hook", "Where do sayings come from?", "come from?", "", "You use these sayings all the time. But where do they actually come from?", V.hook],
  ["cat1", "Curiosity killed the cat?", "cat?", "MYTH", "Curiosity killed the cat? The original saying was care killed the cat.", V.cat1],
  ["cat2", "Care = worry", "worry", "FACT", "It's in a 1598 play by Ben Jonson. Care meant worry. So worry killed the cat.", V.cat2],
  ["horse1", "Gift horse", "horse", "", "Don't look a gift horse in the mouth. A horse's teeth show its age.", V.horse1],
  ["horse2", "1,600 years old", "1,600", "FACT", "So checking a gift horse's teeth was rude. Saint Jerome wrote it down around sixteen hundred years ago.", V.horse2],
  ["chick1", "Counting chickens", "chickens", "", "Don't count your chickens before they hatch comes from an old fable.", V.chick1],
  ["chick2", "The milkmaid's pail", "pail", "FACT", "A milkmaid dreams of everything her milk will buy, and then drops the pail.", V.chick2],
  ["daruma1", "Fall 7, stand up 8", "8", "", "In Japan, people say: fall seven times, stand up eight.", V.daruma1],
  ["daruma2", "The Daruma doll", "Daruma", "FACT", "It's linked to the Daruma doll. Its heavy base pops it back up every time.", V.daruma2],
  ["end", "Your language?", "language?", "", "Which saying does your language have? Tell us in the comments.", V.end],
];
export const PRV_STORY = buildStory(RAW);
export const PRV_FRAMES = storyFrames(PRV_STORY);

const useK = () => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  return { t: f / fps, k: interpolate(f, [0, durationInFrames], [0, 1], clamp) };
};
const ease = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);

const Defs: React.FC = () => (
  <defs>
    <linearGradient id="warm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b1d4a" /><stop offset="0.6" stopColor="#7a4a78" /><stop offset="1" stopColor="#e99b6e" /></linearGradient>
    <linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0d1230" /><stop offset="1" stopColor="#3a2d5c" /></linearGradient>
    <linearGradient id="field" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7cc0e8" /><stop offset="0.65" stopColor="#ffe2b0" /><stop offset="1" stopColor="#f3b67a" /></linearGradient>
    <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fcf6e" /><stop offset="1" stopColor="#3f7d45" /></linearGradient>
    <linearGradient id="japan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd9c2" /><stop offset="1" stopColor="#ff9f8a" /></linearGradient>
    <linearGradient id="stage" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a0f1e" /><stop offset="1" stopColor="#4a2a2a" /></linearGradient>
    <linearGradient id="curtain" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a3182b" /><stop offset="0.5" stopColor="#d8344a" /><stop offset="1" stopColor="#a3182b" /></linearGradient>
    <linearGradient id="parch" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6e6c4" /><stop offset="1" stopColor="#dcc394" /></linearGradient>
    <linearGradient id="horse" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c48a5a" /><stop offset="1" stopColor="#7a4b2c" /></linearGradient>
    <linearGradient id="daruma" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff5a4a" /><stop offset="1" stopColor="#b3171f" /></linearGradient>
    <radialGradient id="spot"><stop offset="0" stopColor="#fff4c9" stopOpacity="0.55" /><stop offset="1" stopColor="#fff4c9" stopOpacity="0" /></radialGradient>
    <radialGradient id="sunR"><stop offset="0" stopColor="#ff3b3b" /><stop offset="1" stopColor="#e0202a" /></radialGradient>
  </defs>
);

const Scene: React.FC<{ children: React.ReactNode; push?: number }> = ({ children, push = 0.05 }) => {
  const { k } = useK();
  const c = 1 + push * k;
  return (
    <>
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <Defs />
        <g transform={`translate(540 960) scale(${c}) translate(-540 -960)`}>{children}</g>
      </svg>
      <Readability />
    </>
  );
};

const Txt: React.FC<{ x: number; y: number; s: number; c?: string; o?: number; children: React.ReactNode; w?: number }> = ({ x, y, s, c = "#fff", o = 1, children, w = 900 }) => (
  <text x={x} y={y} fontFamily={fontFamily} fontSize={s} fontWeight={w} fill={c} opacity={o} textAnchor="middle">{children}</text>
);

const Stars: React.FC<{ t: number; n?: number }> = ({ t, n = 40 }) => (
  <>{new Array(n).fill(0).map((_, i) => (
    <circle key={i} cx={random(`px${i}`) * W} cy={random(`py${i}`) * 1100} r={1.4 + random(`pr${i}`) * 1.8} fill="white"
      opacity={0.25 + 0.5 * Math.abs(Math.sin(t * (0.6 + random(`pt${i}`)) + i))} />
  ))}</>
);

/** Sitting cat facing right. */
const Cat: React.FC<{ x: number; y: number; s?: number; c?: string; tail?: number }> = ({ x, y, s = 1, c = "#2b2236", tail = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M -70 0 C -150 -10 -170 ${-70 + tail} -120 ${-110 + tail}`} stroke={c} strokeWidth={22} fill="none" strokeLinecap="round" />
    <ellipse cx={0} cy={-80} rx={80} ry={95} fill={c} />
    <circle cx={30} cy={-190} r={62} fill={c} />
    <path d="M -10 -225 L 0 -290 L 30 -240 Z" fill={c} />
    <path d="M 45 -240 L 80 -285 L 85 -220 Z" fill={c} />
    <ellipse cx={18} cy={-195} rx={9} ry={13} fill="#ffd34d" />
    <ellipse cx={58} cy={-195} rx={9} ry={13} fill="#ffd34d" />
    <ellipse cx={18} cy={-193} rx={3} ry={10} fill="#111" />
    <ellipse cx={58} cy={-193} rx={3} ry={10} fill="#111" />
  </g>
);

const Bubble: React.FC<{ x: number; y: number; r: number; o?: number; children?: React.ReactNode; fill?: string }> = ({ x, y, r, o = 1, children, fill = "#ffffff" }) => (
  <g opacity={o} transform={`translate(${x} ${y})`}>
    <ellipse rx={r} ry={r * 0.72} fill={fill} />
    <path d={`M ${-r * 0.3} ${r * 0.6} L ${-r * 0.55} ${r * 1.05} L ${-r * 0.02} ${r * 0.66} Z`} fill={fill} />
    {children}
  </g>
);

const Chick: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={40} fill="#ffd84a" />
    <circle cx={22} cy={-34} r={26} fill="#ffd84a" />
    <circle cx={30} cy={-40} r={5} fill="#222" />
    <path d="M 46 -34 L 66 -28 L 46 -22 Z" fill="#ff9a2e" />
  </g>
);

const Egg: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M 0 -60 C 40 -60 50 10 46 30 C 40 60 -40 60 -46 30 C -50 10 -40 -60 0 -60 Z" fill="#fff6e6" stroke="#e6cfa8" strokeWidth={4} />
  </g>
);

const Daruma: React.FC<{ x: number; y: number; s?: number; tilt?: number; eye2?: boolean }> = ({ x, y, s = 1, tilt = 0, eye2 = false }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={150} ry={14} fill="#000" opacity={0.18} />
    <path d="M 0 -330 C 120 -330 160 -200 160 -120 C 160 -30 100 0 0 0 C -100 0 -160 -30 -160 -120 C -160 -200 -120 -330 0 -330 Z" fill="url(#daruma)" />
    <path d="M 0 -270 C 75 -270 95 -200 90 -165 C 85 -130 45 -115 0 -115 C -45 -115 -85 -130 -90 -165 C -95 -200 -75 -270 0 -270 Z" fill="#fff4e0" />
    <circle cx={-38} cy={-195} r={24} fill="#fff" stroke="#222" strokeWidth={5} />
    <circle cx={38} cy={-195} r={24} fill="#fff" stroke="#222" strokeWidth={5} />
    <circle cx={-38} cy={-195} r={12} fill="#111" />
    {eye2 && <circle cx={38} cy={-195} r={12} fill="#111" />}
    <path d="M -70 -232 Q -40 -250 -12 -236 M 12 -236 Q 40 -250 70 -232" stroke="#222" strokeWidth={7} fill="none" strokeLinecap="round" />
    <path d="M -22 -150 Q 0 -138 22 -150" stroke="#b3171f" strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M -60 -70 Q 0 -40 60 -70" stroke="#ffcf4a" strokeWidth={10} fill="none" strokeLinecap="round" />
  </g>
);

// ---------------- scenes ----------------

const HookV: React.FC = () => {
  const { t } = useK();
  const items: [number, number, string][] = [[280, 620, "cat"], [790, 700, "horse"], [300, 1080, "chick"], [790, 1130, "doll"]];
  return (
    <Scene push={0.06}>
      <rect width={W} height={H} fill="url(#warm)" />
      <Stars t={t} n={30} />
      {/* open book */}
      <g transform={`translate(540 1320)`}>
        <path d="M -330 0 Q -170 -40 0 0 L 0 -40 Q -170 -80 -330 -40 Z" fill="#fff4dc" />
        <path d="M 330 0 Q 170 -40 0 0 L 0 -40 Q 170 -80 330 -40 Z" fill="#f1e2c2" />
        <rect x={-6} y={-44} width={12} height={48} fill="#c9a66e" />
      </g>
      {items.map(([x, y, kind], i) => {
        const p = ease((t - 0.25 - i * 0.45) * 2.5);
        const fy = Math.sin(t * 2 + i) * 10;
        return (
          <g key={i} transform={`translate(${540 + (x - 540) * p} ${1280 + (y - 1280) * p + fy}) scale(${0.3 + 0.7 * p})`} opacity={p}>
            <Bubble x={0} y={0} r={150}>
              {kind === "cat" && <Cat x={-20} y={70} s={0.5} />}
              {kind === "horse" && <g transform="scale(0.45) translate(-40 40)"><HorseHead jaw={0} /></g>}
              {kind === "chick" && <Chick x={-5} y={20} s={1.2} />}
              {kind === "doll" && <Daruma x={0} y={85} s={0.45} tilt={Math.sin(t * 3) * 8} eye2 />}
            </Bubble>
          </g>
        );
      })}
    </Scene>
  );
};

const HorseHead: React.FC<{ jaw: number }> = ({ jaw }) => (
  <g>
    {/* neck & mane */}
    <path d="M -60 120 C -80 20 -40 -120 40 -150 L 90 -110 C 40 -60 40 40 60 140 Z" fill="url(#horse)" />
    <path d="M 40 -150 C 0 -120 -40 -40 -55 60 L -80 50 C -70 -40 -30 -130 30 -170 Z" fill="#3b2416" />
    {/* head */}
    <path d="M 20 -150 C 90 -190 200 -120 250 -40 C 270 -10 260 10 230 12 L 120 20 C 80 0 40 -60 20 -150 Z" fill="url(#horse)" />
    <path d="M 40 -165 L 50 -230 L 80 -160 Z" fill="#7a4b2c" />
    <circle cx={120} cy={-95} r={11} fill="#1a0f08" />
    <circle cx={238} cy={-20} r={6} fill="#3b2416" />
    {/* lower jaw */}
    <g transform={`rotate(${jaw} 130 15)`}>
      <path d="M 130 10 L 230 12 C 240 30 225 50 200 52 L 140 45 Z" fill="#8a5634" />
      {jaw > 3 && new Array(4).fill(0).map((_, i) => <rect key={i} x={155 + i * 17} y={8} width={13} height={14} rx={3} fill="#fffbe8" />)}
    </g>
    {jaw > 3 && new Array(4).fill(0).map((_, i) => <rect key={i} x={160 + i * 17} y={0} width={13} height={14} rx={3} fill="#fffbe8" />)}
  </g>
);

const Cat1V: React.FC = () => {
  const { t } = useK();
  const strike = ease((t - 1.6) * 2.5);
  const care = ease((t - 2.4) * 3);
  return (
    <Scene>
      <rect width={W} height={H} fill="url(#night)" />
      <Stars t={t} n={35} />
      <circle cx={170} cy={640} r={70} fill="#fff3c8" opacity={0.9} />
      <rect x={0} y={1180} width={W} height={740} fill="#1c1630" />
      <rect x={140} y={1150} width={800} height={30} rx={8} fill="#3a2d4c" />
      <Cat x={460} y={1150} s={1.5} tail={Math.sin(t * 3) * 25} />
      <Bubble x={750} y={820} r={220}>
        <Txt x={0} y={-10} s={50} c="#2b2236">CURIOSITY</Txt>
        <line x1={-150} y1={-26} x2={-150 + 300 * strike} y2={-28} stroke="#e0202a" strokeWidth={12} strokeLinecap="round" />
        <g opacity={care} transform={`translate(0 ${70 - 20 * care}) scale(${0.6 + 0.4 * care})`}>
          <Txt x={0} y={0} s={86} c="#e0202a">CARE</Txt>
        </g>
      </Bubble>
    </Scene>
  );
};

const Cat2V: React.FC = () => {
  const { t } = useK();
  const open = ease((t - 0.2) * 0.9);
  const rain = ease((t - 2.8) * 2);
  return (
    <Scene push={0.04}>
      <rect width={W} height={H} fill="url(#stage)" />
      <ellipse cx={540} cy={1180} rx={420} ry={110} fill="url(#spot)" />
      <rect x={0} y={1200} width={W} height={720} fill="#2a1612" />
      <rect x={0} y={1190} width={W} height={20} fill="#6b3a24" />
      {/* sign */}
      <g transform={`translate(540 ${650 + (1 - open) * -60})`} opacity={open}>
        <rect x={-300} y={-80} width={600} height={160} rx={18} fill="url(#parch)" stroke="#8a6a3a" strokeWidth={6} />
        <Txt x={0} y={-8} s={64} c="#5a3a1a">1598</Txt>
        <Txt x={0} y={52} s={40} c="#5a3a1a" w={800}>A PLAY BY BEN JONSON</Txt>
      </g>
      <Cat x={480} y={1190} s={1.3} tail={Math.sin(t * 2) * 10} />
      {/* worry cloud */}
      <g opacity={rain} transform={`translate(560 ${860 + Math.sin(t * 2) * 8})`}>
        <ellipse cx={0} cy={0} rx={150} ry={70} fill="#7d7a95" />
        <ellipse cx={-90} cy={20} rx={80} ry={50} fill="#7d7a95" />
        <ellipse cx={100} cy={18} rx={90} ry={55} fill="#7d7a95" />
        {new Array(9).fill(0).map((_, i) => {
          const yy = ((t * 500 + i * 70) % 260);
          return <line key={i} x1={-120 + i * 30} y1={60 + yy} x2={-128 + i * 30} y2={88 + yy} stroke="#9fc6ff" strokeWidth={6} strokeLinecap="round" opacity={0.85} />;
        })}
        <Txt x={0} y={14} s={50} c="#fff">WORRY</Txt>
      </g>
      {/* curtains */}
      <rect x={-20 - open * 470} y={0} width={580} height={1210} fill="url(#curtain)" />
      <rect x={520 + open * 470} y={0} width={580} height={1210} fill="url(#curtain)" />
      <rect x={0} y={0} width={W} height={120} fill="#7e1020" />
    </Scene>
  );
};

const Horse1V: React.FC = () => {
  const { t } = useK();
  const jaw = 18 * ease((t - 1.6) * 2);
  const age = Math.round(interpolate(t, [2.2, 3.6], [0, 7], clamp));
  return (
    <Scene>
      <rect width={W} height={H} fill="url(#field)" />
      <ellipse cx={150} cy={620} rx={80} ry={80} fill="#fff6d0" opacity={0.9} />
      <rect x={0} y={1180} width={W} height={740} fill="url(#grass)" />
      <path d="M 0 1180 Q 270 1120 540 1170 T 1080 1150 L 1080 1200 L 0 1200 Z" fill="#9fd77c" />
      <g transform={`translate(330 ${980 + Math.sin(t * 2) * 6}) scale(1.6)`}>
        <HorseHead jaw={jaw} />
      </g>
      {/* magnifier on teeth */}
      <g opacity={ease((t - 1.9) * 3)} transform="translate(790 760)">
        <circle r={110} fill="#ffffff" opacity={0.25} stroke="#2b2236" strokeWidth={14} />
        <line x1={78} y1={78} x2={170} y2={170} stroke="#2b2236" strokeWidth={22} strokeLinecap="round" />
        <Txt x={0} y={-8} s={44} c="#2b2236">AGE</Txt>
        <Txt x={0} y={58} s={80} c="#e0202a">{age}</Txt>
      </g>
    </Scene>
  );
};

const Horse2V: React.FC = () => {
  const { t } = useK();
  const bow = ease((t - 0.3) * 2);
  const scroll = ease((t - 3.2) * 1.5);
  const write = interpolate(t, [3.8, 6.2], [0, 1], clamp);
  return (
    <Scene push={0.04}>
      <rect width={W} height={H} fill="url(#warm)" />
      <Stars t={t} n={20} />
      {/* gift horse with bow */}
      <g transform={`translate(240 1000) scale(1.05)`} opacity={1 - scroll * 0.6}>
        <HorseHead jaw={0} />
        <g transform={`translate(20 40) scale(${bow})`}>
          <path d="M 0 0 C -60 -50 -80 20 0 10 C 80 20 60 -50 0 0 Z" fill="#ff4d6d" />
          <circle r={14} fill="#c81d43" />
        </g>
      </g>
      <g transform={`translate(560 1060)`} opacity={1 - scroll * 0.6}>
        <rect x={0} y={-130} width={190} height={150} rx={10} fill="#ff7a59" />
        <rect x={-12} y={-165} width={214} height={45} rx={8} fill="#ff9a6e" />
        <rect x={85} y={-165} width={22} height={185} fill="#ffe066" />
      </g>
      {/* scroll with quill */}
      <g opacity={scroll} transform={`translate(540 ${780 + (1 - scroll) * 80})`}>
        <rect x={-330} y={-150} width={660} height={330} rx={20} fill="url(#parch)" />
        <rect x={-350} y={-170} width={700} height={36} rx={18} fill="#c9a66e" />
        <rect x={-350} y={168} width={700} height={36} rx={18} fill="#c9a66e" />
        {[0, 1, 2].map((r) => {
          const p = interpolate(write * 3 - r, [0, 1], [0, 1], clamp);
          return <rect key={r} x={-270} y={-80 + r * 70} width={540 * p} height={14} rx={7} fill="#5a3a1a" opacity={0.75} />;
        })}
        <Txt x={0} y={150} s={44} c="#8a2a1a">ST. JEROME · c. 400 AD</Txt>
        <g transform={`translate(${-270 + 540 * ((write * 3) % 1)} ${-90 + Math.min(2, Math.floor(write * 3)) * 70})`}>
          <path d="M 0 0 L 120 -170 C 140 -150 130 -120 20 -10 Z" fill="#fff" stroke="#bbb" strokeWidth={3} />
        </g>
      </g>
    </Scene>
  );
};

const Chick1V: React.FC = () => {
  const { t } = useK();
  return (
    <Scene>
      <rect width={W} height={H} fill="url(#field)" />
      <rect x={0} y={1180} width={W} height={740} fill="url(#grass)" />
      {/* nest */}
      <ellipse cx={540} cy={1150} rx={330} ry={90} fill="#8a5a2e" />
      <ellipse cx={540} cy={1125} rx={280} ry={60} fill="#5a3a1a" />
      {[[360, 1080], [470, 1060], [600, 1060], [715, 1080]].map(([x, y], i) => (
        <Egg key={i} x={x} y={y} s={1.25} rot={Math.sin(t * 9 + i * 1.7) * (t > 0.8 ? 7 : 0)} />
      ))}
      {[0, 1, 2, 3].map((i) => {
        const p = ease((t - 0.8 - i * 0.45) * 3);
        return (
          <g key={i} opacity={p} transform={`translate(${360 + i * 118} ${820 - 30 * p})`}>
            <circle r={52} fill="#ffffff" stroke="#2b2236" strokeWidth={6} />
            <Txt x={0} y={24} s={70} c="#2b2236">{i + 1}</Txt>
          </g>
        );
      })}
      <g opacity={ease((t - 2.9) * 3)}>
        <line x1={280} y1={760} x2={800} y2={880} stroke="#e0202a" strokeWidth={16} strokeLinecap="round" />
        <line x1={280} y1={880} x2={800} y2={760} stroke="#e0202a" strokeWidth={16} strokeLinecap="round" />
      </g>
    </Scene>
  );
};

const Chick2V: React.FC = () => {
  const { t } = useK();
  const dream = ease((t - 0.4) * 2);
  const drop = ease((t - 3.4) * 2.2);
  const spill = ease((t - 3.8) * 2.5);
  const walk = Math.sin(t * 6) * 6 * (1 - drop);
  return (
    <Scene push={0.04}>
      <rect width={W} height={H} fill="url(#field)" />
      <rect x={0} y={1180} width={W} height={740} fill="url(#grass)" />
      <path d="M 0 1220 Q 540 1170 1080 1220 L 1080 1260 L 0 1260 Z" fill="#e8c896" />
      {/* milkmaid */}
      <g transform={`translate(330 ${1200 + walk * 0.4})`}>
        <path d="M -90 0 L -50 -260 L 50 -260 L 90 0 Z" fill="#4a7fc1" />
        <rect x={-45} y={-300} width={90} height={60} rx={20} fill="#f2d0b0" />
        <circle cx={0} cy={-340} r={55} fill="#f2d0b0" />
        <path d="M -58 -350 C -50 -410 50 -410 58 -350 C 40 -380 -40 -380 -58 -350 Z" fill="#6b3a24" />
        <rect x={-110} y={-280} width={30} height={130} rx={15} fill="#f2d0b0" transform={`rotate(${-150 + 150 * drop} -95 -270)`} />
        {/* pail */}
        <g transform={`translate(${drop * 160} ${-420 + drop * 380}) rotate(${drop * 110})`}>
          <path d="M -70 -90 L 70 -90 L 55 0 L -55 0 Z" fill="#b9c4cf" stroke="#6d7a87" strokeWidth={6} />
          <ellipse cx={0} cy={-90} rx={70} ry={14} fill="#ffffff" />
        </g>
      </g>
      {/* spilled milk */}
      <ellipse cx={560} cy={1215} rx={220 * spill} ry={34 * spill} fill="#ffffff" opacity={0.95} />
      {/* dream bubble */}
      <g opacity={dream * (1 - drop)}>
        <circle cx={430} cy={760} r={18} fill="#fff" />
        <circle cx={480} cy={700} r={28} fill="#fff" />
        <Bubble x={720} y={560} r={250}>
          <Egg x={-150} y={-10} s={0.9} />
          <Txt x={-75} y={10} s={60} c="#2b2236">→</Txt>
          <Chick x={0} y={20} s={0.9} />
          <Txt x={75} y={10} s={60} c="#2b2236">→</Txt>
          <g transform="translate(150 20)">
            <path d="M -40 50 L -25 -40 L 25 -40 L 40 50 Z" fill="#ff6fa3" />
            <circle cx={0} cy={-55} r={20} fill="#ff6fa3" />
          </g>
        </Bubble>
      </g>
    </Scene>
  );
};

const Daruma1V: React.FC = () => {
  const { t } = useK();
  const n = Math.floor(interpolate(t, [0.6, 3.6], [0, 8], clamp));
  return (
    <Scene>
      <rect width={W} height={H} fill="url(#japan)" />
      <circle cx={540} cy={760} r={190} fill="url(#sunR)" />
      <path d="M 40 1150 L 400 840 Q 540 790 680 840 L 1040 1150 Z" fill="#6a7fb0" />
      <path d="M 400 840 Q 540 790 680 840 L 625 900 L 580 875 L 540 910 L 500 875 L 455 900 Z" fill="#ffffff" />
      <rect x={0} y={1150} width={W} height={770} fill="#3c5a3a" />
      {/* 7 falls / 8 rises counters */}
      {new Array(8).fill(0).map((_, i) => {
        const on = i < n;
        const fallen = i < 7 && i < n - 1;
        return (
          <g key={i} transform={`translate(${135 + i * 115} 1110)`} opacity={on ? 1 : 0.25}>
            <rect x={-12} y={-80} width={24} height={80} rx={12} fill={i === 7 ? "#ffcc00" : "#fff"} transform={fallen ? "rotate(-80 0 0)" : ""} />
            <circle cx={fallen ? -70 : 0} cy={fallen ? -12 : -100} r={20} fill={i === 7 ? "#ffcc00" : "#fff"} />
          </g>
        );
      })}
    </Scene>
  );
};

const Daruma2V: React.FC = () => {
  const { t } = useK();
  // pushed every 1.6 s, damped wobble back to upright
  const period = 1.6;
  const tt = Math.max(0, t - 0.4);
  const ph = tt % period;
  const dir = Math.floor(tt / period) % 2 === 0 ? 1 : -1;
  const tilt = dir * 48 * Math.exp(-2.6 * ph) * Math.cos(7 * ph);
  const handX = 540 - dir * 320 + dir * 80 * Math.exp(-12 * ph);
  return (
    <Scene push={0.03}>
      <rect width={W} height={H} fill="url(#japan)" />
      <rect x={0} y={1190} width={W} height={730} fill="#c98a5a" />
      <rect x={0} y={1180} width={W} height={20} fill="#8a5a3a" />
      <Daruma x={540} y={1190} s={1.55} tilt={tilt} eye2={t > 4.2} />
      {/* pushing finger */}
      <g opacity={ph < 0.35 ? 1 : 0} transform={`translate(${handX} 900)`}>
        <rect x={dir > 0 ? -150 : 0} y={-26} width={150} height={52} rx={26} fill="#f2d0b0" />
      </g>
      {/* weighted base hint */}
      <g opacity={ease((t - 1.0) * 2)}>
        <path d="M 380 1240 L 700 1240" stroke="#fff" strokeWidth={6} strokeDasharray="14 12" />
        <Txt x={540} y={1300} s={46} c="#fff">HEAVY BASE</Txt>
      </g>
    </Scene>
  );
};

const EndV: React.FC = () => {
  const { t } = useK();
  const bubbles: [number, number][] = [[230, 640], [820, 600], [180, 1050], [880, 1020], [540, 520]];
  return (
    <Scene push={0.06}>
      <rect width={W} height={H} fill="url(#night)" />
      <Stars t={t} n={60} />
      <g transform={`translate(540 900) rotate(${t * 12})`}>
        <circle r={260} fill="#2f7fc4" />
        <path d="M -150 -150 C -60 -200 30 -120 -20 -60 C -80 0 -170 -40 -150 -150 Z" fill="#5cbf74" />
        <path d="M 60 20 C 160 -20 220 80 150 150 C 90 200 30 120 60 20 Z" fill="#5cbf74" />
        <path d="M -200 80 C -140 60 -110 130 -160 170 C -210 160 -230 110 -200 80 Z" fill="#5cbf74" />
      </g>
      {bubbles.map(([x, y], i) => {
        const p = ease((t - 0.3 - i * 0.35) * 3);
        return (
          <g key={i} transform={`translate(${x} ${y + Math.sin(t * 2 + i) * 10}) scale(${p})`}>
            <Bubble x={0} y={0} r={85}>
              <Txt x={0} y={22} s={70} c="#2b2236">…</Txt>
            </Bubble>
          </g>
        );
      })}
      <BigQ t={t} start={1.6} x={540} y={900} size={200} />
    </Scene>
  );
};

export const ProverbsAnimShort = makeLineShort({
  story: PRV_STORY,
  visuals: { hook: HookV, cat1: Cat1V, cat2: Cat2V, horse1: Horse1V, horse2: Horse2V, chick1: Chick1V, chick2: Chick2V, daruma1: Daruma1V, daruma2: Daruma2V, end: EndV },
  voiceDir: "gizem/proverbs/en",
  bed: "gizem/bed_clean_soul.m4a",
  Background: () => null,
  bg: "#0d1230",
});
