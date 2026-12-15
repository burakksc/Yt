// Short: "Where did the internet begin?" — fully animated flat-gradient vector style.
// Facts: UCLA / Kleinrock (LO, 29 Oct 1969), History.com, Live Science (ARPANET, 4 nodes),
// Cerf & Kahn 1974 (TCP/IP), 1 Jan 1983 flag day, CERN (web, 1989), ITU (6 bn users; >99% intl data via submarine cables).
import React from "react";
import { interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";
import { buildStory, clamp, fontFamily, H, makeLineShort, RawScene, storyFrames, W } from "./LineKit";
import { Readability } from "./MixKit";
import { VSEC } from "./vsec";

const V = VSEC.internet;
const RAW: RawScene[] = [
  ["hook", "Where did the internet begin?", "begin?", "", "Six billion people use the internet. But where did it begin?", V.hook],
  ["lo", "October 29, 1969", "1969", "FACT", "In 1969, a computer at UCLA tried to send the word login to Stanford.", V.lo],
  ["crash", "First message: LO", "LO", "FACT", "It sent L, then O, and crashed. The first message was: LO.", V.crash],
  ["arpanet", "ARPANET", "ARPANET", "FACT", "It was called ARPANET, a US Defense Department project.", V.arpanet],
  ["packets", "Packet switching", "Packet", "FACT", "Its trick: cut messages into small packets that find their own way.", V.packets],
  ["tcp", "TCP/IP, 1974", "TCP/IP", "FACT", "In 1974, Cerf and Kahn designed TCP/IP, one language for all networks.", V.tcp],
  ["birthday", "Happy birthday, internet", "birthday", "FACT", "ARPANET adopted it in 1983, the internet's unofficial birthday.", V.birthday],
  ["web", "Web ≠ internet", "Web", "FACT", "The web came later, in 1989, from Tim Berners-Lee at CERN.", V.web],
  ["cables", "Under the sea", "sea", "FACT", "Over ninety-nine percent of data between continents runs through undersea cables.", V.cables],
  ["end", "It began with LO", "LO", "", "And it all began with: LO.", V.end],
];
export const NET_STORY = buildStory(RAW);
export const NET_FRAMES = storyFrames(NET_STORY);

const useK = () => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  return { t: f / fps, k: interpolate(f, [0, durationInFrames], [0, 1], clamp) };
};
const ease = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
const CYAN = "#5ee7ff", PINK = "#ff6fb5", GOLD = "#ffcc00", GREENL = "#5dff9e";

