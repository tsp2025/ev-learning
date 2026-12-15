"use client";
import { useRef, useState } from "react";
import type { PointerEvent } from "react";
import { BOXES, TERMS, OK_WIRES } from "@/data/circuit";

const key = (a: string, b: string) => [a, b].sort().join("|");
const OK = OK_WIRES.map(([a, b]) => key(a, b));
const POS = ["bp", "kin", "kout", "dcp"];
const NEG = ["bm", "dcm"];
const PHASE = ["u", "v", "w", "mu", "mv", "mw"];
const at = (id: string) => TERMS.find((t) => t.id === id)!;
const COLOR = { "": "#e8850c", ok: "#168a68", bad: "#c2412d" } as const;

export default function CircuitLab() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [wires, setWires] = useState<string[]>([]);
  const [drag, setDrag] = useState<{ from: string; x: number; y: number } | null>(null);
  const [checked, setChecked] = useState(false);
  const [reveal, setReveal] = useState(false);

  function toSvg(e: PointerEvent) {
    const svg = svgRef.current!;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM()!.inverse());
    return { x: p.x, y: p.y };
  }
  function nearest(x: number, y: number) {
    let best: string | null = null;
    let d = 18;
    for (const t of TERMS) {
      const k = Math.hypot(t.x - x, t.y - y);
      if (k < d) { d = k; best = t.id; }
    }
    return best;
  }
  function start(e: PointerEvent, id: string) {
    svgRef.current!.setPointerCapture(e.pointerId);
    setChecked(false);
    setReveal(false);
    setDrag({ from: id, ...toSvg(e) });
  }
  function move(e: PointerEvent) {
    if (drag) setDrag({ ...drag, ...toSvg(e) });
  }
  function end(e: PointerEvent) {
    if (!drag) return;
    const { x, y } = toSvg(e);
    const to = nearest(x, y);
    if (to && to !== drag.from) {
      const k = key(drag.from, to);
      setWires((w) => (w.includes(k) ? w : [...w, k]));
    }
    setDrag(null);
  }

  const good = wires.filter((w) => OK.includes(w)).length;
  const bad = wires.length - good;
  const pairs = wires.map((w) => w.split("|"));
  const short = pairs.some(([a, b]) => (POS.includes(a) && NEG.includes(b)) || (NEG.includes(a) && POS.includes(b)));
  const phaseBad = wires.some((w, i) => !OK.includes(w) && PHASE.includes(pairs[i][0]) && PHASE.includes(pairs[i][1]));

  return (
    <section className="sim lab">
      <h3>ฝึกต่อวงจรเอง</h3>
      <small>ลากเมาส์จากขั้วหนึ่งไปยังอีกขั้วหนึ่งเพื่อต่อสาย คลิกที่สายเพื่อลบ ใช้นิ้วลากบนมือถือได้เช่นกัน</small>
      <svg ref={svgRef} viewBox="0 0 640 300" onPointerMove={move} onPointerUp={end} onPointerCancel={() => setDrag(null)}>
        {BOXES.map((b) => (
          <g key={b.id}>
            <rect className="box" x={b.x} y={b.y} width={b.w} height={b.h} rx={8} />
            <text className="bt" x={b.x + b.w / 2} y={b.y - 12} textAnchor="middle" dominantBaseline="central">{b.title}</text>
          </g>
        ))}
        {reveal && OK.map((k) => {
          const [a, b] = k.split("|");
          return <line key={k} x1={at(a).x} y1={at(a).y} x2={at(b).x} y2={at(b).y} stroke="#168a68" strokeWidth={3} strokeDasharray="6 4" />;
        })}
        {wires.map((k) => {
          const [a, b] = k.split("|");
          const s = !checked ? "" : OK.includes(k) ? "ok" : "bad";
          const p = { x1: at(a).x, y1: at(a).y, x2: at(b).x, y2: at(b).y };
          return (
            <g key={k}>
              <line {...p} stroke={COLOR[s]} strokeWidth={3.5} strokeLinecap="round" />
              <line {...p} stroke="transparent" strokeWidth={14} className="wirehit"
                onClick={() => { setWires((w) => w.filter((x) => x !== k)); setChecked(false); }} />
            </g>
          );
        })}
        {drag && <line x1={at(drag.from).x} y1={at(drag.from).y} x2={drag.x} y2={drag.y} stroke="#e8850c" strokeWidth={3} strokeDasharray="4 4" />}
        {TERMS.map((t) => {
          const used = pairs.some((p) => p.includes(t.id));
          const anchor = t.side === "r" ? "end" : t.side === "l" ? "start" : "middle";
          const lx = t.side === "r" ? t.x - 9 : t.side === "l" ? t.x + 9 : t.x;
          const ly = t.side === "b" ? t.y - 10 : t.y;
          return (
            <g key={t.id}>
              <text className="tl" x={lx} y={ly} textAnchor={anchor} dominantBaseline="central">{t.label}</text>
              <circle className={used ? "term on" : "term"} cx={t.x} cy={t.y} r={6} />
              <circle className="hit" cx={t.x} cy={t.y} r={16} fill="transparent" onPointerDown={(e) => start(e, t.id)} />
            </g>
          );
        })}
      </svg>
      <div className="btns">
        <button className="btn" onClick={() => { setChecked(true); setReveal(false); }}>ตรวจคำตอบ</button>
        <button className="btn alt" onClick={() => { setWires([]); setChecked(false); setReveal(false); }}>ล้างทั้งหมด</button>
        <button className="btn alt" onClick={() => { setReveal(true); setChecked(false); }}>แสดงเฉลย</button>
      </div>
      {checked && (
        <div role="status" className="why">
          {good === OK.length && bad === 0
            ? <p><strong>ต่อวงจรถูกต้องครบ {OK.length} เส้น</strong></p>
            : <p><strong>ถูก {good}/{OK.length} เส้น ผิด {bad} เส้น (สีแดง) ยังขาด {OK.length - good} เส้น</strong></p>}
          {short && <p>มีสายต่อขั้วบวกเข้ากับขั้วลบโดยตรง ซึ่งทำให้ลัดวงจร อันตรายมากในวงจรจริง</p>}
          {phaseBad && <p>สายเฟส U, V, W ต้องต่อกับขั้วที่ชื่อเดียวกัน ถ้าสลับ มอเตอร์จะหมุนกลับทิศ</p>}
        </div>
      )}
      {reveal && <p className="why">เส้นประสีเขียวคือการต่อที่ถูกต้อง</p>}
    </section>
  );
}
