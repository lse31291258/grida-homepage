"use client";

import { useRef } from "react";
import { KAKAO_URL } from "@/lib/site";

export function KakaoIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#191600"
        d="M12 3C6.5 3 2 6.6 2 11c0 2.8 1.9 5.3 4.7 6.7l-1 3.6c-.1.4.3.7.6.5l4.2-2.8c.5.1 1 .1 1.5.1 5.5 0 10-3.6 10-8.1S17.5 3 12 3z"
      />
    </svg>
  );
}

type Props = { label: string; variant?: "button" | "float" | "link" };

export default function KakaoButton({ label, variant = "button" }: Props) {
  const dlg = useRef<HTMLDialogElement>(null);

  // 채널 주소가 있으면 새 창으로 상담 연결, 없으면 안내 창을 띄웁니다.
  const open = (e: React.MouseEvent) => {
    if (KAKAO_URL) return;
    e.preventDefault();
    dlg.current?.showModal();
  };

  const dialog = (
    <dialog ref={dlg}>
      <h3>카카오톡 상담</h3>
      <p>
        카카오톡 채널 주소가 아직 연결되지 않았어요. 채널을 만든 뒤 주소(pf.kakao.com/…)를 넣으면 이 버튼이 바로
        상담창으로 연결됩니다.
      </p>
      <button className="btn yel" type="button" onClick={() => dlg.current?.close()}>
        확인
      </button>
    </dialog>
  );

  const href = KAKAO_URL || "#";
  const ext = KAKAO_URL ? { target: "_blank", rel: "noopener noreferrer" } : {};

  if (variant === "link") {
    return (
      <>
        <a href={href} onClick={open} {...ext}>
          {label}
        </a>
        {dialog}
      </>
    );
  }

  return (
    <>
      <a
        href={href}
        onClick={open}
        {...ext}
        className={`btn kk${variant === "float" ? " float" : ""}`}
        aria-label={variant === "float" ? "카카오톡 상담" : undefined}
      >
        <KakaoIcon />
        {label}
      </a>
      {dialog}
    </>
  );
}
