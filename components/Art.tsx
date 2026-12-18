import type { ThumbKind } from "@/lib/site";

type Palette = [string, string, string, string]; // 바탕, 보조, 강조, 글자

export function Logo({ color = "currentColor" }: { color?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <rect x="3" y="5" width="26" height="20" rx="3" fill="none" stroke={color} strokeWidth="2.4" />
      <path d="M8 19c4-7 7 3 11-4s4 1 5-1" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

// 브라우저 창 안에 들어간 홈페이지 모양 (x, y 위치에 w x h 크기)
function Site({ x, y, w, h, p, kind = "wide", photo }: { x: number; y: number; w: number; h: number; p: Palette; kind?: ThumbKind; photo?: string }) {
  const [bg, sub, acc, ink] = p;
  const u = w / 100; // 너비 기준 단위
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={u * 1.2} fill={bg} />
      {/* 브라우저 상단 */}
      <rect x={x} y={y} width={w} height={u * 4.4} rx={u * 1.2} fill="#e9e8e5" />
      <rect x={x} y={y + u * 3} width={w} height={u * 1.4} fill="#e9e8e5" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={x + u * (2.6 + i * 2.2)} cy={y + u * 2.2} r={u * 0.7} fill="#c9c8c4" />
      ))}
      <rect x={x + u * 30} y={y + u * 1.3} width={u * 40} height={u * 1.8} rx={u * 0.9} fill="#fff" />
      {/* 사이트 메뉴 */}
      <rect x={x + u * 5} y={y + u * 8} width={u * 10} height={u * 2} rx={u * 0.4} fill={ink} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={x + u * (58 + i * 8)} y={y + u * 8.5} width={u * 5.5} height={u * 1} rx={u * 0.5} fill={ink} opacity=".45" />
      ))}
      {kind === "split" ? (
        <>
          <rect x={x + u * 5} y={y + u * 20} width={u * 38} height={u * 4} rx={u * 0.6} fill={ink} />
          <rect x={x + u * 5} y={y + u * 26} width={u * 30} height={u * 4} rx={u * 0.6} fill={ink} />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={x + u * 5} y={y + u * (34 + i * 2.6)} width={u * (34 - i * 6)} height={u * 1.1} rx={u * 0.5} fill={ink} opacity=".35" />
          ))}
          <rect x={x + u * 5} y={y + u * 44} width={u * 13} height={u * 3.6} rx={u * 1.8} fill={acc} />
          <rect x={x + u * 50} y={y + u * 16} width={u * 45} height={h - u * 20} rx={u * 0.8} fill={photo ?? sub} />
          <circle cx={x + u * 72} cy={y + u * 34} r={u * 7} fill={acc} opacity=".85" />
          <path d={`M${x + u * 50} ${y + h - u * 8} l${u * 12} ${-u * 10} l${u * 8} ${u * 6} l${u * 10} ${-u * 9} l${u * 15} ${u * 13}`} fill="none" stroke="#fff" strokeWidth={u * 0.6} opacity=".7" />
        </>
      ) : kind === "shop" ? (
        <>
          <rect x={x + u * 5} y={y + u * 17} width={u * 90} height={u * 18} rx={u * 0.8} fill={photo ?? sub} />
          <rect x={x + u * 10} y={y + u * 22} width={u * 30} height={u * 3.4} rx={u * 0.6} fill={ink} />
          <rect x={x + u * 10} y={y + u * 28} width={u * 12} height={u * 3} rx={u * 1.5} fill={acc} />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={x + u * (5 + i * 23)} y={y + u * 39} width={u * 21} height={u * 18} rx={u * 0.8} fill={sub} />
              <circle cx={x + u * (15.5 + i * 23)} cy={y + u * 48} r={u * 4.4} fill={acc} opacity={0.35 + i * 0.15} />
              <rect x={x + u * (5 + i * 23)} y={y + u * 59} width={u * 14} height={u * 1.2} rx={u * 0.6} fill={ink} opacity=".55" />
            </g>
          ))}
        </>
      ) : (
        <>
          <rect x={x + u * 5} y={y + u * 15} width={u * 90} height={h - u * 22} rx={u * 0.8} fill={photo ?? sub} />
          <path d={`M${x + u * 5} ${y + h - u * 10} l${u * 22} ${-u * 15} l${u * 14} ${u * 9} l${u * 16} ${-u * 13} l${u * 38} ${u * 19}`} fill="none" stroke="#fff" strokeWidth={u * 0.7} opacity=".65" />
          <circle cx={x + u * 78} cy={y + u * 24} r={u * 4} fill="#fff" opacity=".7" />
          <rect x={x + u * 10} y={y + u * 22} width={u * 42} height={u * 4.6} rx={u * 0.6} fill="#fff" />
          <rect x={x + u * 10} y={y + u * 29} width={u * 30} height={u * 4.6} rx={u * 0.6} fill="#fff" />
          <rect x={x + u * 10} y={y + u * 38} width={u * 14} height={u * 3.8} rx={u * 1.9} fill={acc} />
        </>
      )}
    </g>
  );
}

