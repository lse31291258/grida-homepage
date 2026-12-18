// 큰 화면 틀 가운데에 나오는 업종별 분위기 그림 (가로 16:9)

function Frame({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" data-scene={id}>
      {children}
    </svg>
  );
}

// 카페: 나무 테이블 위 라테와 크루아상
function Cafe() {
  return (
    <Frame id="cafe">
      <defs>
        <linearGradient id="c-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9b48c" /><stop offset="1" stopColor="#8a5a34" /></linearGradient>
        <radialGradient id="c-light" cx=".3" cy=".2" r=".8"><stop offset="0" stopColor="#fff3df" stopOpacity=".7" /><stop offset="1" stopColor="#fff3df" stopOpacity="0" /></radialGradient>
        <radialGradient id="c-milk" cx=".45" cy=".4" r=".6"><stop offset="0" stopColor="#f3dcc0" /><stop offset="1" stopColor="#a8693b" /></radialGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#c-bg)" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M-50 ${120 + i * 150} C 500 ${90 + i * 150}, 1100 ${170 + i * 150}, 1650 ${110 + i * 150}`} fill="none" stroke="#6e4426" strokeWidth="3" opacity=".25" />
      ))}
      <ellipse cx="860" cy="500" rx="300" ry="300" fill="#3b2414" opacity=".25" transform="translate(30 40)" />
      <circle cx="860" cy="500" r="300" fill="#f7efe4" />
      <circle cx="860" cy="500" r="230" fill="#e9dccb" />
      <circle cx="860" cy="500" r="200" fill="url(#c-milk)" />
      <path d="M860 380 C 800 430, 800 520, 860 600 C 920 520, 920 430, 860 380 Z" fill="#f6e6cf" opacity=".9" />
      <path d="M860 420 C 830 450, 830 510, 860 560 C 890 510, 890 450, 860 420 Z" fill="#b87a47" opacity=".7" />
      <path d="M1150 470 C 1240 460, 1260 540, 1160 545" fill="none" stroke="#f7efe4" strokeWidth="46" strokeLinecap="round" />
      <g transform="translate(330 610) rotate(-18)">
        <path d="M0 0 C 60 -120, 260 -120, 320 0 C 260 40, 60 40, 0 0 Z" fill="#d18a3e" />
        <path d="M40 -10 C 80 -70, 120 -80, 140 -20 M150 -20 C 170 -90, 210 -80, 240 -10" fill="none" stroke="#9c5a21" strokeWidth="10" strokeLinecap="round" />
      </g>
      <rect width="1600" height="900" fill="url(#c-light)" />
    </Frame>
  );
}

// 치과: 햇빛이 드는 밝은 진료실
function Clinic() {
  return (
    <Frame id="clinic">
      <defs>
        <linearGradient id="d-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#eef1f2" /><stop offset="1" stopColor="#cfd6d9" /></linearGradient>
        <linearGradient id="d-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b9d3e3" /><stop offset="1" stopColor="#e8eef0" /></linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#d-wall)" />
      <rect y="660" width="1600" height="240" fill="#bfc8cc" />
      <rect x="180" y="120" width="560" height="440" rx="8" fill="url(#d-sky)" />
      <path d="M180 470 C 320 400, 460 430, 740 380 L 740 560 L 180 560 Z" fill="#9fb2a6" />
      <path d="M460 120v440M180 340h560" stroke="#f6f8f8" strokeWidth="16" />
      <rect x="180" y="120" width="560" height="440" rx="8" fill="none" stroke="#f6f8f8" strokeWidth="20" />
      <path d="M760 660 L 980 200 L 1260 200 L 1120 660 Z" fill="#fffdf6" opacity=".45" />
      <g transform="translate(980 440)">
        <ellipse cx="160" cy="250" rx="260" ry="30" fill="#000" opacity=".12" />
        <path d="M0 170 C 40 120, 120 110, 220 120 L 360 60 C 380 50, 400 70, 390 90 L 260 190 Z" fill="#3f7ea6" />
        <rect x="120" y="190" width="40" height="60" fill="#8a989e" />
        <rect x="40" y="240" width="220" height="16" rx="8" fill="#8a989e" />
      </g>
    </Frame>
  );
}

