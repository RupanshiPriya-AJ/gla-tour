import React, { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Building2, Camera, Check, ChevronRight, GraduationCap, Menu, MessageCircle, Music2, Sparkles, Trophy, X } from "lucide-react";

const photos = {
  hero: "https://www.gla.ac.in/images/slider/slider1.jpg",
  campus: "https://www.gla.ac.in/images/slider/slider2.jpg",
  library: "https://www.gla.ac.in/images/library.jpg",
  hostel: "https://www.gla.ac.in/images/hostel.jpg",
  cafeteria: "https://www.gla.ac.in/images/cafeteria.jpg",
  building: "https://www.gla.ac.in/images/academice-block-vi.webp",
  class: "https://www.gla.ac.in/images/classroom.jpg",
  sports: "https://www.gla.ac.in/images/sports.jpg"
};

const courses = [
  {name:"B.Tech",duration:"4 years",eligibility:"10+2 with Physics and Mathematics; exact subject and score criteria vary by branch.",fee:"Check current programme fee",desc:"Explore engineering pathways across computing, electronics, mechanical, civil and emerging technologies.",url:"https://www.gla.ac.in/programs"},
  {name:"BBA",duration:"3–4 years",eligibility:"10+2; programme-specific minimum marks apply.",fee:"Check current programme fee",desc:"Build a foundation in management, marketing, finance, communication and entrepreneurship.",url:"https://www.gla.ac.in/programs"},
  {name:"BCA",duration:"3–4 years",eligibility:"10+2; confirm current subject and minimum-mark requirements.",fee:"Check current programme fee",desc:"Learn the fundamentals of computing, software, databases and digital technologies.",url:"https://www.gla.ac.in/programs"},
  {name:"MBA",duration:"2 years",eligibility:"A recognised bachelor's degree; selection criteria may apply.",fee:"Check current programme fee",desc:"Develop leadership, business strategy, analytics and management skills.",url:"https://www.gla.ac.in/programs"},
  {name:"B.Com",duration:"3–4 years",eligibility:"10+2; check the chosen programme's current criteria.",fee:"Check current programme fee",desc:"Study accounting, finance, taxation, business and commerce.",url:"https://www.gla.ac.in/programs"},
  {name:"B.Sc",duration:"3–4 years",eligibility:"10+2 with subjects relevant to the selected specialisation.",fee:"Check current programme fee",desc:"Explore science disciplines and build analytical and research foundations.",url:"https://www.gla.ac.in/programs"},
  {name:"Law",duration:"5 years (integrated)",eligibility:"10+2; confirm current programme-specific eligibility.",fee:"Check current programme fee",desc:"Discover legal studies, advocacy, policy and practical legal learning.",url:"https://www.gla.ac.in/programs"},
  {name:"Pharmacy",duration:"4 years (B.Pharm)",eligibility:"10+2 with Physics and Chemistry plus Mathematics or Biology; criteria apply.",fee:"Check current programme fee",desc:"Explore pharmaceutical sciences, laboratory learning and healthcare-related careers.",url:"https://www.gla.ac.in/programs"}
];

const milestones = [
  ["1998","The vision takes shape","The educational journey associated with the vision of Late Shri Ganeshi Lal Agrawal begins."],
  ["2010","University status","GLA receives university status under the Uttar Pradesh State Legislature."],
  ["2017","NAAC A Grade","A significant accreditation milestone in the university's quality journey."],
  ["2023 onwards","NAAC A+ Grade","GLA receives NAAC A+ accreditation for the 2023–2028 cycle."]
];

const locations = [
  ["University buildings","Campus architecture and academic spaces.",photos.building,"Academic spaces"],
  ["Central library","A place for reading, research and focused study.",photos.library,"Study"],
  ["Classrooms","Spaces for lectures, discussion and collaboration.",photos.class,"Learning"],
  ["Hostels","Residential facilities and student community life.",photos.hostel,"Residential"],
  ["Cafeteria","A familiar campus stop between classes.",photos.cafeteria,"Dining"],
  ["Campus grounds","Explore outdoor spaces and the wider campus.",photos.campus,"Open spaces"]
];

