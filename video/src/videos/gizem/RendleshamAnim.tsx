// Short: "Rendlesham Forest" — fully animated flat-gradient vector style. Same narration/titles as RendleshamLine.
import React from "react";
import { interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";
import { ACCENT, BigQ, clamp, fontFamily, H, makeLineShort, W } from "./LineKit";
import { REN_STORY } from "./RendleshamLine";
import { Readability } from "./MixKit";

const useK = () => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  return { t: f / fps, k: interpolate(f, [0, durationInFrames], [0, 1], clamp) };
};

const Defs: React.FC = () => (
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#060a1c" /><stop offset="0.65" stopColor="#14214a" /><stop offset="1" stopColor="#24406a" /></linearGradient>
    <linearGradient id="pine1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1d3d4a" /><stop offset="1" stopColor="#0c1d26" /></linearGradient>
    <linearGradient id="pine2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#12283a" /><stop offset="1" stopColor="#060f18" /></linearGradient>
    <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a2a30" /><stop offset="1" stopColor="#0a1216" /></linearGradient>
    <linearGradient id="paper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6f1e4" /><stop offset="1" stopColor="#e2dac6" /></linearGradient>
    <linearGradient id="beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff6dc" stopOpacity="0.55" /><stop offset="1" stopColor="#fff6dc" stopOpacity="0" /></linearGradient>
    <radialGradient id="orb"><stop offset="0" stopColor="#ffffff" /><stop offset="0.25" stopColor="#bfe8ff" stopOpacity="0.9" /><stop offset="1" stopColor="#5fb4ff" stopOpacity="0" /></radialGradient>
    <radialGradient id="orbR"><stop offset="0" stopColor="#ffe0e0" /><stop offset="0.3" stopColor="#ff6b5c" stopOpacity="0.8" /><stop offset="1" stopColor="#ff6b5c" stopOpacity="0" /></radialGradient>
    <radialGradient id="torch"><stop offset="0" stopColor="#fff6dc" stopOpacity="0.5" /><stop offset="1" stopColor="#fff6dc" stopOpacity="0" /></radialGradient>
    <filter id="b6"><feGaussianBlur stdDeviation="6" /></filter>
  </defs>
);

const Sky: React.FC<{ t: number }> = ({ t }) => (
  <>
    <rect width={W} height={H} fill="url(#sky)" />
    {new Array(60).fill(0).map((_, i) => (
      <circle key={i} cx={random(`sx${i}`) * W} cy={random(`sy${i}`) * 1000} r={1.3 + random(`sr${i}`) * 1.8} fill="white"
        opacity={0.2 + 0.5 * Math.abs(Math.sin(t * (0.6 + random(`st${i}`)) + i))} />
    ))}
  </>
);

/** Rows of pine trees. */
const Pines: React.FC<{ y: number; rows?: number; shift?: number; scale?: number }> = ({ y, rows = 3, shift = 0, scale = 1 }) => (
  <>
    {new Array(rows).fill(0).map((_, r) => {
      const s = scale * (1 + r * 0.5), yy = y + r * 140, step = 100 * s, sh = ((shift * (1 + r * 0.7)) % step + step) % step;
      return (
        <g key={r}>
          {new Array(Math.ceil(W / step) + 3).fill(0).map((_, i) => {
            const x = i * step - sh - step, h = (220 + random(`ph${r}${i}`) * 120) * s;
            const f = r === rows - 1 ? "url(#pine2)" : "url(#pine1)";
            return (
              <g key={i}>
                <path d={`M ${x + step / 2} ${yy - h} L ${x + step * 0.1} ${yy - h * 0.45} L ${x + step * 0.3} ${yy - h * 0.45} L ${x - step * 0.05} ${yy} L ${x + step * 1.05} ${yy} L ${x + step * 0.7} ${yy - h * 0.45} L ${x + step * 0.9} ${yy - h * 0.45} Z`} fill={f} />
              </g>
            );
          })}
          <rect x={0} y={yy - 2} width={W} height={H - yy + 2} fill={r === rows - 1 ? "#060f18" : "#0c1d26"} />
        </g>
      );
    })}
  </>
);

const Orb: React.FC<{ x: number; y: number; t: number; r?: number; red?: boolean }> = ({ x, y, t, r = 120, red }) => (
  <g>
    <circle cx={x} cy={y} r={r * (1 + 0.15 * Math.sin(t * 5))} fill={red ? "url(#orbR)" : "url(#orb)"} />
    <circle cx={x} cy={y} r={r * 0.18} fill="white" opacity={0.6 + 0.4 * Math.abs(Math.sin(t * 9))} />
  </g>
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
  const { t } = useK();
  return (
    <Scene push={0.1}>
      <Sky t={t} />
      <Pines y={1150} rows={1} scale={0.8} />
      <Orb x={560 + 80 * Math.sin(t * 0.6)} y={1020 + 30 * Math.sin(t * 1.3)} t={t} r={150} />
      <Orb x={330 + 40 * Math.sin(t * 0.9)} y={1080} t={t + 1} r={50} red />
      <Pines y={1450} rows={2} shift={t * 6} />
    </Scene>
  );
};

