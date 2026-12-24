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
        <div className="cyber-city" />
        <div className="cyber-scanlines" />
        <div className="depth-grid" />
        <div className="depth-cube depth-cube-one"><i/><i/><i/><i/><i/><i/></div>
        <div className="depth-cube depth-cube-two"><i/><i/><i/><i/><i/><i/></div>
        <div className="depth-orb depth-orb-one" />
        <div className="depth-orb depth-orb-two" />
        <div className="depth-ring depth-ring-one" />
        <div className="depth-ring depth-ring-two" />
        <div className="depth-globe"><i/><i/><i/><i/></div>
        <div className="depth-prism"><i/><i/><i/></div>
        <div className="depth-light-streak depth-light-streak-one"/>
        <div className="depth-light-streak depth-light-streak-two"/>
        <div className="service-backdrop service-backdrop-web"><Code2 size={22}/><span>WEB DEVELOPMENT</span><small>01</small></div>
        <div className="service-backdrop service-backdrop-ai"><Sparkles size={22}/><span>AI SOLUTIONS</span><small>02</small></div>
        <div className="service-backdrop service-backdrop-app"><Monitor size={22}/><span>APP DEVELOPMENT</span><small>03</small></div>
        <div className="service-backdrop service-backdrop-ux"><Layers3 size={22}/><span>UI / UX DESIGN</span><small>04</small></div>
        <div className="service-backdrop service-backdrop-digital"><Globe size={22}/><span>DIGITAL SOLUTIONS</span><small>05</small></div>
      </div>
      <header className="site-header">
        <a href="#home" className="brand" onClick={closeMenu}><span className="brand-mark">M</span><span>MYQORA</span></a>
        <button className="mobile-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {[["Home","#home"],["About Me","#about"],["About MYQORA","#about-myqora"],["Services","#services"],["Our Process","#process"],["Skills","#skills"],["Projects","#projects"],["GitHub","#github"],["Education","#education"],["Contact","#contact"]].map(([label,href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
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

      <section className="about-myqora section-wrap" id="about-myqora">
        <div className="section-heading">
          <span className="section-index">02 / ABOUT MYQORA</span>
          <h2>Technology with<br/><span>purpose &amp; clarity.</span></h2>
        </div>
        <div className="myqora-about-content">
          <p className="myqora-about-lead">MYQORA is an emerging digital brand focused on turning thoughtful ideas into useful digital experiences.</p>
          <p className="body-copy">We explore the space where design, web technology, software, and artificial intelligence meet. Our goal is to keep digital experiences clear, practical, and centred around the people who use them.</p>
          <div className="myqora-pillars">
            <article><span>OUR VISION</span><h3>Make digital feel meaningful.</h3><p>To create simple, thoughtful digital experiences that help ideas move forward.</p></article>
            <article><span>OUR MISSION</span><h3>Turn ideas into useful solutions.</h3><p>To explore modern technology and shape it into accessible, purposeful products.</p></article>
            <article><span>OUR APPROACH</span><h3>Clarity at every step.</h3><p>Listen carefully, design with intention, build practically, and keep improving.</p></article>
          </div>
        </div>
      </section>

      <section className="services section-wrap" id="services">
        <div className="section-heading">
          <span className="section-index">02 / WHAT WE DO</span>
          <h2>Digital ideas.<br/><span>Real-world solutions.</span></h2>
          <p className="body-copy">MYQORA brings thoughtful design and modern technology together to help turn ideas into useful digital experiences.</p>
        </div>
        <div className="services-grid">
          <article className="service-card"><span className="service-icon"><Code2 size={22}/></span><span className="service-number">01</span><h3>Web Development</h3><p>Responsive, modern websites designed to introduce your brand, showcase your work, and connect with customers.</p><span className="service-tag">WEB EXPERIENCES</span></article>
          <article className="service-card"><span className="service-icon"><Sparkles size={22}/></span><span className="service-number">02</span><h3>AI Solutions</h3><p>Practical AI-powered experiences that help simplify tasks, support customers, and explore new possibilities.</p><span className="service-tag">SMARTER WORKFLOWS</span></article>
          <article className="service-card"><span className="service-icon"><Monitor size={22}/></span><span className="service-number">03</span><h3>App Development</h3><p>Useful application concepts and digital tools shaped around clear goals and simple user journeys.</p><span className="service-tag">DIGITAL PRODUCTS</span></article>
          <article className="service-card"><span className="service-icon"><Layers3 size={22}/></span><span className="service-number">04</span><h3>UI/UX Design</h3><p>Clean interfaces and considered user experiences that make digital products easier and more enjoyable to use.</p><span className="service-tag">DESIGN & EXPERIENCE</span></article>
          <article className="service-card"><span className="service-icon"><Globe size={22}/></span><span className="service-number">05</span><h3>Digital Solutions</h3><p>Connected website and software ideas that help businesses present themselves and serve people online.</p><span className="service-tag">IDEAS INTO ACTION</span></article>
        </div>
      </section>

      <section className="process section-wrap" id="process">
        <div className="process-visual" aria-hidden="true">
          <div className="process-orbit process-orbit-one" />
          <div className="process-orbit process-orbit-two" />
          <div className="process-float process-float-web"><Code2 size={25}/><span>WEB</span></div>
          <div className="process-float process-float-ai"><Sparkles size={25}/><span>AI</span></div>
          <div className="process-float process-float-design"><Layers3 size={25}/><span>DESIGN</span></div>
          <div className="process-core"><Monitor size={34}/><span>MYQORA</span></div>
        </div>
        <div className="section-heading">
          <span className="section-index">OUR PROCESS</span>
          <h2>From first idea<br/><span>to launch day.</span></h2>
          <p className="body-copy">A clear, collaborative journey that keeps every project focused on its goals.</p>
        </div>
        <div className="process-steps">
          <article className="process-step"><span className="process-step-number">01</span><span className="process-step-icon"><Mail size={20}/></span><h3>Discover</h3><p>We understand your idea, audience, and the problem you want to solve.</p><span className="process-step-line"/></article>
          <article className="process-step"><span className="process-step-number">02</span><span className="process-step-icon"><Layers3 size={20}/></span><h3>Plan</h3><p>We shape the requirements and map out a practical direction for the project.</p><span className="process-step-line"/></article>
          <article className="process-step"><span className="process-step-number">03</span><span className="process-step-icon"><Code2 size={20}/></span><h3>Design &amp; Develop</h3><p>We build the experience with thoughtful design and suitable technology.</p><span className="process-step-line"/></article>
          <article className="process-step"><span className="process-step-number">04</span><span className="process-step-icon"><ArrowUpRight size={20}/></span><h3>Launch</h3><p>We prepare the finished experience to go live and make improvements as needed.</p><span className="process-step-line"/></article>
        </div>
      </section>

      <section className="skills section-wrap" id="skills">
        <div className="section-heading"><span className="section-index">03 / TECHNICAL SKILLS</span><h2>Tools I use to<br/><span>bring ideas to life.</span></h2><p className="body-copy">A growing toolkit built through coursework, practice, and personal projects.</p></div>
        <div className="skills-panel">
          <div className="skills-top"><span>TECHNOLOGIES &amp; TOOLS</span><span className="skills-count">06 SKILLS</span></div>
          <div className="skill-cards">{skills.map((skill,index)=>{const Icon=skill.icon;return <div className="skill-card" key={skill.name}><div className="skill-card-top"><span className="skill-icon"><Icon size={19}/></span><span className="skill-number">0{index+1}</span></div><strong>{skill.name}</strong><small>{skill.group}</small><div className="skill-meter"><i style={{width:skill.level==="Learning"?"38%":skill.level==="Using"?"58%":"68%"}}/></div><em>{skill.level}</em></div>})}</div>
          <p className="skills-note"><Sparkles size={15}/> Skill indicators represent current learning focus, not formal test scores.</p>
        </div>
      </section>

      <section className="projects section-wrap" id="projects">
        <div className="section-heading">
          <span className="section-index">04 / SELECTED WORK</span>
          <h2>Ideas turned into<br/><span>digital experiences.</span></h2>
          <p className="body-copy">A growing showcase of practical projects, experiments, and digital products built with curiosity and purpose.</p>
        </div>
        <div className="myqora-work-grid">
          <article className="myqora-work-card myqora-work-featured">
            <div className="myqora-work-top"><span>01 / FEATURED PROJECT</span><span className="work-status"><i/> LIVE WEBSITE</span></div>
            <div className="myqora-work-copy">
              <span className="myqora-work-category">FOOD · DIGITAL ORDERING</span>
              <h3>Skanda Paniyaram Cafe</h3>
              <p>A digital ordering experience with an interactive menu, cart, checkout, and customer order flow.</p>
              <div className="myqora-work-tags"><span>Next.js</span><span>Supabase</span><span>Vercel</span></div>
              <a className="button button-primary" href="https://skanda-paniyaram.vercel.app" target="_blank" rel="noreferrer">Explore project <ArrowUpRight size={16}/></a>
            </div>
            <div className="myqora-work-preview">
              <div className="live-project-bar"><span><i/><i/><i/></span><small>skanda-paniyaram.vercel.app</small><a href="https://skanda-paniyaram.vercel.app" target="_blank" rel="noreferrer">OPEN ↗</a></div>
              <iframe src="https://skanda-paniyaram.vercel.app/demo" title="Skanda Paniyaram Cafe website preview" loading="lazy" allow="clipboard-read; clipboard-write; fullscreen" />
            </div>
          </article>
          <article className="myqora-next-work">
            <span className="myqora-next-icon"><Sparkles size={24}/></span>
            <span className="myqora-work-category">02 / WHAT'S NEXT</span>
            <h3>More ideas are taking shape.</h3>
            <p>New digital experiences and product concepts are in progress. This showcase will grow as each project is ready to share.</p>
            <span className="work-status"><i/> MORE PROJECTS COMING</span>
          </article>
        </div>
      </section>

      <section className="github-section section-wrap" id="github">
        <div className="section-heading"><span className="section-index">05 / GITHUB</span><h2>Code, commits<br/><span>&amp; continuous learning.</span></h2><p className="body-copy">Recent public repositories from my GitHub profile.</p></div>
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
        <div className="section-heading"><span className="section-index">06 / EDUCATION & EXPERIENCE</span><h2>Learning today.<br/><span>Building for tomorrow.</span></h2></div>
        <div className="timeline">
          <article className="timeline-item"><span className="timeline-icon"><GraduationCap size={20}/></span><div><small>EDUCATION · CURRENT</small><h3>B.Tech — Artificial Intelligence &amp; Data Science</h3><p>Jeppiaar Institute of Technology</p><div className="education-milestones"><span className="timeline-note">3rd Year</span><span className="graduation-badge">GRADUATING 2028</span></div></div></article>
          <article className="timeline-item"><span className="timeline-icon"><Briefcase size={20}/></span><div><small>PROJECT EXPERIENCE</small><h3>Independent Project Builder</h3><p>Learning through the design and development of personal web projects, including the Skanda Paniyaram Cafe ordering platform.</p></div></article>
        </div>
      </section>

      <section className="achievements section-wrap" id="achievements">
        <div className="section-heading"><span className="section-index">07 / CERTIFICATIONS & ACHIEVEMENTS</span><h2>Progress worth<br/><span>documenting.</span></h2></div>
        <div className="achievement-panel"><span className="achievement-icon"><Award size={24}/></span><div><h3>Certifications &amp; achievements</h3><p>Verified certificates and achievements will be added here as they are shared. I keep this section accurate rather than listing unverified credentials.</p></div></div>
      </section>

      <section className="resume-section section-wrap" id="resume">
        <div className="resume-card"><div><span className="section-index">08 / RESUME</span><h2>Want the details?<br/><span>Let&apos;s share my resume.</span></h2><p>A downloadable resume PDF can be added here once the latest file is ready.</p></div><span className="resume-placeholder"><Download size={20}/> Resume PDF coming soon</span></div>
      </section>

      <section className="contact section-wrap" id="contact">
        <div className="section-index">09 / CONTACT</div>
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
      <footer className="footer section-wrap"><a href="#home" className="brand"><span className="brand-mark">M</span><span>MYQORA</span></a><span>Designed &amp; built with curiosity.</span><span>© 2026 MYQORA</span></footer>
    </main>
  );
}

