import { createFileRoute } from "@tanstack/react-router";
import { ChatHint, PageIntro, SectionHeading, metadataFor } from "../components/site";

export const Route = createFileRoute("/resume")({
  head: () => ({ meta: metadataFor("เขียนเรซูเม่", "เปลี่ยนโปรเจกต์ กิจกรรม และงานพาร์ตไทม์ให้เป็นประสบการณ์ที่น่าสนใจในเรซูเม่กับ Preppy") }),
  component: ResumePage,
});

function ResumePage() {
  return <main className="page-width page-main">
    <PageIntro eyebrow="RESUME BUILDER" title="ประสบการณ์ของคุณ\nมีค่ากว่าที่คิด" description="ยังไม่เคยทำงานประจำก็เขียนเรซูเม่ให้น่าสนใจได้ มาช่วยกันเล่าโปรเจกต์ กิจกรรม และงานพาร์ตไทม์ให้เห็นทักษะของคุณ" />
    <section className="section compact-section">
      <SectionHeading eyebrow="BEFORE → AFTER" title="เล่าให้เห็นทั้งสิ่งที่ทำและผลลัพธ์" description="ตัวอย่างการปรับประโยคให้ชัดขึ้น โดยยังยึดจากประสบการณ์จริงของคุณ" align="left" />
      <div className="before-after-grid">
        <article className="example-card example-before"><div className="example-label"><span>ก่อน</span><span>ยังไม่เห็นรายละเอียด</span></div><p>“ช่วยทำโปรเจกต์กลุ่ม”</p></article>
        <div className="example-arrow" aria-hidden="true">→</div>
        <article className="example-card example-after"><div className="example-label"><span>หลัง</span><span>เห็นทักษะและผลงาน</span></div><p>“วิเคราะห์ข้อมูลยอดขายด้วย Excel และ Power BI ร่วมกับทีม 4 คน นำเสนอ insight 3 ข้อให้ผู้สอน”</p><span className="sample-stamp">ตัวอย่าง</span></article>
      </div>
      <div className="resume-tips-grid">
        <article className="soft-card"><span className="soft-icon">✦</span><h3>เริ่มจากสิ่งที่คุณทำจริง</h3><p>โปรเจกต์ในวิชา กิจกรรมชมรม งานอาสา และงานพาร์ตไทม์ ล้วนบอกทักษะของคุณได้</p></article>
        <article className="soft-card"><span className="soft-icon">↗</span><h3>เติมวิธีทำและผลลัพธ์</h3><p>บอกเครื่องมือที่ใช้ ทีมที่ทำงานด้วย และผลที่เกิดขึ้น เพื่อให้คนอ่านเห็นภาพชัดขึ้น</p></article>
        <article className="soft-card"><span className="soft-icon">✓</span><h3>เลือกให้ตรงกับงาน</h3><p>ดึงประสบการณ์ที่เกี่ยวข้องกับตำแหน่งที่สมัครขึ้นมาไว้ก่อน</p></article>
      </div>
    </section>
    <ChatHint keyword="เขียนเรซูเม่" />
    <section className="example-cta"><div><span className="eyebrow">NEED A STARTING POINT?</span><h2>อยากดูตัวอย่างเรซูเม่ไหม</h2><p>ขอตัวอย่างเพื่อใช้เป็นไอเดีย แล้วปรับให้เป็นเรื่องราวของคุณเอง</p></div><ChatHint keyword="ตัวอย่างเรซูเม่" compact /></section>
  </main>;
}