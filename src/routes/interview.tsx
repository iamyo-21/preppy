import { createFileRoute } from "@tanstack/react-router";
import { ChatHint, PageIntro, SectionHeading, metadataFor } from "../components/site";

export const Route = createFileRoute("/interview")({
  head: () => ({ meta: metadataFor("เตรียมสัมภาษณ์งาน", "ทบทวนคำถามสัมภาษณ์ยอดนิยม ทำความเข้าใจวิธีตอบแบบ STAR และซ้อมกับ Preppy") }),
  component: InterviewPage,
});

const questions = [
  ["แนะนำตัว", "ลองเล่าประสบการณ์หรือโปรเจกต์ที่เกี่ยวข้องกับตำแหน่งนี้ โดยเลือกจุดเด่นที่อยากให้ผู้สัมภาษณ์จำได้"],
  ["จุดแข็งและจุดอ่อน", "ยกตัวอย่างจุดแข็งที่ช่วยให้งานสำเร็จ และเล่าว่าคุณกำลังพัฒนาจุดที่อยากปรับอย่างไร"],
  ["ทำไมอยากทำที่นี่", "เชื่อมสิ่งที่คุณสนใจกับลักษณะงานหรือสิ่งที่ได้ศึกษาจากบริษัท โดยใช้เหตุผลที่เป็นตัวคุณ"],
  ["เล่าปัญหาที่เคยแก้", "เลือกเหตุการณ์จริง อธิบายสถานการณ์ บทบาทของคุณ วิธีลงมือ และผลลัพธ์ที่เกิดขึ้น"],
];

function InterviewPage() {
  return <main className="page-width page-main">
    <PageIntro eyebrow="INTERVIEW PREP" title="ซ้อมก่อนวันจริง\nแล้วไปเป็นตัวเอง" description="เตรียมเรื่องเล่าที่อยากแชร์ ฝึกตอบให้กระชับ และมั่นใจมากขึ้นในวันสัมภาษณ์" />
    <section className="section compact-section interview-layout">
      <div><SectionHeading eyebrow="COMMON QUESTIONS" title="คำถามที่มักได้เจอ" description="ลองคิดคำตอบจากประสบการณ์จริงของคุณได้เลย" align="left" />
        <div className="question-list">{questions.map(([question, answer], index) => <details className="question-item" key={question} open={index === 0}><summary><span className="question-index">0{index + 1}</span><b>{question}</b><span className="question-toggle" aria-hidden="true">＋</span></summary><p>{answer}</p></details>)}</div>
      </div>
      <aside className="star-card"><div className="star-card-top"><span className="star-emblem">S</span><span className="eyebrow">A STORY THAT STICKS</span></div><h2>เล่าเรื่องให้เห็นภาพ ด้วยวิธี STAR</h2><p>โครงง่าย ๆ ที่ช่วยจัดคำตอบให้เป็นเรื่องราว ไม่ใช่แค่บอกว่าคุณทำอะไร</p><div className="star-steps"><article><span>S</span><div><b>Situation</b><small>สถานการณ์ตอนนั้นคืออะไร</small></div></article><article><span>T</span><div><b>Task</b><small>คุณรับผิดชอบเรื่องไหน</small></div></article><article><span>A</span><div><b>Action</b><small>คุณลงมือทำอย่างไร</small></div></article><article><span>R</span><div><b>Result</b><small>เกิดผลลัพธ์อะไรขึ้น</small></div></article></div></aside>
    </section>
    <ChatHint keyword="เตรียมสัมภาษณ์" />
    <section className="booking-card"><div><span className="booking-icon">◷</span><div><span className="eyebrow">PRACTICE TOGETHER</span><h2>อยากนัดซ้อมสัมภาษณ์ไหม</h2><p>บอก Preppy ว่าคุณอยากซ้อมสัมภาษณ์ แล้วเริ่มเตรียมตัวผ่านแชทได้เลย</p></div></div><ChatHint keyword="นัดสัมภาษณ์" compact /></section>
  </main>;
}