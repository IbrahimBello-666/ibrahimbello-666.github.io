import { useEffect, useState } from "react";
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Braces, Check,
  ChevronRight, Code2, FileText, Github, Globe2, Mail, MapPin,
  Menu, Network, Radio, ShieldCheck, Signal, Smartphone, X,
} from "lucide-react";
// @ts-ignore
import profileImg from "../../../1798779360993.png";

const roles = ["Network Operations", "Cybersecurity", "Web Development"];

const skillGroups = [
  { title: "Development", icon: Code2, items: ["Python", "PHP", "SQL", "JavaScript", "HTML", "CSS", "jQuery", "Full-stack web development"] },
  { title: "Network & security", icon: Network, items: ["MikroTik", "Ubiquiti", "TP-Link", "The Dude", "PPPoE", "Wireless links", "Secure PC", "Android debugging tools"] },
  { title: "Workflow", icon: FileText, items: ["VS Code", "Notepad++", "Replit", "GitHub", "CodeSandbox", "Office software", "Documentation", "Report writing"] },
];

const education = [
  { year: "2021 — 2025", title: "Federal University Dutsin-Ma", place: "Studied Computer Science & IT", detail: "Bsc. Computer Science & IT" },
  { year: "2024", title: "Cyber Security CISCO CCNA Certificate", place: "Being a Certified Cyber security Network Associate", detail: "CCNA" },
];

