import { useEffect, useState } from "react";
// @ts-ignore
import profileImg from "../../../1798779360993.png";

const roles = ["Network Operations", "Cybersecurity", "Web Development"];
const doors = [
  { id:"connect", no:"01", label:"CONNECT", icon:"⌘", title:"Network operations", color:"#2f6fed", text:"Configuration, radio alignment, PPPoE management and practical troubleshooting in a live ISP environment." },
  { id:"protect", no:"02", label:"PROTECT", icon:"🛡", title:"Cybersecurity & resilience", color:"#171717", text:"Network protection research, denial-of-service monitoring and a strong interest in secure systems." },
  { id:"build", no:"03", label:"BUILD", icon:"{ }", title:"Full-stack development", color:"#159947", text:"Building useful web experiences with PHP, SQL, JavaScript, HTML and CSS—from interface to data." },
  { id:"story", no:"04", label:"LEARNING BY DOING", icon:"▂▄▆", title:"Networking Intern (SIWES)", color:"#f26a1b", text:"Supported day-to-day ISP operations, client connectivity and network expansion with a hands-on team at MegaMore Wireless Broadband." }
];
const projects = [
  { type:"CYBERSECURITY • NETWORKING", visual:"traffic", title:"Preventing Denial of Service Attacks", text:"Research into effective network-protection methods, paired with a denial-of-service monitoring screen designed to support visibility and response.", result:"80%", note:"reported mitigation success in project work" },
  { type:"ANIMATION · DOCUMENTATION", visual:"eye", title:"Eye-tracking animation", text:"An exploration of expressive interaction, documented on Hashnode.", link:"https://hashnode.com/@Ibrahimbello", cta:"Read on Hashnode" },
  { type:"FULL-STACK · PHP / MYSQL", visual:"social", title:"Social platform & web builds", text:"Built and managed a social networking platform on XAMPP, alongside web projects using PHP, MySQL, HTML, CSS, JavaScript and jQuery.", link:"https://github.com/IbrahimBello-666", cta:"Explore GitHub" }
];
const skills = [
  ["Development","</>","Python, PHP, SQL, JavaScript, HTML, CSS, jQuery, Full-stack web development"],
  ["Network & security","⌘","MikroTik, Ubiquiti, TP-Link, The Dude, PPPoE, Wireless links, Secure PC, Android debugging tools"],
  ["Workflow","▤","VS Code, Notepad++, Replit, GitHub, CodeSandbox, Office software, Documentation, Report writing"]
];
const certs = [
  ["2027","NYSC Discharge Certificate",""],["2024","Cyber Security CISCO CCNA Certificate","Cybersecurity & networking"],
  ["2023","NACOS by NITDA","Nigerian Association of Computing Students"],["2025","B.Sc. Computer Science & IT","CGPA 2.31"],
  ["2018","Senior School Certificate Examination","SSCE"],["2017","AngularJS, HTML, & PHP Cert. by Sololearn",""]
];