const BaseV: React.FC = () => {
  const { t } = useK();
  const drop = interpolate(t, [0.3, 0.9], [-500, 0], clamp);
  return (
    <Scene push={0.05}>
      <Sky t={t} />
      <Pines y={1150} rows={1} scale={0.5} />
      <rect x={0} y={1150} width={W} height={770} fill="#22384a" />
      {/* runway with lights */}
      <path d="M 440 1150 L 640 1150 L 980 1700 L 100 1700 Z" fill="#46596c" />
      {new Array(8).fill(0).map((_, i) => <rect key={i} x={536 - i * 2} y={1170 + i * 66} width={8 + i * 4} height={30 + i * 4} fill="white" opacity={0.7} />)}
      {new Array(9).fill(0).map((_, i) => {
        const p = i / 9, on = (Math.floor(t * 6) - i + 90) % 9 < 2;
        return [-1, 1].map((d) => <circle key={`${i}${d}`} cx={540 + d * (105 + p * 340)} cy={1150 + p * 550} r={6 + p * 10} fill={on ? "#ffd77a" : "#7a8aa0"} />);
      })}
      {/* control tower + hangar */}
      <g transform="translate(860 1150)">
        <rect x={-30} y={-260} width={60} height={260} fill="#2c3a48" />
        <rect x={-70} y={-330} width={140} height={70} rx={8} fill="#3b4f63" />
        <rect x={-55} y={-318} width={110} height={36} fill="#ffd77a" opacity={0.8} />
        <circle cy={-350} r={8} fill="#ff5a5a" opacity={Math.sin(t * 5) > 0 ? 1 : 0.2} />
      </g>
      <path d="M 60 1150 Q 200 1020 340 1150 Z" fill="#2c3a48" />
      <g transform={`translate(540 ${940 + drop})`}>
        <path d="M 0 90 C -70 0 -80 -40 -80 -70 A 80 80 0 1 1 80 -70 C 80 -40 70 0 0 90 Z" fill="#e24b4b" />
        <circle cy={-70} r={30} fill="white" />
      </g>
      <text x={540} y={1110} textAnchor="middle" fill="white" fontSize={52} fontWeight={900} fontFamily={fontFamily}
        opacity={interpolate(t, [0.9, 1.3], [0, 1], clamp)}>SUFFOLK · ENGLAND</text>
    </Scene>
  );
};

const LightsV: React.FC = () => {
  const { t } = useK();
  return (
    <Scene push={0.08}>
      <Sky t={t} />
      <Pines y={1250} rows={2} scale={0.8} />
      {[0, 1, 2].map((i) => (
        <Orb key={i} x={300 + i * 230 + 30 * Math.sin(t * (0.8 + i * 0.3))} y={1100 + 40 * Math.sin(t * 1.1 + i)} t={t + i}
          r={i === 1 ? 110 : 60} red={i === 2} />
      ))}
      {/* back gate + fence in the foreground */}
      <g>
        {new Array(12).fill(0).map((_, i) => <rect key={i} x={i * 95} y={1330} width={10} height={260} fill="#2a3640" />)}
        <path d="M 0 1360 L 1080 1360 M 0 1460 L 1080 1460 M 0 1560 L 1080 1560" stroke="#2a3640" strokeWidth={6} />
        {new Array(40).fill(0).map((_, i) => <path key={i} d={`M ${i * 28} 1330 l 14 -18 l 14 18`} stroke="#3a4752" strokeWidth={3} fill="none" />)}
        <g transform={`translate(420 1330) rotate(${-18 + 4 * Math.sin(t)}) `}>
          <rect x={0} y={0} width={240} height={260} fill="none" stroke="#3a4752" strokeWidth={10} />
          <path d="M 0 0 L 240 260 M 240 0 L 0 260" stroke="#3a4752" strokeWidth={6} />
        </g>
      </g>
      <rect x={0} y={1590} width={W} height={330} fill="#060f18" />
    </Scene>
  );
};