const Defs: React.FC = () => (
  <defs>
    <linearGradient id="deep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#070b24" /><stop offset="1" stopColor="#1e1650" /></linearGradient>
    <linearGradient id="lab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a3550" /><stop offset="1" stopColor="#3f4a66" /></linearGradient>
    <linearGradient id="cab" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d9d2bf" /><stop offset="1" stopColor="#a9a08a" /></linearGradient>
    <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b6fa8" /><stop offset="0.5" stopColor="#0d3c6e" /><stop offset="1" stopColor="#061a38" /></linearGradient>
    <linearGradient id="party" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a1f5c" /><stop offset="1" stopColor="#b8487a" /></linearGradient>
    <linearGradient id="globe" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2f7fc4" /><stop offset="1" stopColor="#163f78" /></linearGradient>
    <radialGradient id="glow"><stop offset="0" stopColor="#5ee7ff" stopOpacity="0.55" /><stop offset="1" stopColor="#5ee7ff" stopOpacity="0" /></radialGradient>
    <radialGradient id="crt"><stop offset="0" stopColor="#123a24" /><stop offset="1" stopColor="#06140c" /></radialGradient>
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

const Txt: React.FC<{ x: number; y: number; s: number; c?: string; o?: number; children: React.ReactNode; w?: number; mono?: boolean }> = ({ x, y, s, c = "#fff", o = 1, children, w = 900, mono }) => (
  <text x={x} y={y} fontFamily={mono ? "monospace" : fontFamily} fontSize={s} fontWeight={w} fill={c} opacity={o} textAnchor="middle">{children}</text>
);

const Stars: React.FC<{ t: number; n?: number }> = ({ t, n = 40 }) => (
  <>{new Array(n).fill(0).map((_, i) => (
    <circle key={i} cx={random(`nx${i}`) * W} cy={random(`ny${i}`) * 1250} r={1.3 + random(`nr${i}`) * 1.7} fill="white"
      opacity={0.2 + 0.5 * Math.abs(Math.sin(t * (0.6 + random(`nt${i}`)) + i))} />
  ))}</>
);

/** Moving dot along straight segment a->b, phase p in [0,1]. */
const Pulse: React.FC<{ a: [number, number]; b: [number, number]; p: number; c?: string; r?: number }> = ({ a, b, p, c = CYAN, r = 10 }) => (
  <circle cx={a[0] + (b[0] - a[0]) * p} cy={a[1] + (b[1] - a[1]) * p} r={r} fill={c} style={{ filter: `drop-shadow(0 0 10px ${c})` }} />
);

/** 1960s mainframe cabinet with tape reels and a small terminal screen. */
const Mainframe: React.FC<{ x: number; y: number; t: number; label: string; screen?: string; shake?: number }> = ({ x, y, t, label, screen = "", shake = 0 }) => (
  <g transform={`translate(${x + shake} ${y})`}>
    <rect x={-120} y={-420} width={240} height={420} rx={10} fill="url(#cab)" />
    {[0, 1].map((i) => (
      <g key={i} transform={`translate(${-50 + i * 100} -330)`}>
        <circle r={38} fill="#3b3b44" />
        <g transform={`rotate(${t * 140 * (i ? -1 : 1)})`}>
          <rect x={-4} y={-30} width={8} height={60} fill="#9a9aa6" />
          <rect x={-30} y={-4} width={60} height={8} fill="#9a9aa6" />
        </g>
        <circle r={10} fill="#d9d2bf" />
      </g>
    ))}
    {new Array(6).fill(0).map((_, i) => (
      <circle key={i} cx={-80 + i * 32} cy={-245} r={7} fill={Math.sin(t * 6 + i * 2) > 0 ? "#ff5a4a" : "#5a2a2a"} />
    ))}
    <rect x={-95} y={-210} width={190} height={130} rx={12} fill="url(#crt)" stroke="#555" strokeWidth={8} />
    <Txt x={0} y={-130} s={52} c={GREENL} mono w={700}>{screen}</Txt>
    <Txt x={0} y={60} s={40} c="#fff">{label}</Txt>
  </g>
);

// ---------------- scenes ----------------

const HookV: React.FC = () => {
  const { t } = useK();
  const nodes: [number, number][] = new Array(14).fill(0).map((_, i) => {
    const a = random(`ga${i}`) * Math.PI * 2, r = 120 + random(`gr${i}`) * 230;
    return [540 + Math.cos(a) * r, 920 + Math.sin(a) * r * 0.9];
  });
  const links = nodes.map((n, i) => [n, nodes[(i * 5 + 3) % nodes.length]] as [[number, number], [number, number]]);
  return (
    <Scene push={0.07}>
      <rect width={W} height={H} fill="url(#deep)" />
      <Stars t={t} n={60} />
      <circle cx={540} cy={920} r={470} fill="url(#glow)" />
      <g transform={`rotate(${t * 6} 540 920)`}>
        <circle cx={540} cy={920} r={360} fill="url(#globe)" />
        <path d="M 360 760 C 450 700 560 760 520 830 C 470 900 360 880 360 760 Z" fill="#3fa36a" />
        <path d="M 600 930 C 720 880 800 990 720 1080 C 650 1140 560 1050 600 930 Z" fill="#3fa36a" />
        <path d="M 300 980 C 360 960 400 1040 340 1090 C 280 1080 270 1010 300 980 Z" fill="#3fa36a" />
        {links.map(([a, b], i) => (
          <g key={i}>
            <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={CYAN} strokeWidth={3} opacity={0.5} />
            <Pulse a={a} b={b} p={(t * 0.6 + random(`gp${i}`)) % 1} r={7} c={i % 3 ? CYAN : PINK} />
          </g>
        ))}
        {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9} fill="#fff" />)}
      </g>
    </Scene>
  );
};

