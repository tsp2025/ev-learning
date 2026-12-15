"use client";
import { useState } from "react";

export default function ChargeSim() {
  const [kwh, setKwh] = useState(60);
  const [from, setFrom] = useState(10);
  const [to, setTo] = useState(80);
  const [kw, setKw] = useState(11);
  const energy = (kwh * Math.max(to - from, 0)) / 100;
  const mins = Math.round((energy / (kw * 0.9)) * 60);
  return (
    <section className="sim">
      <h3>จำลองเวลาชาร์จ</h3>
      <label>ความจุแบตเตอรี่ {kwh} kWh
        <input type="range" min={20} max={100} value={kwh} onChange={(e) => setKwh(+e.target.value)} />
      </label>
      <label>เริ่มที่ {from}%
        <input type="range" min={0} max={90} value={from} onChange={(e) => setFrom(+e.target.value)} />
      </label>
      <label>ชาร์จถึง {to}%
        <input type="range" min={10} max={100} value={to} onChange={(e) => setTo(+e.target.value)} />
      </label>
      <label>กำลังชาร์จ
        <select value={kw} onChange={(e) => setKw(+e.target.value)}>
          <optgroup label="AC (ผ่าน OBC)">
            <option value={7}>7 kW</option><option value={11}>11 kW</option><option value={22}>22 kW</option>
          </optgroup>
          <optgroup label="DC">
            <option value={50}>50 kW</option><option value={150}>150 kW</option>
          </optgroup>
        </select>
      </label>
      <p className="result">≈ {Math.floor(mins / 60)} ชม. {mins % 60} นาที</p>
      <small>คำนวณจากประสิทธิภาพ 90% คงที่ ของจริงจะชะลอลงเมื่อใกล้เต็ม และ AC ถูกจำกัดด้วย OBC ของแต่ละรุ่น</small>
    </section>
  );
}
