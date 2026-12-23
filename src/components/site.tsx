import { useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";

const navItems = [
  ["/", "หน้าแรก"],
  ["/resume", "เขียนเรซูเม่"],
  ["/scan", "สแกนเรซูเม่"],
  ["/email", "ร่างอีเมลสมัคร"],
  ["/interview", "เตรียมสัมภาษณ์"],
  ["/tracker", "จดการสมัคร"],
] as const;

export function metadataFor(title: string, description: string) {
  const fullTitle = `${title} | Preppy`;
  return [
    { title: fullTitle },
    { name: "description", content: description },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const currentPath = useRouterState({ select: (state) => state.location.pathname });
  const [menuOpen, setMenuOpen] = useState(false);

  return <div className="site-shell">
    <a className="skip-link" href="#main-content">ข้ามไปยังเนื้อหา</a>
    <header className="site-header">
      <div className="page-width header-inner">
        <Link to="/" className="brand-wordmark" aria-label="Preppy หน้าแรก"><span className="brand-spark" aria-hidden="true">✦</span>Preppy<span className="brand-period">.</span></Link>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "ปิดเมนู" : "เปิดเมนู"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /><span /></button>
        <nav className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="เมนูหลัก">{navItems.map(([to, label]) => <Link key={to} to={to} onClick={() => setMenuOpen(false)} className={`nav-link${currentPath === to ? " is-active" : ""}`} aria-current={currentPath === to ? "page" : undefined}>{label}</Link>)}</nav>
        <a className="header-cta" href="/#chat-help">คุยกับ Preppy <span aria-hidden="true">↗</span></a>
      </div>
    </header>
    <div id="main-content">{children}</div>
    <footer className="site-footer"><div className="page-width footer-inner"><div><Link to="/" className="footer-brand">Preppy<span>.</span></Link><p>Week 1 Self Learning · Botnoi Trainee 2026</p></div><p className="footer-credit">ทำโดย ศศินา เหล่าสุวรรณพงษ์ (โย)</p></div></footer>
  </div>;
}

export function ChatHint({ keyword, compact = false, id }: { keyword: string; compact?: boolean; id?: string }) {
  const [copied, setCopied] = useState(false);

  async function copyKeyword() {
    try {
      await navigator.clipboard.writeText(keyword);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return <section id={id} className={`chat-hint${compact ? " chat-hint-compact" : ""}`}>
    <div className="chat-hint-mark" aria-hidden="true">✦</div>
    <div className="chat-hint-copy"><span className="eyebrow">READY WHEN YOU ARE</span><p>กดปุ่มแชทมุมขวาล่าง แล้วพิมพ์ <b>“{keyword}”</b></p></div>
    <button className={`copy-button${copied ? " is-copied" : ""}`} type="button" onClick={copyKeyword} aria-label={`คัดลอกคำว่า ${keyword}`}><span aria-hidden="true">{copied ? "✓" : "▢"}</span>{copied ? "คัดลอกแล้ว" : "คัดลอกคำ"}</button>
    <span className="sr-only" aria-live="polite">{copied ? `คัดลอกคำว่า ${keyword} แล้ว` : ""}</span>
  </section>;
}

export function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <header className="page-intro"><span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span><h1>{title.split(/\\n|\n/).map((line, index) => <span key={line}>{index > 0 && <br />}{line}</span>)}</h1><p>{description}</p></header>;
}

export function SectionHeading({ eyebrow, title, description, align = "center" }: { eyebrow: string; title: string; description: string; align?: "center" | "left" }) {
  return <div className={`section-heading${align === "left" ? " section-heading-left" : ""}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2><p>{description}</p></div>;
}