"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/Art";

// 상단 메뉴: 첫 화면 위에서는 투명(흰 글씨), 스크롤하면 흰 바탕으로 바뀝니다
export default function Header() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={solid ? "solid" : ""}>
      <div className="wrap">
        <a className="logo" href="#top" aria-label="그리다 처음으로">
          <Logo />
          그리다
        </a>
        <nav aria-label="주요 메뉴">
          <a href="#services">서비스</a>
          <a href="#works">작업물</a>
          <a href="#process">제작 과정</a>
          <a href="#faq">자주 묻는 질문</a>
        </nav>
        <a className="hbtn" href="#quote">
          무료 견적 받기
        </a>
      </div>
    </header>
  );
}