const LoV: React.FC = () => {
  const { t } = useK();
  const word = "LOGIN";
  const n = Math.min(5, Math.floor(interpolate(t, [1.2, 4.6], [0, 5.99], clamp)));
  const cursor = Math.floor(t * 2) % 2 ? "_" : " ";
  return (
    <Scene>
      <rect width={W} height={H} fill="url(#lab)" />
      <rect x={0} y={1180} width={W} height={740} fill="#262c3d" />
      <Mainframe x={250} y={1180} t={t} label="UCLA" screen={word.slice(0, n) + cursor} />
      <Mainframe x={830} y={1180} t={t} label="STANFORD (SRI)" screen="" />
      <path d="M 370 1000 C 480 900 600 900 710 1000" stroke={CYAN} strokeWidth={6} fill="none" strokeDasharray="16 12" strokeDashoffset={-t * 60} />
      <Txt x={540} y={850} s={40} c={CYAN} w={800}>≈ 560 KM</Txt>
    </Scene>
  );
};

const CrashV: React.FC = () => {
  const { t } = useK();
  const boom = ease((t - 1.6) * 4);
  const shake = t > 1.6 && t < 2.4 ? Math.sin(t * 90) * 12 : 0;
  const big = ease((t - 2.4) * 2.5);
  return (
    <Scene push={0.04}>
      <rect width={W} height={H} fill="url(#lab)" />
      <rect x={0} y={1180} width={W} height={740} fill="#262c3d" />
      <Mainframe x={540} y={1180} t={t * (1 - boom)} label="" screen={t < 0.8 ? "L" : t < 1.6 ? "LO" : "ERR"} shake={shake} />
      {/* sparks & smoke */}
      <g opacity={boom * (1 - big * 0.5)}>
        {new Array(10).fill(0).map((_, i) => {
          const a = (i / 10) * Math.PI * 2, r = 80 + 120 * boom;
          return <line key={i} x1={540 + Math.cos(a) * 60} y1={900 + Math.sin(a) * 60} x2={540 + Math.cos(a) * r} y2={900 + Math.sin(a) * r} stroke="#ffd34d" strokeWidth={8} strokeLinecap="round" />;
        })}
        {[0, 1, 2].map((i) => <circle key={i} cx={500 + i * 40} cy={720 - ((t * 60 + i * 40) % 160)} r={40 + i * 10} fill="#888" opacity={0.35} />)}
      </g>
      <g opacity={big} transform={`translate(540 ${720 + 40 * (1 - big)}) scale(${0.6 + 0.4 * big})`}>
        <Txt x={0} y={0} s={190} c={GREENL} mono w={700}>LO</Txt>
      </g>
    </Scene>
  );
};

const ArpanetV: React.FC = () => {
  const { t } = useK();
  const names = ["SRI", "UCLA", "UCSB", "UTAH"];
  const pts: [number, number][] = [[260, 900], [330, 1110], [250, 1040], [520, 900]];
  const order = [1, 0, 2, 3];
  const PARENT = [1, 1, 1, 0]; // SRI-UCLA, UCSB-UCLA, UTAH-SRI
  return (
    <Scene>
      <rect width={W} height={H} fill="url(#deep)" />
      <Stars t={t} n={30} />
      {/* simplified USA silhouette */}
      <path d="M 130 820 L 360 760 L 640 760 L 880 720 L 960 800 L 930 900 L 880 1000 L 900 1120 L 840 1130 L 760 1060 L 620 1100 L 520 1200 L 420 1180 L 300 1170 L 200 1080 L 150 960 Z"
        fill="#263b7a" stroke={CYAN} strokeWidth={5} opacity={0.95} />
      {order.map((idx, j) => {
        const on = ease((t - 0.5 - j * 0.7) * 3);
        const [x, y] = pts[idx];
        return (
          <g key={idx} opacity={on}>
            {j > 0 && <line x1={pts[PARENT[idx]][0]} y1={pts[PARENT[idx]][1]} x2={x} y2={y} stroke={GOLD} strokeWidth={6} />}
            <circle cx={x} cy={y} r={20 + 6 * Math.sin(t * 5 + j)} fill={GOLD} style={{ filter: `drop-shadow(0 0 14px ${GOLD})` }} />
            <text x={x + (idx === 2 ? -30 : 30)} y={y - 26} fontFamily={fontFamily} fontSize={38} fontWeight={900} fill="#fff" textAnchor={idx === 2 ? "end" : "start"}>{names[idx]}</text>
          </g>
        );
      })}
      <g opacity={ease((t - 3.2) * 2)}>
        <Txt x={540} y={1330} s={50} c={GOLD}>4 COMPUTERS · DEC 1969</Txt>
      </g>
    </Scene>
  );
};

