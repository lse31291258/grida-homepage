"use client";

import { useEffect, useRef, useState } from "react";

const links = [
  ["#services", "서비스"],
  ["#works", "작업물"],
  ["#process", "제작 과정"],
  ["#faq", "자주 묻는 질문"],
  ["#quote", "무료 견적"],
];

// 화면 아래 가운데 떠 있는 둥근 메뉴.
// 맨 위에서는 메뉴가 펼쳐져 있고, 스크롤하면 "살펴보기"로 접혀서 누르면 위로 열립니다.
export default function SectionPill() {
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setCompact(window.scrollY > 160);
      if (window.scrollY <= 160) setOpen(false);
    };
    const onDown = (e: PointerEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  if (!compact) {
    return (
      <nav className="pill" aria-label="섹션 바로가기">
        {links.slice(0, 4).map(([h, t]) => (
          <a key={h} href={h}>{t}</a>
        ))}
      </nav>
    );
  }

  return (
    <div className="pill compact" ref={box}>
      {open && (
        <nav className="pill-menu" aria-label="섹션 바로가기">
          {links.map(([h, t]) => (
            <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>
          ))}
        </nav>
      )}
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        살펴보기
        <svg viewBox="0 0 24 24" aria-hidden="true" className={open ? "up" : ""}>
          <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
