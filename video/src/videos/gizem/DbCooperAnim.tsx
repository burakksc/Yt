// Short: "D.B. Cooper" — fully animated flat-gradient vector style (user choice 2026-12-09).
// Same narration / titles / tags as DbCooperLine (DBC_STORY).
import React from "react";
import { interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";
import { ACCENT, BigQ, clamp, fontFamily, H, makeLineShort, W } from "./LineKit";
import { DBC_STORY } from "./DbCooperLine";
import { Readability } from "./MixKit";

const useK = () => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  return { t: f / fps, k: interpolate(f, [0, durationInFrames], [0, 1], clamp) };
};

const Defs: React.FC = () => (
  <defs>
    <linearGradient id="nsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1030" /><stop offset="0.6" stopColor="#2b2f63" /><stop offset="1" stopColor="#5a4f86" /></linearGradient>
    <linearGradient id="body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2f4fb" /><stop offset="1" stopColor="#a9b2d4" /></linearGradient>
    <linearGradient id="tree1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f3a4a" /><stop offset="1" stopColor="#0c1b26" /></linearGradient>
    <linearGradient id="tree2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#16293a" /><stop offset="1" stopColor="#08121c" /></linearGradient>
    <linearGradient id="chute" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffcf6b" /><stop offset="1" stopColor="#e2774c" /></linearGradient>
    <linearGradient id="sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9c29a" /><stop offset="1" stopColor="#9c8460" /></linearGradient>
    <linearGradient id="river" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4f7fb0" /><stop offset="1" stopColor="#25476e" /></linearGradient>
    <radialGradient id="glow"><stop offset="0" stopColor="#fff6dc" stopOpacity="0.6" /><stop offset="1" stopColor="#fff6dc" stopOpacity="0" /></radialGradient>
    <filter id="b6"><feGaussianBlur stdDeviation="6" /></filter>
  </defs>
);

const NightSky: React.FC<{ t: number; moon?: boolean }> = ({ t, moon = true }) => (
  <>
    <rect width={W} height={H} fill="url(#nsky)" />
    {new Array(50).fill(0).map((_, i) => (
      <circle key={i} cx={random(`sx${i}`) * W} cy={random(`sy${i}`) * 1100} r={1.4 + random(`sr${i}`) * 1.8} fill="white"
        opacity={0.25 + 0.5 * Math.abs(Math.sin(t * (0.6 + random(`st${i}`)) + i))} />
    ))}
    {moon && <><circle cx={820} cy={640} r={260} fill="url(#glow)" /><circle cx={820} cy={640} r={110} fill="#fdf3dc" /></>}
    {[0, 1, 2].map((i) => (
      <rect key={i} x={((i * 420 + t * (18 + i * 8)) % 1500) - 320} y={760 + i * 110} width={380} height={36} rx={18} fill="#8f8cc0" opacity={0.35} />
    ))}
  </>
);

/** Forest silhouette rows; `shift` scrolls them (parallax). */
const Forest: React.FC<{ y: number; shift?: number; rows?: number }> = ({ y, shift = 0, rows = 3 }) => (
  <>
    {new Array(rows).fill(0).map((_, r) => {
      const yy = y + r * 120, s = 1 + r * 0.45, sh = (shift * (1 + r * 0.8)) % (90 * s);
      return (
        <g key={r}>
          {new Array(Math.ceil(W / (90 * s)) + 3).fill(0).map((_, i) => {
            const x = i * 90 * s - sh - 90 * s, h = (150 + random(`th${r}${i}`) * 90) * s;
            return <path key={i} d={`M ${x} ${yy} L ${x + 45 * s} ${yy - h} L ${x + 90 * s} ${yy} Z`} fill={r === rows - 1 ? "url(#tree2)" : "url(#tree1)"} />;
          })}
          <rect x={0} y={yy - 2} width={W} height={H - yy + 2} fill={r === rows - 1 ? "#08121c" : "#0c1b26"} />
        </g>
      );
    })}
  </>
);

