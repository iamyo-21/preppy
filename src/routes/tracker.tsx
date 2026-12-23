import { createFileRoute } from "@tanstack/react-router";
import { ChatHint, PageIntro, SectionHeading, metadataFor } from "../components/site";

export const Route = createFileRoute("/tracker")({
  head: () => ({ meta: metadataFor("จดการสมัครงาน", "บันทึกบริษัท ตำแหน่ง และสถานะการสมัครผ่านแชท Preppy พร้อมดูตัวอย่างตารางติดตามงาน") }),
  component: TrackerPage,
});

const applications = [
  ["บริษัทตัวอย่าง A", "Business Analyst Intern", "สมัครแล้ว", "15 มิ.ย. 2569"],
  ["บริษัทตัวอย่าง B", "Marketing Trainee", "นัดสัมภาษณ์", "18 มิ.ย. 2569"],
  ["บริษัทตัวอย่าง C", "Junior Data Analyst", "รอผล", "20 มิ.ย. 2569"],
];

function TrackerPage() {
  return <main className="page-width page-main">
    <PageIntro eyebrow="APPLICATION TRACKER" title="สมัครหลายที่แค่ไหน\nก็ไม่หลงลืม" description="ให้ Preppy ช่วยจดข้อมูลการสมัครของคุณลง Google Sheet แล้วกลับมาติดตามสถานะได้ง่ายขึ้น" />
    <section className="section compact-section">
      <div className="tracker-intro-row"><SectionHeading eyebrow="YOUR APPLICATIONS" title="ทุกโอกาสอยู่ในที่เดียว" description="Preppy ช่วยบันทึกข้อมูลที่คุณบอกในแชท เพื่อให้ติดตามแต่ละใบสมัครได้สะดวก" align="left" /><div className="sheet-mark"><span>▤</span><div><b>Google Sheet</b><small>ตัวอย่างตาราง</small></div></div></div>
      <div className="tracker-table-wrap"><div className="table-caption"><span className="table-caption-icon">▤</span><div><b>รายการสมัครงาน</b><small>ข้อมูลตัวอย่าง · ไม่ใช่รายการจริง</small></div><span className="table-sample-tag">ตัวอย่าง</span></div>
        <div className="table-scroll"><table className="tracker-table"><thead><tr><th>บริษัท</th><th>ตำแหน่ง</th><th>สถานะ</th><th>อัปเดตล่าสุด</th></tr></thead><tbody>{applications.map(([company, position, status, date]) => <tr key={company}><td><b>{company}</b></td><td>{position}</td><td><span className={`status-chip status-${status === "สมัครแล้ว" ? "applied" : status === "นัดสัมภาษณ์" ? "interview" : "waiting"}`}><i />{status}</span></td><td>{date}</td></tr>)}</tbody></table></div>
        <div className="tracker-status-legend"><span className="legend-label">สถานะที่ใช้ได้</span><span className="status-chip status-applied"><i />สมัครแล้ว</span><span className="status-chip status-interview"><i />นัดสัมภาษณ์</span><span className="status-chip status-waiting"><i />รอผล</span><span className="status-chip status-passed"><i />ผ่าน</span><span className="status-chip status-failed"><i />ไม่ผ่าน</span></div>
      </div>
      <div className="tracked-fields"><h3>ข้อมูลที่ช่วยบันทึก</h3><div className="field-pills"><span>บริษัท</span><span>ตำแหน่ง</span><span>ช่องทาง</span><span>ประเภทงาน</span><span>วันปิดรับ / สัมภาษณ์</span><span>ลิงก์ประกาศ</span><span>หมายเหตุ</span></div></div>
    </section>
    <div className="chat-hints-grid tracker-hints"><ChatHint keyword="จดการสมัคร" /><ChatHint keyword="อัปเดตสถานะ" /><ChatHint keyword="สรุปการสมัคร" /></div>
    <section className="rating-card"><div><span className="rating-stars" aria-hidden="true">★★★★★</span><h2>ช่วยให้คะแนน Preppy หน่อยได้ไหม</h2><p>ความเห็นของคุณช่วยให้ผู้ช่วยตัวนี้ดีขึ้นได้</p></div><ChatHint keyword="ให้คะแนนบอท" compact /></section>
  </main>;
}