const certifications = [
  ["2027", "NYSC Discharge Certificate", ""],
  ["2024", "Cyber Security CISCO CCNA Certificate", "Cybersecurity & networking"],
  ["2023", "NACOS by NITDA", "Nigerian Association of Computing Students"],
  ["2025", "B.Sc. Computer Science & IT", "CGPA 2.31"],
  ["2018", "Senior School Certificate Examination", "SSCE"],
  ["2017", "AngularJS, HTML, & PHP Cert. by Sololearn", ""],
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
  useEffect(() => {
    const els = document.querySelectorAll(".service-card,.project-feature,.mini-project,.skill-card,.experience-panel,.timeline-item,.cert-item,.impact-card,.section-heading,.section-lede");
    els.forEach(el => el.classList.add("motion-reveal"));
    const o = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("motion-show")), { threshold: 0.12 });
    els.forEach(el => o.observe(el));
    return () => o.disconnect();
  }, []);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <style>{motionCss}</style>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Ibrahim Bello home"><span className="brand-mark">IB<span>·</span></span><span className="brand-name">IBRAHIM BELLO<small>NETWORKS • SOFTWARE • SECURITY</small></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "main-nav open" : "main-nav"} aria-label="Main navigation">
          <a href="#home" onClick={closeMenu}>Home</a><a href="#expertise" onClick={closeMenu}>Expertise</a><a href="#work" onClick={closeMenu}>Projects</a><a href="#story" onClick={closeMenu}>My story</a><a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
        <a className="header-cta" href="mailto:ibraheembello31@gmail.com">Let’s talk <ArrowUpRight size={15} /></a>
      </header>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="live-dot" /> OPEN TO OPPORTUNITIES <span className="availability-sep">•</span> NIGERIA</div>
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
            <div className="node node-main node-photo"><img src={profileImg} alt="Ibrahim Bello" /><span className="node-photo-badge"><Signal size={15} /> IB</span></div>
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
      <section className="story-section" id="story"><div className="section-wrap"><SectionHeading eyebrow="THE JOURNEY SO FAR" title="Learning by doing." number="04" /><p className="section-lede">A foundation in computing, complemented by real-world ISP experience and a growing set of technical credentials.</p><div className="journey-layout"><div className="experience-panel" id="experience"><span className="panel-kicker">FIELD EXPERIENCE / 01</span><div className="experience-logo"><Signal /><span>MM</span></div><span className="company-name">MEGAMORE WIRELESS BROADBAND</span><h3>Networking Intern<br /><em>(SIWES)</em></h3><p>Supported day-to-day ISP operations, client connectivity and network expansion with a hands-on team.</p><ul><li>Installed and configured MikroTik, Ubiquiti and TP-Link devices.</li><li>Managed PPPoE accounts, speed limits and user access.</li><li>Set up point-to-point wireless links and aligned radios.</li><li>Documented network issues and service outages for the team.</li><li>Coordinated remote troubleshooting for client sites.</li><li>Assisted with expanding service coverage and equipment setup.</li></ul><div className="experience-foot"><span>ISP NETWORK OPERATIONS</span><span>SIWES</span></div></div>
          <div className="timeline-column"><div className="timeline-block"><span className="timeline-label">EDUCATION</span><div className="timeline">{education.map((item, i)=><div className="timeline-item" key={`${item.year}-${i}`}><span className="timeline-dot" /><span className="timeline-year">{item.year}</span><div><h4>{item.title}</h4><span className="timeline-place">{item.place}</span><p>{item.detail}</p></div></div>)}</div></div><div className="cert-block"><span className="timeline-label">CERTIFICATES & QUALIFICATIONS</span><div className="cert-grid">{certifications.map(([year,title,detail])=><div className="cert-item" key={title}><span>{year}</span><strong>{title}</strong>{detail && <small>{detail}</small>}</div>)}</div><p className="date-note">The NYSC certificate date is shown as listed in the CV; 2027 is a future date.</p></div></div></div></div></section>

      <section className="impact-section"><div className="section-wrap"><SectionHeading eyebrow="OUTCOMES THAT MATTER" title="Small fixes. Real impact." number="05" /><p className="section-lede">Results from hands-on project and network operations work, as reported in my CV.</p><div className="impact-grid"><article className="impact-card"><span className="impact-no">01 / DEFEND</span><strong>80<span>%</span></strong><p>DoS attack mitigation success reported in network-protection project work.</p><ShieldCheck className="impact-icon" /></article><article className="impact-card"><span className="impact-no">02 / RESTORE</span><strong>68<span>%</span></strong><p>Reduction in network downtime through quick diagnosis.</p><Signal className="impact-icon" /></article><article className="impact-card"><span className="impact-no">03 / CREATE</span><strong className="impact-word">BUILT<span> +</span></strong><p>A social networking platform using PHP and SQL on XAMPP.</p><Code2 className="impact-icon" /></article></div></div></section>

      <section className="about-section section-wrap" id="about"><div><SectionHeading eyebrow="A LITTLE MORE ABOUT ME" title="Grounded in people. Curious about systems." number="06" /></div><div className="about-content"><p>I’m a Nigerian Computer Science graduate from Bungudu, Zamfara, with a strong interest in software development and network operations. I enjoy balancing responsibilities, learning quickly, and turning technical challenges into clear next steps.</p><div className="biodata-grid"><div><span>NATIONALITY</span><strong>Nigerian</strong></div><div><span>GENDER</span><strong>Male</strong></div><div><span>LOCATION</span><strong> Bungudu, Zamfara Nigeria</strong></div></div></div></section>
      <section className="contact-section" id="contact"><div className="contact-glow" /><div className="section-wrap contact-inner"><span className="eyebrow"><span className="eyebrow-dot" /> AVAILABLE FOR THE RIGHT OPPORTUNITY</span><h2>Have a technical<br />challenge? <em>Let’s connect.</em></h2><p>Open to roles and collaborations across network operations, cybersecurity and software development.</p><div className="contact-actions"><a className="button button-primary" href="mailto:ibraheembello31@gmail.com">Start a conversation <ArrowUpRight size={17} /></a><a className="button button-ghost" href="https://github.com/IbrahimBello-666" target="_blank" rel="noreferrer">See GitHub <Github size={16} /></a></div><div className="contact-details"><a href="mailto:ibraheembello31@gmail.com"><Mail size={16} /><span>ibraheembello31@gmail.com</span><ArrowUpRight size={13} /></a><a href="tel:+2348108450264"><Smartphone size={16} /><span>+234 810 845 0264</span><ArrowUpRight size={13} /></a><a href="tel:+2348115058266"><Smartphone size={16} /><span>+234 811 505 8266</span><ArrowUpRight size={13} /></a><span className="contact-location"><MapPin size={16} />Bungudu, Zamfara</span></div></div></section>

      <footer className="site-footer"><a className="brand footer-brand" href="#home"><span className="brand-mark">IB<span>·</span></span><span className="brand-name">IBRAHIM BELLO<small>NETWORKS • SOFTWARE • SECURITY</small></span></a><span className="footer-note">BUILT WITH 🤍 • BUNGUDU, NIGERIA</span><div className="footer-links"><a href="https://github.com/IbrahimBello-666" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a><a href="https://hashnode.com/@Ibrahimbello" target="_blank" rel="noreferrer">Hashnode <ArrowUpRight size={13} /></a><a href="mailto:ibraheembello31@gmail.com">Email <ArrowUpRight size={13} /></a></div><span className="copyright">© {new Date().getFullYear()} IBRAHIM BELLO</span></footer>
    </main>
  );
}

