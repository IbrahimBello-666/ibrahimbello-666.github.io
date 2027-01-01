import { useEffect, useState } from "react";
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Braces, Check,
  ChevronRight, Code2, FileText, Github, Globe2, Mail, MapPin,
  Menu, Network, Radio, ShieldCheck, Signal, Smartphone, X,
} from "lucide-react";

const roles = ["Network Operations", "Cybersecurity", "Web Development"];

const skillGroups = [
  { title: "Development", icon: Code2, items: ["Python", "PHP", "SQL", "JavaScript", "HTML", "CSS", "jQuery", "Full-stack web development"] },
  { title: "Network & security", icon: Network, items: ["MikroTik", "Ubiquiti", "TP-Link", "The Dude", "PPPoE", "Wireless links", "Secure PC", "Android debugging tools"] },
  { title: "Workflow", icon: FileText, items: ["VS Code", "Notepad++", "Replit", "GitHub", "CodeSandbox", "Office software", "Documentation", "Report writing"] },
];

const education = [
  { year: "2025", title: "B.Sc. Computer Science & IT", place: "Federal University Dutsin-Ma", detail: "Second Class Lower · CGPA 2.31" },
  { year: "2021 — 2025", title: "Federal University Dutsin-Ma", place: "Tertiary education", detail: "Computer Science & IT" },
  { year: "2018", title: "Senior School Certificate Examination", place: "Royal Star Academy Bungudu", detail: "SSCE" },
  { year: "2015 — 2018", title: "Royal Star Academy Bungudu", place: "Secondary education", detail: "Bungudu, Zamfara" },
  { year: "2011", title: "Primary School Leaving Certificate", place: "Sarkin Fulani Model Primary School Bungudu", detail: "Primary education completed" },
  { year: "2006 — 2011", title: "Sarkin Fulani Model Primary School Bungudu", place: "Primary education", detail: "Bungudu, Zamfara" },
];

const certifications = [
  ["2027", "NYSC Discharge Certificate", "Date listed in CV"],
  ["2024", "Cyber Security CISCO CCNA Certificate", "Cybersecurity & networking"],
  ["2023", "NACOS by NITDA", "Nigerian Association of Computing Students"],
  ["2025", "B.Sc. Computer Science & IT", "CGPA 2.31"],
  ["2018", "Senior School Certificate Examination", "SSCE"],
  ["2011", "Primary School Leaving Certificate", ""],
];

function SectionHeading({ eyebrow, title, number }: { eyebrow: string; title: string; number: string }) {
  return <div className="section-heading"><span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span><h2>{title}</h2><span className="section-number">/{number}</span></div>;
}

