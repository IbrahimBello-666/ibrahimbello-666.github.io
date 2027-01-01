import { useEffect, useState } from "react";
const roles=["Network Operations","Cybersecurity","Web Development"];
const doors=[
 {id:"connect",no:"01",label:"CONNECT",title:"Network operations",color:"#2f6fed",text:"Configuration, radio alignment, PPPoE management and practical troubleshooting in a live ISP environment."},
 {id:"protect",no:"02",label:"PROTECT",title:"Cybersecurity & resilience",color:"#171717",text:"Network protection research, denial-of-service monitoring and a strong interest in secure systems."},
 {id:"build",no:"03",label:"BUILD",title:"Full-stack development",color:"#159947",text:"Building useful web experiences with PHP, SQL, JavaScript, HTML and CSS—from interface to data."},
 {id:"story",no:"04",label:"LEARNING BY DOING",title:"Networking Intern (SIWES)",color:"#f26a1b",text:"Supported day-to-day ISP operations, client connectivity and network expansion with a hands-on team at MegaMore Wireless Broadband."}];
const projects=[
 {type:"CYBERSECURITY • NETWORKING",title:"Preventing Denial of Service Attacks",text:"Research into effective network-protection methods, paired with a denial-of-service monitoring screen designed to support visibility and response.",result:"80%",note:"reported mitigation success in project work"},
 {type:"ANIMATION · DOCUMENTATION",title:"Eye-tracking animation",text:"An exploration of expressive interaction, documented on Hashnode.",link:"https://hashnode.com/@Ibrahimbello",cta:"Read on Hashnode"},
 {type:"FULL-STACK · PHP / MYSQL",title:"Social platform & web builds",text:"Built and managed a social networking platform on XAMPP, alongside web projects using PHP, MySQL, HTML, CSS, JavaScript and jQuery.",link:"https://github.com/IbrahimBello-666",cta:"Explore GitHub"}];
const skills=[
 ["Development","Python, PHP, SQL, JavaScript, HTML, CSS, jQuery, Full-stack web development"],
 ["Network & security","MikroTik, Ubiquiti, TP-Link, The Dude, PPPoE, Wireless links, Secure PC, Android debugging tools"],
 ["Workflow","VS Code, Notepad++, Replit, GitHub, CodeSandbox, Office software, Documentation, Report writing"]];
const certs=[["2027","NYSC Discharge Certificate",""],["2024","Cyber Security CISCO CCNA Certificate","Cybersecurity & networking"],["2023","NACOS by NITDA","Nigerian Association of Computing Students"],["2025","B.Sc. Computer Science & IT","CGPA 2.31"],["2018","Senior School Certificate Examination","SSCE"],["2017","AngularJS, HTML, & PHP Cert. by Sololearn",""]];

