import type { ThumbKind } from "@/lib/site";

// 첫 화면 그림: 파란 설계도 위에서 연필이 웹사이트를 그리는 모습
export function HeroArt() {
  return (
    <svg className="art" viewBox="0 0 640 470" role="img" aria-label="파란 설계도 위에서 노란 연필이 웹사이트 화면을 그리고 있는 그림">
      <rect x="44" y="42" width="540" height="380" rx="16" fill="#122a99" />
      <rect x="30" y="28" width="540" height="380" rx="16" fill="#2448dd" stroke="#fff" strokeWidth="3" />
      <path d="M30 70h540" stroke="#fff" strokeWidth="3" />
      <circle cx="56" cy="49" r="7" fill="#ff8a7a" />
      <circle cx="80" cy="49" r="7" fill="#ffc928" />
      <circle cx="104" cy="49" r="7" fill="#8ee0a6" />
      <rect x="140" y="39" width="300" height="20" rx="10" fill="#1a37b8" />
      <rect x="58" y="92" width="70" height="16" rx="4" fill="#fff" />
      <g fill="#c9d5ff">
        <rect x="330" y="96" width="44" height="8" rx="4" />
        <rect x="388" y="96" width="44" height="8" rx="4" />
        <rect x="446" y="96" width="44" height="8" rx="4" />
      </g>
      <rect x="504" y="90" width="44" height="20" rx="10" fill="#ffc928" />
      <rect x="58" y="128" width="250" height="160" rx="10" fill="#1a37b8" stroke="#fff" strokeWidth="2.5" strokeDasharray="8 6" />
      <path d="M58 262l64-62 44 40 34-28 108 78" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="250" cy="170" r="16" fill="none" stroke="#ffc928" strokeWidth="2.5" />
      <rect x="330" y="136" width="210" height="18" rx="5" fill="#fff" />
      <rect x="330" y="164" width="160" height="18" rx="5" fill="#fff" />
      <g fill="#9fb4ff">
        <rect x="330" y="198" width="210" height="8" rx="4" />
        <rect x="330" y="214" width="190" height="8" rx="4" />
        <rect x="330" y="230" width="140" height="8" rx="4" />
      </g>
      <rect x="330" y="254" width="96" height="30" rx="15" fill="#ffc928" />
      <g fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="58" y="310" width="150" height="74" rx="10" />
        <rect x="224" y="310" width="150" height="74" rx="10" />
        <path className="draw" d="M390 384v-64a10 10 0 0 1 10-10h130a10 10 0 0 1 10 10v54" />
      </g>
      <g fill="#9fb4ff">
        <rect x="74" y="330" width="80" height="8" rx="4" />
        <rect x="74" y="348" width="110" height="8" rx="4" />
        <rect x="240" y="330" width="80" height="8" rx="4" />
        <rect x="240" y="348" width="110" height="8" rx="4" />
      </g>
      <g fill="none" stroke="#ffc928" strokeWidth="2" strokeLinecap="round">
        <path d="M128 100c30-30 60-40 90-44" />
        <path d="M478 270c30 10 60 4 82-14" />
      </g>
      <text className="pen" x="222" y="62">로고</text>
      <text className="pen" x="566" y="252">버튼</text>
      <text className="pen" x="160" y="300">메인 이미지</text>
      <g className="pencil">
        <g transform="translate(540 374) rotate(-38)">
          <path d="M0 0l26 -12v24z" fill="#f2c79b" />
          <path d="M0 0l9 -4v8z" fill="#2a2a2a" />
          <rect x="26" y="-12" width="150" height="24" fill="#ffc928" />
          <rect x="26" y="-12" width="150" height="8" fill="#ffe07a" />
          <rect x="26" y="4" width="150" height="8" fill="#e8a900" />
          <rect x="176" y="-12" width="16" height="24" fill="#c9ccd6" />
          <rect x="192" y="-12" width="22" height="24" rx="5" fill="#ff8fa0" />
        </g>
      </g>
    </svg>
  );
}

