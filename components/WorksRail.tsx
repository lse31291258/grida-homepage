"use client";

import { useRef } from "react";
import { Thumb } from "@/components/Art";
import { works } from "@/lib/site";

// 작업물을 옆으로 넘겨 보는 슬라이드
export default function WorksRail({ title, lead }: { title: string; lead: string }) {
  const rail = useRef<HTMLDivElement>(null);

  const move = (dir: number) => {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector("figure");
    const step = card ? card.getBoundingClientRect().width + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); move(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); move(-1); }
  };

  return (
    <>
      <div className="headrow">
        <div>
          <h2 id="h-works">{title}</h2>
          <p className="lead">{lead}</p>
        </div>
        <div className="navbtns">
          <button type="button" aria-label="이전 작업물" onClick={() => move(-1)}>←</button>
          <button type="button" aria-label="다음 작업물" onClick={() => move(1)}>→</button>
        </div>
      </div>
      <div className="rail" ref={rail} tabIndex={0} onKeyDown={onKey} aria-label="작업물 목록">
        {works.map((w) => (
          <figure key={w.title}>
            <div>
              <Thumb colors={w.colors} kind={w.kind} />
            </div>
            <figcaption>
              <b>{w.title}</b>
              <span>{w.desc}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
