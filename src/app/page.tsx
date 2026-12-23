"use client";

import { FormEvent, useEffect, useState } from "react";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Phone, Code2, Layers3,
  Sparkles, Menu, X, ExternalLink, GraduationCap, Download, Award, Briefcase,
  Star, GitFork, Send, MapPin, Globe, Database, Terminal, Monitor
} from "lucide-react";

const skills = [
  { name: "Next.js", group: "Frontend", icon: Globe, level: "Building" },
  { name: "React.js", group: "Frontend", icon: Code2, level: "Building" },
  { name: "TypeScript", group: "Language", icon: Terminal, level: "Learning" },
  { name: "Supabase", group: "Backend & Database", icon: Database, level: "Building" },
  { name: "GitHub", group: "Tools", icon: Github, level: "Using" },
  { name: "Vercel", group: "Deployment", icon: Monitor, level: "Using" },
];
const links = [
  { label: "GitHub", href: "https://github.com/vai-code", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/vairavasamy-r-41933a3a9/", icon: Linkedin },
  { label: "Email", href: "mailto:vairavasamyabi123@gmail.com", icon: Mail },
];
type Repo = { id: number; name: string; description: string | null; html_url: string; stargazers_count: number; forks_count: number; language: string | null };

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [repos, setRepos] = useState<Repo[]>([]);
  const [githubLoading, setGithubLoading] = useState(true);
  const [githubError, setGithubError] = useState(false);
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

  useEffect(() => {
    fetch("https://api.github.com/users/vai-code/repos?sort=updated&per_page=6")
      .then((response) => {
        if (!response.ok) throw new Error("GitHub request failed");
        return response.json();
      })
      .then((data: Repo[]) => setRepos(data.filter((repo) => repo.name !== "samy-portfolio").slice(0, 4)))
      .catch(() => setGithubError(true))
      .finally(() => setGithubLoading(false));
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const handleContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const message = String(form.get("message") || "");
    const subject = encodeURIComponent("Portfolio enquiry from " + name);
    const body = encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\n" + message);
    window.location.href = "mailto:vairavasamyabi123@gmail.com?subject=" + subject + "&body=" + body;
  };

  return (
    <main>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="depth-scene" aria-hidden="true">
        <div className="depth-grid" />
        <div className="depth-cube depth-cube-one"><i/><i/><i/><i/><i/><i/></div>
        <div className="depth-cube depth-cube-two"><i/><i/><i/><i/><i/><i/></div>
        <div className="depth-orb depth-orb-one" />
        <div className="depth-orb depth-orb-two" />
        <div className="depth-ring depth-ring-one" />
        <div className="depth-ring depth-ring-two" />
      </div>
      <header className="site-header">
        <a href="#home" className="brand" onClick={closeMenu}><span className="brand-mark">V</span><span>VAIRAVASAMY</span></a>
        <button className="mobile-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {[["Home","#home"],["About","#about"],["Skills","#skills"],["Projects","#projects"],["GitHub","#github"],["Education","#education"],["Contact","#contact"]].map(([label,href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let&apos;s talk <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"/> OPEN TO LEARNING & OPPORTUNITIES</div>
          <p className="hero-kicker">HELLO, I&apos;M</p>
          <h1>Vairavasamy <span>R.</span></h1>
          <div className="role-line"><span>{typed}</span><i /></div>
          <p className="hero-description">I am an Artificial Intelligence and Data Science student interested in building useful web products and exploring practical AI applications. I enjoy learning by creating, testing, and improving real-world ideas.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button button-ghost" href="#contact">Get in touch <Mail size={16}/></a>
          </div>
          <div className="social-row">{links.map(({label,href,icon:Icon}) => <a key={label} href={href} target={label === "Email" ? undefined : "_blank"} rel="noreferrer" aria-label={label}><Icon size={18}/></a>)}</div>
        </div>

        <div className="hero-art" aria-label="Portrait of Vairavasamy">
          <div className="portrait-halo"/><div className="portrait-orbit portrait-orbit-one"/><div className="portrait-orbit portrait-orbit-two"/>
          <div className="portrait-frame"><img src="/4C40BA6B-A630-4A6D-A399-59C32F4B7820.png" alt="Vairavasamy portrait" /></div>
          <div className="portrait-tag"><span className="status-dot"/><div><strong>Dream · Code · Build</strong><small>AI &amp; Web Development</small></div></div>
          <div className="portrait-caption">VAIRAVASAMY R. <span>AI &amp; WEB DEVELOPER</span></div>
        </div>
        <a className="scroll-hint" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      </section>

      <section className="about section-wrap" id="about">
        <div className="section-heading"><span className="section-index">01 / ABOUT ME</span><h2>Curious mind.<br/><span>Builder&apos;s mindset.</span></h2></div>
        <div className="about-content">
          <p className="about-lead">Hello! I&apos;m Vairavasamy, a third-year B.Tech Artificial Intelligence and Data Science student at Jeppiaar Institute of Technology.</p>
          <p className="body-copy">I am interested in web development, modern technology, and practical AI. I like turning ideas into useful digital experiences, learning new tools through hands-on work, and improving projects step by step. My current focus is strengthening my development skills and building projects that solve everyday problems.</p>
          <div className="about-pills"><span><Code2 size={14}/> Learn by building</span><span><Sparkles size={14}/> Curious about AI</span><span><Layers3 size={14}/> Product-focused</span></div>
        </div>
      </section>

      <section className="skills section-wrap" id="skills">
        <div className="section-heading"><span className="section-index">02 / TECHNICAL SKILLS</span><h2>Tools I use to<br/><span>bring ideas to life.</span></h2><p className="body-copy">A growing toolkit built through coursework, practice, and personal projects.</p></div>
        <div className="skills-panel">
          <div className="skills-top"><span>TECHNOLOGIES &amp; TOOLS</span><span className="skills-count">06 SKILLS</span></div>
          <div className="skill-cards">{skills.map((skill,index)=>{const Icon=skill.icon;return <div className="skill-card" key={skill.name}><div className="skill-card-top"><span className="skill-icon"><Icon size={19}/></span><span className="skill-number">0{index+1}</span></div><strong>{skill.name}</strong><small>{skill.group}</small><div className="skill-meter"><i style={{width:skill.level==="Learning"?"38%":skill.level==="Using"?"58%":"68%"}}/></div><em>{skill.level}</em></div>})}</div>
          <p className="skills-note"><Sparkles size={15}/> Skill indicators represent current learning focus, not formal test scores.</p>
        </div>
      </section>

      <section className="projects section-wrap" id="projects">
        <div className="section-heading"><span className="section-index">03 / PROJECTS</span><h2>Built with curiosity.<br/><span>Made to be useful.</span></h2></div>
        <article className="project-card">
          <div className="project-visual"><div className="project-orb orb-one"/><div className="project-orb orb-two"/><div className="mock-browser"><div className="mock-bar"><i/><i/><i/><span>skanda-paniyaram.vercel.app</span></div><div className="mock-body"><div className="mock-brand">SKANDA <b>✦</b></div><div className="mock-title">Freshly made.<br/><em>Happily served.</em></div><div className="mock-chips"><span>PANIYARAM</span><span>MOMOS</span><span>JUICES</span></div><div className="mock-order">ORDER NOW <ArrowUpRight size={12}/></div></div></div><span className="visual-caption">01 — FOOD &amp; COMMERCE</span></div>
          <div className="project-info"><div className="project-meta"><span>FEATURED PROJECT</span><span>2026</span></div><h3>Skanda<br/>Paniyaram Cafe</h3><p>A QR-based digital ordering website for a cafe, featuring customer ordering, pickup flow, order tracking, and an admin dashboard to support daily shop operations.</p><div className="project-tags"><span>Next.js</span><span>Supabase</span><span>Vercel</span><span>TypeScript</span></div><a className="project-link" href="https://skanda-paniyaram.vercel.app" target="_blank" rel="noreferrer">View live project <ArrowUpRight size={17}/></a></div>
        </article>
        <CafeWalkthrough />
      </section>

      <section className="github-section section-wrap" id="github">
        <div className="section-heading"><span className="section-index">04 / GITHUB</span><h2>Code, commits<br/><span>&amp; continuous learning.</span></h2><p className="body-copy">Recent public repositories from my GitHub profile.</p></div>
        <div className="github-content">
          <a className="github-profile-card" href="https://github.com/vai-code" target="_blank" rel="noreferrer"><span className="github-avatar">V</span><span><strong>vai-code</strong><small>View GitHub profile</small></span><ArrowUpRight size={19}/></a>
          {githubLoading && <p className="github-state">Loading public repositories…</p>}
          {githubError && <p className="github-state">GitHub repositories could not load right now. Visit my profile to see the latest work.</p>}
          {!githubLoading && !githubError && repos.length===0 && <p className="github-state">No public repositories to display yet. More projects coming soon.</p>}
          <div className="repo-grid">{repos.map(repo=><a className="repo-card" href={repo.html_url} key={repo.id} target="_blank" rel="noreferrer"><div className="repo-title"><Github size={16}/><strong>{repo.name}</strong><ExternalLink size={14}/></div><p>{repo.description || "A public project from my GitHub profile."}</p><div className="repo-meta">{repo.language && <span><i/> {repo.language}</span>}<span><Star size={13}/> {repo.stargazers_count}</span><span><GitFork size={13}/> {repo.forks_count}</span></div></a>)}</div>
          <a className="text-link" href="https://github.com/vai-code?tab=repositories" target="_blank" rel="noreferrer">Explore all repositories <ArrowUpRight size={16}/></a>
        </div>
      </section>

      <section className="education section-wrap" id="education">
        <div className="section-heading"><span className="section-index">05 / EDUCATION & EXPERIENCE</span><h2>Learning today.<br/><span>Building for tomorrow.</span></h2></div>
        <div className="timeline">
          <article className="timeline-item"><span className="timeline-icon"><GraduationCap size={20}/></span><div><small>EDUCATION · CURRENT</small><h3>B.Tech — Artificial Intelligence &amp; Data Science</h3><p>Jeppiaar Institute of Technology</p><span className="timeline-note">3rd Year</span></div></article>
          <article className="timeline-item"><span className="timeline-icon"><Briefcase size={20}/></span><div><small>PROJECT EXPERIENCE</small><h3>Independent Project Builder</h3><p>Learning through the design and development of personal web projects, including the Skanda Paniyaram Cafe ordering platform.</p></div></article>
        </div>
      </section>

      <section className="achievements section-wrap" id="achievements">
        <div className="section-heading"><span className="section-index">06 / CERTIFICATIONS & ACHIEVEMENTS</span><h2>Progress worth<br/><span>documenting.</span></h2></div>
        <div className="achievement-panel"><span className="achievement-icon"><Award size={24}/></span><div><h3>Certifications &amp; achievements</h3><p>Verified certificates and achievements will be added here as they are shared. I keep this section accurate rather than listing unverified credentials.</p></div></div>
      </section>

      <section className="resume-section section-wrap" id="resume">
        <div className="resume-card"><div><span className="section-index">07 / RESUME</span><h2>Want the details?<br/><span>Let&apos;s share my resume.</span></h2><p>A downloadable resume PDF can be added here once the latest file is ready.</p></div><span className="resume-placeholder"><Download size={20}/> Resume PDF coming soon</span></div>
      </section>

      <section className="contact section-wrap" id="contact">
        <div className="section-index">08 / CONTACT</div>
        <div className="contact-layout">
          <div><h2>Have an idea?<br/><span>Let&apos;s build it.</span></h2><p className="body-copy">I&apos;m open to connecting, learning, and exploring meaningful opportunities. Send me a message.</p>
            <div className="contact-links">
              <a href="mailto:vairavasamyabi123@gmail.com"><span className="contact-icon"><Mail size={18}/></span><span><small>EMAIL ME</small><strong>vairavasamyabi123@gmail.com</strong></span><ArrowUpRight size={18}/></a>
              <a href="tel:+916383942794"><span className="contact-icon"><Phone size={18}/></span><span><small>CALL ME</small><strong>+91 63839 42794</strong></span><ArrowUpRight size={18}/></a>
              <a href="https://github.com/vai-code" target="_blank" rel="noreferrer"><span className="contact-icon"><Github size={18}/></span><span><small>GITHUB</small><strong>github.com/vai-code</strong></span><ArrowUpRight size={18}/></a>
              <a href="https://www.linkedin.com/in/vairavasamy-r-41933a3a9/" target="_blank" rel="noreferrer"><span className="contact-icon"><Linkedin size={18}/></span><span><small>LINKEDIN</small><strong>Connect with me</strong></span><ArrowUpRight size={18}/></a>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleContact}><label>Your name<input name="name" required placeholder="Enter your name"/></label><label>Your email<input name="email" type="email" required placeholder="you@example.com"/></label><label>Your message<textarea name="message" required rows={5} placeholder="Tell me about your idea…"/></label><button className="button button-primary" type="submit">Send message <Send size={16}/></button><small>Opens your email app with the message ready to send.</small></form>
        </div>
      </section>
      <footer className="footer section-wrap"><a href="#home" className="brand"><span className="brand-mark">V</span><span>VAIRAVASAMY</span></a><span>Designed &amp; built with curiosity.</span><span>© 2026 VAIRAVASAMY R.</span></footer>
    </main>
  );
}
function CafeWalkthrough() {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const scenes = [
    { label: "WELCOME", title: "Freshly made. Happily served.", note: "The customer lands on the cafe website." },
    { label: "BROWSE MENU", title: "Menu opens automatically", note: "Categories and food items are explored." },
    { label: "ADD TO CART", title: "Choose a favourite", note: "An item is added to the cart in this demo." },
    { label: "CHECKOUT", title: "Review the order", note: "The order summary and pickup option appear." },
    { label: "PAYMENT", title: "Choose UPI payment", note: "A sample payment screen is shown — no money is collected." },
    { label: "ORDER PLACED", title: "Your order is confirmed!", note: "The demo journey ends with a confirmation." },
  ];
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setStep((current) => (current + 1) % scenes.length), 3300);
    return () => window.clearInterval(timer);
  }, [paused]);
  const scene = scenes[step];
  return (
    <div className="live-project auto-tour">
      <div className="live-project-heading">
        <div><span className="section-index">AUTOMATED PROJECT WALKTHROUGH</span><h3>Watch the ordering journey</h3><p>No need to click or use the preview. It automatically scrolls through the cafe experience, from opening the menu to the payment and order confirmation screens.</p></div>
        <span className="tour-live"><i/> AUTO PLAY</span>
      </div>
      <div className="tour-stage">
        <div className="tour-device">
          <div className="tour-device-top"><span>9:41</span><span>● ● ●</span></div>
          <div className="tour-site">
            <div className="tour-nav"><b>SKANDA <em>✦</em></b><span>☰</span></div>
            <div className="tour-scroll" key={step}>
              {step === 0 && <div className="tour-hero"><small>WELCOME TO SKANDA</small><h4>Freshly made.<br/><i>Happily served.</i></h4><p>Delicious bites, made fresh for you.</p><span className="tour-action">EXPLORE MENU　↗</span><div className="tour-food-art">✦　🥘　✦</div></div>}
              {step === 1 && <div className="tour-menu"><small>OUR MENU</small><h4>Find your favourite</h4><div className="tour-categories"><b>All</b><span>Paniyaram</span><span>Momos</span><span>Snacks</span><span>Juices</span></div><div className="tour-menu-item"><span>🥘</span><div><b>Freshly made bites</b><small>Made fresh when you order</small></div><strong>＋</strong></div><div className="tour-menu-item"><span>🥟</span><div><b>Steamed favourites</b><small>Hot and delicious</small></div><strong>＋</strong></div><div className="tour-menu-item"><span>🥤</span><div><b>Refreshing drinks</b><small>Chilled and fresh</small></div><strong>＋</strong></div></div>}
              {step === 2 && <div className="tour-menu"><small>YOUR SELECTION</small><h4>Added to your cart</h4><div className="tour-cart-item"><span>🥘</span><div><b>Freshly made bites</b><small>Quantity　−　1　＋</small></div><strong>✓</strong></div><div className="tour-total"><span>Cart updated</span><b>1 item</b></div><span className="tour-action">VIEW CART　↗</span></div>}
              {step === 3 && <div className="tour-menu"><small>ORDER SUMMARY</small><h4>Almost there!</h4><div className="tour-summary"><span>Selected item</span><b>1 item</b><span>Order type</span><b>Shop pickup</b><span>Customer details</span><b>Added at checkout</b></div><span className="tour-action">CONTINUE TO PAYMENT　↗</span></div>}
              {step === 4 && <div className="tour-menu"><small>SECURE CHECKOUT</small><h4>Payment method</h4><div className="tour-pay-option"><b>▦　UPI</b><span>Pay using a UPI app</span></div><div className="tour-pay-option"><b>◉　Cash</b><span>Pay at the shop</span></div><div className="tour-demo-note">DEMO SCREEN · NO REAL PAYMENT</div></div>}
              {step === 5 && <div className="tour-success"><div>✓</div><small>ORDER CONFIRMED</small><h4>Thank you!</h4><p>Your cafe ordering journey is complete.</p><span>Pickup order · Demo only</span></div>}
            </div>
          </div>
        </div>
        <div className="tour-caption">
          <span className="tour-step">0{step + 1} / 06</span><span className="tour-progress"><i style={{width: ((step + 1) / scenes.length * 100) + "%"}}/></span>
          <small>{scene.label}</small><h4>{scene.title}</h4><p>{scene.note}</p>
          <div className="tour-controls"><button type="button" onClick={() => setPaused(!paused)}>{paused ? "▶ Resume" : "Ⅱ Pause"}</button><button type="button" onClick={() => {setStep((step + 1) % scenes.length);setPaused(true);}}>Next scene →</button></div>
          <a className="project-link" href="https://skanda-paniyaram.vercel.app" target="_blank" rel="noreferrer">Visit the real live website <ArrowUpRight size={17}/></a>
        </div>
      </div>
      <p className="live-project-note">This is an automated visual demo of the customer journey. It does not place a real order or initiate a real payment.</p>
    </div>
  );
}