const PatrolV: React.FC = () => {
  const { t, k } = useK();
  return (
    <Scene push={0.18}>
      <Sky t={t} />
      <Pines y={1100} rows={3} shift={k * 120} scale={0.9} />
      {/* three flashlight beams sweeping into the trees */}
      {[0, 1, 2].map((i) => {
        const x0 = 260 + i * 280, a = 0.4 * Math.sin(t * 1.4 + i * 2);
        return (
          <g key={i}>
            <path d={`M ${x0} 1800 L ${x0 - 260 + a * 300} 1150 L ${x0 + 60 + a * 300} 1130 Z`} fill="url(#torch)" />
            <circle cx={x0 - 100 + a * 300} cy={1150} r={90} fill="url(#torch)" />
            {/* silhouette from behind (no face) */}
            <g transform={`translate(${x0} 1800)`}>
              <rect x={-38} y={-230} width={76} height={200} rx={30} fill="#03070c" />
              <circle cy={-270} r={42} fill="#03070c" />
            </g>
          </g>
        );
      })}
    </Scene>
  );
};

const MarksV: React.FC = () => {
  const { t } = useK();
  const tri: [number, number][] = [[420, 1180], [700, 1220], [560, 1380]];
  return (
    <Scene push={0.06}>
      <rect width={W} height={H} fill="#0d171c" />
      <Pines y={760} rows={1} scale={0.7} />
      <rect x={0} y={760} width={W} height={1160} fill="url(#ground)" />
      {/* pine needles texture */}
      {new Array(80).fill(0).map((_, i) => (
        <path key={i} d={`M ${random(`gx${i}`) * W} ${800 + random(`gy${i}`) * 1100} l ${20 + random(`gl${i}`) * 30} ${-6 + random(`gd${i}`) * 12}`} stroke="#2b3d40" strokeWidth={3} />
      ))}
      {/* three depressions in a triangle */}
      {tri.map(([x, y], i) => {
        const p = interpolate(t, [0.4 + i * 0.4, 0.8 + i * 0.4], [0, 1], clamp);
        return (
          <g key={i} opacity={p}>
            <ellipse cx={x} cy={y} rx={60} ry={24} fill="#050a0d" />
            <ellipse cx={x} cy={y} rx={95 * p} ry={38 * p} fill="none" stroke={ACCENT} strokeWidth={4} opacity={0.7} />
          </g>
        );
      })}
      <path d={`M ${tri[0][0]} ${tri[0][1]} L ${tri[1][0]} ${tri[1][1]} L ${tri[2][0]} ${tri[2][1]} Z`} fill="none" stroke={ACCENT} strokeWidth={3}
        strokeDasharray="14 12" opacity={interpolate(t, [1.8, 2.2], [0, 0.8], clamp)} />
      {/* broken branches */}
      {[[200, 1000], [880, 1050]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${i ? 25 : -30})`}>
          <rect x={-90} y={-8} width={110} height={16} rx={6} fill="#4a3a2a" />
          <rect x={26} y={-8} width={90} height={16} rx={6} fill="#4a3a2a" transform="rotate(28 26 0)" />
        </g>
      ))}
    </Scene>
  );
};

const HaltV: React.FC = () => {
  const { t } = useK();
  return (
    <Scene push={0.05}>
      <Sky t={t} />
      <Pines y={1000} rows={2} scale={0.7} />
      <Orb x={760 + 30 * Math.sin(t)} y={860} t={t} r={70} />
      {/* handheld tape recorder */}
      <g transform="translate(540 1220)">
        <rect x={-300} y={-180} width={600} height={360} rx={30} fill="#2b2f3f" stroke="#4a5068" strokeWidth={6} />
        <rect x={-250} y={-140} width={500} height={170} rx={16} fill="#11131c" />
        {[-120, 120].map((x) => (
          <g key={x} transform={`translate(${x} -55) rotate(${t * 220})`}>
            <circle r={62} fill="#d9d2c0" /><circle r={18} fill="#11131c" />
            {[0, 120, 240].map((a) => <rect key={a} x={-5} y={-50} width={10} height={26} fill="#11131c" transform={`rotate(${a})`} />)}
          </g>
        ))}
        <path d="M -120 7 L 120 7" stroke="#6b4a2c" strokeWidth={8} />
        {/* level meter */}
        {new Array(14).fill(0).map((_, i) => {
          const lv = Math.abs(Math.sin(t * 7 + i * 0.6)) * (i < 10 ? 1 : 0.6);
          return <rect key={i} x={-240 + i * 36} y={70} width={26} height={70} rx={4} fill={i > 10 ? "#ff6b5c" : "#7be0a6"} opacity={0.25 + 0.75 * lv} />;
        })}
        <circle cx={230} cy={-150 + 0} r={14} fill="#ff3b30" opacity={Math.sin(t * 4) > 0 ? 1 : 0.25} />
        <text x={190} y={-140} textAnchor="end" fill="#ff6b5c" fontSize={30} fontWeight={900} fontFamily={fontFamily}>REC</text>
      </g>
    </Scene>
  );
};

const MemoV: React.FC = () => {
  const { t } = useK();
  const title = "UNEXPLAINED LIGHTS";
  const n = Math.floor(interpolate(t, [0.5, 2.0], [0, title.length], clamp));
  return (
    <Scene push={0.04}>
      <rect width={W} height={H} fill="#141a30" />
      <rect x={0} y={1200} width={W} height={720} fill="#2a2228" />
      <g transform="translate(540 1080) rotate(-2)">
        <rect x={-340} y={-420} width={680} height={860} rx={8} fill="url(#paper)" style={{ filter: "drop-shadow(0 16px 24px rgba(0,0,0,0.5))" }} />
        <text x={-290} y={-340} fill="#5a5448" fontSize={30} fontWeight={800} fontFamily={fontFamily}>MEMORANDUM · 13 JAN 1981</text>
        <text x={-290} y={-290} fill="#5a5448" fontSize={30} fontWeight={800} fontFamily={fontFamily}>SUBJECT:</text>
        <text x={-290} y={-220} fill="#1d2340" fontSize={56} fontWeight={900} fontFamily="monospace">{title.slice(0, n)}{Math.floor(t * 3) % 2 ? "▌" : ""}</text>
        {new Array(9).fill(0).map((_, i) => <rect key={i} x={-290} y={-140 + i * 56} width={580 - (i % 3) * 90} height={16} rx={8} fill="#cfc6b0" />)}
      </g>
    </Scene>
  );
};

const SkepticV: React.FC = () => {
  const { t } = useK();
  const a = (t * 70) % 360; // beam angle
  const beamOn = Math.cos((a * Math.PI) / 180);
  return (
    <Scene push={0.05}>
      <Sky t={t} />
      <rect x={0} y={1180} width={W} height={740} fill="#0f2030" />
      {new Array(10).fill(0).map((_, i) => <rect key={i} x={((i * 160 + t * 30) % 1300) - 120} y={1220 + (i % 4) * 50} width={90} height={5} rx={3} fill="#8fb0d0" opacity={0.3} />)}
      {/* lighthouse on the coast (right) */}
      <g transform="translate(860 1180)">
        <path d="M -50 0 L -32 -380 L 32 -380 L 50 0 Z" fill="#e8ecf5" />
        <path d="M -44 -110 L 44 -110 L 41 -170 L -41 -170 Z M -37 -250 L 37 -250 L 35 -300 L -35 -300 Z" fill="#e24b4b" />
        <rect x={-40} y={-440} width={80} height={60} fill="#2b3550" />
        <circle cy={-410} r={22} fill="#fff6dc" opacity={0.6 + 0.4 * Math.max(0, beamOn)} />
        <path d="M -55 -440 L 0 -480 L 55 -440 Z" fill="#2b3550" />
        <g transform={`translate(0 -410) scale(${beamOn >= 0 ? 1 : -1} 1)`} opacity={0.25 + 0.75 * Math.abs(beamOn)}>
          <path d="M 0 0 L -900 -120 L -900 120 Z" fill="url(#beam)" transform="scale(-1 1)" />
        </g>
      </g>
      {/* forest on the left catches the flashes */}
      <clipPath id="leftside"><rect x={0} y={0} width={600} height={1180} /></clipPath>
      <g clipPath="url(#leftside)">
        <Pines y={1180} rows={1} scale={0.6} />
      </g>
    </Scene>
  );
};

const OpenV: React.FC = () => {
  const { t } = useK();
  return (
    <Scene push={0.08}>
      <Sky t={t} />
      <Pines y={1200} rows={2} scale={0.8} />
      <Orb x={540 + 120 * Math.sin(t * 1.7)} y={980 - 60 * Math.abs(Math.sin(t * 0.9))} t={t} r={140} />
      <Orb x={540 + 120 * Math.sin(t * 1.7 + 2.1)} y={1040} t={t + 2} r={50} red />
      <Pines y={1500} rows={1} scale={1.2} />
    </Scene>
  );
};

const EndV: React.FC = () => {
  const { t, k } = useK();
  return (
    <Scene push={0.06}>
      <Sky t={t} />
      <Orb x={540} y={interpolate(k, [0, 1], [1150, 820])} t={t} r={120} />
      <Pines y={1250} rows={2} scale={0.8} />
      <BigQ t={t} start={0.3} x={540} y={700} size={240} />
    </Scene>
  );
};

export const RendleshamAnimShort = makeLineShort({
  story: REN_STORY,
  visuals: { hook: HookV, base: BaseV, lights: LightsV, patrol: PatrolV, marks: MarksV, halt: HaltV, memo: MemoV, skeptic: SkepticV, open: OpenV, end: EndV },
  voiceDir: "gizem/rendlesham/en",
  bed: "gizem/bed_clean_soul.m4a",
  Background: () => null,
  bg: "#060a1c",
});