export default function Home(){
 const [dark,setDark]=useState(false);
 const [role,setRole]=useState(0);
 const [open,setOpen]=useState(doors[0]);
 useEffect(()=>{const t=setInterval(()=>setRole(i=>(i+1)%roles.length),2600);return()=>clearInterval(t)},[]);
 useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("show")),{threshold:.15});document.querySelectorAll(".reveal").forEach(el=>o.observe(el));return()=>o.disconnect()},[]);
 return <main className={dark?"page dark":"page"}>
  <style>{css}</style>
  <header className="nav"><a href="#home"><b>IB·</b> IBRAHIM BELLO</a><nav><a href="#doors">Expertise</a><a href="#work">Projects</a><a href="#story">My story</a><a href="#contact">Contact</a></nav><button onClick={()=>setDark(!dark)} aria-label="Toggle theme"><span className="toggle"><i/></span></button></header>

  <section className="hero" id="home">
   <div className="heroText">
    <p className="pill">● OPEN TO OPPORTUNITIES • NIGERIA</p>
    <h1>Hi, I'm Ibrahim.<br/>I am into</h1>
    <div className="notebook" key={role}><span>{roles[role]}</span></div>
    <p className="intro">I'm <strong>Ibrahim Bello</strong> — a Computer Science graduate with hands-on experience in ISP network operations and full-stack web development.</p>
    <p className="tag">Building reliable systems for a connected world.</p>
    <div className="actions"><a className="btn" href="#work">Explore my work ↗</a><a className="btn ghost" href="#contact">Get in touch ↗</a></div>
    <small>📍 Bungudu, Zamfara &nbsp; ✓ Practical, hands-on experience</small>
   </div>
   <div className="photoWrap"><div className="arch"/><img src="/profile.jpg" alt="Ibrahim Bello"/><span className="badge b1">NETWORKS</span><span className="badge b2">CODE</span><span className="badge b3">SECURITY</span></div>
  </section>

  <section className="strip reveal"><span>A PRACTICAL APPROACH</span><h2>Networks that stay up.<br/><em>Software that moves forward.</em></h2></section>

  <section className="section" id="doors">
   <p className="eyebrow">WHAT I BRING /01</p><h2 className="big">Magic happens<br/>behind the doors.</h2>
   <p className="lede">Where I make a difference. A hands-on blend of network operations, security awareness, and software development—grounded in solving real problems.</p>
   <div className="doors">{doors.map(d=><button key={d.id} onClick={()=>setOpen(d)} className={open.id===d.id?"door active":"door"} style={{background:d.color}}><span>{d.no} / {d.label}</span><strong>{d.title}</strong><i className="knob"/></button>)}</div>
   <div className="doorPanel reveal show" key={open.id}><span>{open.no} / {open.label}</span><h3>{open.title}</h3><p>{open.text}</p></div>
  </section>

  <section className="section" id="work">
   <p className="eyebrow">SELECTED WORK /02</p><h2 className="big">Projects with<br/>a purpose.</h2>
   <p className="lede">A few ways I've explored network resilience, motion, and practical web development.</p>
   <div className="stack">{projects.map((p,i)=><article className="card" key={p.title} style={{top:90+i*28}}><span>{p.type}</span><h3>{p.title}</h3><p>{p.text}</p>{p.result&&<div className="result"><b>{p.result}</b><small>{p.note}</small></div>}{p.link&&<a href={p.link} target="_blank" rel="noreferrer">{p.cta} ↗</a>}</article>)}</div>
   <a className="github" href="https://github.com/IbrahimBello-666" target="_blank" rel="noreferrer"><b>More experiments & code</b><span>Browse my repositories and ongoing work. ↗</span></a>
  </section>

  <section className="section">
   <p className="eyebrow">TOOLS OF THE TRADE /03</p><h2 className="big">Curiosity,<br/>backed by craft.</h2>
   <div className="grid">{skills.map((s,i)=><article className="skill reveal" key={s[0]}><span>0{i+1}</span><h3>{s[0]}</h3><p>{s[1]}</p></article>)}</div>
   <p className="soft">Problem-solving & troubleshooting · Attention to detail · Task management · Team collaboration · Interpersonal communication · Independent work · Professional documentation · Quick learner</p>
  </section>

  <section className="section" id="story">
   <p className="eyebrow">THE JOURNEY SO FAR /04</p><h2 className="big">Let's go back<br/>in time.</h2>
   <div className="year reveal">2025</div>
   <div className="timeline">
    <article><b>2021 — 2025</b><h3>Federal University Dutsin-Ma</h3><p>Studied Computer Science & IT — Bsc. Computer Science & IT</p></article>
    <article><b>2024</b><h3>Cyber Security CISCO CCNA Certificate</h3><p>Being a Certified Cyber security Network Associate — CCNA</p></article>
    <article><b>MEGAMORE WIRELESS BROADBAND</b><h3>Networking Intern (SIWES)</h3><ul><li>Installed and configured MikroTik, Ubiquiti and TP-Link devices.</li><li>Managed PPPoE accounts, speed limits and user access.</li><li>Set up point-to-point wireless links and aligned radios.</li><li>Documented network issues and service outages for the team.</li><li>Coordinated remote troubleshooting for client sites.</li><li>Assisted with expanding service coverage and equipment setup.</li></ul></article>
   </div>
   <div className="certs">{certs.map(c=><div key={c[1]}><b>{c[0]}</b><strong>{c[1]}</strong><small>{c[2]}</small></div>)}</div>
   <p className="note">The NYSC certificate date is shown as listed in the CV; 2027 is a future date.</p>
  </section>

  <section className="section">
   <p className="eyebrow">OUTCOMES THAT MATTER /05</p><h2 className="big">Small fixes.<br/>Real impact.</h2>
   <div className="grid">
    <article className="impact reveal"><b>80%</b><p>DoS attack mitigation success reported in network-protection project work.</p></article>
    <article className="impact reveal"><b>68%</b><p>Reduction in network downtime through quick diagnosis.</p></article>
    <article className="impact reveal"><b>BUILT +</b><p>A social networking platform using PHP and SQL on XAMPP.</p></article>
   </div>
   <h2 className="big" style={{marginTop:80}}>Grounded in people.<br/>Curious about systems.</h2>
   <p className="lede">I'm a Nigerian Computer Science graduate from Bungudu, Zamfara, with a strong interest in software development and network operations. I enjoy balancing responsibilities, learning quickly, and turning technical challenges into clear next steps.</p>
   <p className="soft">Nationality: Nigerian · Gender: Male · Location: Bungudu, Zamfara Nigeria</p>
  </section>

  <section className="contact" id="contact">
   <p className="eyebrow">AVAILABLE FOR THE RIGHT OPPORTUNITY</p>
   <h2>Have a technical<br/>challenge? <em>Let's connect.</em></h2>
   <p>Open to roles and collaborations across network operations, cybersecurity and software development.</p>
   <div className="actions"><a className="btn light" href="mailto:ibraheembello31@gmail.com">Start a conversation ↗</a><a className="btn ghost" href="https://github.com/IbrahimBello-666" target="_blank" rel="noreferrer">See GitHub ↗</a></div>
   <div className="details"><a href="mailto:ibraheembello31@gmail.com">ibraheembello31@gmail.com</a><a href="tel:+2348108450264">+234 810 845 0264</a><a href="tel:+2348115058266">+234 811 505 8266</a><span>Bungudu, Zamfara</span></div>
  </section>
  <footer><b>IB· IBRAHIM BELLO</b><span>NETWORKS • SOFTWARE • SECURITY</span><span>BUILT WITH 🤍 • BUNGUDU, NIGERIA</span><a href="https://hashnode.com/@Ibrahimbello" target="_blank" rel="noreferrer">Hashnode ↗</a><span>© {new Date().getFullYear()} IBRAHIM BELLO</span></footer>
 </main>
}