/** Side-view jet (727-like), nose to the right. `stair` 0..1 lowers the aft stairs under the tail. */
const Plane: React.FC<{ t: number; stair?: number }> = ({ t, stair = 0 }) => (
  <g>
    <path d="M -300 -10 L -360 -150 L -300 -150 L -220 -30 Z" fill="#c9d0ea" />
    <path d="M -330 -40 L -250 -60 L -230 -30 Z" fill="#b7bfe0" />
    <path d="M -310 -30 Q -320 30 -250 40 L 250 40 Q 330 35 340 0 Q 330 -38 250 -45 L -250 -45 Q -300 -45 -310 -30 Z" fill="url(#body)" />
    <path d="M -40 10 L 90 10 L -60 110 L -120 110 Z" fill="#9aa3c8" />
    {new Array(12).fill(0).map((_, i) => (
      <rect key={i} x={-200 + i * 34} y={-22} width={16} height={18} rx={6} fill="#ffd77a" opacity={0.6 + 0.4 * Math.abs(Math.sin(t * 2 + i))} />
    ))}
    <path d="M 290 -30 L 320 -24 L 316 -8 L 284 -12 Z" fill="#3b4475" />
    <circle cx={-300} cy={-150} r={6} fill="#ff5a5a" opacity={Math.sin(t * 6) > 0 ? 1 : 0.2} />
    <g transform={`translate(-250 38) rotate(${stair * 38})`}>
      <rect x={0} y={-6} width={150} height={12} rx={4} fill="#6b74a3" />
      {[20, 55, 90, 125].map((x) => <rect key={x} x={x} y={-10} width={6} height={20} fill="#4a5280" />)}
    </g>
  </g>
);

