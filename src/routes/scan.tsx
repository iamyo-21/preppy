import { createFileRoute } from "@tanstack/react-router";
import { ChatHint, PageIntro, SectionHeading, metadataFor } from "../components/site";

export const Route = createFileRoute("/scan")({
  head: () => ({ meta: metadataFor("สแกนเรซูเม่", "ดูตัวอย่างการเช็กเรซูเม่เทียบกับประกาศงาน พร้อมแนวทางปรับให้ชัดและตรงกับตำแหน่งมากขึ้น") }),
  component: ScanPage,
});

function ScanPage() {
  return <main className="page-width page-main">
    <PageIntro eyebrow="RESUME SCANNER" title="เรซูเม่ตรงกับงาน\nที่อยากสมัครแค่ไหน" description="วางเรซูเม่และรายละเอียดงานที่สนใจในแชท ให้ Preppy ช่วยชี้จุดที่ควรปรับก่อนกดส่ง" />
    <section className="section compact-section">
      <SectionHeading eyebrow="A QUICK PREVIEW" title="ตัวอย่างผลสแกนเรซูเม่" description="ภาพตัวอย่างเพื่อให้เห็นว่าคุณจะได้คำแนะนำแบบไหน" align="left" />
      <div className="scan-score-row"><div className="score-badge"><div className="score-ring"><span>72<small>%</small></span></div><div><b>ความตรงกับ JD</b><small>ตัวอย่างเท่านั้น</small></div></div><div className="scan-score-caption"><span className="status-dot" />มีจุดที่ปรับเพิ่มได้อีกนิด เพื่อให้ทักษะสำคัญมองเห็นง่ายขึ้น</div></div>
      <div className="scan-mockup">
        <section className="resume-document" aria-label="ตัวอย่างเรซูเม่">
          <div className="document-label"><span className="window-dots"><i /><i /><i /></span><span>RESUME · ตัวอย่าง</span></div>
          <div className="document-content"><div className="document-person"><div className="document-avatar">พ</div><div><b>พิมพ์ชนก ใจดี</b><small>Business Analyst Intern</small></div></div>
            <h4>ประสบการณ์</h4><p>วิเคราะห์ข้อมูลยอดขายด้วย <mark>Excel</mark> และ <mark>Power BI</mark> ร่วมกับทีม <mark>4 คน</mark> เพื่อนำเสนอแนวโน้มให้ผู้สอน</p>
            <h4>ทักษะ</h4><div className="skill-chips"><span>Excel</span><span>Power BI</span><span>การทำงานเป็นทีม</span></div>
            <h4>กิจกรรม</h4><p className="muted-highlight">ช่วยทำโปรเจกต์กลุ่มและทำรายงานร่วมกัน</p>
          </div>
        </section>
        <div className="scan-suggestions"><div className="suggestion-heading"><span className="suggestion-star">✦</span><div><b>ข้อเสนอแนะจาก Preppy</b><small>ตัวอย่างคำแนะนำ</small></div></div>
          <article className="suggestion-card suggestion-good"><span>01</span><div><b>เพิ่มตัวเลขผลลัพธ์</b><p>ลองระบุผลลัพธ์ที่วัดได้ เช่น จำนวนงานหรือข้อมูลที่วิเคราะห์</p></div></article>
          <article className="suggestion-card suggestion-keyword"><span>02</span><div><b>ใส่ keyword จาก JD</b><p>เช่น <code>SQL</code> และ <code>Power BI</code> ถ้าคุณมีทักษะนี้จริง</p></div></article>
          <article className="suggestion-card suggestion-trim"><span>03</span><div><b>ตัดคำซ้ำ</b><p>ย่อประโยคโปรเจกต์กลุ่ม แล้วเน้นบทบาทที่คุณทำเอง</p></div></article>
        </div>
      </div>
    </section>
    <section className="instruction-band"><span className="instruction-icon">↗</span><div><h3>อยากลองกับเรซูเม่ของคุณเองไหม</h3><p>คัดลอกเนื้อหาเรซูเม่และประกาศงาน (JD) แล้วส่งให้ Preppy ในแชทเพื่อขอคำแนะนำ</p></div><span className="instruction-arrow" aria-hidden="true">↓</span></section>
    <ChatHint keyword="สแกนเรซูเม่" />
  </main>;
}