const motionCss = `
html{scroll-behavior:smooth}
.motion-reveal{opacity:0;transform:translateY(34px);transition:opacity .8s ease,transform .8s cubic-bezier(.2,.8,.2,1)}
.motion-reveal.motion-show{opacity:1;transform:none}
.service-card,.mini-project,.skill-card,.impact-card,.cert-item{transition:transform .45s cubic-bezier(.2,.9,.25,1.2),box-shadow .45s ease}
.service-card{transform-origin:left center}
.service-card:hover{transform:perspective(900px) rotateY(-7deg) translateY(-8px)}
.mini-project:hover,.skill-card:hover,.impact-card:hover,.cert-item:hover{transform:translateY(-8px)}
.button,.header-cta{transition:transform .3s ease}
.button:hover,.header-cta:hover{transform:translateY(-3px)}
.role-line{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.role-word{display:inline-block;background:repeating-linear-gradient(#fff 0 26px,#cfe0ff 27px);color:#173a8f;font-family:"Comic Sans MS",cursive;font-weight:700;font-size:1.3em;padding:8px 16px 8px 28px;border-radius:4px 14px 14px 4px;box-shadow:0 14px 30px #0002;position:relative;transform-origin:left center;animation:noteFlip .65s cubic-bezier(.2,.9,.25,1.25)}
.role-word:before{content:"";position:absolute;left:17px;top:0;bottom:0;width:2px;background:#ff9b9b}
@keyframes noteFlip{from{transform:perspective(800px) rotateX(-88deg) rotate(-2deg);opacity:0}to{transform:none;opacity:1}}
.role-cursor{animation:blink 1s steps(1) infinite}
@keyframes blink{50%{opacity:0}}
.orbit-one{animation:spinSlow 26s linear infinite}
.orbit-two{animation:spinSlow 38s linear infinite reverse}
.orbit-three{animation:spinSlow 50s linear infinite}
@keyframes spinSlow{to{transform:rotate(360deg)}}
.node-a,.node-b,.node-c,.node-d{animation:nodeFloat 3.6s ease-in-out infinite}
.node-b{animation-delay:.7s}.node-c{animation-delay:1.3s}.node-d{animation-delay:1.9s}
@keyframes nodeFloat{50%{translate:0 -10px}}
.node-photo{overflow:hidden;padding:0!important;position:relative}
.node-photo img{width:100%;height:100%;object-fit:cover;object-position:top center;display:block}
.node-photo-badge{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);display:flex;align-items:center;gap:5px;background:#101010;color:#8ff0bd;border:1px solid #2b5;border-radius:99px;padding:5px 11px;font-size:12px;font-weight:800;white-space:nowrap}
.live-dot,.eyebrow-dot,.timeline-dot{animation:pulseDot 1.9s ease-in-out infinite}
@keyframes pulseDot{50%{transform:scale(1.5);opacity:.55}}
.chart-bars i{transform-origin:bottom;animation:barDance 1.7s ease-in-out infinite alternate}
.chart-bars i:nth-child(3n){animation-delay:.35s}
.chart-bars i:nth-child(4n){animation-delay:.7s}
@keyframes barDance{to{transform:scaleY(.68)}}
.eye-pupil{animation:eyeLook 3.2s ease-in-out infinite}
@keyframes eyeLook{0%,100%{transform:translateX(-13px)}50%{transform:translateX(13px)}}
.scroll-note svg{animation:scrollBounce 1.8s ease-in-out infinite}
@keyframes scrollBounce{50%{transform:translateY(6px)}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.motion-reveal{opacity:1;transform:none}}
`;