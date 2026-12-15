import Link from "next/link";
import { lessons } from "@/data/lessons";

export default function Home() {
  return (
    <>
      <h1>รถ EV ทำงานอย่างไร</h1>
      <p className="lead">ไล่ตามเส้นทางไฟตั้งแต่แบตเตอรี่ไปถึงล้อ มีตัวจำลองให้ลองปรับค่าและแบบทดสอบท้ายบท</p>
      <ol className="rail">
        {lessons.map((l) => (
          <li key={l.slug}>
            <Link href={`/lessons/${l.slug}`}>
              <strong>{l.title}</strong>
              <span>{l.summary}</span>
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}
