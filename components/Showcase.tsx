"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { scenes } from "@/components/Scenes";

const words = ["카페", "치과", "쇼핑몰", "인테리어", "법률 사무소"];
const LINE = 1.9; // 단어 한 줄 높이(em). 레퍼런스처럼 줄 간격을 넓게 둡니다.

// 첫 화면 아래 태블릿: 업종 이름이 위아래로 굴러가며 바뀌고, 가운데 그림도 함께 바뀝니다
export default function Showcase() {
  const [i, setI] = useState(0);
  // null 이면 자동: 움직임 줄이기 설정을 켠 방문자에게는 멈춘 상태로 보여줍니다
  const [choice, setChoice] = useState<boolean | null>(null);
  const reduced = useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia("(prefers-reduced-motion: reduce)");
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
  const playing = choice ?? !reduced;

  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % words.length), 2600);
    return () => window.clearInterval(t);
  }, [playing]);

  return (
    <div className="device-wrap">
      <div className="device">
        <div className="screen">
          <div className="shots" aria-hidden="true">
            {scenes.map((Scene, n) => (
              <div key={n} className={n === i ? "shot on" : "shot"}>
                <Scene />
              </div>
            ))}
          </div>

          <div className="roll" aria-live="polite">
            <div className="track" style={{ transform: `translateY(${-(i - 1) * LINE}em)` }}>
              {words.map((w, n) => (
                <span key={w} className={n === i ? "word on" : "word"} aria-hidden={n !== i}>
                  {w}
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="pause"
            onClick={() => setChoice(!playing)}
            aria-label={playing ? "움직임 멈추기" : "움직임 다시 시작"}
          >
            {playing ? (
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z" /></svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
