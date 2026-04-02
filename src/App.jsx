import { useEffect, useRef, useState } from "react";
import "./App.css";

const PHONE_E164 = "917479572862";
const WHATSAPP_URL = `https://wa.me/${PHONE_E164}`;
const SITE_URL = "https://cumpasdost.com";
const CONTACT_EMAIL = "info@cumpasdost.com";
const MAILTO_HREF = `mailto:${CONTACT_EMAIL}`;
const BRAND_AVATAR_SRC = "/brand-avatar.png";

const EXPERTISE = [
  {
    title: "Virtual try-on APIs",
    desc: "2D & 3D try-on APIs for jewellery and clothing — integrate into your site or app.",
  },
  { title: "Custom development", desc: "WordPress + code-based sites for your goals." },
  { title: "UI / UX design", desc: "Modern layouts, hierarchy, brand alignment." },
  { title: "Advanced animations", desc: "Scroll, hover, micro-interactions." },
  { title: "Themes & customization", desc: "Premium themes + deep customization." },
  { title: "SEO", desc: "On-page + technical optimization." },
  { title: "Social & performance", desc: "SMO, speed, mobile-first responsive." },
];

const PROJECTS = [
  {
    id: "01",
    name: "IIDI Website",
    active: false,
    lines: ["Full website development", "SEO for Google visibility", "Clean UI + typography"],
  },
  {
    id: "02",
    name: "Gelem by Garima",
    active: true,
    lines: ["Modern design-led dev", "SMO: Instagram + Facebook", "Luxury typography + styling"],
  },
  {
    id: "03",
    name: "Hairlyf",
    active: true,
    lines: ["Virtual try-on feature", "Advanced UI animations", "SEO + SMO"],
  },
  {
    id: "04",
    name: "Pixel & Pop",
    active: false,
    lines: ["Branding-focused UI/UX", "Trendy type, palettes, interactions"],
  },
  {
    id: "05",
    name: "1ClickBuilder.com",
    active: false,
    lines: ["1000+ coding-based themes", "Scalable design systems", "Performance layouts"],
  },
  {
    id: "06",
    name: "Digispace Innovation",
    active: false,
    note: "Collaboration — multiple client projects, varied niches.",
  },
  {
    id: "07",
    name: "Additional websites",
    active: false,
    lines: ["Business + portfolio sites", "E-commerce solutions"],
  },
  {
    id: "08",
    name: "RootCode AI",
    url: "https://www.rootcodeai.com/",
    active: false,
    tagline: "Become a Job & Internship Ready Developer with industry-focused mentorship",
    description:
      "RootCode AI helps students build complete web, AI-integration, backend, and frontend skills through small batches, real projects, and guided career preparation.",
    lines: [
      "AI brand web experience — product storytelling & clarity",
      "Modern UI aligned with an AI-first positioning",
      "Performance-focused layout and polished interactions",
    ],
  },
];

const APPROACH = [
  ["Modern themes", "Clean, premium, industry-standard layouts."],
  ["Smooth animations", "Scroll, transitions, hover polish."],
  ["Professional fonts", "Typography for brand identity."],
  ["UX focus", "Navigation + engagement."],
  ["Mobile first", "Responsive everywhere."],
  ["Fast performance", "Optimized load times."],
  ["Conversion design", "Leads + sales."],
];

const TRUST = [
  "Professional communication & timely delivery",
  "Quality over quantity",
  "Long-term support & maintenance",
  "Transparent process",
  "Client satisfaction first",
];

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { rootMargin: "0px 0px -32px 0px", threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return [ref, visible];
}

function Section({ id, eyebrow, title, subtitle, children }) {
  const [r, vis] = useReveal();
  return (
    <section id={id} className={`section ${vis ? "is-visible" : ""}`} ref={r}>
      <div className="container">
        <header className="section-head">
          {eyebrow ? <p className="section-eyebrow">{eyebrow}</p> : null}
          <h2>{title}</h2>
          {subtitle ? <p className="section-sub">{subtitle}</p> : null}
        </header>
        {children}
      </div>
    </section>
  );
}

function RevealSection({ id, className, children }) {
  const [ref, vis] = useReveal();
  return (
    <section id={id} ref={ref} className={`section ${className} ${vis ? "is-visible" : ""}`}>
      {children}
    </section>
  );
}

