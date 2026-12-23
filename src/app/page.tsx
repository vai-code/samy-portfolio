"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Phone, Code2, Layers3, Sparkles, Menu, X, ExternalLink, GraduationCap, MapPin } from "lucide-react";

const skills = ["Next.js", "React.js", "TypeScript", "Supabase", "GitHub", "Vercel"];
const links = [
  { label: "GitHub", href: "https://github.com/vai-code", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/vairavasamy-r-41933a3a9/", icon: Linkedin },
  { label: "Email", href: "mailto:vairavasamyabi123@gmail.com", icon: Mail },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const role = "AI Developer & Web Developer";

  useEffect(() => {
    let i = 0;
    const timer = window.setInterval(() => {
      i += 1;
      setTyped(role.slice(0, i));
      if (i >= role.length) window.clearInterval(timer);
    }, 65);
    return () => window.clearInterval(timer);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="site-header">
        <a href="#home" className="brand" onClick={closeMenu}><span className="brand-mark">V</span><span>VAIRA<span className="brand-muted">.DEV</span></span></a>
        <button className="mobile-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {[["Home","#home"],["About","#about"],["Skills","#skills"],["Projects","#projects"],["Contact","#contact"]].map(([label,href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let&apos;s talk <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"/> AVAILABLE FOR OPPORTUNITIES</div>
          <p className="hero-kicker">HELLO, I&apos;M</p>
          <h1>Vairavasamy <span>R.</span></h1>
          <div className="role-line"><span>{typed}</span><i /></div>
          <p className="hero-description">I build thoughtful digital experiences and practical web products, blending modern development with a curiosity for artificial intelligence.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button button-ghost" href="#contact">Get in touch <Mail size={16}/></a>
          </div>
          <div className="social-row">{links.map(({label,href,icon:Icon}) => <a key={label} href={href} target={label === "Email" ? undefined : "_blank"} rel="noreferrer" aria-label={label}><Icon size={18}/></a>)}</div>
        </div>

        <div className="hero-art" aria-label="Abstract 3D digital workspace illustration">
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
          <div className="art-glow"/>
          <div className="code-window">
            <div className="window-top"><div className="window-dots"><i/><i/><i/></div><span>creative_space.tsx</span><span className="window-lock">⌘</span></div>
            <div className="code-content">
              <div className="code-line"><span className="line-no">01</span><span className="code-purple">const</span> <span className="code-blue">developer</span> = {"{"}</div>
              <div className="code-line indent"><span className="line-no">02</span><span className="code-cyan">name</span>: <span className="code-green">&quot;Vairavasamy&quot;</span>,</div>
              <div className="code-line indent"><span className="line-no">03</span><span className="code-cyan">focus</span>: <span className="code-green">&quot;AI + Web&quot;</span>,</div>
              <div className="code-line indent"><span className="line-no">04</span><span className="code-cyan">build</span>: <span className="code-purple">true</span>,</div>
              <div className="code-line"><span className="line-no">05</span>{"}"};</div>
              <div className="code-spacer"/>
              <div className="code-line"><span className="line-no">06</span><span className="code-muted">// turning ideas into reality</span></div>
              <div className="code-line"><span className="line-no">07</span><span className="code-blue">createSomethingGreat</span>();<b className="cursor-block"/></div>
            </div>
          </div>
          <div className="float-card float-card-top"><span className="float-icon"><Code2 size={17}/></span><div><strong>Clean code</strong><small>Built with purpose</small></div></div>
          <div className="float-card float-card-bottom"><span className="float-icon violet"><Sparkles size={17}/></span><div><strong>Always learning</strong><small>AI · Web · Innovation</small></div></div>
          <div className="art-base"><div className="base-line"/></div>
          <div className="art-label">DIGITAL WORKSPACE <span>01 / 01</span></div>
        </div>
        <a className="scroll-hint" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      </section>

      <section className="about section-wrap" id="about">
        <div className="section-heading"><span className="section-index">01 / ABOUT</span><h2>Curious mind.<br/><span>Builder&apos;s mindset.</span></h2></div>
        <div className="about-content"><p className="about-lead">I&apos;m a third-year Artificial Intelligence and Data Science student who enjoys turning ideas into useful digital products.</p><p className="body-copy">My interests sit at the intersection of web development and AI. I enjoy learning by building, solving real problems, and improving a product one thoughtful detail at a time.</p><div className="education-card"><div className="education-icon"><GraduationCap size={22}/></div><div><small>EDUCATION</small><strong>B.Tech — Artificial Intelligence &amp; Data Science</strong><span>Jeppiaar Institute of Technology · 3rd Year</span><span>Anna University Affiliated</span></div></div></div>
      </section>

      <section className="skills section-wrap" id="skills">
        <div className="section-heading"><span className="section-index">02 / TOOLKIT</span><h2>Tools I use to<br/><span>bring ideas to life.</span></h2></div>
        <div className="skills-panel"><div className="skills-top"><span>TECHNOLOGIES &amp; TOOLS</span><span className="skills-count">06 CORE SKILLS</span></div><div className="skill-grid">{skills.map((skill,index)=><div className="skill-item" key={skill}><span className="skill-number">0{index+1}</span><strong>{skill}</strong><ArrowUpRight size={16}/></div>)}</div><p className="skills-note"><Sparkles size={15}/> Growing every day through hands-on projects and experimentation.</p></div>
      </section>

      <section className="projects section-wrap" id="projects">
        <div className="section-heading"><span className="section-index">03 / SELECTED WORK</span><h2>Built with curiosity.<br/><span>Made to be useful.</span></h2></div>
        <article className="project-card">
          <div className="project-visual"><div className="project-orb orb-one"/><div className="project-orb orb-two"/><div className="mock-browser"><div className="mock-bar"><i/><i/><i/><span>skanda-paniyaram.vercel.app</span></div><div className="mock-body"><div className="mock-brand">SKANDA <b>✦</b></div><div className="mock-title">Freshly made.<br/><em>Happily served.</em></div><div className="mock-chips"><span>PANIYARAM</span><span>MOMOS</span><span>JUICES</span></div><div className="mock-order">ORDER NOW <ArrowUpRight size={12}/></div></div></div><span className="visual-caption">01 — FOOD &amp; COMMERCE</span></div>
          <div className="project-info"><div className="project-meta"><span>FEATURED PROJECT</span><span>2026</span></div><h3>Skanda<br/>Paniyaram Cafe</h3><p>A QR-based digital ordering experience for a cafe, with customer ordering, pickup flow, and an admin dashboard designed to simplify daily operations.</p><div className="project-tags"><span>Next.js</span><span>Supabase</span><span>Vercel</span><span>TypeScript</span></div><a className="project-link" href="https://skanda-paniyaram.vercel.app" target="_blank" rel="noreferrer">View live project <ArrowUpRight size={17}/></a></div>
        </article>
      </section>

      <section className="contact section-wrap" id="contact">
        <div className="section-index">04 / CONTACT</div><div className="contact-layout"><div><h2>Have an idea?<br/><span>Let&apos;s build it.</span></h2><p className="body-copy">I&apos;m always open to connecting, learning, and exploring meaningful opportunities.</p></div><div className="contact-links"><a href="mailto:vairavasamyabi123@gmail.com"><span className="contact-icon"><Mail size={18}/></span><span><small>EMAIL ME</small><strong>vairavasamyabi123@gmail.com</strong></span><ArrowUpRight size={18}/></a><a href="tel:+916383942794"><span className="contact-icon"><Phone size={18}/></span><span><small>CALL ME</small><strong>+91 63839 42794</strong></span><ArrowUpRight size={18}/></a><a href="https://github.com/vai-code" target="_blank" rel="noreferrer"><span className="contact-icon"><Github size={18}/></span><span><small>GITHUB</small><strong>github.com/vai-code</strong></span><ArrowUpRight size={18}/></a><a href="https://www.linkedin.com/in/vairavasamy-r-41933a3a9/" target="_blank" rel="noreferrer"><span className="contact-icon"><Linkedin size={18}/></span><span><small>LINKEDIN</small><strong>Connect with me</strong></span><ArrowUpRight size={18}/></a></div></div>
      </section>
      <footer className="footer section-wrap"><a href="#home" className="brand"><span className="brand-mark">V</span><span>VAIRA<span className="brand-muted">.DEV</span></span></a><span>Designed &amp; built with curiosity.</span><span>© 2026 VAIRAVASAMY R.</span></footer>
    </main>
  );
}