export function Logo() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <rect x="3" y="5" width="26" height="20" rx="3" fill="none" stroke="#fff" strokeWidth="2.5" />
      <path d="M8 19c4-7 7 3 11-4s4 1 5-1" fill="none" stroke="#ffc928" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

const S = { fill: "none", stroke: "#fff", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const Y = { ...S, stroke: "#ffc928" } as const;

const icons: Record<string, React.ReactNode> = {
  web: (
    <>
      <rect x="12" y="14" width="28" height="22" rx="3" {...S} />
      <path d="M12 20h28" {...S} />
      <path d="M18 30l5-5 4 3 6-6" {...Y} />
    </>
  ),
  mobile: (
    <>
      <rect x="18" y="11" width="16" height="30" rx="3" {...S} />
      <path d="M24 36h4" {...Y} />
    </>
  ),
  shop: (
    <>
      <path d="M14 18h24l-2 16H16z" {...S} />
      <path d="M20 18a6 6 0 0 1 12 0" {...S} />
      <circle cx="26" cy="26" r="2.5" fill="#ffc928" />
    </>
  ),
  renew: (
    <>
      <path d="M36 22a11 11 0 1 0 1 8" {...S} />
      <path d="M37 14v8h-8" {...Y} />
    </>
  ),
  search: (
    <>
      <circle cx="23" cy="23" r="9" {...S} />
      <path d="M30 30l8 8" {...Y} strokeWidth={3} />
    </>
  ),
  tool: (
    <>
      <path d="M33 13a7 7 0 0 0-9 9L13 33l4 4 11-11a7 7 0 0 0 9-9l-4 4-4-4z" {...S} />
      <circle cx="16" cy="34" r="1.5" fill="#ffc928" />
    </>
  ),
};

export function ServiceIcon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 52 52" aria-hidden="true">
      <rect width="52" height="52" rx="14" fill="#1d3fd0" />
      {icons[name]}
    </svg>
  );
}

// 작업물 미리보기 그림
export function Thumb({ colors, kind }: { colors: [string, string, string, string]; kind: ThumbKind }) {
  const [bg, top, acc, ink] = colors;
  return (
    <svg viewBox="0 0 320 250" aria-hidden="true">
      <rect width="320" height="250" fill={bg} />
      <rect width="320" height="34" fill={top} />
      <circle cx="18" cy="17" r="5" fill={acc} />
      <rect x="34" y="12" width="50" height="10" rx="5" fill={ink} opacity=".7" />
      <g fill={ink} opacity=".5">
        <rect x="190" y="13" width="26" height="8" rx="4" />
        <rect x="224" y="13" width="26" height="8" rx="4" />
      </g>
      <rect x="258" y="13" width="40" height="8" rx="4" fill={acc} />
      <rect x="24" y="58" width="150" height="16" rx="5" fill={ink} />
      <rect x="24" y="82" width="110" height="16" rx="5" fill={ink} />
      <rect x="24" y="110" width="80" height="22" rx="11" fill={acc} />
      {kind === "shop" &&
        [0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={24 + i * 92} y="150" width="80" height="70" rx="8" fill={top} />
            <rect x={24 + i * 92} y="226" width="60" height="7" rx="3" fill={ink} opacity=".5" />
          </g>
        ))}
      {kind === "split" && (
        <>
          <rect x="190" y="70" width="106" height="150" rx="10" fill={top} />
          <circle cx="243" cy="130" r="26" fill={acc} />
        </>
      )}
      {kind === "wide" && (
        <>
          <rect x="24" y="150" width="272" height="80" rx="10" fill={top} />
          <path d="M24 220l60-40 40 26 40-30 132 44" fill="none" stroke={acc} strokeWidth="4" />
        </>
      )}
    </svg>
  );
}