function Phone({ x, y, w, p }: { x: number; y: number; w: number; p: Palette }) {
  const [bg, sub, acc, ink] = p;
  const h = w * 2.05;
  const u = w / 100;
  return (
    <g>
      <rect x={x - u * 4} y={y - u * 4} width={w + u * 8} height={h + u * 8} rx={u * 16} fill="#141414" />
      <rect x={x} y={y} width={w} height={h} rx={u * 12} fill={bg} />
      <rect x={x + u * 36} y={y + u * 4} width={u * 28} height={u * 6} rx={u * 3} fill="#141414" />
      <rect x={x + u * 10} y={y + u * 20} width={u * 26} height={u * 5} rx={u * 1} fill={ink} />
      <rect x={x + u * 72} y={y + u * 20} width={u * 18} height={u * 5} rx={u * 1} fill={ink} opacity=".45" />
      <rect x={x + u * 8} y={y + u * 34} width={u * 84} height={u * 70} rx={u * 4} fill={sub} />
      <circle cx={x + u * 50} cy={y + u * 69} r={u * 14} fill={acc} opacity=".8" />
      <rect x={x + u * 8} y={y + u * 114} width={u * 70} height={u * 8} rx={u * 1.5} fill={ink} />
      <rect x={x + u * 8} y={y + u * 126} width={u * 54} height={u * 8} rx={u * 1.5} fill={ink} />
      <rect x={x + u * 8} y={y + u * 142} width={u * 80} height={u * 3} rx={u * 1.5} fill={ink} opacity=".35" />
      <rect x={x + u * 8} y={y + u * 149} width={u * 66} height={u * 3} rx={u * 1.5} fill={ink} opacity=".35" />
      <rect x={x + u * 8} y={y + u * 164} width={u * 84} height={u * 14} rx={u * 7} fill={acc} />
    </g>
  );
}

const CAFE: Palette = ["#fbf7f1", "#c9a27e", "#2b2b2b", "#1d1a17"];
const CLINIC: Palette = ["#ffffff", "#cdd9e3", "#1e4d78", "#14212d"];
const STUDIO: Palette = ["#f4f2ee", "#a9b3a1", "#111111", "#151515"];

// 첫 화면 큰 그림: 컴퓨터 화면과 휴대폰 화면에 같은 홈페이지가 보이는 모습
export function HeroMedia() {
  return (
    <svg viewBox="0 0 1600 820" role="img" aria-label="컴퓨터와 휴대폰 화면에 보이는 홈페이지 예시">
      <rect width="1600" height="820" fill="#eeedeb" />
      <rect x="0" y="560" width="1600" height="260" fill="#e5e3df" />
      <ellipse cx="760" cy="770" rx="620" ry="22" fill="#d6d4cf" />
      <Site x={170} y={70} w={1080} h={690} p={CAFE} kind="wide" photo="#b98d68" />
      <Phone x={1200} y={250} w={250} p={CAFE} />
    </svg>
  );
}

