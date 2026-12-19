// Short: "The first written record of a Christmas tree" — Sélestat, 1521. Animated flat-gradient vector.
// Facts: Sélestat tourism office + Humanist Library (1521 account book, 4 shillings to foresters from St Thomas Day),
// evangelisch.de; 1605 Strasbourg description (paper roses, apples, sweets) via batorama / Alsace sources.
import React from "react";
import { interpolate, random } from "remotion";
import { buildStory, clamp, makeLineShort, RawScene, storyFrames, W, H } from "./LineKit";
import { VSEC } from "./vsec";
import { ease, Fir, GOLD, House, PINE, PINE_D, RED, Scene, Snow, Stars, Txt, useK } from "./XmasKit";

const V = VSEC.selestat;
const RAW: RawScene[] = [
  ["hook", "The first Christmas tree?", "first", "", "Where did the Christmas tree begin? The oldest written record is from 1521.", V.hook],
  ["town", "Sélestat, Alsace", "Sélestat", "FACT", "It's in Sélestat, a small town in Alsace, in today's France.", V.town],
  ["book", "The account book", "book", "FACT", "In the town's account book from that year, one line stands out.", V.book],
  ["line", "4 shillings", "4", "FACT", "Four shillings were paid to foresters to guard the trees from Saint Thomas Day, December twenty-first.", V.line],
  ["why", "Tree guards", "guards", "FACT", "Why guard trees? People were cutting fir branches to decorate for Christmas.", V.why],
  ["library", "Still on display", "display", "FACT", "That book is still kept in Sélestat's Humanist Library, and shown every December.", V.library],
  ["deco", "Roses & apples", "apples", "FACT", "A later record from nearby Strasbourg mentions trees hung with paper roses, apples and sweets.", V.deco],
  ["spread", "Around the world", "world", "", "From there, the tradition spread around the world.", V.spread],
  ["end", "Trees with guards", "guards", "", "So the first Christmas trees needed guards.", V.end],
];
export const SEL_STORY = buildStory(RAW);
export const SEL_FRAMES = storyFrames(SEL_STORY);

const Ground: React.FC<{ y?: number }> = ({ y = 1180 }) => (
  <path d={`M 0 ${y} Q 270 ${y - 30} 540 ${y} T 1080 ${y - 10} L 1080 1920 L 0 1920 Z`} fill="url(#xsnow)" />
);

const Book: React.FC<{ open: number; children?: React.ReactNode }> = ({ open, children }) => (
  <g>
    <rect x={-330} y={-200} width={660} height={420} rx={14} fill="#6b3a24" />
    <g transform={`scale(${0.2 + 0.8 * open} 1)`}>
      <path d="M 0 -180 C -100 -200 -220 -200 -310 -180 L -310 200 C -220 180 -100 180 0 200 Z" fill="url(#xparch)" />
      <path d="M 0 -180 C 100 -200 220 -200 310 -180 L 310 200 C 220 180 100 180 0 200 Z" fill="url(#xparch)" />
      <line x1={0} y1={-180} x2={0} y2={200} stroke="#b89a66" strokeWidth={4} />
      {children}
    </g>
  </g>
);

const Scribble: React.FC<{ x: number; y: number; w: number; p?: number; c?: string }> = ({ x, y, w, p = 1, c = "#5a3a1a" }) => {
  const n = 14;
  const pts = new Array(n + 1).fill(0).map((_, i) => `${x + (w * i) / n} ${y + Math.sin(i * 2.3 + x) * 5}`);
  return <polyline points={pts.join(" ")} fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" strokeDasharray={`${w * 1.2 * p} 2000`} />;
};

const HookV: React.FC = () => {
  const { t } = useK();
  const grow = ease((t - 0.2) * 1.2);
  const y = ease((t - 1.8) * 2);
  return (
    <Scene push={0.07}>
      <rect width={W} height={H} fill="url(#xnight)" />
      <Stars t={t} n={50} />
      <circle cx={540} cy={1000} r={420} fill="url(#xglow)" />
      <Ground />
      <g transform={`translate(540 1180) scale(${0.2 + 0.8 * grow}) translate(-540 -1180)`}>
        <Fir x={540} y={1180} h={620} snow />
      </g>
      <g opacity={y} transform={`translate(540 ${1340 - 30 * y})`}>
        <Txt x={0} y={0} s={120} c="#c0392b">1521</Txt>
      </g>
      <Snow t={t} n={50} />
    </Scene>
  );
};