const Chute: React.FC<{ x: number; y: number; s?: number; sway?: number }> = ({ x, y, s = 1, sway = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${sway}) scale(${s})`}>
    <path d="M -90 0 Q 0 -110 90 0 Q 60 -18 30 0 Q 0 -18 -30 0 Q -60 -18 -90 0 Z" fill="url(#chute)" />
    <path d="M -90 0 L -8 110 M 90 0 L 8 110 M -30 0 L -4 110 M 30 0 L 4 110" stroke="#f3e6d0" strokeWidth={2} opacity={0.8} />
    <rect x={-14} y={108} width={28} height={44} rx={10} fill="#1c2040" />
  </g>
);

const Rain: React.FC<{ t: number; n?: number }> = ({ t, n = 90 }) => (
  <>
    {new Array(n).fill(0).map((_, i) => {
      const s = 0.6 + random(`rs${i}`);
      const x = (random(`rx${i}`) * W * 1.3 - t * 140 * s) % (W * 1.3);
      const y = (random(`ry${i}`) * H + t * 1300 * s) % H;
      return <path key={i} d={`M ${x} ${y} l -10 34`} stroke="#c9d4ff" strokeWidth={2.2} opacity={0.35} />;
    })}
  </>
);

const Scene: React.FC<{ children: React.ReactNode; push?: number }> = ({ children, push = 0.06 }) => {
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

// ---------- scenes ----------
const HookV: React.FC = () => {
  const { t, k } = useK();
  const px = interpolate(k, [0, 1], [-200, 1300]);
  const drop = interpolate(k, [0.45, 1], [0, 1], clamp);
  return (
    <Scene>
      <NightSky t={t} />
      <g transform={`translate(${px} 900) scale(0.8)`}><Plane t={t} stair={interpolate(k, [0.25, 0.45], [0, 1], clamp)} /></g>
      {drop > 0 && <Chute x={interpolate(k, [0.45, 1], [560, 640])} y={900 + drop * 420} s={0.5 + drop * 0.25} sway={8 * Math.sin(t * 2)} />}
      <Forest y={1520} shift={t * 30} />
      <Rain t={t} n={50} />
    </Scene>
  );
};

const TicketV: React.FC = () => {
  const { t } = useK();
  const inY = interpolate(t, [0, 0.6], [400, 0], clamp);
  const stamp = interpolate(t, [2.2, 2.5], [2.2, 1], clamp), sO = interpolate(t, [2.2, 2.4], [0, 1], clamp);
  const strike = interpolate(t, [1.6, 2.1], [0, 1], clamp);
  return (
    <>
      <Scene push={0.04}>
        <NightSky t={t} moon={false} />
        <rect x={0} y={1180} width={W} height={740} fill="#141a36" />
        <g transform={`translate(160 ${720 + inY}) rotate(-4)`}>
          <rect width={760} height={380} rx={26} fill="#f6f1e4" />
          <rect width={760} height={86} rx={26} fill="#2f6fb3" />
          <rect y={60} width={760} height={26} fill="#2f6fb3" />
          <path d="M 560 0 L 560 380" stroke="#c9c0aa" strokeWidth={4} strokeDasharray="14 12" />
          <text x={36} y={58} fill="white" fontSize={40} fontWeight={900} fontFamily={fontFamily}>BOARDING PASS</text>
          <text x={36} y={150} fill="#7a7466" fontSize={28} fontWeight={800} fontFamily={fontFamily}>PASSENGER</text>
          <text x={36} y={222} fill="#1d2340" fontSize={64} fontWeight={900} fontFamily={fontFamily}>DAN COOPER</text>
          <path d={`M 32 200 L ${32 + 190 * strike} 200`} stroke="#e24b4b" strokeWidth={8} />
          <text x={36} y={300} fill="#7a7466" fontSize={28} fontWeight={800} fontFamily={fontFamily}>PDX → SEA · NOV 24 1971</text>
          <text x={590} y={210} fill="#1d2340" fontSize={70} fontWeight={900} fontFamily={fontFamily}>18C</text>
        </g>
        <g transform={`translate(700 1130) scale(${stamp}) rotate(-12)`} opacity={sO}>
          <rect x={-130} y={-62} width={260} height={104} rx={14} fill="none" stroke="#e24b4b" strokeWidth={9} />
          <text x={0} y={22} textAnchor="middle" fill="#e24b4b" fontSize={72} fontWeight={900} fontFamily={fontFamily}>D.B.?</text>
        </g>
      </Scene>
    </>
  );
};

const NoteV: React.FC = () => {
  const { t } = useK();
  const slide = interpolate(t, [0.2, 1.1], [-700, 0], clamp);
  const open = interpolate(t, [1.4, 2.0], [0, 1], clamp);
  return (
    <Scene push={0.05}>
      <rect width={W} height={H} fill="#1b2045" />
      {/* cabin: windows + seats */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={60 + i * 260} y={560} width={120} height={160} rx={56} fill="#0b1030" stroke="#3a4278" strokeWidth={10} />
          <circle cx={120 + i * 260} cy={620} r={4} fill="white" opacity={0.7 * Math.abs(Math.sin(t + i))} />
        </g>
      ))}
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M ${120 + i * 330} 1500 L ${120 + i * 330} 1000 Q ${120 + i * 330} 940 ${180 + i * 330} 940 L ${300 + i * 330} 940 Q ${360 + i * 330} 940 ${360 + i * 330} 1000 L ${360 + i * 330} 1500 Z`} fill="#2f3a7a" />
      ))}
      <g transform={`translate(${540 + slide} 1180) rotate(${-6 + 6 * open})`}>
        <rect x={-260} y={-160 * (0.35 + 0.65 * open)} width={520} height={320 * (0.35 + 0.65 * open)} rx={10} fill="#fbf7ea" style={{ filter: "drop-shadow(0 12px 18px rgba(0,0,0,0.5))" }} />
        <g opacity={open}>
          <text x={0} y={-40} textAnchor="middle" fill="#1d2340" fontSize={58} fontWeight={900} fontFamily={fontFamily}>I HAVE A</text>
          <text x={0} y={50} textAnchor="middle" fill="#e24b4b" fontSize={78} fontWeight={900} fontFamily={fontFamily}>BOMB</text>
        </g>
      </g>
    </Scene>
  );
};

const DemandV: React.FC = () => {
  const { t, k } = useK();
  const amt = Math.round(interpolate(k, [0.05, 0.6], [0, 200000], clamp) / 1000) * 1000;
  return (
    <>
      <Scene push={0.04}>
        <NightSky t={t} moon={false} />
        {new Array(8).fill(0).map((_, i) => {
          const h = interpolate(t, [0.2 + i * 0.12, 0.6 + i * 0.12], [0, 1], clamp);
          return new Array(Math.round(6 * h)).fill(0).map((_, j) => (
            <g key={`${i}-${j}`} transform={`translate(${150 + i * 105} ${1360 - j * 34})`}>
              <rect width={92} height={30} rx={5} fill="#6fbf73" stroke="#2f7a3a" strokeWidth={3} />
              <rect x={30} y={3} width={32} height={24} fill="#d8efc8" />
            </g>
          ));
        })}
        {[0, 1, 2, 3].map((i) => {
          const d = interpolate(t, [0.8 + i * 0.35, 2.2 + i * 0.35], [0, 1], clamp);
          return d > 0 ? <Chute key={i} x={200 + i * 230} y={500 + d * 380} s={0.7} sway={10 * Math.sin(t * 2 + i)} /> : null;
        })}
      </Scene>
      <div style={{ position: "absolute", top: 960, width: W, textAlign: "center", fontFamily, fontSize: 120, fontWeight: 900, color: ACCENT, textShadow: "0 6px 30px rgba(0,0,0,0.6)" }}>
        ${amt.toLocaleString("en-US")}
      </div>
    </>
  );
};