/** 3D-style mark: CSS perspective + bevel + shine (photo stays 2D; reads as dimensional badge) */
function BrandAvatar3D({ size = "sm", withFloat = false, className = "" }) {
  const sizeClass =
    size === "xs"
      ? "logo-3d--xs"
      : size === "sm"
        ? "logo-3d--sm"
        : size === "hero"
          ? "logo-3d--hero"
          : "logo-3d--sm";
  return (
    <div
      className={`logo-3d ${sizeClass} ${withFloat ? "logo-3d--float" : ""} ${className}`.trim()}
    >
      <div className="logo-3d__plate">
        <div className="logo-3d__inner">
          <img
            className="logo-3d__img"
            src={BRAND_AVATAR_SRC}
            alt=""
            width={256}
            height={256}
            decoding="async"
          />
          <span className="logo-3d__shine" aria-hidden="true" />
          <span className="logo-3d__rim" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

function WhatsAppIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="20"
      height="20"
      aria-hidden="true"
      fill="currentColor"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const header = document.querySelector(".site-header");
    const onScroll = () => {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 32);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="app">
      <div className="page-bg" aria-hidden="true">
        <div className="page-bg__aurora" />
        <div className="page-bg__blob page-bg__blob--a" />
        <div className="page-bg__blob page-bg__blob--b" />
        <div className="page-bg__blob page-bg__blob--c" />
        <div className="page-bg__mesh" />
        <div className="page-bg__particles" />
      </div>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <div className="header-inner">
          <a className="logo" href="#" aria-label="Prince Kumar — home">
            <BrandAvatar3D size="sm" />
            <span className="logo-text">Prince Kumar</span>
          </a>
          <nav className="nav" aria-label="Primary">
            <a href="#expertise">Expertise</a>
            <a href="#try-on">Try-on APIs</a>
            <a href="#projects">Projects</a>
            <a href="#approach">Approach</a>
            <a href="#contact" className="nav-cta">
              Contact
            </a>
          </nav>
          <button
            type="button"
            className={`nav-toggle ${menuOpen ? "is-open" : ""}`}
            aria-expanded={menuOpen}
            aria-controls="nav-panel"
            aria-label="Menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
        <div
          id="nav-panel"
          className={`nav-panel ${menuOpen ? "is-open" : ""}`}
          hidden={!menuOpen}
        >
          <a href="#expertise" onClick={() => setMenuOpen(false)}>
            Expertise
          </a>
          <a href="#try-on" onClick={() => setMenuOpen(false)}>
            Try-on APIs
          </a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>
            Projects
          </a>
          <a href="#approach" onClick={() => setMenuOpen(false)}>
            Approach
          </a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>
        </div>
      </header>

      <main id="main">
        <section className="hero">
          <div className="hero-inner">
            <div className="hero-brand">
              <BrandAvatar3D size="hero" withFloat />
            </div>
            <p className="hero-kicker">
              <span className="hero-kicker-name">Prince Kumar</span>
              <span className="hero-kicker-role">
                <a href={SITE_URL} target="_blank" rel="noopener noreferrer">
                  Co-founder · Cumpas Dost · cumpasdost.com
                </a>
              </span>
              <span className="hero-kicker-tagline">
                Sharp web · Growth strategy · Launches that stick
              </span>
            </p>
            <h1 className="hero-title">High-performing digital experiences</h1>
            <p className="hero-lead">
              I help businesses build a strong online presence with modern design, smooth motion, and
              conversion-focused strategy. I don’t just ship pages; I build{" "}
              <strong>experiences</strong> that earn trust, engagement, and sales.
            </p>
            <div className="hero-actions">
              <a href="#contact" className="btn btn-primary">
                Get in touch
              </a>
              <a href="#projects" className="btn btn-ghost">
                View projects
              </a>
            </div>
            <ul className="hero-contact">
              <li>
                <a href="tel:+917479572862">7479572862</a>
              </li>
              <li>
                <a href={SITE_URL} target="_blank" rel="noopener noreferrer">
                  cumpasdost.com
                </a>
              </li>
              <li>
                <a href={MAILTO_HREF}>{CONTACT_EMAIL}</a>
              </li>
              <li>
                <a href={WHATSAPP_URL} className="hero-wa" target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="wa-icon" />
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </section>

        <Section
          id="expertise"
          eyebrow="What I do"
          title="Expertise"
          subtitle="Skills and services I bring to every engagement."
        >
          <ul className="expertise-grid">
            {EXPERTISE.map((item) => (
              <li key={item.title} className="expertise-card">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section
          id="try-on"
          eyebrow="Product APIs"
          title="Virtual try-on for jewellery & clothing"
          subtitle="We provide integration-ready APIs so your customers can try products before they buy — built for fashion and fine jewellery brands."
        >
          <p className="tryon-lead">
            Choose the experience that fits your catalogue: lightweight <strong>2D</strong> overlays for
            quick rollouts, or richer <strong>3D</strong> try-on when you need depth, rotation, and a more
            realistic fit story. Both are available as APIs your developers can wire into web or mobile
            apps.
          </p>
          <div className="tryon-grid">
            <article className="tryon-card">
              <span className="tryon-badge">2D try-on</span>
              <h3>Image-based try-on</h3>
              <p>
                Map rings, earrings, necklaces, and apparel onto photos or live camera feeds with
                minimal overhead — ideal for broad device support and fast load times.
              </p>
              <ul className="tryon-tags">
                <li>Jewellery</li>
                <li>Clothing &amp; fashion</li>
              </ul>
            </article>
            <article className="tryon-card tryon-card--3d">
              <span className="tryon-badge tryon-badge--3d">3D try-on</span>
              <h3>Spatial &amp; 3D experiences</h3>
              <p>
                Use 3D assets for depth-aware placement and a more premium feel — strong for luxury
                jewellery and statement fashion pieces where perception matters.
              </p>
              <ul className="tryon-tags">
                <li>Jewellery</li>
                <li>Clothing &amp; fashion</li>
              </ul>
            </article>
          </div>
          <p className="tryon-footnote">
            <strong>API delivery:</strong> documented endpoints, authentication, and support for custom
            workflows — talk to us about your stack and we’ll recommend 2D, 3D, or a hybrid.
          </p>
        </Section>

        <Section
          id="projects"
          eyebrow="Portfolio"
          title="Completed & ongoing projects"
          subtitle="Selected work and collaborations."
        >
          <ol className="project-list">
            {PROJECTS.map((p) => (
              <li
                key={p.id}
                className={`project-item ${p.active ? "active" : ""} ${p.tagline ? "project-item--rich" : ""}`}
              >
                <span className="project-num">{p.id}</span>
                <div className="project-body">
                  <h3>
                    {p.url ? (
                      <a
                        href={p.url}
                        className="project-title-link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {p.name}
                      </a>
                    ) : (
                      p.name
                    )}
                    {p.active ? <span className="badge">In progress</span> : null}
                  </h3>
                  {p.tagline ? <p className="project-tagline">{p.tagline}</p> : null}
                  {p.description ? <p className="project-description">{p.description}</p> : null}
                  {p.lines ? (
                    <ul className="project-bullets">
                      {p.lines.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  ) : null}
                  {p.note ? <p className="project-note">{p.note}</p> : null}
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <RevealSection id="approach" className="approach">
          <div className="container approach-split">
            <div>
              <header className="section-head section-head--left">
                <p className="section-eyebrow">How I work</p>
                <h2>Design approach</h2>
                <p className="section-sub">Principles behind every delivery.</p>
              </header>
              <ul className="approach-list">
                {APPROACH.map(([k, v]) => (
                  <li key={k}>
                    <span className="approach-key">{k}</span> — {v}
                  </li>
                ))}
              </ul>
            </div>
            <aside className="aside-stack">
              <div className="aside-card">
                <p className="aside-label">Upcoming</p>
                <h4>Kalki Cloth Brand</h4>
                <p>Full brand website — fashion-focused UI, premium theme, modern motion.</p>
              </div>
              <div className="aside-card">
                <p className="aside-label">Current role</p>
                <h4>Co-Founder — Cumpas Dost Pvt. Ltd.</h4>
                <ul>
                  <li>Development & digital strategy</li>
                  <li>Managing projects & teams</li>
                  <li>Helping brands grow online</li>
                </ul>
              </div>
            </aside>
          </div>
        </RevealSection>

        <Section id="trust" eyebrow="Working together" title="Why clients trust me">
          <ul className="trust-grid">
            {TRUST.map((t) => (
              <li key={t} className="trust-card">
                {t}
              </li>
            ))}
          </ul>
        </Section>

        <RevealSection id="contact" className="contact">
          <div className="container contact-inner">
            <p className="section-eyebrow">Contact</p>
            <h2>Let’s work together</h2>
            <p className="contact-copy">
              Looking for a modern, polished site that converts? I can build from scratch or improve
              what you already have — with clear communication and on-time delivery.
            </p>
            <div className="contact-actions">
              <a href={MAILTO_HREF} className="btn btn-primary">
                Email me
              </a>
              <a
                href={SITE_URL}
                className="btn btn-ghost"
                target="_blank"
                rel="noopener noreferrer"
              >
                cumpasdost.com
              </a>
              <a href="tel:+917479572862" className="btn btn-ghost">
                7479572862
              </a>
              <a
                href={WHATSAPP_URL}
                className="btn btn-whatsapp"
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="btn-wa-icon" />
                WhatsApp
              </a>
            </div>
          </div>
        </RevealSection>
      </main>

      <a
        href={WHATSAPP_URL}
        className="whatsapp-fab"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp — 7479572862"
      >
        <WhatsAppIcon className="whatsapp-fab-icon" />
        <span className="whatsapp-fab-text">7479572862</span>
      </a>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand-row">
            <BrandAvatar3D size="xs" />
            <div className="footer-brand-text">
              <p className="footer-name">Prince Kumar</p>
              <p className="footer-meta">Web Developer & Digital Growth Specialist</p>
            </div>
          </div>
          <p className="footer-links">
            <a href={SITE_URL} target="_blank" rel="noopener noreferrer">
              cumpasdost.com
            </a>
            <span className="footer-sep" aria-hidden="true">
              ·
            </span>
            <a href={MAILTO_HREF}>{CONTACT_EMAIL}</a>
          </p>
          <p className="footer-wa">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="footer-wa-link">
              <WhatsAppIcon className="wa-icon" />
              <span>7479572862</span>
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