const TownV: React.FC = () => {
  const { t } = useK();
  const pin = ease((t - 0.6) * 2.5);
  return (
    <Scene>
      <rect width={W} height={H} fill="url(#xnight)" />
      <Stars t={t} n={30} />
      {/* simplified France outline with Alsace on the east */}
      <path d="M 300 560 L 520 500 L 700 560 L 760 650 L 740 820 L 780 900 L 700 1000 L 560 1020 L 420 980 L 330 900 L 280 760 Z" fill="#26407a" stroke="#5ee7ff" strokeWidth={4} />
      <path d="M 700 560 L 760 650 L 740 820 L 700 800 L 690 640 Z" fill="#3a5aa6" />
      <g transform={`translate(725 ${690 - 40 * (1 - pin)})`} opacity={pin}>
        <path d="M 0 0 C -30 -40 -30 -70 0 -80 C 30 -70 30 -40 0 0 Z" fill={RED} />
        <circle cx={0} cy={-55} r={10} fill="#fff" />
      </g>
      <g opacity={pin}>
        <Txt x={860} y={640} s={40} c="#fff">SÉLESTAT</Txt>
      </g>
      <Ground y={1230} />
      {[-300, -100, 100, 300].map((dx, i) => <House key={i} x={540 + dx} y={1240} s={0.85} c={["#f3d6a8", "#e9b9a0", "#f6e2b8", "#dcc0e0"][i]} lit={0.5 + 0.5 * Math.sin(t * 3 + i)} />)}
      <Snow t={t} n={40} />
    </Scene>
  );
};

const BookV: React.FC = () => {
  const { t } = useK();
  const open = ease((t - 0.2) * 1.5);
  const hl = ease((t - 2.4) * 2);
  return (
    <Scene push={0.06}>
      <rect width={W} height={H} fill="url(#xwarm)" />
      <circle cx={540} cy={900} r={480} fill="url(#xspot)" />
      <g transform="translate(540 930)">
        <Book open={open}>
          {new Array(6).fill(0).map((_, i) => <Scribble key={i} x={-280} y={-120 + i * 55} w={240} p={open} />)}
          {new Array(6).fill(0).map((_, i) => <Scribble key={i} x={40} y={-120 + i * 55} w={240} p={open} />)}
          <rect x={30} y={-10} width={270} height={44} rx={8} fill={GOLD} opacity={0.45 * hl} />
        </Book>
        <Txt x={0} y={-240} s={60} c="#f6e6c4" serif w={700}>Anno 1521</Txt>
      </g>
      {/* candle */}
      <g transform="translate(900 1200)">
        <rect x={-18} y={-120} width={36} height={120} fill="#f4ecd8" />
        <ellipse cx={0} cy={-140 + Math.sin(t * 9) * 2} rx={11} ry={22} fill="#ffb03b" />
        <circle cx={0} cy={-140} r={60} fill="url(#xglow)" />
      </g>
    </Scene>
  );
};

const LineV: React.FC = () => {
  const { t } = useK();
  const write = interpolate(t, [0.3, 2.6], [0, 1], clamp);
  const coins = [0, 1, 2, 3];
  const cal = ease((t - 4.2) * 2);
  return (
    <Scene push={0.04}>
      <rect width={W} height={H} fill="url(#xwarm)" />
      <g transform="translate(540 700)">
        <rect x={-420} y={-120} width={840} height={240} rx={16} fill="url(#xparch)" />
        <Scribble x={-370} y={-40} w={740} p={write} />
        <Scribble x={-370} y={30} w={520} p={Math.max(0, write * 1.4 - 0.4)} />
        <text x={-360} y={95} fontFamily="Georgia, serif" fontSize={36} fontStyle="italic" fill="#8a2a1a" opacity={ease((write - 0.8) * 5)}>"4 schillings den förstern…"</text>
      </g>
      {coins.map((i) => {
        const p = ease((t - 1.2 - i * 0.35) * 2.5);
        return (
          <g key={i} transform={`translate(${300 + i * 70} ${880 + 260 * p})`} opacity={p > 0 ? 1 : 0}>
            <ellipse rx={50} ry={50} fill="url(#xgold)" stroke="#a87410" strokeWidth={5} />
            <Txt x={0} y={18} s={44} c="#7a4a0a">S</Txt>
          </g>
        );
      })}
      <g opacity={cal} transform="translate(790 1170)">
        <rect x={-130} y={-140} width={260} height={260} rx={20} fill="#fff" />
        <rect x={-130} y={-140} width={260} height={70} rx={20} fill={RED} />
        <Txt x={0} y={-90} s={44} c="#fff">DEC</Txt>
        <Txt x={0} y={70} s={130} c="#222">21</Txt>
      </g>
    </Scene>
  );
};

