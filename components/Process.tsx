"use client";

import { useState } from "react";
import { StepMedia } from "@/components/Art";
import { steps } from "@/lib/site";

// 제작 과정: 단계를 누르면 설명이 펼쳐지고 오른쪽 그림이 바뀝니다
export default function Process() {
  const [open, setOpen] = useState(0);
  return (
    <div className="split">
      <div className="acc">
        {steps.map((s, i) => (
          <div key={s.title}>
            <button type="button" aria-expanded={open === i} aria-controls={`step-${i}`} onClick={() => setOpen(i)}>
              <span>{i + 1}</span>
              {s.title}
            </button>
            <p id={`step-${i}`} hidden={open !== i}>
              {s.desc}
            </p>
          </div>
        ))}
      </div>
      <div className="pic">
        <StepMedia step={open} />
      </div>
    </div>
  );
}