export default function Home() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const timer = window.setInterval(() => setRoleIndex(i => (i + 1) % roles.length), 2600);
    return () => window.clearInterval(timer);
  }, []);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Ibrahim Bello home"><span className="brand-mark">IB<span>·</span></span><span className="brand-name">IBRAHIM BELLO<small>NETWORKS · SOFTWARE · SECURITY</small></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "main-nav open" : "main-nav"} aria-label="Main navigation">
          <a href="#home" onClick={closeMenu}>Home</a><a href="#expertise" onClick={closeMenu}>Expertise</a><a href="#work" onClick={closeMenu}>Projects</a><a href="#story" onClick={closeMenu}>My story</a><a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
        <a className="header-cta" href="mailto:ibraheembello31@gmail.com">Let’s talk <ArrowUpRight size={15} /></a>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="live-dot" /> OPEN TO OPPORTUNITIES <span className="availability-sep">·</span> BUNGUDU, NIGERIA</div>
          <h1>Building reliable<br />systems for a<br /><span>connected world.</span></h1>
          <p className="hero-intro">I’m <strong>Ibrahim Bello</strong> — a Computer Science graduate with hands-on experience in ISP network operations and full-stack web development.</p>
          <div className="role-line">FOCUSING ON <span key={roleIndex} className="role-word">{roles[roleIndex]}</span><span className="role-cursor">_</span></div>
          <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <ArrowDownRight size={17} /></a><a className="button button-ghost" href="#contact">Get in touch <ArrowUpRight size={16} /></a></div>
          <div className="hero-meta"><span><MapPin size={14} /> Bungudu, Zamfara</span><span><Check size={14} /> Practical, hands-on experience</span></div>
        </div>
        <div className="hero-visual" aria-label="Abstract network operations illustration">
          <div className="visual-topline"><span>FIELD NOTES / 001</span><span>11° 27′ N · 6° 34′ E</span></div>
          <div className="network-art">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
            <div className="connector conn-a" /><div className="connector conn-b" /><div className="connector conn-c" /><div className="connector conn-d" />
            <div className="node node-main"><Signal size={46} strokeWidth={1.2} /><span>IB</span></div>
            <div className="node node-a"><Radio size={18} /></div><div className="node node-b"><Code2 size={18} /></div><div className="node node-c"><ShieldCheck size={18} /></div><div className="node node-d"><Globe2 size={18} /></div>
            <span className="art-label art-label-a">NETWORKS</span><span className="art-label art-label-b">CODE</span><span className="art-label art-label-c">SECURITY</span>
          </div>
          <div className="visual-caption"><span>NETWORK ENGINEERING / WEB DEVELOPMENT</span><span className="caption-state"><i /> SYSTEMS THINKING</span></div>
          <div className="visual-coordinate">ZAMFARA<br />11.45° N / 6.17° E</div>
        </div>
        <a href="#expertise" className="scroll-note"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
      </section>

      <section className="intro-strip"><div className="strip-inner"><span className="strip-label">A PRACTICAL APPROACH</span><p>Networks that stay up.<br /><em>Software that moves forward.</em></p><span className="strip-mark">01 — 06</span></div></section>

      <section className="section-wrap expertise-section" id="expertise">
        <SectionHeading eyebrow="WHAT I BRING" title="Where I make a difference." number="01" />
        <p className="section-lede">A hands-on blend of network operations, security awareness, and software development—grounded in solving real problems.</p>
        <div className="service-grid">
          <a href="#experience" className="service-card service-mint"><span className="service-index">01 / CONNECT</span><div className="service-icon"><Network /></div><h3>Network<br />operations</h3><p>Configuration, radio alignment, PPPoE management and practical troubleshooting in a live ISP environment.</p><span className="service-link">EXPLORE EXPERIENCE <ArrowUpRight size={15} /></span><span className="card-orb" /></a>
          <a href="#projects" className="service-card service-lilac"><span className="service-index">02 / PROTECT</span><div className="service-icon"><ShieldCheck /></div><h3>Cybersecurity<br />& resilience</h3><p>Network protection research, denial-of-service monitoring and a strong interest in secure systems.</p><span className="service-link">VIEW SECURITY WORK <ArrowUpRight size={15} /></span><span className="card-orb" /></a>
          <a href="#projects" className="service-card service-amber"><span className="service-index">03 / BUILD</span><div className="service-icon"><Braces /></div><h3>Full-stack<br />development</h3><p>Building useful web experiences with PHP, SQL, JavaScript, HTML and CSS—from interface to data.</p><span className="service-link">SEE PROJECTS <ArrowUpRight size={15} /></span><span className="card-orb" /></a>
        </div>
      </section>

      <section className="projects-section" id="work">
        <div className="section-wrap" id="projects"><SectionHeading eyebrow="SELECTED WORK" title="Projects with a purpose." number="02" /><p className="section-lede">A few ways I’ve explored network resilience, motion, and practical web development.</p>
          <div className="project-feature">
            <div className="project-art dos-art"><div className="terminal-top"><span className="terminal-dot red" /><span className="terminal-dot yellow" /><span className="terminal-dot green" /><span className="terminal-title">network_watch / status</span><span className="terminal-live"><i /> LIVE</span></div><div className="terminal-content"><span className="terminal-kicker">NETWORK SECURITY MONITOR</span><div className="terminal-head">Traffic under<br /><em>observation.</em></div><div className="traffic-chart"><span className="chart-line" /><span className="chart-line chart-line-two" /><div className="chart-bars">{[25,42,34,55,42,66,49,38,62,78,54,86,58,43,60,37,71,49,34,62,47,82,52,70].map((h,i)=><i key={i} style={{ height: `${h}%` }} />)}</div></div><div className="terminal-footer"><span>REQUEST RATE <b>MONITORED</b></span><span>THREAT RESPONSE <b>ACTIVE</b></span></div></div><div className="art-watermark">DOS / 01</div></div>
            <div className="project-copy"><span className="project-type">CYBERSECURITY · NETWORKING</span><h3>Preventing Denial<br />of Service Attacks</h3><p>Research into effective network-protection methods, paired with a denial-of-service monitoring screen designed to support visibility and response.</p><div className="project-tags"><span>Network protection</span><span>Monitoring</span><span>Research</span></div><div className="project-result"><strong>80%</strong><span>reported mitigation success<br />in project work</span></div></div>
          </div>
          <div className="project-cards">
            <article className="mini-project eye-project"><div className="mini-project-head"><span>01 — INTERACTION</span><ArrowUpRight size={17} /></div><div className="eye-graphic"><div className="eye-ring"><div className="eye-pupil" /></div><span className="eye-trace trace-one" /><span className="eye-trace trace-two" /><span className="eye-point" /></div><div><span className="project-type">ANIMATION · DOCUMENTATION</span><h3>Eye-tracking animation</h3><p>An exploration of expressive interaction, documented on Hashnode.</p><a className="text-link" href="https://hashnode.com/@Ibrahimbello" target="_blank" rel="noreferrer">Read on Hashnode <ArrowUpRight size={14} /></a></div></article>
            <article className="mini-project web-project"><div className="mini-project-head"><span>02 — APPLICATION</span><ArrowUpRight size={17} /></div><div className="browser-art"><div className="browser-chrome"><i /><i /><i /><span>social.local / feed</span></div><div className="browser-body"><div className="browser-sidebar"><b>IB.</b><i /><i /><i /></div><div className="browser-feed"><span className="feed-avatar" /><div className="feed-lines"><i /><i /></div><div className="feed-block" /><div className="feed-actions"><i /><i /><i /></div></div></div><span className="browser-chip">PHP + SQL</span></div><div><span className="project-type">FULL-STACK · PHP / MYSQL</span><h3>Social platform & web builds</h3><p>Built and managed a social networking platform on XAMPP, alongside web projects using PHP, MySQL, HTML, CSS, JavaScript and jQuery.</p><a className="text-link" href="https://github.com/IbrahimBello-666" target="_blank" rel="noreferrer">Explore GitHub <ArrowUpRight size={14} /></a></div></article>
          </div>
          <div className="github-banner"><div className="github-badge"><Github /></div><div><strong>More experiments & code</strong><span>Browse my repositories and ongoing work.</span></div><a href="https://github.com/IbrahimBello-666" target="_blank" rel="noreferrer" aria-label="Open GitHub repositories"><ArrowUpRight /></a></div>
        </div>
      </section>

      <section className="section-wrap skills-section" id="skills"><SectionHeading eyebrow="TOOLS OF THE TRADE" title="Curiosity, backed by craft." number="03" /><p className="section-lede">From configuring access points to shaping data and interfaces, these are the tools I reach for.</p><div className="skill-grid">{skillGroups.map(({ title, icon: Icon, items }, i)=><article className={`skill-card skill-card-${i+1}`} key={title}><div className="skill-card-top"><span>0{i+1}</span><Icon /></div><h3>{title}</h3><div className="skill-tags">{items.map(item=><span key={item}>{item}</span>)}</div></article>)}</div><div className="soft-skills"><span className="eyebrow">HOW I WORK</span><div><span>Problem-solving & troubleshooting</span><span>Attention to detail</span><span>Task management</span><span>Team collaboration</span><span>Interpersonal communication</span><span>Independent work</span><span>Professional documentation</span><span>Quick learner</span></div></div></section>

      <section className="story-section" id="story"><div className="section-wrap"><SectionHeading eyebrow="THE JOURNEY SO FAR" title="Learning by doing." number="04" /><p className="section-lede">A foundation in computing, complemented by real-world ISP experience and a growing set of technical credentials.</p><div className="journey-layout"><div className="experience-panel" id="experience"><span className="panel-kicker">FIELD EXPERIENCE / 01</span><div className="experience-logo"><Signal /><span>MM</span></div><span className="company-name">MEGAMORE WIRELESS BROADBAND</span><h3>Networking Intern<br /><em>(SIWES)</em></h3><p>Supported day-to-day ISP operations, client connectivity and network expansion with a hands-on team.</p><ul><li>Installed and configured MikroTik, Ubiquiti and TP-Link devices.</li><li>Managed PPPoE accounts, speed limits and user access.</li><li>Set up point-to-point wireless links and aligned radios.</li><li>Documented network issues and service outages for the team.</li><li>Coordinated remote troubleshooting for client sites.</li><li>Assisted with expanding service coverage and equipment setup.</li></ul><div className="experience-foot"><span>ISP NETWORK OPERATIONS</span><span>SIWES</span></div></div>
          <div className="timeline-column"><div className="timeline-block"><span className="timeline-label">EDUCATION</span><div className="timeline">{education.map((item, i)=><div className="timeline-item" key={`${item.year}-${i}`}><span className="timeline-dot" /><span className="timeline-year">{item.year}</span><div><h4>{item.title}</h4><span className="timeline-place">{item.place}</span><p>{item.detail}</p></div></div>)}</div></div><div className="cert-block"><span className="timeline-label">CERTIFICATES & QUALIFICATIONS</span><div className="cert-grid">{certifications.map(([year,title,detail])=><div className="cert-item" key={title}><span>{year}</span><strong>{title}</strong>{detail && <small>{detail}</small>}</div>)}</div><p className="date-note">The NYSC certificate date is shown as listed in the CV; 2027 is a future date.</p></div></div></div></div></section>

      <section className="impact-section"><div className="section-wrap"><SectionHeading eyebrow="OUTCOMES THAT MATTER" title="Small fixes. Real impact." number="05" /><p className="section-lede">Results from hands-on project and network operations work, as reported in my CV.</p><div className="impact-grid"><article className="impact-card"><span className="impact-no">01 / DEFEND</span><strong>80<span>%</span></strong><p>DoS attack mitigation success reported in network-protection project work.</p><ShieldCheck className="impact-icon" /></article><article className="impact-card"><span className="impact-no">02 / RESTORE</span><strong>68<span>%</span></strong><p>Reduction in network downtime through quick diagnosis.</p><Signal className="impact-icon" /></article><article className="impact-card"><span className="impact-no">03 / CREATE</span><strong className="impact-word">BUILT<span> +</span></strong><p>A social networking platform using PHP and SQL on XAMPP.</p><Code2 className="impact-icon" /></article></div></div></section>

      <section className="about-section section-wrap" id="about"><div><SectionHeading eyebrow="A LITTLE MORE ABOUT ME" title="Grounded in people. Curious about systems." number="06" /></div><div className="about-content"><p>I’m a Nigerian Computer Science graduate from Bungudu, Zamfara, with a strong interest in software development and network operations. I enjoy balancing responsibilities, learning quickly, and turning technical challenges into clear next steps.</p><div className="biodata-grid"><div><span>DATE OF BIRTH</span><strong>04 July 2002</strong></div><div><span>PLACE OF BIRTH</span><strong>Bungudu, Nigeria</strong></div><div><span>NATIONALITY</span><strong>Nigerian</strong></div><div><span>LOCAL GOVERNMENT</span><strong>Bungudu</strong></div><div><span>GENDER</span><strong>Male</strong></div><div><span>LOCATION</span><strong>02 Magama Area, Bungudu</strong></div></div></div></section>

      <section className="contact-section" id="contact"><div className="contact-glow" /><div className="section-wrap contact-inner"><span className="eyebrow"><span className="eyebrow-dot" /> AVAILABLE FOR THE RIGHT OPPORTUNITY</span><h2>Have a technical<br />challenge? <em>Let’s connect.</em></h2><p>Open to roles and collaborations across network operations, cybersecurity and software development.</p><div className="contact-actions"><a className="button button-primary" href="mailto:ibraheembello31@gmail.com">Start a conversation <ArrowUpRight size={17} /></a><a className="button button-ghost" href="https://github.com/IbrahimBello-666" target="_blank" rel="noreferrer">See GitHub <Github size={16} /></a></div><div className="contact-details"><a href="mailto:ibraheembello31@gmail.com"><Mail size={16} /><span>ibraheembello31@gmail.com</span><ArrowUpRight size={13} /></a><a href="tel:+2348108450264"><Smartphone size={16} /><span>+234 810 845 0264</span><ArrowUpRight size={13} /></a><a href="tel:+2348115058266"><Smartphone size={16} /><span>+234 811 505 8266</span><ArrowUpRight size={13} /></a><span className="contact-location"><MapPin size={16} />02 Magama Area, Bungudu, Zamfara</span></div></div></section>
      <footer className="site-footer"><a className="brand footer-brand" href="#home"><span className="brand-mark">IB<span>·</span></span><span className="brand-name">IBRAHIM BELLO<small>NETWORKS · SOFTWARE · SECURITY</small></span></a><span className="footer-note">BUILT WITH PURPOSE · BUNGUDU, NIGERIA</span><div className="footer-links"><a href="https://github.com/IbrahimBello-666" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a><a href="https://hashnode.com/@Ibrahimbello" target="_blank" rel="noreferrer">Hashnode <ArrowUpRight size={13} /></a><a href="mailto:ibraheembello31@gmail.com">Email <ArrowUpRight size={13} /></a></div><span className="copyright">© {new Date().getFullYear()} IBRAHIM BELLO</span></footer>
    </main>
  );
}