const PacketsV: React.FC = () => {
  const { t } = useK();
  const A: [number, number] = [150, 950], B: [number, number] = [930, 950];
  const mids: [number, number][] = [[400, 700], [420, 1180], [640, 820], [660, 1080], [540, 950]];
  const split = ease((t - 0.6) * 3);
  const colors = [CYAN, PINK, GOLD, GREENL, "#b9a2ff"];
  return (
    <Scene>
      <rect width={W} height={H} fill="url(#deep)" />
      <Stars t={t} n={25} />
      {mids.map((m, i) => (
        <g key={i}>
          <line x1={A[0]} y1={A[1]} x2={m[0]} y2={m[1]} stroke="#3c4a8a" strokeWidth={5} />
          <line x1={m[0]} y1={m[1]} x2={B[0]} y2={B[1]} stroke="#3c4a8a" strokeWidth={5} />
          <circle cx={m[0]} cy={m[1]} r={16} fill="#3c4a8a" />
        </g>
      ))}
      <circle cx={A[0]} cy={A[1]} r={50} fill="#2f7fc4" /><circle cx={B[0]} cy={B[1]} r={50} fill="#2f7fc4" />
      {/* envelope before split */}
      <g opacity={1 - split} transform={`translate(${A[0]} ${A[1] - 120})`}>
        <rect x={-70} y={-48} width={140} height={96} rx={10} fill="#fff" />
        <path d="M -70 -48 L 0 10 L 70 -48" stroke="#999" strokeWidth={5} fill="none" />
      </g>
      {colors.map((c, i) => {
        const p = interpolate(t, [0.9 + i * 0.15, 3.4 + i * 0.12], [0, 2], clamp);
        const m = mids[i];
        const [x, y] = p < 1 ? [A[0] + (m[0] - A[0]) * p, A[1] + (m[1] - A[1]) * p] : [m[0] + (B[0] - m[0]) * (p - 1), m[1] + (B[1] - m[1]) * (p - 1)];
        return <rect key={i} x={x - 26} y={y - 20} width={52} height={40} rx={8} fill={c} opacity={split} style={{ filter: `drop-shadow(0 0 10px ${c})` }} />;
      })}
      <g opacity={ease((t - 3.7) * 4)} transform={`translate(${B[0]} ${B[1] - 120})`}>
        <rect x={-70} y={-48} width={140} height={96} rx={10} fill="#fff" />
        <path d="M -70 -48 L 0 10 L 70 -48" stroke="#999" strokeWidth={5} fill="none" />
      </g>
    </Scene>
  );
};

