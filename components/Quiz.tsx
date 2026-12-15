"use client";
import { useState } from "react";
import type { Question } from "@/data/lessons";

export default function Quiz({ questions }: { questions: Question[] }) {
  const [picked, setPicked] = useState<(number | null)[]>(questions.map(() => null));
  return (
    <section className="quiz">
      <h3>ทดสอบความเข้าใจ</h3>
      {questions.map((item, qi) => {
        const p = picked[qi];
        return (
          <div key={qi} className="q">
            <p><strong>{item.q}</strong></p>
            {item.options.map((o, oi) => {
              const state = p === null ? "" : oi === item.answer ? "right" : oi === p ? "wrong" : "";
              return (
                <button key={oi} className={`opt ${state}`} disabled={p !== null}
                  onClick={() => setPicked(picked.map((v, i) => (i === qi ? oi : v)))}>
                  {o}
                </button>
              );
            })}
            {p !== null && (
              <p className="why">{p === item.answer ? "ถูกต้อง" : "ยังไม่ถูก"} {item.why}</p>
            )}
          </div>
        );
      })}
    </section>
  );
}