// 쇼핑몰: 받침대 위에 놓인 상품들
function Shop() {
  return (
    <Frame id="shop">
      <defs>
        <linearGradient id="s-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#efd3c8" /><stop offset="1" stopColor="#d9a998" /></linearGradient>
        <linearGradient id="s-glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8e3b2c" /><stop offset=".5" stopColor="#c76a52" /><stop offset="1" stopColor="#7a3022" /></linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#s-bg)" />
      <ellipse cx="800" cy="900" rx="900" ry="200" fill="#c98f7c" />
      {[
        [470, 640, 170],
        [800, 600, 220],
        [1130, 660, 150],
      ].map(([x, y, r], n) => (
        <g key={n}>
          <ellipse cx={x} cy={y + 90} rx={r} ry={r * 0.22} fill="#b97e6b" />
          <rect x={x - r} y={y} width={r * 2} height="90" fill="#f3e2d9" />
          <ellipse cx={x} cy={y} rx={r} ry={r * 0.22} fill="#fbf1ec" />
        </g>
      ))}
      <rect x="430" y="440" width="80" height="200" rx="22" fill="url(#s-glass)" />
      <rect x="452" y="400" width="36" height="50" rx="6" fill="#2a1612" />
      <rect x="720" y="380" width="160" height="220" rx="10" fill="#fbf1ec" />
      <rect x="720" y="380" width="160" height="40" rx="10" fill="#e9cfc3" />
      <path d="M1080 660 C 1040 600, 1060 520, 1100 500 L 1160 500 C 1200 520, 1220 600, 1180 660 Z" fill="#6f2a1e" />
      <rect x="1110" y="470" width="40" height="34" rx="6" fill="#6f2a1e" />
    </Frame>
  );
}

// 인테리어: 햇빛이 비스듬히 드는 빈 방과 창밖 언덕
function Interior() {
  return (
    <Frame id="interior">
      <defs>
        <linearGradient id="i-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9b7ae" /><stop offset="1" stopColor="#ead8c6" /></linearGradient>
        <linearGradient id="i-wall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e6ddd2" /><stop offset="1" stopColor="#cfc2b4" /></linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#i-wall)" />
      <path d="M0 0 L 260 120 L 260 760 L 0 900 Z" fill="#d9cdc0" />
      <path d="M1600 0 L 1340 120 L 1340 760 L 1600 900 Z" fill="#c4b5a6" />
      <path d="M0 0 L 1600 0 L 1340 120 L 260 120 Z" fill="#efe7dd" />
      <path d="M0 900 L 260 760 L 1340 760 L 1600 900 Z" fill="#d6c8b8" />
      <rect x="360" y="240" width="880" height="380" rx="30" fill="url(#i-sky)" />
      <path d="M360 540 C 520 440, 640 470, 780 430 C 900 400, 1040 450, 1240 410 L 1240 620 L 360 620 Z" fill="#7a5a48" />
      <path d="M360 590 L 1240 590 L 1240 620 L 360 620 Z" fill="#b08a55" />
      <path d="M800 240v380" stroke="#efe7dd" strokeWidth="26" />
      <rect x="360" y="240" width="880" height="380" rx="30" fill="none" stroke="#efe7dd" strokeWidth="26" />
      <path d="M1340 220 L 1520 170 L 1520 520 L 1340 560 Z" fill="#f0b874" opacity=".65" />
      <path d="M760 760 L 1180 760 L 1300 900 L 860 900 Z" fill="#f0b874" opacity=".35" />
      <rect x="300" y="120" width="70" height="640" fill="#e9e1d6" />
      <rect x="1220" y="120" width="70" height="640" fill="#d9cfc3" />
    </Frame>
  );
}

// 법률 사무소: 책장과 스탠드 불빛이 있는 서재
function Law() {
  return (
    <Frame id="law">
      <defs>
        <radialGradient id="l-glow" cx=".72" cy=".32" r=".55"><stop offset="0" stopColor="#ffd9a0" stopOpacity=".75" /><stop offset="1" stopColor="#ffd9a0" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="1600" height="900" fill="#3a2418" />
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <rect x="120" y={110 + r * 230} width="1360" height="20" fill="#5a3a26" />
          {[...Array(26)].map((_, i) => {
            const w = 30 + ((i * 37 + r * 11) % 26);
            const h = 150 + ((i * 53 + r * 7) % 50);
            const x = 140 + i * 51;
            const c = ["#7a2e22", "#2f3f4a", "#8a6a3a", "#4a3328", "#5e5a3e"][(i + r) % 5];
            return <rect key={i} x={x} y={110 + r * 230 - h} width={w} height={h} fill={c} opacity=".9" />;
          })}
        </g>
      ))}
      <rect y="700" width="1600" height="200" fill="#5a3a26" />
      <rect y="700" width="1600" height="14" fill="#7a5236" />
      <g transform="translate(1100 470)">
        <path d="M-80 0 L 80 0 L 40 -110 L -40 -110 Z" fill="#2c5a43" />
        <rect x="-8" y="0" width="16" height="200" fill="#b08a55" />
        <rect x="-70" y="200" width="140" height="22" rx="8" fill="#b08a55" />
      </g>
      <g transform="translate(380 640)">
        <rect width="340" height="60" rx="6" fill="#7a2e22" />
        <rect y="-50" width="300" height="50" rx="6" fill="#2f3f4a" />
      </g>
      <rect width="1600" height="900" fill="url(#l-glow)" />
    </Frame>
  );
}

export const scenes = [Cafe, Clinic, Shop, Interior, Law];