// 서비스 옆 큰 그림: 겹쳐 놓인 여러 홈페이지 시안
export function ServicesMedia() {
  return (
    <svg viewBox="0 0 900 1000" role="img" aria-label="여러 업종의 홈페이지 시안이 겹쳐 놓인 모습">
      <rect width="900" height="1000" fill="#eeedeb" />
      <Site x={60} y={90} w={620} h={420} p={CLINIC} kind="split" />
      <Site x={220} y={430} w={620} h={420} p={STUDIO} kind="shop" />
      <Phone x={620} y={170} w={190} p={CLINIC} />
    </svg>
  );
}

// 제작 과정 단계별 그림
export function StepMedia({ step }: { step: number }) {
  const p: Palette = ["#ffffff", "#d8d6d1", "#111111", "#151515"];
  return (
    <svg viewBox="0 0 900 640" role="img" aria-label={["상담 메모", "화면 설계도", "디자인 시안", "개발 화면", "오픈한 홈페이지"][step]}>
      <rect width="900" height="640" fill="#eeedeb" />
      {step === 0 && (
        <g>
          <rect x="230" y="80" width="440" height="500" rx="6" fill="#fff" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <g key={i}>
              <rect x="280" y={150 + i * 56} width="22" height="22" rx="4" fill="none" stroke="#151515" strokeWidth="3" />
              {i < 4 && <path d={`M285 ${161 + i * 56} l6 6 l12 -14`} fill="none" stroke="#151515" strokeWidth="3" />}
              <rect x="322" y={156 + i * 56} width={260 - (i % 3) * 50} height="10" rx="5" fill="#151515" opacity={i < 4 ? 0.8 : 0.3} />
            </g>
          ))}
        </g>
      )}
      {step === 1 && (
        <g fill="none" stroke="#151515" strokeWidth="3" strokeDasharray="10 8">
          <rect x="140" y="70" width="620" height="500" rx="6" fill="#fff" />
          <rect x="180" y="110" width="120" height="30" />
          <rect x="180" y="170" width="540" height="170" />
          <path d="M180 170 L720 340 M720 170 L180 340" />
          <rect x="180" y="370" width="160" height="160" />
          <rect x="370" y="370" width="160" height="160" />
          <rect x="560" y="370" width="160" height="160" />
        </g>
      )}
      {step === 2 && <Site x={120} y={70} w={660} h={500} p={CLINIC} kind="split" />}
      {step === 3 && (
        <g>
          <rect x="120" y="70" width="660" height="500" rx="8" fill="#151515" />
          {[...Array(11)].map((_, i) => (
            <rect key={i} x={170 + (i % 4) * 24} y={130 + i * 36} width={160 + ((i * 53) % 260)} height="12" rx="6" fill={i % 3 === 0 ? "#fee500" : "#8f8f8c"} opacity={i % 3 === 0 ? 0.9 : 0.7} />
          ))}
        </g>
      )}
      {step === 4 && (
        <g>
          <Site x={120} y={70} w={660} h={500} p={p} kind="wide" photo="#9fa79a" />
          <circle cx="760" cy="90" r="46" fill="#151515" />
          <path d="M738 90 l15 15 l28 -30" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </svg>
  );
}

// 작업물 카드 그림
export function Thumb({ colors, kind }: { colors: Palette; kind: ThumbKind }) {
  return (
    <svg viewBox="0 0 480 360" aria-hidden="true">
      <rect width="480" height="360" fill={colors[1]} opacity=".35" />
      <Site x={40} y={40} w={400} h={300} p={colors} kind={kind} />
    </svg>
  );
}