const WhyV: React.FC = () => {
  const { t } = useK();
  const fx = interpolate(t, [0, 5], [180, 640], clamp);
  return (
    <Scene>
      <rect width={W} height={H} fill="url(#xnight)" />
      <Stars t={t} n={35} />
      <Ground y={1200} />
      {[120, 300, 820, 960, 470, 660].map((x, i) => <Fir key={i} x={x} y={1210 - (i > 3 ? 40 : 0)} h={i > 3 ? 360 : 460} fill={i > 3 ? PINE_D : PINE} snow />)}
      {/* forester with lantern */}
      <g transform={`translate(${fx} 1220)`}>
        <path d="M -40 0 L -30 -150 L 30 -150 L 40 0 Z" fill="#3a5a3a" />
        <circle cx={0} cy={-185} r={34} fill="#f2d0b0" />
        <path d="M -45 -200 L 45 -200 L 30 -230 L -30 -230 Z" fill="#2a3a2a" />
        <line x1={0} y1={-140} x2={0} y2={-20} stroke="#5a3a24" strokeWidth={8} transform="rotate(25 0 -140)" />
        <g transform={`translate(55 ${-90 + Math.sin(t * 4) * 4})`}>
          <circle r={70} fill="url(#xglow)" />
          <rect x={-16} y={-24} width={32} height={40} rx={6} fill="#ffd27a" stroke="#5a3a24" strokeWidth={4} />
        </g>
      </g>
      {/* someone sneaking off with a branch */}
      <g opacity={ease((t - 1.5) * 2) * (1 - ease((t - 4.2) * 2))} transform={`translate(${940 - (t - 1.5) * 40} 1200)`}>
        <path d="M -30 0 L -22 -120 L 22 -120 L 30 0 Z" fill="#4a3050" />
        <circle cx={0} cy={-150} r={28} fill="#e8c4a4" />
        <path d="M 20 -100 L 140 -160 M 60 -120 L 90 -90 M 90 -140 L 120 -110 M 110 -150 L 140 -125" stroke={PINE} strokeWidth={14} strokeLinecap="round" />
      </g>
      <Snow t={t} n={40} />
    </Scene>
  );
};

const LibraryV: React.FC = () => {
  const { t } = useK();
  const lit = ease((t - 0.6) * 2);
  return (
    <Scene>
      <rect width={W} height={H} fill="url(#xwarm)" />
      {/* hall arches */}
      {[180, 540, 900].map((x, i) => (
        <path key={i} d={`M ${x - 150} 1300 L ${x - 150} 650 Q ${x} 470 ${x + 150} 650 L ${x + 150} 1300`} fill="none" stroke="#8a6a5a" strokeWidth={16} opacity={0.6} />
      ))}
      <circle cx={540} cy={900} r={360} fill="url(#xspot)" opacity={lit} />
      {/* display case */}
      <rect x={300} y={1000} width={480} height={260} fill="#5a3a24" />
      <rect x={290} y={760} width={500} height={250} rx={10} fill="#bfe3ff" opacity={0.25} stroke="#e8f4ff" strokeWidth={6} />
      <g transform="translate(540 900) scale(0.55)">
        <Book open={1}>
          {new Array(5).fill(0).map((_, i) => <Scribble key={i} x={-280} y={-100 + i * 55} w={240} />)}
          {new Array(5).fill(0).map((_, i) => <Scribble key={i} x={40} y={-100 + i * 55} w={240} />)}
        </Book>
      </g>
      <g opacity={ease((t - 1.6) * 2)}>
        <rect x={360} y={1060} width={360} height={70} rx={10} fill={GOLD} />
        <Txt x={540} y={1110} s={40} c="#3a2a14">DECEMBER</Txt>
      </g>
      {[0, 1, 2].map((i) => <circle key={i} cx={360 + i * 180 + Math.sin(t + i) * 10} cy={760 - ((t * 30 + i * 60) % 200)} r={4} fill="#fff" opacity={0.6} />)}
    </Scene>
  );
};

