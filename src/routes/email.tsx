import { createFileRoute } from "@tanstack/react-router";
import { ChatHint, PageIntro, SectionHeading, metadataFor } from "../components/site";

export const Route = createFileRoute("/email")({
  head: () => ({ meta: metadataFor("ร่างอีเมลสมัครงาน", "ดูตัวอย่างอีเมลสมัครงานและแนวทางติดตามผลอย่างสุภาพ พร้อมร่างข้อความกับ Preppy") }),
  component: EmailPage,
});

function EmailPage() {
  return <main className="page-width page-main">
    <PageIntro eyebrow="APPLICATION EMAIL" title="อีเมลสมัครงาน\nที่อ่านแล้วรู้จักคุณ" description="เริ่มต้นอีเมลอย่างสุภาพ เล่าจุดที่เหมาะกับตำแหน่ง และแนบไฟล์ให้ครบในข้อความเดียว" />
    <section className="section compact-section email-layout">
      <div className="email-left"><SectionHeading eyebrow="EMAIL PREVIEW" title="โครงอีเมลที่ดี อ่านง่ายตั้งแต่ต้นจนจบ" description="ตัวอย่างโครงสร้างอีเมลสมัครงาน ปรับชื่อบริษัทและข้อมูลให้เป็นของคุณก่อนส่ง" align="left" />
        <article className="email-preview"><div className="email-toolbar"><span className="window-dots"><i /><i /><i /></span><span>อีเมลตัวอย่าง</span><span className="sample-stamp">ตัวอย่าง</span></div>
          <div className="email-fields"><div><span>ถึง</span><b>ทีมสรรหาบุคลากร · บริษัทตัวอย่าง</b></div><div><span>เรื่อง</span><b>สมัครงานตำแหน่ง Business Analyst Intern — [ชื่อของคุณ]</b></div></div>
          <div className="email-body"><p>เรียน ทีมสรรหาบุคลากร</p><p>ดิฉัน [ชื่อ-นามสกุล] สนใจสมัครตำแหน่ง [ชื่อตำแหน่ง] เพราะมีประสบการณ์ทำโปรเจกต์วิเคราะห์ข้อมูลด้วย Excel และ Power BI ซึ่งสอดคล้องกับงานที่บริษัทประกาศไว้</p><p>แนบเรซูเม่และเอกสารประกอบเพื่อพิจารณามาพร้อมอีเมลนี้ หากต้องการข้อมูลเพิ่มเติม ดิฉันยินดีให้รายละเอียดเพิ่มเติมค่ะ</p><p>ขอแสดงความนับถือ<br />[ชื่อ-นามสกุล]<br />[เบอร์โทร] · [อีเมล]</p></div>
          <div className="email-attachment"><span className="attachment-icon">PDF</span><div><b>Resume_[ชื่อของคุณ].pdf</b><small>แนบไฟล์เรซูเม่ก่อนส่ง</small></div><span className="attachment-check">✓</span></div>
        </article>
      </div>
      <aside className="email-tips"><span className="eyebrow">BEFORE YOU SEND</span><h3>เช็กอีกนิดก่อนส่ง</h3><ul><li><span>✓</span><div><b>ตั้งหัวข้อให้ชัด</b><small>ระบุตำแหน่งและชื่อผู้สมัคร</small></div></li><li><span>✓</span><div><b>บอกเหตุผลที่สมัคร</b><small>เชื่อมประสบการณ์กับประกาศงาน</small></div></li><li><span>✓</span><div><b>แนบไฟล์ให้ครบ</b><small>ตรวจชื่อไฟล์และเปิดดูได้จริง</small></div></li><li><span>✓</span><div><b>อ่านทวนอีกครั้ง</b><small>เช็กชื่อบริษัทและข้อมูลติดต่อ</small></div></li></ul></aside>
    </section>
    <div className="chat-hints-grid"><ChatHint keyword="ร่างอีเมลสมัคร" /><ChatHint keyword="ร่างอีเมลติดตามผล" /></div>
  </main>;
}