const TcpV: React.FC = () => {
  const { t } = useK();
  const bridge = ease((t - 1.4) * 1.5);
  const clusterA: [number, number][] = [[180, 850], [300, 760], [260, 960], [380, 900]];
  const clusterB: [number, number][] = [[900, 850], [780, 760], [820, 990], [700, 900]];
  return (
    <Scene>
      <rect width={W} height={H} fill="url(#deep)" />
      <Stars t={t} n={25} />
      {[clusterA, clusterB].map((cl, ci) => (
        <g key={ci}>
          {cl.map((a, i) => cl.slice(i + 1).map((b, j) => <line key={`${i}${j}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={ci ? PINK : CYAN} strokeWidth={4} opacity={0.6} />))}
          {cl.map(([x, y], i) => ci ? <rect key={i} x={x - 22} y={y - 22} width={44} height={44} rx={6} fill={PINK} /> : <circle key={i} cx={x} cy={y} r={24} fill={CYAN} />)}
        </g>
      ))}
      {/* bridge */}
      <line x1={380} y1={900} x2={380 + 320 * bridge} y2={900} stroke={GOLD} strokeWidth={14} strokeLinecap="round" />
      <g opacity={ease((t - 2.6) * 3)}>
        <rect x={420} y={960} width={240} height={90} rx={18} fill={GOLD} />
        <Txt x={540} y={1023} s={56} c="#1b1440">TCP/IP</Txt>
        {[0, 1, 2].map((i) => <Pulse key={i} a={[380, 900]} b={[700, 900]} p={(t * 0.8 + i / 3) % 1} c="#fff" r={9} />)}
      </g>
      <g opacity={ease((t - 3.6) * 2)}>
        <Txt x={540} y={1280} s={44} c="#fff" w={800}>VINT CERF & BOB KAHN</Txt>
      </g>
    </Scene>
  );
};

const BirthdayV: React.FC = () => {
  const { t } = useK();
  const lit = ease((t - 0.4) * 3);
  return (
    <Scene push={0.04}>
      <rect width={W} height={H} fill="url(#party)" />
      {new Array(40).fill(0).map((_, i) => {
        const x = random(`cx${i}`) * W, sp = 120 + random(`cs${i}`) * 160;
        const y = ((random(`cy${i}`) * 1300 + t * sp) % 1300) + 350;
        return <rect key={i} x={x} y={y} width={14} height={24} rx={3} fill={[GOLD, CYAN, PINK, GREENL][i % 4]} transform={`rotate(${t * 200 + i * 40} ${x + 7} ${y + 12})`} opacity={0.9} />;
      })}
      <g transform="translate(540 1180)">
        <rect x={-300} y={-170} width={600} height={170} rx={20} fill="#ffe2c2" />
        <path d="M -300 -130 Q -250 -90 -200 -130 T -100 -130 T 0 -130 T 100 -130 T 200 -130 T 300 -130 L 300 -170 L -300 -170 Z" fill="#ff8fb5" />
        <rect x={-220} y={-310} width={440} height={140} rx={18} fill="#fff1dd" />
        <path d="M -220 -280 Q -180 -250 -140 -280 T -60 -280 T 20 -280 T 100 -280 T 180 -280 T 220 -280 L 220 -310 L -220 -310 Z" fill="#ff8fb5" />
        {"1983".split("").map((d, i) => (
          <g key={i} transform={`translate(${-150 + i * 100} -310)`}>
            <rect x={-12} y={-90} width={24} height={90} rx={6} fill={[CYAN, PINK, GOLD, GREENL][i]} />
            <ellipse cx={0} cy={-108} rx={13 + 3 * Math.sin(t * 12 + i)} ry={22} fill="#ffb03b" opacity={lit} />
            <Txt x={0} y={-140} s={60} c="#fff">{d}</Txt>
          </g>
        ))}
      </g>
      <g opacity={ease((t - 1.6) * 2)}>
        <Txt x={540} y={1320} s={52} c="#fff">JANUARY 1, 1983</Txt>
      </g>
    </Scene>
  );
};

const WebV: React.FC = () => {
  const { t } = useK();
  const win = ease((t - 0.4) * 2);
  const lift = 60 * ease((t - 2.4) * 2);
  return (
    <Scene>
      <rect width={W} height={H} fill="url(#deep)" />
      <Stars t={t} n={25} />
      {/* internet layer below */}
      <g transform="translate(0 1180)">
        <ellipse cx={540} cy={0} rx={460} ry={90} fill="#1c2a66" stroke={CYAN} strokeWidth={4} />
        {new Array(8).fill(0).map((_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return <circle key={i} cx={540 + Math.cos(a) * 360} cy={Math.sin(a) * 60} r={10} fill={CYAN} />;
        })}
        {new Array(4).fill(0).map((_, i) => <Pulse key={i} a={[200, -20]} b={[880, 20]} p={(t * 0.5 + i / 4) % 1} r={8} />)}
        <Txt x={540} y={150} s={40} c={CYAN} w={800}>INTERNET</Txt>
      </g>
      {/* browser window on top */}
      <g opacity={win} transform={`translate(540 ${960 - lift}) scale(${0.7 + 0.3 * win})`}>
        <rect x={-360} y={-230} width={720} height={420} rx={22} fill="#f4f6fb" />
        <rect x={-360} y={-230} width={720} height={64} rx={22} fill="#c9d1e4" />
        {[0, 1, 2].map((i) => <circle key={i} cx={-320 + i * 34} cy={-198} r={11} fill={["#ff5f57", "#febc2e", "#28c840"][i]} />)}
        <rect x={-210} y={-216} width={500} height={36} rx={18} fill="#fff" />
        <text x={-190} y={-189} fontFamily={fontFamily} fontSize={26} fontWeight={700} fill="#445">info.cern.ch</text>
        <Txt x={0} y={-60} s={92} c="#2b2b5c">WWW</Txt>
        {[0, 1, 2].map((i) => <rect key={i} x={-260} y={10 + i * 50} width={[520, 380, 450][i]} height={18} rx={9} fill={i === 1 ? "#3b6cf6" : "#b8bfd6"} />)}
        <line x1={-260} y1={92} x2={120} y2={92} stroke="#3b6cf6" strokeWidth={4} />
      </g>
      <g opacity={ease((t - 1.6) * 2)}>
        <Txt x={540} y={590} s={48} c={GOLD}>CERN · 1989</Txt>
      </g>
    </Scene>
  );
};

const CablesV: React.FC = () => {
  const { t } = useK();
  const pct = Math.round(interpolate(t, [0.6, 2.8], [0, 99], clamp));
  return (
    <Scene push={0.04}>
      <rect width={W} height={H} fill="url(#sea)" />
      {/* surface */}
      <path d={`M 0 ${560 + Math.sin(t * 2) * 8} Q 270 ${530 + Math.sin(t * 2 + 1) * 10} 540 ${560} T 1080 ${560 + Math.sin(t * 2 + 2) * 8} L 1080 0 L 0 0 Z`} fill="#8fd3ff" />
      {/* light rays */}
      {[0, 1, 2].map((i) => <path key={i} d={`M ${200 + i * 300} 560 L ${120 + i * 300} 1200 L ${260 + i * 300} 1200 Z`} fill="#ffffff" opacity={0.05} />)}
      {/* fish */}
      {[0, 1, 2].map((i) => {
        const x = ((t * (60 + i * 25) + i * 380) % 1300) - 110;
        return (
          <g key={i} transform={`translate(${x} ${720 + i * 110})`}>
            <ellipse rx={34} ry={16} fill={["#ffb347", "#ffd34d", "#ff8a8a"][i]} />
            <path d="M -32 0 L -56 -16 L -56 16 Z" fill={["#ffb347", "#ffd34d", "#ff8a8a"][i]} />
            <circle cx={18} cy={-4} r={4} fill="#222" />
          </g>
        );
      })}
      {/* seabed */}
      <path d="M 0 1220 Q 270 1180 540 1210 T 1080 1200 L 1080 1920 L 0 1920 Z" fill="#c8a46a" />
      {[0, 1].map((ci) => {
        const y = 1205 + ci * 22;
        return (
          <g key={ci}>
            <path d={`M -20 ${y} Q 270 ${y - 30} 540 ${y} T 1100 ${y - 8}`} stroke="#222a33" strokeWidth={16} fill="none" />
            {new Array(5).fill(0).map((_, i) => {
              const p = (t * 0.45 + i / 5 + ci * 0.1) % 1;
              return <circle key={i} cx={-20 + 1120 * p} cy={y - 12 * Math.sin(p * Math.PI * 2)} r={9} fill={ci ? PINK : CYAN} style={{ filter: `drop-shadow(0 0 10px ${ci ? PINK : CYAN})` }} />;
            })}
          </g>
        );
      })}
      <g transform="translate(540 960)">
        <Txt x={0} y={0} s={170} c="#fff">{pct}%</Txt>
        <Txt x={0} y={70} s={40} c="#cfeaff" w={800}>OF DATA BETWEEN CONTINENTS</Txt>
      </g>
    </Scene>
  );
};

const EndV: React.FC = () => {
  const { t } = useK();
  const cursor = Math.floor(t * 2.5) % 2 ? "_" : " ";
  return (
    <Scene push={0.08}>
      <rect width={W} height={H} fill="#06100a" />
      <rect x={140} y={620} width={800} height={600} rx={60} fill="url(#crt)" stroke="#3a3a3a" strokeWidth={24} />
      {new Array(30).fill(0).map((_, i) => <rect key={i} x={160} y={640 + i * 19} width={760} height={3} fill="#0f2a18" opacity={0.6} />)}
      <Txt x={540} y={1010} s={260} c={GREENL} mono w={700}>{"LO" + cursor}</Txt>
    </Scene>
  );
};

export const InternetAnimShort = makeLineShort({
  story: NET_STORY,
  visuals: { hook: HookV, lo: LoV, crash: CrashV, arpanet: ArpanetV, packets: PacketsV, tcp: TcpV, birthday: BirthdayV, web: WebV, cables: CablesV, end: EndV },
  voiceDir: "gizem/internet/en",
  bed: "gizem/bed_clean_soul.m4a",
  Background: () => null,
  bg: "#070b24",
});