const DecoV: React.FC = () => {
  const { t } = useK();
  const items: [number, number, string][] = [[470, 780, "rose"], [600, 860, "apple"], [430, 960, "sweet"], [640, 1010, "rose"], [520, 1060, "apple"], [380, 1100, "rose"], [700, 1110, "sweet"], [560, 930, "sweet"], [470, 880, "apple"]];
  return (
    <Scene push={0.06}>
      <rect width={W} height={H} fill="url(#xwarm)" />
      <circle cx={540} cy={950} r={460} fill="url(#xglow)" />
      <Fir x={540} y={1240} h={640} />
      {items.map(([x, y, kind], i) => {
        const p = ease((t - 0.4 - i * 0.35) * 3);
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${p})`}>
            {kind === "apple" && <><circle r={26} fill={RED} /><rect x={-3} y={-34} width={6} height={12} fill="#5a3a24" /></>}
            {kind === "rose" && [0, 1, 2, 3, 4].map((j) => <circle key={j} cx={Math.cos(j * 1.256) * 14} cy={Math.sin(j * 1.256) * 14} r={14} fill="#fff3f6" stroke="#f0b8c8" strokeWidth={2} />)}
            {kind === "sweet" && <><rect x={-24} y={-12} width={48} height={24} rx={12} fill={GOLD} /><path d="M -24 0 L -40 -14 L -40 14 Z M 24 0 L 40 -14 L 40 14 Z" fill={GOLD} /></>}
          </g>
        );
      })}
      <g opacity={ease((t - 3.6) * 2)}>
        <Txt x={540} y={1330} s={48} c="#fff">STRASBOURG · 1605</Txt>
      </g>
    </Scene>
  );
};

const SpreadV: React.FC = () => {
  const { t } = useK();
  const spots: [number, number][] = new Array(16).fill(0).map((_, i) => {
    const a = random(`sa${i}`) * Math.PI * 2, r = 60 + random(`sr${i}`) * 230;
    return [540 + Math.cos(a) * r, 900 + Math.sin(a) * r];
  });
  return (
    <Scene push={0.06}>
      <rect width={W} height={H} fill="url(#xnight)" />
      <Stars t={t} n={60} />
      <g transform="translate(540 900)">
        <circle r={330} fill="url(#xglobe)" />
        <g transform={`rotate(${t * 12})`}>
          <path d="M -180 -160 C -90 -210 0 -130 -50 -70 C -110 -10 -200 -50 -180 -160 Z" fill="#3fa36a" />
          <path d="M 40 10 C 150 -30 210 80 140 150 C 80 200 10 110 40 10 Z" fill="#3fa36a" />
          <path d="M -230 90 C -170 70 -140 140 -190 180 C -240 170 -260 120 -230 90 Z" fill="#3fa36a" />
        </g>
      </g>
      {spots.map(([x, y], i) => {
        const p = ease((t - i * 0.15) * 4);
        return <g key={i} transform={`translate(${x} ${y}) scale(${0.12 * p})`}><Fir x={0} y={0} h={500} snow /><circle cx={0} cy={-520} r={30} fill={GOLD} /></g>;
      })}
    </Scene>
  );
};

const EndV: React.FC = () => {
  const { t } = useK();
  return (
    <Scene push={0.06}>
      <rect width={W} height={H} fill="url(#xnight)" />
      <Stars t={t} n={40} />
      <circle cx={540} cy={980} r={420} fill="url(#xglow)" />
      <Ground />
      <Fir x={600} y={1190} h={560} snow />
      {new Array(12).fill(0).map((_, i) => (
        <circle key={i} cx={600 + Math.sin(i * 2.1) * (60 + i * 14)} cy={720 + i * 36} r={10} fill={[GOLD, RED, "#5ee7ff"][i % 3]}
          opacity={0.5 + 0.5 * Math.sin(t * 5 + i)} />
      ))}
      {/* forester guarding it */}
      <g transform="translate(300 1200)">
        <path d="M -40 0 L -30 -150 L 30 -150 L 40 0 Z" fill="#3a5a3a" />
        <circle cx={0} cy={-185} r={34} fill="#f2d0b0" />
        <path d="M -45 -200 L 45 -200 L 30 -230 L -30 -230 Z" fill="#2a3a2a" />
        <line x1={50} y1={-170} x2={50} y2={10} stroke="#5a3a24" strokeWidth={10} />
      </g>
      <Snow t={t} n={50} />
    </Scene>
  );
};

export const SelestatAnimShort = makeLineShort({
  story: SEL_STORY,
  visuals: { hook: HookV, town: TownV, book: BookV, line: LineV, why: WhyV, library: LibraryV, deco: DecoV, spread: SpreadV, end: EndV },
  voiceDir: "gizem/selestat/en",
  bed: "gizem/bed_clean_soul.m4a",
  Background: () => null,
  bg: "#0b1033",
});