const clubItems = [
  [GraduationCap,"Technical communities","Collaborate, build projects and explore new technologies."],
  [Music2,"Cultural clubs","Find your stage through music, dance, theatre and celebrations."],
  [Trophy,"Sports communities","Take part in team activities, competitions and fitness."],
  [Sparkles,"Entrepreneurship","Explore innovation, ideas, mentoring and startup culture."],
  [Camera,"Photography & creative","Tell campus stories through photography, design and art."],
  [MessageCircle,"Fests & events","Experience student events, showcases and annual celebrations."]
];

function SectionTitle({tag,title,desc}) {
  return <div className="section-title"><span className="eyebrow">{tag}</span><h2>{title}</h2>{desc && <p>{desc}</p>}</div>;
}

export default function App(){
  const [menu,setMenu] = useState(false);
  const [course,setCourse] = useState(null);
  const [place,setPlace] = useState(null);
  const [reply,setReply] = useState("Hello! I'm Rupanshi, your virtual GLA tour guide. Choose a destination below and I'll help you get started.");
  const [top,setTop] = useState(false);

  useEffect(()=>{
    const scroll=()=>setTop(window.scrollY>480);
    window.addEventListener("scroll",scroll);
    return ()=>window.removeEventListener("scroll",scroll);
  },[]);

  const guide = {
    university:"GLA University is located in Mathura, Uttar Pradesh. Its journey began in 1998 and it received university status in 2010. Scroll to Our Story for the timeline.",
    courses:"You can explore B.Tech, BBA, BCA, MBA, B.Com, B.Sc, Law and Pharmacy. Select any course card to see an overview and open the official university programme page.",
    clubs:"Student life can include technical, cultural, sports, entrepreneurship and creative communities. Check with the university for current club names, recruitment and event calendars.",
    hostels:"GLA provides residential facilities. Room types, availability, fees, rules and facilities can change, so confirm the latest details directly with the university before making a decision.",
    campus:"The campus gallery highlights academic buildings, study spaces, classrooms, hostels, dining and outdoor areas. Select any image card to read its quick description."
  };

  return <div className="app">
    <div className="topline"><span>GLA UNIVERSITY · MATHURA, UTTAR PRADESH</span><a href="https://www.gla.ac.in/" target="_blank" rel="noreferrer">Official GLA website <ArrowUpRight size={13}/></a></div>
    <header className="header">
      <a className="logo" href="#home"><span className="logo-mark">G</span><span>AboutOur<strong>GLA</strong><small>EXPLORE · DISCOVER · BELONG</small></span></a>
      <button className="mobile-menu" aria-label="Toggle menu" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
      <nav className={menu?"nav open":"nav"}>
        {[["Our Story","#story"],["Courses","#courses"],["Campus","#campus"],["Clubs","#clubs"],["Meet Rupanshi","#guide"]].map(([n,h])=><a key={h} href={h} onClick={()=>setMenu(false)}>{n}</a>)}
        <a className="nav-button" href="https://www.gla.ac.in/contact-us" target="_blank" rel="noreferrer">Contact GLA <ArrowUpRight size={14}/></a>
      </nav>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-bg" style={{backgroundImage:`url(${photos.hero})`}}/>
        <div className="hero-shade"/>
        <div className="hero-content">
          <span className="hero-kicker"><i/> YOUR CAMPUS DISCOVERY STARTS HERE</span>
          <h1>Hello Everyone,<br/><em>Welcome to</em><br/>GLA University!</h1>
          <p>Your journey to discovering GLA starts here. Explore the story, academics and campus life — one stop at a time.</p>
          <div className="hero-actions"><a className="button gold" href="#story">Let's Get Started <ArrowDown size={16}/></a><a className="watch-link" href="#campus"><span>▶</span> Take a campus look</a></div>
          <div className="hero-foot"><span>AN OPEN INVITATION TO YOUR NEXT CHAPTER</span><span>SCROLL TO EXPLORE ↓</span></div>
        </div>
        <div className="hero-side">MATHURA · UTTAR PRADESH</div>
      </section>

      <section className="intro section-pad">
        <span className="eyebrow">A UNIVERSITY · A COMMUNITY · A JOURNEY</span>
        <div className="intro-row"><h2>More than a campus.<br/><em>A place to find your direction.</em></h2><div><p>Choosing a university is a big step. AboutOurGLA brings the essentials together so students, freshers and visitors can get a feel for GLA University before they arrive.</p><a className="inline-link" href="#story">Discover our story <ArrowRight size={16}/></a></div></div>
        <div className="stats"><div><b>1998</b><span>Journey began</span></div><div><b>2010</b><span>University status</span></div><div><b>A+</b><span>NAAC accreditation · 2023–28</span></div><div><b>Mathura</b><span>Uttar Pradesh, India</span></div></div>
      </section>

      <section className="story section-pad" id="story">
        <SectionTitle tag="THE STORY SO FAR" title="A legacy with a forward view." desc="From an educational vision to a university community — explore the milestones that shaped GLA."/>
        <div className="timeline">{milestones.map(([year,title,desc],i)=><article className="milestone" key={year}><div className="milestone-year">{year}</div><div className="timeline-mark"><i/></div><div className="milestone-card"><span>0{i+1} / MILESTONE</span><h3>{title}</h3><p>{desc}</p></div></article>)}</div>
        <p className="fineprint">For official institutional history and accreditation information, refer to <a href="https://www.gla.ac.in/about-us/overview" target="_blank" rel="noreferrer">GLA's overview</a> and the university's official website.</p>
      </section>

      <section className="courses section-pad" id="courses">
        <SectionTitle tag="FIND YOUR FIELD" title="Explore courses." desc="A starting point for discovering academic pathways. Select a course for a quick overview."/>
        <div className="course-grid">{courses.map((c,i)=><button className="course-card" key={c.name} onClick={()=>setCourse(c)}><span className="course-no">0{i+1}</span><span className="course-arrow"><ArrowUpRight size={18}/></span><div className="course-icon">{["⌘","◈","⌁","▤","₹","∑","§","⚕"][i]}</div><h3>{c.name}</h3><p>{c.duration}</p><span className="course-more">Explore more <ArrowRight size={15}/></span></button>)}</div>
        <p className="fineprint">Eligibility and fees vary by programme and academic year. For accurate current information, check the <a href="https://www.gla.ac.in/" target="_blank" rel="noreferrer">official GLA website</a> or contact admissions.</p>
      </section>

      <section className="campus section-pad" id="campus">
        <div className="campus-heading"><SectionTitle tag="TAKE A CLOSER LOOK" title="Explore the campus." desc="A glimpse of the spaces that shape everyday university life."/><a className="inline-link" href="https://www.gla.ac.in/" target="_blank" rel="noreferrer">GLA official website <ArrowUpRight size={16}/></a></div>
        <div className="place-grid">{locations.map(([name,desc,img,type],i)=><button className={`place-card place-${i}`} key={name} onClick={()=>setPlace({name,desc,img,type})}><img src={img} alt={name} loading="lazy" onError={e=>{e.currentTarget.src=photos.campus}}/><span className="place-overlay"/><span className="place-type">{type}</span><strong>{name}</strong><span className="place-open"><ArrowUpRight size={18}/></span></button>)}</div>
        <p className="fineprint">Photographs are illustrative campus references. Specific facilities, access and availability should be verified with GLA.</p>
      </section>

      <section className="clubs section-pad" id="clubs">
        <SectionTitle tag="LIFE BEYOND LECTURES" title="Find your people." desc="University is also about the teams, ideas and experiences you discover along the way."/>
        <div className="club-grid">{clubItems.map(([Icon,title,desc])=><article className="club-card" key={title}><span className="club-icon"><Icon size={23}/></span><h3>{title}</h3><p>{desc}</p><span className="club-rule"/></article>)}</div>
        <div className="club-bottom"><p>Curious about student life at GLA?</p><a className="button outline" href="https://www.gla.ac.in/" target="_blank" rel="noreferrer">Explore university updates <ArrowUpRight size={16}/></a></div>
      </section>

      <section className="guide-section section-pad" id="guide">
        <div className="guide-intro"><span className="eyebrow">YOUR FRIENDLY CAMPUS COMPANION</span><h2>Meet <em>Rupanshi.</em></h2><p>Not sure where to begin? Rupanshi can point you to the right section and help you explore GLA at your own pace.</p><div className="guide-status"><i/> VIRTUAL TOUR GUIDE</div></div>
        <div className="chat-panel"><div className="chat-header"><div className="avatar">R<span>✦</span></div><div><b>Rupanshi</b><small>AboutOurGLA tour guide</small></div><span className="status-dot"/></div><div className="chat-content"><div className="message"><small>RUPANSHI</small>{reply}</div><span className="choose-label">CHOOSE YOUR NEXT STOP</span><div className="guide-options"><button onClick={()=>setReply(guide.university)}>Explore University <ChevronRight size={15}/></button><button onClick={()=>setReply(guide.courses)}>Find Courses <ChevronRight size={15}/></button><button onClick={()=>setReply(guide.clubs)}>Explore Clubs <ChevronRight size={15}/></button><button onClick={()=>setReply(guide.hostels)}>Explore Hostels <ChevronRight size={15}/></button><button onClick={()=>setReply(guide.campus)}>Explore Campus <ChevronRight size={15}/></button></div><p className="chat-note">Rupanshi is an interactive guide on this website, not a live university representative. Confirm admissions and facility details with GLA.</p></div></div>
      </section>

      <section className="final-cta"><div><span className="eyebrow">READY FOR YOUR NEXT STEP?</span><h2>Your GLA story could start here.</h2><p>For admissions, programme details and campus enquiries, connect with the university directly.</p></div><a className="button gold" href="https://www.gla.ac.in/contact-us" target="_blank" rel="noreferrer">Get in touch <ArrowUpRight size={16}/></a></section>
    </main>

    <footer className="footer"><div className="footer-grid"><div className="footer-about"><a className="logo footer-logo" href="#home"><span className="logo-mark">G</span><span>AboutOur<strong>GLA</strong><small>EXPLORE · DISCOVER · BELONG</small></span></a><p>A student-friendly guide to exploring GLA University, Mathura.</p><span className="creator">CREATED BY RUPANSHI</span></div><div className="footer-links"><b>EXPLORE</b><a href="#story">Our story</a><a href="#courses">Courses</a><a href="#campus">Campus tour</a><a href="#clubs">Clubs & events</a></div><div className="footer-links"><b>USEFUL LINKS</b><a href="https://www.gla.ac.in/" target="_blank" rel="noreferrer">Official website ↗</a><a href="https://www.gla.ac.in/contact-us" target="_blank" rel="noreferrer">Contact GLA ↗</a><a href="https://www.gla.ac.in/" target="_blank" rel="noreferrer">Admissions ↗</a></div><div className="footer-links"><b>FOLLOW GLA</b><a href="https://www.instagram.com/gla_university/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.facebook.com/GLAUniversity/" target="_blank" rel="noreferrer">Facebook ↗</a><a href="https://www.linkedin.com/school/gla-university/" target="_blank" rel="noreferrer">LinkedIn ↗</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} AboutOurGLA · Independent student discovery project</span><a href="#home">Back to beginning ↑</a></div></footer>

    {top&&<button className="back-top" aria-label="Back to top" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}><ArrowUpRight size={20}/></button>}
    {course&&<div className="modal-backdrop" onClick={()=>setCourse(null)}><div className="modal" role="dialog" aria-modal="true" onClick={e=>e.stopPropagation()}><button className="modal-x" onClick={()=>setCourse(null)} aria-label="Close"><X/></button><span className="eyebrow">COURSE SNAPSHOT</span><h2>{course.name}</h2><p>{course.desc}</p><div className="modal-facts"><div><small>DURATION</small><b>{course.duration}</b></div><div><small>FEE INFORMATION</small><b>{course.fee}</b></div></div><div className="eligibility"><small>ELIGIBILITY OVERVIEW</small><p>{course.eligibility}</p></div><a className="button navy" href={course.url} target="_blank" rel="noreferrer">Visit official programme page <ArrowUpRight size={16}/></a><p className="modal-note">Always verify the latest eligibility, fee and admission details with the university.</p></div></div>}
    {place&&<div className="modal-backdrop" onClick={()=>setPlace(null)}><div className="place-modal" role="dialog" aria-modal="true" onClick={e=>e.stopPropagation()}><button className="modal-x" onClick={()=>setPlace(null)} aria-label="Close"><X/></button><img src={place.img} alt={place.name}/><div><span className="eyebrow">{place.type}</span><h2>{place.name}</h2><p>{place.desc}</p><a className="inline-link" href="https://www.gla.ac.in/" target="_blank" rel="noreferrer">More from GLA <ArrowUpRight size={16}/></a></div></div></div>}
  </div>;
}