const SwapV: React.FC = () => {
  const { t } = useK();
  return (
    <Scene push={0.05}>
      <NightSky t={t} moon={false} />
      <rect x={0} y={1180} width={W} height={740} fill="#22284a" />
      {new Array(8).fill(0).map((_, i) => <rect key={i} x={i * 160 - ((t * 40) % 160)} y={1400} width={90} height={10} fill="#ffd77a" opacity={0.5} />)}
      <g transform="translate(560 1120) scale(1.05)"><Plane t={t} stair={0.8} /></g>
      {/* passengers walking away from the plane (no faces) */}
      {new Array(7).fill(0).map((_, i) => {
        const p = interpolate(t, [0.3 + i * 0.35, 3 + i * 0.35], [0, 1], clamp);
        if (p <= 0) return null;
        const x = 400 - p * 520 + i * 6, y = 1260 + Math.abs(Math.sin(t * 8 + i)) * 4;
        return <g key={i} transform={`translate(${x} ${y})`}><rect x={-14} y={-70} width={28} height={70} rx={12} fill="#aab3da" /><circle cx={0} cy={-88} r={16} fill="#aab3da" /></g>;
      })}
      {/* money bag going up */}
      {(() => {
        const p = interpolate(t, [1.6, 3.6], [0, 1], clamp);
        return <g transform={`translate(${760 - p * 400} ${1290 - p * 90})`}><path d="M -40 0 Q -50 -70 -10 -80 L 10 -80 Q 50 -70 40 0 Z" fill="#c8a35a" /><text x={0} y={-24} textAnchor="middle" fill="#5a4320" fontSize={40} fontWeight={900} fontFamily={fontFamily}>$</text></g>;
      })()}
    </Scene>
  );
};

const JumpV: React.FC = () => {
  const { t, k } = useK();
  const drop = interpolate(k, [0.35, 1], [0, 1], clamp);
  return (
    <Scene push={0.08}>
      <NightSky t={t} />
      <g transform={`translate(${interpolate(k, [0, 1], [380, 900])} 760) rotate(-3) scale(1.1)`}><Plane t={t} stair={1} /></g>
      {drop > 0 && <g opacity={interpolate(drop, [0, 0.15], [0, 1], clamp)}>
        <Chute x={interpolate(drop, [0, 1], [180 + k * 520, 400])} y={820 + drop * 560} s={0.7} sway={12 * Math.sin(t * 2.2)} />
      </g>}
      <Forest y={1560} shift={t * 60} />
      <Rain t={t} n={110} />
    </Scene>
  );
};

const SearchV: React.FC = () => {
  const { t } = useK();
  return (
    <Scene push={0.05}>
      <NightSky t={t} moon={false} />
      <Forest y={1240} shift={t * 10} rows={4} />
      {[0, 1].map((i) => {
        const hx = 300 + i * 480 + 120 * Math.sin(t * 0.6 + i * 2), a = 20 * Math.sin(t * 1.1 + i);
        return (
          <g key={i}>
            <path d={`M ${hx} 560 L ${hx - 180 + a * 8} 1500 L ${hx + 180 + a * 8} 1500 Z`} fill="#fff6dc" opacity={0.14} filter="url(#b6)" />
            <g transform={`translate(${hx} 540)`}>
              <ellipse rx={70} ry={30} fill="#2a2f55" />
              <path d={`M ${-110 * Math.cos(t * 30)} -36 L ${110 * Math.cos(t * 30)} -36`} stroke="#aab3da" strokeWidth={6} />
              <circle cy={18} r={10} fill="#fff6dc" />
            </g>
          </g>
        );
      })}
      <Rain t={t} n={60} />
    </Scene>
  );
};

