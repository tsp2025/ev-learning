import { Fragment } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { lessons } from "@/data/lessons";
import Quiz from "@/components/Quiz";
import RangeSim from "@/components/RangeSim";
import ChargeSim from "@/components/ChargeSim";
import CircuitLab from "@/components/CircuitLab";

export function generateStaticParams() {
  return lessons.map((l) => ({ slug: l.slug }));
}

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = lessons.findIndex((l) => l.slug === slug);
  if (i < 0) notFound();
  const lesson = lessons[i];
  const prev = lessons[i - 1];
  const next = lessons[i + 1];
  return (
    <>
      <Link href="/" className="back">กลับสารบัญ</Link>
      <h1>{lesson.title}</h1>
      {lesson.body.map((p, k) => (
        <Fragment key={k}>
          <p>{p}</p>
          {k === 0 && (
            <figure className="fig">
              <img src={`/images/${lesson.slug}.svg`} alt={`ภาพประกอบ ${lesson.title}`} />
            </figure>
          )}
        </Fragment>
      ))}
      {lesson.sim === "range" && <RangeSim />}
      {lesson.sim === "charge" && <ChargeSim />}
      {lesson.sim === "circuit" && <CircuitLab />}
      <Quiz questions={lesson.quiz} />
      <nav className="pager">
        {prev ? <Link href={`/lessons/${prev.slug}`}>บทก่อนหน้า: {prev.title}</Link> : <span />}
        {next ? <Link href={`/lessons/${next.slug}`}>บทถัดไป: {next.title}</Link> : <span />}
      </nav>
    </>
  );
}
