"use client";

import { useState } from "react";
import { MAIL } from "@/lib/site";

type Result = { subject: string; body: string };

export default function QuoteForm() {
  const [err, setErr] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [copied, setCopied] = useState("");

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => String(fd.get(k) ?? "").trim();

    const miss: string[] = [];
    if (!v("name")) miss.push("이름 또는 회사명");
    if (!v("phone")) miss.push("연락처");
    if (!/^\S+@\S+\.\S+$/.test(v("email"))) miss.push("올바른 이메일");
    if (!fd.get("agree")) miss.push("개인정보 수집 동의");
    if (miss.length) {
      setErr(`${miss.join(", ")}을(를) 확인해 주세요.`);
      return;
    }
    setErr("");

    const body = [
      ["이름/회사명", v("name")],
      ["연락처", v("phone")],
      ["이메일", v("email")],
      ["업종", v("biz")],
      ["필요한 작업", v("type")],
      ["예상 페이지 수", v("pages")],
      ["희망 오픈 시기", v("when")],
      ["요청 사항", v("msg")],
    ]
      .map(([k, val]) => `${k}: ${val || "-"}`)
      .join("\n");
    setCopied("");
    setResult({ subject: `[무료 견적 신청] ${v("name")}`, body });
  };

  const copy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(`${result.subject}\n\n${result.body}`);
      setCopied("복사했어요");
    } catch {
      setCopied("복사가 막혔어요. 위 내용을 직접 선택해 주세요");
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate>
      <label>
        이름 또는 회사명 <span className="req">*</span>
        <input id="q-name" name="name" required autoComplete="organization" />
      </label>
      <label>
        연락처 <span className="req">*</span>
        <input id="q-phone" name="phone" type="tel" required autoComplete="tel" placeholder="010-0000-0000" />
      </label>
      <label className="full">
        이메일 <span className="req">*</span>
        <input id="q-email" name="email" type="email" required autoComplete="email" placeholder="견적서를 받을 주소" />
      </label>
      <label>
        업종
        <input id="q-biz" name="biz" placeholder="예: 카페, 병원, 쇼핑몰" />
      </label>
      <label>
        필요한 작업
        <select id="q-type" name="type">
          <option>새 홈페이지 제작</option>
          <option>쇼핑몰 제작</option>
          <option>기존 홈페이지 리뉴얼</option>
          <option>유지보수</option>
          <option>아직 잘 모르겠어요</option>
        </select>
      </label>
      <label>
        예상 페이지 수
        <select id="q-pages" name="pages">
          <option>1페이지 (한 장짜리 소개)</option>
          <option>2~5페이지</option>
          <option>6~10페이지</option>
          <option>10페이지 이상</option>
          <option>상담 후 결정</option>
        </select>
      </label>
      <label>
        희망 오픈 시기
        <input id="q-when" name="when" placeholder="예: 3월 중" />
      </label>
      <label className="full">
        참고 사이트나 요청 사항
        <textarea id="q-msg" name="msg" placeholder="마음에 드는 홈페이지 주소, 꼭 넣고 싶은 내용 등을 적어주세요" />
      </label>
      <label className="agree">
        <input id="q-agree" name="agree" type="checkbox" required /> 견적 안내를 위한 개인정보 수집·이용에 동의합니다
      </label>
      {err && (
        <p className="req full" role="alert">
          {err}
        </p>
      )}
      <button className="btn yel" type="submit">
        무료 견적 신청하기
      </button>

      {result && (
        <div className="done">
          <b>신청 내용이 준비됐어요.</b>
          <br />
          아래 버튼으로 메일 앱을 열어 보내주세요. 메일 앱이 열리지 않으면 내용을 복사해 <b>{MAIL}</b>로 보내주시면
          됩니다.
          <pre>{`${result.subject}\n\n${result.body}`}</pre>
          <div className="row">
            <a
              className="btn line"
              href={`mailto:${MAIL}?subject=${encodeURIComponent(result.subject)}&body=${encodeURIComponent(result.body)}`}
            >
              메일로 보내기
            </a>
            <button className="btn yel" type="button" onClick={copy}>
              {copied || "내용 복사"}
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
