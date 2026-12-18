// 사이트 전체에서 쓰는 기본 정보
export const MAIL = "praha1258@naver.com";

// 카카오톡 채널 상담 주소. 예: https://pf.kakao.com/_abcde/chat
// Vercel 환경 변수 NEXT_PUBLIC_KAKAO_URL 에 넣으면 버튼이 바로 연결됩니다.
export const KAKAO_URL = process.env.NEXT_PUBLIC_KAKAO_URL ?? "";

export const services = [
  { title: "홈페이지 제작", desc: "회사 소개, 브랜드, 매장 홈페이지를 기획부터 디자인, 개발까지 맡아 만듭니다.", icon: "web" },
  { title: "모바일 최적화", desc: "휴대폰, 태블릿, 컴퓨터 어디서 봐도 보기 좋게 화면이 맞춰집니다.", icon: "mobile" },
  { title: "쇼핑몰 제작", desc: "상품 등록, 결제, 주문 관리까지 바로 판매할 수 있는 온라인 스토어를 만듭니다.", icon: "shop" },
  { title: "리뉴얼", desc: "오래되거나 불편한 홈페이지를 지금 회사에 맞게 새로 단장합니다.", icon: "renew" },
  { title: "검색 노출", desc: "네이버, 구글 검색에서 잘 찾을 수 있도록 기본 설정과 등록을 도와드립니다.", icon: "search" },
  { title: "유지보수", desc: "오픈 뒤에도 내용 수정, 오류 점검, 백업을 꾸준히 챙깁니다.", icon: "tool" },
] as const;

export type ThumbKind = "wide" | "split" | "shop";

// 구성을 보여주기 위한 예시 작업물입니다. 실제 작업물로 바꿔 넣으세요.
export const works: { title: string; desc: string; colors: [string, string, string, string]; kind: ThumbKind }[] = [
  { title: "동네 카페 홈페이지", desc: "메뉴 소개 · 매장 위치 · 예약", colors: ["#fbf7f1", "#c9a27e", "#2b2b2b", "#1d1a17"], kind: "wide" },
  { title: "치과 병원 홈페이지", desc: "진료 안내 · 의료진 소개 · 상담 예약", colors: ["#ffffff", "#cdd9e3", "#1e4d78", "#14212d"], kind: "split" },
  { title: "핸드메이드 쇼핑몰", desc: "상품 진열 · 장바구니 · 결제", colors: ["#fdf6f4", "#e8c4bb", "#9c3d2e", "#2a1612"], kind: "shop" },
  { title: "인테리어 회사 소개", desc: "시공 사례 · 견적 문의", colors: ["#f4f2ee", "#a9b3a1", "#111111", "#151515"], kind: "wide" },
  { title: "법률 사무소 홈페이지", desc: "업무 분야 · 변호사 소개 · 상담 신청", colors: ["#ffffff", "#bfc3c9", "#1b2a3a", "#111111"], kind: "split" },
];

export const steps = [
  { title: "상담", desc: "원하는 방향과 예산, 일정을 듣고 견적서를 드립니다." },
  { title: "기획", desc: "필요한 메뉴와 화면 구성을 정리한 설계도를 그립니다." },
  { title: "디자인", desc: "첫 화면 시안을 보여드리고 의견을 반영해 다듬습니다." },
  { title: "개발", desc: "모든 화면을 실제로 동작하는 홈페이지로 만듭니다." },
  { title: "오픈", desc: "도메인 연결, 검색 등록까지 마치고 세상에 공개합니다." },
];

export const faqs = [
  { q: "제작 비용은 얼마인가요?", a: "페이지 수, 필요한 기능, 디자인 범위에 따라 달라집니다. 무료 견적을 신청해 주시면 항목별로 나눈 견적서를 메일로 보내드려요." },
  { q: "제작 기간은 얼마나 걸리나요?", a: "규모에 따라 다릅니다. 견적서에 단계별 예상 일정을 함께 적어 드리고, 원하는 오픈 날짜가 있다면 그에 맞춰 계획을 세웁니다." },
  { q: "디자인 수정은 몇 번까지 가능한가요?", a: "수정 횟수와 범위는 상담할 때 정하고 계약서에 적어 둡니다. 단계마다 확인을 받으며 진행해서 큰 수정이 생기지 않도록 합니다." },
  { q: "도메인이나 호스팅이 없어도 되나요?", a: "네. 도메인 구입과 호스팅 연결도 함께 도와드립니다. 이미 가지고 계신 도메인이 있다면 그대로 연결할 수 있어요." },
  { q: "오픈 후에 내용을 직접 고칠 수 있나요?", a: "자주 바뀌는 내용은 직접 고칠 수 있게 만들어 드리고 사용 방법도 알려드립니다. 유지보수를 맡기시면 저희가 대신 수정해 드려요." },
];
