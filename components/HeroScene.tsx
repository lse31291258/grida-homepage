// 첫 화면 배경 그림: 갈색 가죽 소파 위의 노트북, 홈페이지 스케치 노트, 연필, 커피잔을 위에서 내려다본 장면
// 실제 사진으로 바꾸려면 page.tsx 의 <HeroScene /> 자리를 <img src="/hero.jpg" ... /> 로 바꾸면 됩니다.

const rows = [
  { y: 0, n: 13, w: 1 },
  { y: 1, n: 13, w: 1 },
  { y: 2, n: 12, w: 1 },
  { y: 3, n: 11, w: 1 },
  { y: 4, n: 10, w: 1 },
];

export default function HeroScene() {
  return (
    <svg
      className="scene"
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="갈색 가죽 소파 위에 놓인 노트북과 홈페이지 스케치 노트, 연필, 커피잔"
    >
      <defs>
        <linearGradient id="leather" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c4844a" />
          <stop offset="1" stopColor="#8f5528" />
        </linearGradient>
        <linearGradient id="wool" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#56463a" />
          <stop offset="1" stopColor="#3a2f27" />
        </linearGradient>
        <linearGradient id="knit" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f1ece2" />
          <stop offset="1" stopColor="#d9d1c2" />
        </linearGradient>
        <linearGradient id="alu" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#dfe1e4" />
          <stop offset="1" stopColor="#a9acb1" />
        </linearGradient>
        <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".42" />
          <stop offset=".45" stopColor="#000" stopOpacity=".34" />
          <stop offset="1" stopColor="#000" stopOpacity=".5" />
        </linearGradient>
        <radialGradient id="vig" cx=".5" cy=".5" r=".75">
          <stop offset="0" stopColor="#1a0f06" stopOpacity=".38" />
          <stop offset=".45" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".35" />
        </radialGradient>
        <pattern id="tweed" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="3" r="1.1" fill="#7a6553" opacity=".55" />
          <circle cx="7" cy="8" r="1" fill="#2b221c" opacity=".5" />
          <circle cx="8" cy="2" r=".7" fill="#a08a64" opacity=".45" />
        </pattern>
      </defs>

      {/* 소파 가죽 */}
      <rect width="1600" height="1000" fill="url(#leather)" />
      <path d="M-40 760 C 300 560, 420 420, 470 -40" fill="none" stroke="#7d4a22" strokeWidth="10" opacity=".55" />
      <path d="M-40 772 C 310 574, 432 432, 484 -40" fill="none" stroke="#d9a06a" strokeWidth="3" opacity=".4" />
      <path d="M1640 900 C 1400 820, 1300 700, 1260 520" fill="none" stroke="#7d4a22" strokeWidth="8" opacity=".35" />

      {/* 니트 담요 (오른쪽 아래) */}
      <path d="M1080 1040 C 1060 860, 1120 700, 1260 640 C 1420 580, 1580 640, 1660 720 L 1660 1040 Z" fill="#000" opacity=".18" transform="translate(-14 18)" />
      <path d="M1080 1040 C 1060 860, 1120 700, 1260 640 C 1420 580, 1580 640, 1660 720 L 1660 1040 Z" fill="url(#knit)" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <path
          key={i}
          d={`M${1130 + i * 64} 1040 C ${1120 + i * 64} 900, ${1160 + i * 60} 780, ${1250 + i * 52} ${690 - i * 4}`}
          fill="none"
          stroke="#c8bfae"
          strokeWidth="3"
          opacity=".7"
        />
      ))}

      {/* 울 재킷 소매 (오른쪽 위) */}
      <path d="M980 -40 C 1040 120, 1160 260, 1380 300 C 1500 322, 1600 300, 1660 270 L 1660 -40 Z" fill="#000" opacity=".2" transform="translate(-12 16)" />
      <path d="M980 -40 C 1040 120, 1160 260, 1380 300 C 1500 322, 1600 300, 1660 270 L 1660 -40 Z" fill="url(#wool)" />
      <path d="M980 -40 C 1040 120, 1160 260, 1380 300 C 1500 322, 1600 300, 1660 270 L 1660 -40 Z" fill="url(#tweed)" />
      <path d="M1120 -40 C 1160 90, 1260 190, 1420 220" fill="none" stroke="#2a211b" strokeWidth="4" opacity=".6" />
      <circle cx="1250" cy="150" r="17" fill="#1f1814" />
      <circle cx="1246" cy="146" r="5" fill="#4a3c31" />

      {/* 노트북 (왼쪽 아래, 기울어짐) */}
      <g transform="translate(150 520) rotate(-16)">
        <rect x="18" y="26" width="760" height="500" rx="26" fill="#000" opacity=".28" />
        <rect width="760" height="500" rx="26" fill="url(#alu)" />
        <rect x="0" y="0" width="760" height="14" rx="7" fill="#f2f3f5" opacity=".6" />
        {/* 키보드 */}
        <rect x="58" y="44" width="644" height="250" rx="10" fill="#8e9196" />
        {rows.map((r) => {
          const kw = (620 - (r.n - 1) * 8) / r.n;
          return [...Array(r.n)].map((_, i) => (
            <rect key={`${r.y}-${i}`} x={70 + i * (kw + 8)} y={56 + r.y * 46} width={kw} height="38" rx="6" fill="#1d1e21" />
          ));
        })}
        <rect x="200" y="290" width="360" height="0" />
        {/* 터치패드 */}
        <rect x="250" y="320" width="260" height="150" rx="14" fill="#c5c8cc" stroke="#a3a6ab" strokeWidth="2" />
      </g>

      {/* 노트와 홈페이지 스케치 */}
      <g transform="translate(860 520) rotate(9)">
        <rect x="14" y="20" width="360" height="470" rx="6" fill="#000" opacity=".22" />
        <rect width="360" height="470" rx="6" fill="#fbfaf6" />
        {[...Array(14)].map((_, i) => (
          <circle key={i} cx={-1} cy={30 + i * 31} r="7" fill="none" stroke="#6b6b6b" strokeWidth="3" />
        ))}
        <g fill="none" stroke="#2b2b2b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="40" y="42" width="282" height="300" rx="6" />
          <path d="M40 76h282" />
          <path d="M58 60h40" />
          <path d="M240 60h18M268 60h18M296 60h12" />
          <rect x="58" y="94" width="246" height="110" rx="4" />
          <path d="M58 194l60-50 40 32 36-26 110 70" />
          <path d="M70 222h150M70 240h110" />
          <rect x="58" y="262" width="74" height="60" rx="4" />
          <rect x="144" y="262" width="74" height="60" rx="4" />
          <rect x="230" y="262" width="74" height="60" rx="4" />
          <path d="M40 380c30-12 60 10 90-2s50-14 80 0" stroke="#9a9a9a" />
          <path d="M40 412h200M40 436h150" stroke="#b0b0b0" />
        </g>
      </g>

      {/* 연필 */}
      <g transform="translate(1040 940) rotate(-52)">
        <rect x="8" y="10" width="330" height="26" fill="#000" opacity=".22" />
        <path d="M0 13 L38 0 L38 26 Z" fill="#e8c49a" />
        <path d="M0 13 L13 8.6 L13 17.4 Z" fill="#2a2a2a" />
        <rect x="38" y="0" width="250" height="26" fill="#f2b705" />
        <rect x="38" y="0" width="250" height="8" fill="#ffd24a" />
        <rect x="38" y="18" width="250" height="8" fill="#d79c00" />
        <rect x="288" y="0" width="22" height="26" fill="#b9bcc2" />
        <rect x="310" y="0" width="30" height="26" rx="6" fill="#e98a8a" />
      </g>

      {/* 커피잔 (위에서 본 모습) */}
      <g transform="translate(700 190)">
        <ellipse cx="16" cy="20" rx="104" ry="104" fill="#000" opacity=".22" />
        <circle r="104" fill="#f6f3ee" />
        <circle r="78" fill="#e9e4dc" />
        <circle r="70" fill="#5b371f" />
        <circle r="70" fill="none" stroke="#3b2414" strokeWidth="6" opacity=".5" />
        <path d="M-30 -10 C -10 -30, 20 -20, 30 0 C 20 20, -10 30, -30 -10 Z" fill="#c89a6c" opacity=".75" />
        <path d="M100 -20 C 150 -24, 160 30, 100 26" fill="none" stroke="#f6f3ee" strokeWidth="22" strokeLinecap="round" />
      </g>

      {/* 글자가 잘 보이도록 어둡게 덮기 */}
      <rect width="1600" height="1000" fill="url(#shade)" />
      <rect width="1600" height="1000" fill="url(#vig)" />
    </svg>
  );
}
