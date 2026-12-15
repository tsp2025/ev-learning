"use client";
import { useState } from "react";

export default function RangeSim() {
  const [kwh, setKwh] = useState(60);
  const [wh, setWh] = useState(160);
  const km = Math.round((kwh * 1000) / wh);
  return (
    <section className="sim">
      <h3>จำลองระยะทางวิ่ง</h3>
      <label>ความจุแบตเตอรี่ {kwh} kWh
        <input type="range" min={20} max={100} value={kwh} onChange={(e) => setKwh(+e.target.value)} />
      </label>
      <label>อัตราสิ้นเปลือง {wh} Wh/กม.
        <input type="range" min={120} max={250} value={wh} onChange={(e) => setWh(+e.target.value)} />
      </label>
      <p className="result">≈ {km} กม.</p>
      <small>ค่าประมาณเพื่อการเรียนรู้ ระยะจริงขึ้นกับความเร็ว อุณหภูมิ และการใช้แอร์</small>
    </section>
  );
}