const MoneyV: React.FC = () => {
  const { t } = useK();
  const dig = interpolate(t, [0.6, 2.4], [0, 1], clamp);
  return (
    <Scene push={0.07}>
      <rect width={W} height={H} fill="#8fb3d9" />
      <circle cx={850} cy={520} r={90} fill="#fff3c4" />
      <Forest y={900} shift={0} rows={2} />
      <rect x={0} y={1000} width={W} height={220} fill="url(#river)" />
      {new Array(10).fill(0).map((_, i) => <rect key={i} x={((i * 150 + t * 60) % 1300) - 120} y={1020 + (i % 4) * 45} width={90} height={6} rx={3} fill="white" opacity={0.45} />)}
      <path d="M 0 1200 Q 540 1150 1080 1200 L 1080 1920 L 0 1920 Z" fill="url(#sand)" />
      {/* bundles of bills emerging from the sand */}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${380 + i * 130} ${1330 - dig * 40 + i * 14}) rotate(${-10 + i * 9})`}>
          <rect x={-70} y={-24} width={140} height={48} rx={6} fill="#7fc48a" stroke="#2f7a3a" strokeWidth={4} />
          <rect x={-20} y={-18} width={40} height={36} fill="#d8efc8" />
        </g>
      ))}
      <path d={`M 300 1370 Q 540 ${1390 - dig * 60} 780 1370 L 780 1450 L 300 1450 Z`} fill="#b39b74" />
    </Scene>
  );
};

const ClosedV: React.FC = () => {
  const { t } = useK();
  const stamp = interpolate(t, [1.0, 1.3], [2.4, 1], clamp), sO = interpolate(t, [1.0, 1.15], [0, 1], clamp);
  return (
    <Scene push={0.04}>
      <rect width={W} height={H} fill="#1b2045" />
      <rect x={0} y={1120} width={W} height={800} fill="#3a2b26" />
      <g transform="translate(540 1060) rotate(-3)">
        <path d="M -330 -260 L -120 -260 L -90 -300 L 330 -300 L 330 280 L -330 280 Z" fill="#d9b571" />
        <rect x={-330} y={-240} width={660} height={520} rx={8} fill="#e8c887" />
        <text x={-290} y={-150} fill="#5a4320" fontSize={44} fontWeight={900} fontFamily={fontFamily}>CASE: NORJAK</text>
        <text x={-290} y={-90} fill="#7a6440" fontSize={32} fontWeight={800} fontFamily={fontFamily}>FBI · 1971 – 2016</text>
        {[0, 1, 2, 3].map((i) => <rect key={i} x={-290} y={-40 + i * 50} width={420 - i * 60} height={14} rx={7} fill="#b8975a" />)}
      </g>
      <g transform={`translate(560 1200) rotate(-14) scale(${stamp})`} opacity={sO}>
        <rect x={-250} y={-70} width={500} height={130} rx={14} fill="none" stroke="#e24b4b" strokeWidth={11} />
        <text x={0} y={28} textAnchor="middle" fill="#e24b4b" fontSize={80} fontWeight={900} fontFamily={fontFamily}>INACTIVE</text>
      </g>
    </Scene>
  );
};

const EndV: React.FC = () => {
  const { t } = useK();
  return (
      <Scene push={0.06}>
        <NightSky t={t} />
        <Forest y={1300} shift={0} rows={3} />
        <g transform={`translate(720 1180) rotate(${-25 + 6 * Math.sin(t * 1.5)})`} opacity={0.9}>
          <path d="M -90 0 Q 0 -110 90 0 Q 60 -18 30 0 Q 0 -18 -30 0 Q -60 -18 -90 0 Z" fill="url(#chute)" />
          <path d="M -90 0 L -8 110 M 90 0 L 8 110" stroke="#f3e6d0" strokeWidth={2} />
        </g>
        <Rain t={t} n={40} />
        <BigQ t={t} start={0.3} y={720} size={260} />
      </Scene>
  );
};

export const DbCooperAnimShort = makeLineShort({
  story: DBC_STORY,
  visuals: { hook: HookV, ticket: TicketV, note: NoteV, demand: DemandV, swap: SwapV, jump: JumpV, search: SearchV, money: MoneyV, closed: ClosedV, end: EndV },
  voiceDir: "gizem/dbcooper/en",
  bed: "gizem/bed_clean_soul.m4a",
  Background: () => null,
  bg: "#0b1030",
});
