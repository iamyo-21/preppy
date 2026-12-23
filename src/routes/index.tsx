import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import {
  ChatHint,
  PageIntro,
  SectionHeading,
  metadataFor,
} from "../components/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: metadataFor(
      "หน้าแรก",
      "Preppy คือ AI ผู้ช่วยหางาน ช่วยเตรียมเรซูเม่ อีเมลสมัครงาน ซ้อมสัมภาษณ์ และจดการสมัครให้เป็นระบบ",
    ),
  }),
  component: Index,
});

function Index() {
  return (
    <main>
      <section className="hero-shell">
        <div className="page-width hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> AI CAREER COACH · สำหรับนักศึกษาและบัณฑิตจบใหม่</div>
            <h1>เตรียมพร้อมหางาน<br /><span>ตั้งแต่เรซูเม่จนถึงวันสัมภาษณ์</span></h1>
            <p className="hero-subtitle">Preppy คือ AI ผู้ช่วยหางาน ช่วยเขียนและสแกนเรซูเม่ ร่างอีเมลสมัคร ซ้อมสัมภาษณ์ และจดการสมัครงานให้เป็นระบบ</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#chat-help">เริ่มคุยกับ Preppy <span aria-hidden="true">↗</span></a>
              <a className="button button-quiet" href="#features">ดูบริการทั้งหมด <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-trust"><span className="trust-avatars" aria-hidden="true"><i>พ</i><i>น</i><i>ม</i></span><span>เริ่มต้นได้เลย ไม่ต้องมีประสบการณ์ก็ใช้ได้</span></div>
          </div>
          <div className="hero-visual" aria-label="ตัวอย่างหน้าตาผู้ช่วย Preppy" role="img">
            <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
            <div className="resume-preview-card">
              <div className="resume-preview-top"><span className="mini-avatar">พ</span><div><b>พิมพ์ชนก ใจดี</b><small>นักศึกษาจบใหม่ · ตัวอย่าง</small></div><span className="preview-dots">•••</span></div>
              <div className="resume-lines"><i /><i /><i /><i /></div>
              <div className="resume-tag-row"><span>Resume</span><span>✨ Ready to grow</span></div>
            </div>
            <div className="hero-note note-score"><span className="note-icon">✦</span><div><small>ความตรงกับ JD</small><strong>72% <em>ตัวอย่าง</em></strong></div></div>
            <div className="hero-note note-chat"><span className="note-icon note-icon-chat">↗</span><div><small>Preppy แนะนำ</small><strong>เพิ่มตัวเลขผลงานอีกนิดนะ</strong></div></div>
            <div className="sparkle sparkle-a">✳</div><div className="sparkle sparkle-b">✦</div>
          </div>
        </div>
      </section>

      <section className="section section-tight" id="features">
        <div className="page-width">
          <SectionHeading eyebrow="YOUR CAREER TOOLKIT" title="เริ่มตรงไหนก็ได้ เราช่วยคุณได้" description="เลือกบริการที่อยากเริ่ม แล้วคุยกับ Preppy ผ่านแชทได้เลย" />
          <div className="feature-grid">
            <FeatureCard to="/resume" icon="✍️" number="01" title="เขียนเรซูเม่" description="เปลี่ยนโปรเจกต์และประสบการณ์ให้เป็นผลงานที่น่าสนใจ" />
            <FeatureCard to="/scan" icon="🔎" number="02" title="สแกนเรซูเม่" description="เช็กความตรงกับ JD และปรับให้พร้อมส่งสมัคร" />
            <FeatureCard to="/email" icon="✉️" number="03" title="ร่างอีเมลสมัคร" description="เขียนอีเมลสมัครงานและติดตามผลอย่างมืออาชีพ" />
            <FeatureCard to="/interview" icon="🎤" number="04" title="เตรียมสัมภาษณ์" description="ซ้อมตอบคำถามสำคัญให้มั่นใจและเป็นตัวเอง" />
            <FeatureCard to="/tracker" icon="🗂️" number="05" title="จดการสมัคร" description="บันทึกตำแหน่งและสถานะการสมัครให้เป็นระบบ" />
          </div>
        </div>
      </section>

      <section className="section mistakes-section">
        <div className="page-width">
          <SectionHeading eyebrow="A LITTLE RESUME CHECK" title="ข้อผิดพลาดที่พบบ่อยในเรซูเม่" description="เรื่องเล็ก ๆ ที่อาจทำให้ผลงานของคุณยังไม่โดดเด่นเท่าที่ควร" />
          <div className="mistake-grid">
            {[
              ["01", "ไม่มีตัวเลขหรือผลลัพธ์", "ใส่ข้อมูลที่ช่วยให้เห็นขนาดและผลลัพธ์ของงาน"],
              ["02", "เขียนแต่หน้าที่ ไม่บอกผลงาน", "เล่าว่าคุณสร้างหรือเปลี่ยนแปลงอะไรได้บ้าง"],
              ["03", "ไม่ตรงกับ JD", "เลือกทักษะและคำสำคัญให้ตรงกับตำแหน่ง"],
              ["04", "ยาวเกินไป อ่านยาก", "จัดลำดับข้อมูลสำคัญให้อ่านง่ายในเวลาไม่นาน"],
              ["05", "ไม่ผ่านระบบ ATS", "ใช้หัวข้อและคีย์เวิร์ดที่ระบบอ่านเข้าใจ"],
              ["06", "ข้อมูลติดต่อผิด", "ตรวจอีเมล เบอร์โทร และลิงก์ให้พร้อมติดต่อ"],
            ].map(([number, title, description]) => (
              <article className="mistake-card" key={number}><span className="mistake-number">{number}</span><div><h3>{title}</h3><p>{description}</p></div><span className="mistake-mark" aria-hidden="true">↗</span></article>
            ))}
          </div>
        </div>
      </section>

      <section className="section how-section">
        <div className="page-width">
          <SectionHeading eyebrow="THREE SIMPLE STEPS" title="ใช้งานยังไง" description="เริ่มคุยกับผู้ช่วยเตรียมสมัครงานของคุณได้ในไม่กี่ขั้นตอน" />
          <div className="steps-grid">
            {[ ["01", "กดปุ่มแชท", "เปิดแชท Preppy ที่มุมขวาล่างของหน้าจอ"], ["02", "พิมพ์ “เมนู”", "ดูบริการทั้งหมดและเลือกสิ่งที่อยากทำ"], ["03", "เลือกบริการ", "บอกข้อมูลที่ต้องการ แล้วเริ่มเตรียมตัวได้เลย"] ].map(([number, title, description]) => (
              <article className="step-card" key={number}><span className="step-number">{number}</span><div className="step-connector" /><h3>{title}</h3><p>{description}</p></article>
            ))}
          </div>
          <div className="command-strip"><div><span className="command-spark">✦</span><div><b>มีทางลัดให้ลองด้วยนะ</b><p>พิมพ์คำสั่งเหล่านี้ในแชทเพื่อเริ่มได้ทันที</p></div></div><div className="command-pills"><code>/star</code><span>เขียน bullet แบบ STAR</span><code>/intro</code><span>แนะนำตัว 1 นาที</span><code>/ask</code><span>คำถามที่ควรถามกลับ</span><code>/ats</code><span>เช็กเรซูเม่ให้ผ่าน ATS</span></div></div>
        </div>
      </section>

      <div className="page-width"><ChatHint id="chat-help" keyword="เมนู" /></div>
      <div className="page-width bottom-cta"><p>ก้าวแรกสู่โอกาสใหม่ เริ่มได้ที่แชทนี้เลย</p><a className="button button-primary" href="#chat-help">พร้อมแล้ว เริ่มคุยกัน <span aria-hidden="true">↗</span></a></div>
    </main>
  );
}

function FeatureCard({ to, icon, number, title, description }: { to: "/resume" | "/scan" | "/email" | "/interview" | "/tracker"; icon: string; number: string; title: string; description: string }) {
  return <Link to={to} className="feature-card"><div className="feature-card-top"><span className="feature-icon" aria-hidden="true">{icon}</span><span className="feature-number">{number}</span></div><h3>{title}</h3><p>{description}</p><span className="feature-link">ดูเพิ่มเติม <span aria-hidden="true">↗</span></span></Link>;
}