export default function Home() {
  const [dark,setDark] = useState(false);
  const [role,setRole] = useState(0);
  const [open,setOpen] = useState(doors[0]);
  useEffect(()=>{ const t=setInterval(()=>setRole(i=>(i+1)%roles.length),2600); return ()=>clearInterval(t); },[]);
  useEffect(()=>{
    const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("show")),{threshold:.12});
    document.querySelectorAll(".reveal").forEach(el=>o.observe(el));
    return ()=>o.disconnect();
  },[]);
  return (
  <main className={dark ? "page dark" : "page"}>
    <style>{css}</style>
    <header className="nav">
      <a className="brand" href="#home"><span className="logo">IB</span><span><b>IBRAHIM BELLO</b><small>NETWORKS • SOFTWARE • SECURITY</small></span></a>
      <nav><a href="#home">Home</a><a href="#doors">Expertise</a><a href="#work">Projects</a><a href="#story">My story</a><a href="#contact">Contact</a></nav>
      <a className="talk" href="#contact">Let's talk ↗</a>
      <button onClick={()=>setDark(!dark)} aria-label="Toggle theme"><span className="toggle"><i/></span></button>
    </header>

    <section className="hero" id="home">
      <div>
        <p className="pill">● OPEN TO OPPORTUNITIES • NIGERIA</p>
        <h1>Hi, I'm Ibrahim.<br/>I am into</h1>
        <div className="notebook" key={role}><span>{roles[role]}</span></div>
        <p className="intro">I'm <strong>Ibrahim Bello</strong> — a Computer Science graduate with hands-on experience in ISP network operations and full-stack web development.</p>
        <p className="tag">Building reliable systems for a connected world.</p>
        <div className="actions"><a className="btn" href="#work">Explore my work ↗</a><a className="btn ghost" href="#contact">Get in touch ↗</a></div>
        <small>◎ Bungudu, Zamfara &nbsp; ✓ Practical, hands-on experience</small>
      </div>
      <div className="photoWrap">
        <div className="arch"/>
        <img src={profileImg} alt="Ibrahim Bello"/>
        <span className="badge b1">((•)) NETWORKS</span>
        <span className="badge b2">&lt;/&gt; CODE</span>
        <span className="badge b3">🛡 SECURITY</span>
        <span className="badge b4">◎</span>
        <span className="orbit">▂▄▆<br/>IB</span>
      </div>
    </section>
    <section className="strip reveal"><span>A PRACTICAL APPROACH</span><h2>Networks that stay up.<br/><em>Software that moves forward.</em></h2></section>

    <section className="section" id="doors">
      <p className="eyebrow">WHAT I BRING /01</p>
      <h2 className="big">Magic happens<br/>behind the doors.</h2>
      <p className="lede">Where I make a difference. A hands-on blend of network operations, security awareness, and software development—grounded in solving real problems.</p>
      <div className="doors">
        {doors.map(d=>(
          <button key={d.id} onClick={()=>setOpen(d)} className={open.id===d.id?"door active":"door"} style={{background:d.color}}>
            <span>{d.no} / {d.label}</span><em className="doorIcon">{d.icon}</em><strong>{d.title}</strong><i className="knob"/>
          </button>
        ))}
      </div>
      <div className="doorPanel" key={open.id}><span>{open.no} / {open.label}</span><h3>{open.icon} {open.title}</h3><p>{open.text}</p></div>
    </section>

    <section className="section" id="work">
      <p className="eyebrow">SELECTED WORK /02</p>
      <h2 className="big">Projects with<br/>a purpose.</h2>
      <p className="lede">A few ways I've explored network resilience, motion, and practical web development.</p>
      <div className="stack">
        {projects.map((p,i)=>(
          <article className="card" key={p.title} style={{top:90+i*28}}>
            <div className={"visual "+p.visual}>
              {p.visual==="traffic" && <><span>TRAFFIC UNDER OBSERVATION</span><div className="bars"><i/><i/><i/><i/><i/><i/><i/></div><small>● MONITORING</small></>}
              {p.visual==="eye" && <div className="eye"><i/></div>}
              {p.visual==="social" && <div className="feed"><i/><i/><i/></div>}
            </div>
            <span>{p.type}</span><h3>{p.title}</h3><p>{p.text}</p>
            {p.result && <div className="result"><b>{p.result}</b><small>{p.note}</small></div>}
            {p.link && <a href={p.link} target="_blank" rel="noreferrer">{p.cta} ↗</a>}
          </article>
        ))}
      </div>
      <a className="github" href="https://github.com/IbrahimBello-666" target="_blank" rel="noreferrer">
        <span className="ghIcon">◉</span><b>More experiments & code</b><span>Browse my repositories and ongoing work. ↗</span>
      </a>
    </section>

    <section className="section">
      <p className="eyebrow">TOOLS OF THE TRADE /03</p>
      <h2 className="big">Curiosity,<br/>backed by craft.</h2>
      <div className="grid">
        {skills.map((s,i)=>(
          <article className="skill reveal" key={s[0]}><span>0{i+1}</span><em>{s[1]}</em><h3>{s[0]}</h3><p>{s[2]}</p></article>
        ))}
      </div>
      <p className="soft">Problem-solving & troubleshooting · Attention to detail · Task management · Team collaboration · Interpersonal communication · Independent work · Professional documentation · Quick learner</p>
    </section>

    <section className="section" id="story">
      <p className="eyebrow">THE JOURNEY SO FAR /04</p>
      <h2 className="big">Let's go back<br/>in time.</h2>
      <div className="year reveal">2025</div>
      <div className="timeline">
        <article><b>2021 — 2025</b><h3>Federal University Dutsin-Ma</h3><p>Studied Computer Science & IT — Bsc. Computer Science & IT</p></article>
        <article><b>2024</b><h3>Cyber Security CISCO CCNA Certificate</h3><p>Being a Certified Cyber security Network Associate — CCNA</p></article>
        <article><b>MEGAMORE WIRELESS BROADBAND</b><h3>Networking Intern (SIWES)</h3>
          <ul>
            <li>Installed and configured MikroTik, Ubiquiti and TP-Link devices.</li>
            <li>Managed PPPoE accounts, speed limits and user access.</li>
            <li>Set up point-to-point wireless links and aligned radios.</li>
            <li>Documented network issues and service outages for the team.</li>
            <li>Coordinated remote troubleshooting for client sites.</li>
            <li>Assisted with expanding service coverage and equipment setup.</li>
          </ul>
        </article>
      </div>
      <div className="certs">{certs.map(c=><div key={c[1]}><b>{c[0]}</b><strong>{c[1]}</strong><small>{c[2]}</small></div>)}</div>
      <p className="note">The NYSC certificate date is shown as listed in the CV; 2027 is a future date.</p>
    </section>

    <section className="section">
      <p className="eyebrow">OUTCOMES THAT MATTER /05</p>
      <h2 className="big">Small fixes.<br/>Real impact.</h2>
      <div className="grid">
        <article className="impact reveal"><b>80%</b><p>DoS attack mitigation success reported in network-protection project work.</p><em>🛡</em></article>
        <article className="impact reveal"><b>68%</b><p>Reduction in network downtime through quick diagnosis.</p><em>▂▄▆</em></article>
        <article className="impact reveal"><b>BUILT +</b><p>A social networking platform using PHP and SQL on XAMPP.</p><em>&lt;/&gt;</em></article>
      </div>
      <h2 className="big" style={{marginTop:80}}>Grounded in people.<br/>Curious about systems.</h2>
      <p className="lede">I'm a Nigerian Computer Science graduate from Bungudu, Zamfara, with a strong interest in software development and network operations. I enjoy balancing responsibilities, learning quickly, and turning technical challenges into clear next steps.</p>
      <p className="soft">Nationality: Nigerian · Gender: Male · Location: Bungudu, Zamfara Nigeria</p>
    </section>

    <section className="contact" id="contact">
      <p className="eyebrow">AVAILABLE FOR THE RIGHT OPPORTUNITY</p>
      <h2>Have a technical<br/>challenge? <em>Let's connect.</em></h2>
      <p>Open to roles and collaborations across network operations, cybersecurity and software development.</p>
      <div className="actions">
        <a className="btn light" href="mailto:ibraheembello31@gmail.com">Start a conversation ↗</a>
        <a className="btn ghost" href="https://github.com/IbrahimBello-666" target="_blank" rel="noreferrer">◉ See GitHub ↗</a>
      </div>
      <div className="details">
        <a href="mailto:ibraheembello31@gmail.com">✉ ibraheembello31@gmail.com ↗</a>
        <a href="tel:+2348108450264">▯ +234 810 845 0264 ↗</a>
        <a href="tel:+2348115058266">▯ +234 811 505 8266 ↗</a>
        <span>◎ Bungudu, Zamfara</span>
      </div>
    </section>

    <footer>
      <span className="brand"><span className="logo">IB</span><span><b>IBRAHIM BELLO</b><small>NETWORKS • SOFTWARE • SECURITY</small></span></span>
      <a href="https://github.com/IbrahimBello-666" target="_blank" rel="noreferrer">◉ GitHub ↗</a>
      <a href="https://hashnode.com/@Ibrahimbello" target="_blank" rel="noreferrer">Hashnode ↗</a>
      <a href="mailto:ibraheembello31@gmail.com">✉ Email ↗</a>
      <span>BUILT WITH 🤍 • BUNGUDU, NIGERIA</span>
      <span>© {new Date().getFullYear()} IBRAHIM BELLO</span>
    </footer>
  </main>
  );
}
const css = `
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0}
.page{--bg:#f4f1ea;--ink:#141414;--muted:#666;--card:#fff;--line:#ddd6c9;background:var(--bg);color:var(--ink);font-family:Inter,system-ui,sans-serif;transition:background .6s,color .6s;overflow-x:hidden}
.page.dark{--bg:#101010;--ink:#f5f2ea;--muted:#aaa;--card:#1b1b1b;--line:#333}
a{color:inherit;text-decoration:none}button{font:inherit;cursor:pointer}
.nav{position:fixed;inset:0 0 auto;z-index:50;display:flex;justify-content:space-between;align-items:center;gap:18px;padding:16px 5vw;backdrop-filter:blur(14px);background:color-mix(in srgb,var(--bg) 84%,transparent)}
.nav nav{display:flex;gap:26px;font-size:14px}.nav>button{background:none;border:0;padding:0}
.brand{display:flex;gap:12px;align-items:center}.brand>span:last-child{display:grid}.brand small{font-size:9px;letter-spacing:.15em;color:var(--muted)}
.logo{width:42px;height:42px;flex:0 0 42px;border:1.5px solid var(--ink);border-radius:50%;display:grid;place-items:center;font-weight:900}
.talk{border:1px solid var(--line);padding:11px 16px;font-weight:700;white-space:nowrap}
.toggle{display:block;width:58px;height:30px;border:2px solid var(--ink);border-radius:99px;padding:3px}
.toggle i{display:block;width:20px;height:20px;border-radius:50%;background:var(--ink);transition:.45s cubic-bezier(.7,0,.2,1.4)}
.dark .toggle i{transform:translateX(28px)}
.hero{min-height:100svh;display:grid;grid-template-columns:1.1fr .9fr;align-items:center;gap:4vw;padding:125px 5vw 60px}
.pill,.eyebrow{letter-spacing:.16em;font-size:12px;font-weight:700;color:var(--muted)}
.hero h1{font-size:clamp(46px,7vw,94px);line-height:.96;letter-spacing:-.05em;margin:22px 0 10px}
.notebook{width:min(620px,92vw);background:repeating-linear-gradient(#fff 0 34px,#cfe0ff 35px);color:#173a8f;border-radius:6px 22px 22px 6px;padding:28px 28px 28px 56px;box-shadow:0 24px 50px #0002;transform-origin:left center;animation:flip .65s cubic-bezier(.2,.9,.25,1.25);position:relative}
.notebook:before{content:"";position:absolute;left:35px;top:0;bottom:0;width:2px;background:#ff9b9b}
.notebook span{font-family:"Comic Sans MS",cursive;font-size:clamp(29px,4.5vw,56px);font-weight:700}
@keyframes flip{from{transform:perspective(900px) rotateX(-88deg) rotate(-2deg);opacity:0}to{transform:none;opacity:1}}
.intro{font-size:19px;line-height:1.65;max-width:560px;color:var(--muted)}.intro strong{color:var(--ink)}
.tag{font-size:22px;font-weight:700}.actions{display:flex;gap:12px;flex-wrap:wrap;margin:26px 0}
.btn{background:var(--ink);color:var(--bg);padding:15px 22px;border-radius:99px;font-weight:700;transition:.3s}.btn:hover{transform:translateY(-3px)}
.btn.ghost{background:transparent;color:var(--ink);border:1px solid var(--line)}.btn.light{background:#fff;color:#111}
.photoWrap{position:relative;height:min(72svh,680px)}
.arch{position:absolute;inset:4% 8% 0;background:#d9e7ff;border-radius:999px 999px 28px 28px;transition:.6s}.dark .arch{background:#24365f}
.photoWrap img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top center;border-radius:999px 999px 28px 28px;transition:filter .6s,transform .6s}
.dark .photoWrap img{filter:brightness(.82) contrast(1.12) saturate(.85)}.photoWrap:hover img{transform:scale(1.015)}
.badge{position:absolute;z-index:2;background:var(--card);border:1px solid var(--line);padding:9px 14px;border-radius:99px;font-size:11px;font-weight:800;letter-spacing:.13em;animation:float 3.5s ease-in-out infinite}
.b1{left:-6px;top:23%}.b2{right:-4px;top:47%;animation-delay:.7s}.b3{left:3%;bottom:13%;animation-delay:1.3s}.b4{right:8%;bottom:25%;animation-delay:1s}
.orbit{position:absolute;z-index:2;left:50%;bottom:5%;transform:translateX(-50%);background:#101010;color:#8ff0bd;border:1px solid #2b5;border-radius:50%;width:84px;height:84px;display:grid;place-items:center;font-weight:900;text-align:center;line-height:1.2}
@keyframes float{50%{transform:translateY(-12px) rotate(-2deg)}}
.strip{padding:90px 5vw;border-block:1px solid var(--line)}.strip h2{font-size:clamp(38px,6vw,76px);line-height:1.02;letter-spacing:-.04em}.strip em{color:#2f6fed}
.section{padding:110px 5vw}.big{font-size:clamp(44px,7vw,92px);line-height:.98;letter-spacing:-.05em;margin:18px 0}
.lede{font-size:19px;line-height:1.65;color:var(--muted);max-width:720px}
.doors{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:50px}
.door{height:380px;border:0;border-radius:180px 180px 14px 14px;color:#fff;padding:28px;text-align:left;display:flex;flex-direction:column;justify-content:space-between;position:relative;transform-origin:left center;transition:.55s cubic-bezier(.2,.9,.25,1.2);box-shadow:inset -18px 0 30px #0003,0 20px 40px #0002}
.door strong{font-size:27px;line-height:1.05}.door span{font-size:12px;letter-spacing:.14em;font-weight:800}.doorIcon{font-size:36px;font-style:normal;font-weight:800}
.door:hover{transform:perspective(900px) rotateY(-18deg) translateY(-8px)}
.door.active{transform:perspective(900px) rotateY(-38deg) translateY(-12px);outline:3px solid var(--ink);outline-offset:5px}
.knob{position:absolute;right:22px;top:52%;width:15px;height:15px;border-radius:50%;background:#ffd166;box-shadow:0 2px 8px #0006}
.doorPanel{margin-top:28px;background:var(--card);border:1px solid var(--line);border-radius:28px;padding:38px;animation:panel .5s ease}
.doorPanel h3{font-size:clamp(30px,4vw,52px);margin:10px 0}.doorPanel p{color:var(--muted);font-size:18px;line-height:1.65;max-width:760px}
@keyframes panel{from{opacity:0;transform:translateY(24px) scale(.98)}}
.stack{display:grid;gap:24px;margin-top:50px}
.card{position:sticky;background:var(--card);border:1px solid var(--line);border-radius:32px;padding:clamp(28px,5vw,56px);min-height:380px;box-shadow:0 -18px 45px #0001;overflow:hidden}
.card:nth-child(2){background:#dceaff;color:#14213d}.card:nth-child(3){background:#ffe3c2;color:#2b1a08}
.card>span{letter-spacing:.15em;font-size:12px;font-weight:800}.card h3{font-size:clamp(34px,5vw,62px);letter-spacing:-.04em;margin:18px 0}.card p{font-size:18px;line-height:1.65;max-width:680px;opacity:.78}.card a{font-weight:800}
.visual{float:right;width:min(300px,42%);min-height:190px;margin:0 0 20px 24px;border:1px solid #0002;border-radius:22px;padding:20px;background:#ffffff88;color:#14213d}
.visual span{font-size:10px;letter-spacing:.14em;font-weight:800}.visual small{color:#159947;font-weight:800}
.bars{display:flex;align-items:end;gap:8px;height:110px;margin:18px 0}.bars i{flex:1;background:#2f6fed;border-radius:8px 8px 0 0;animation:bars 1.6s ease-in-out infinite alternate}
.bars i:nth-child(1){height:35%}.bars i:nth-child(2){height:70%}.bars i:nth-child(3){height:48%}.bars i:nth-child(4){height:92%;background:#f26a1b}.bars i:nth-child(5){height:62%}.bars i:nth-child(6){height:82%}.bars i:nth-child(7){height:44%}
@keyframes bars{to{transform:scaleY(.72)}}
.eye{width:190px;height:105px;border:4px solid #14213d;border-radius:50%;display:grid;place-items:center;margin:35px auto;animation:look 3s ease-in-out infinite}
.eye i{width:52px;height:52px;border-radius:50%;background:#14213d;box-shadow:inset 0 0 0 12px #fff}
@keyframes look{0%,100%{transform:translateX(-14px)}50%{transform:translateX(14px)}}
.feed{display:grid;gap:12px}.feed i{height:42px;border-radius:14px;background:#fff;border:1px solid #0002;position:relative}.feed i:before{content:"";position:absolute;left:12px;top:10px;width:22px;height:22px;border-radius:50%;background:#f26a1b}.feed i:after{content:"";position:absolute;left:46px;top:16px;width:55%;height:9px;border-radius:99px;background:#bbb}
.result{display:flex;align-items:center;gap:18px}.result b{font-size:72px}.result small{line-height:1.4}
.github{display:flex;align-items:center;gap:18px;margin-top:28px;padding:28px;border:1px solid var(--line);border-radius:24px;background:var(--card)}.ghIcon{font-size:34px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:46px}
.skill,.impact{position:relative;background:var(--card);border:1px solid var(--line);border-radius:28px;padding:32px;min-height:240px}
.skill em{position:absolute;right:26px;top:22px;font-style:normal;font-size:25px;font-weight:800;color:#159947}
.skill h3{font-size:30px}.skill p,.impact p{color:var(--muted);line-height:1.7}
.impact b{font-size:62px;letter-spacing:-.05em}.impact em{position:absolute;right:26px;bottom:22px;font-style:normal;font-size:25px;font-weight:800;color:#159947}
.soft{margin-top:28px;color:var(--muted);line-height:2}
.year{font-size:clamp(110px,24vw,340px);font-weight:900;letter-spacing:-.08em;line-height:.85;color:transparent;-webkit-text-stroke:2px var(--ink)}
.timeline{margin-top:50px;border-left:2px solid var(--line)}
.timeline article{position:relative;padding:0 0 48px 42px}.timeline article:before{content:"";position:absolute;left:-9px;top:6px;width:16px;height:16px;border-radius:50%;background:#2f6fed}
.timeline h3{font-size:32px;margin:8px 0}.timeline p,.timeline li{color:var(--muted);line-height:1.7}
.certs{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.certs div{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:22px;display:grid;gap:8px}.certs small,.note{color:var(--muted)}
.contact{margin:0 3vw 30px;background:#141414;color:#fff;border-radius:38px;padding:100px 6vw}
.contact h2{font-size:clamp(44px,7vw,92px);line-height:.98;letter-spacing:-.05em}.contact h2 em{color:#8db4ff}.contact p{color:#bbb;font-size:18px;line-height:1.65}
.contact .btn.ghost{color:#fff;border-color:#444}.details{display:flex;gap:24px;flex-wrap:wrap;margin-top:36px;color:#ddd}
footer{padding:36px 5vw 50px;display:flex;gap:24px;flex-wrap:wrap;justify-content:space-between;align-items:center;color:var(--muted);font-size:13px}
.reveal{opacity:0;transform:translateY(36px);transition:.8s cubic-bezier(.2,.8,.2,1)}.reveal.show{opacity:1;transform:none}
@media(max-width:1100px){.nav nav,.talk{display:none}.hero{grid-template-columns:1fr;min-height:auto;padding-top:112px}.photoWrap{height:62svh;width:100%;max-width:560px;margin:auto}.doors{grid-template-columns:repeat(2,1fr)}}
@media(max-width:680px){.grid,.certs{grid-template-columns:1fr}.visual{float:none;width:100%;margin:0 0 24px}.github{flex-wrap:wrap}}
@media(max-width:560px){.doors{grid-template-columns:1fr}.door{height:300px}.brand small{display:none}}
`;