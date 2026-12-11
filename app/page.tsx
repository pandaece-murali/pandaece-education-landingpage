"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, BriefcaseBusiness, MoveUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const educationSegments = [
  { n: "01", title: "Preschools", detail: "Little Millennium · Early learning centres", action: "Grow Parent Enquiries", image: "https://images.openai.com/static-rsc-4/q9XHLUQoIu_6IZVC7lZk6iG6XO55ANG9CXqvI8_Ertu5ocKF70s1SfXxH2pZ3qIgq_SNa78F0X0sLXcIiYbyqwiSVuTNs0CxRiJmm-kzrtra_vHfNs9EihsDlB5F3jZoTrgQz7TmleCN_EKAE0U9C17qCirbWZAOserVtRZjtLk?purpose=inline", tint: "#f2bad8" },
  { n: "02", title: "K-12 Schools", detail: "Private schools · International schools", action: "Increase Admissions", image: "https://images.openai.com/static-rsc-4/U0vvOm2exwbeRxNZe7ZeDXYmAKJbLsaikEuwz64hR5IF5LJI18CjEOFlDDftSp7byyuQi2HYn3PwLqshbchF26O7CggmM79O74Ma0nhVmbaRiu0q3_tjsTEPXE80-lN1u4GUbNwGo_WibuvxODlO6buSIrcNGjCkhwcccBwlJDY?purpose=inline", tint: "#f5d780" },
  { n: "03", title: "Colleges", detail: "Universities · Higher education", action: "Drive Enrolments", image: "https://images.openai.com/static-rsc-4/lJ0Py-kQh07QKHuQrnM6aBNK7AMfAGJLYwWCumWYnNB9yZ1IaGzP3BAabcJERYDpHTenJI1M0-Q2VOxxZ64r7v2jqAG-pmg9eg96MUxbPGxPxdH5UGPrp6ILuZvr504iPWIm2oemnyM4619urTkAMmJW07VOSSnu8p4eS8oV2Sg?purpose=inline", tint: "#b8d6ed" },
  { n: "04", title: "Coaching Institutes", detail: "Competitive exams · Training centres", action: "Generate Quality Leads", image: "https://images.openai.com/static-rsc-4/TwHOzxIlvKOKqMdfIVsVxJiLNtyNwtrRPppGnTxOnXJJANVJ1mjnh1ymcXeRVo7pAxavTpz8h-2EXnyMKhl43CRi_uFygY8cIgQ5K58TKcsHAvo6ccO3AzokcwGsBPjhVPqNpC09D_p592GzAosOJ5eOpt8hCF2vDuYiRp8BWhE?purpose=inline", tint: "#f2ad86" },
  { n: "05", title: "EdTech Brands", detail: "Online courses · Learning platforms", action: "Scale Course Sales", image: "https://images.openai.com/static-rsc-4/8CfXQCA7-9GcCTp-2ZkcFhVZoEK36IjxPclB2oqXu8ww2fraveQWPRJFxdR-qlZvf_PP5T8BhMgMWstFpYJpPGcDIEDMzIBjR17MhtgZMfM-m7MmIzeG5uuj3Ak8ysVRAH6iaVAm0w4MdBYMXqIjnC6VbG20TuO39ZxKkOeM7rvQwUzR1hwmdWOX5DJ3sJYP?purpose=inline", tint: "#9fd9c9" },
  { n: "06", title: "Skill Development", detail: "Professional training · Certification", action: "Boost Registrations", image: "https://images.openai.com/static-rsc-4/53gsmFGQA0km24y7VZS7rtRPwH6VzoJ69Nw-2m8pSIllevp1_Tn49MX74Hk93HHmKsvor__LMSf3Ic5pv_MGPemZoE-akmV5m7Pp5Ku3t-WQv2TD4v1HOmX7mffmyX1i6wagoKTA5SynajVoAG0ILA0wj9Z9rmblE-3TcXIscF0?purpose=inline", tint: "#c8b4e6" },
];

const growthSteps = [
  { n: "01", title: "Get discovered", detail: "Reach families and students actively exploring their next step.", tag: "AWARENESS", color: "#f4b7e7", shape: "growth-sun" },
  { n: "02", title: "Capture interest", detail: "Turn the right clicks into clear, qualified student enquiries.", tag: "LEAD GENERATION", color: "#ff9c60", shape: "growth-orbit" },
  { n: "03", title: "Build confidence", detail: "Guide every family with timely, relevant follow-ups.", tag: "AUTOMATION", color: "#9ee6d1", shape: "growth-grid" },
  { n: "04", title: "Grow admissions", detail: "Make it easier for prospective students to take the next step.", tag: "ENROLMENT", color: "#c3b4f2", shape: "growth-bloom" },
];

const careProfiles = [
  { name: "Ira", age: 4, place: "Preschool", caption: "Ready for a bright first day", status: "New Student Enquiry", note: "Quality lead received", image: "https://framerusercontent.com/images/vEZDmXoGrYh25lkoIwZfDGjv3s.png?height=1350&width=1080", color: "#dfebf6" },
  { name: "Aarav", age: 14, place: "K-12 school", caption: "Finding the right school fit", status: "Student Journey Started", note: "Next step · campus visit", image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&q=85", color: "#c8d9e5" },
  { name: "Diya", age: 19, place: "College", caption: "Planning her next chapter", status: "Admission Follow-up", note: "Next interaction scheduled", image: "https://webfiles.amrita.edu/2026/04/students-mysuru.jpg", color: "#e5edf8" },
];

const dayPalettes = [
  { name: "Performance", accent: "#fa86c3", flame: "#ff5539", lagoon: "#20bfae", citrus: "#ffd33d" },
  { name: "Admissions", accent: "#ff5539", flame: "#f38b21", lagoon: "#fa86c3", citrus: "#ffd33d" },
  { name: "Lead generation", accent: "#20bfae", flame: "#fa86c3", lagoon: "#1586ba", citrus: "#ffd33d" },
  { name: "Automation", accent: "#ffd33d", flame: "#ff5539", lagoon: "#20bfae", citrus: "#e1ec45" },
];

function PandaeceLogoMark() {
  return <svg className="panda-mark" viewBox="0 0 100 100" role="img" aria-label="PANDAeCe panda logo">
    <circle cx="50" cy="50" r="47" fill="#fff" stroke="#efa21e" strokeWidth="2.5" />
    <path d="M27 31c-8-11-19-2-14 8 3 6 9 8 15 6m31-14c7-12 19-5 15 6-2 6-8 9-14 8" fill="#111" />
    <ellipse cx="49" cy="51" rx="25" ry="23" fill="#111" />
    <ellipse cx="49" cy="54" rx="17" ry="14" fill="#fff" />
    <ellipse cx="39" cy="50" rx="4" ry="6" fill="#111" /><ellipse cx="59" cy="50" rx="4" ry="6" fill="#111" />
    <path d="M46 58q3-5 7 0l-3 3zM44 64q6 5 11 0" fill="none" stroke="#111" strokeWidth="3" strokeLinecap="round" />
    <path d="M24 76h45l-5 8H23z" fill="#2363d9" /><path d="M32 72h35l-3 4H30z" fill="#f4a51d" />
    <circle cx="34" cy="87" r="3" fill="#f4a51d" /><circle cx="59" cy="87" r="3" fill="#f4a51d" />
    <text x="50" y="79" textAnchor="middle" fontSize="11" fontWeight="900" fill="#e95a20">eCe</text>
  </svg>;
}

function PandaeceWordmark() {
  return <span className="panda-wordmark"><span>PANDA</span><span>eCe</span></span>;
}

export default function Home() {
  const heroSectionRef = useRef<HTMLElement>(null);
  const reelRef = useRef<HTMLElement>(null);
  const [activeProfile, setActiveProfile] = useState(1);
  const [activePalette, setActivePalette] = useState(0);
  const [bookPage, setBookPage] = useState(0);
  const [isBookPaused, setIsBookPaused] = useState(false);
  const lastBookWheelRef = useRef(0);
  const bookPages = [
    { tab: "About", label: "01 / OUR STORY", title: "Education deserves a growth partner.", copy: "PANDAeCe brings education brands and the right students together with clear strategy, thoughtful creative and measurable marketing.", rows: [["01", "Listen first", "Understand your goals and audience"], ["02", "Find your story", "Make your difference clear"], ["03", "Reach the right people", "Build trust across every channel"], ["04", "Keep improving", "Learn from real performance"]] },
    { tab: "Services", label: "02 / WHAT WE DO", title: "Every step, working together.", copy: "One joined-up approach connects awareness, enquiry generation and timely follow-up, so interest can become an application and an admission.", rows: [["01", "Performance marketing", "Reach prospective students"], ["02", "Lead generation", "Capture quality enquiries"], ["03", "Marketing automation", "Follow up at the right time"], ["04", "Growth analytics", "See what moves admissions"]] },
    { tab: "Who we help", label: "03 / WHO WE HELP", title: "Built for every learning journey.", copy: "From a child’s first classroom to a new career, we support education teams who want to grow with purpose.", rows: [["01", "Preschools", "Help families find the right beginning"], ["02", "Schools & colleges", "Grow applications and enrolments"], ["03", "Coaching", "Connect learners to the next step"], ["04", "EdTech", "Scale learning and course growth"]] },
  ];
  useEffect(() => {
    if (isBookPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setBookPage((page) => (page + 1) % bookPages.length), 5000);
    return () => window.clearInterval(timer);
  }, [isBookPaused, bookPages.length]);
  const { scrollYProgress } = useScroll({ target: reelRef, offset: ["start start", "end end"] });
  const { scrollYProgress: heroScrollProgress } = useScroll({ target: heroSectionRef, offset: ["start start", "end start"] });
  const featureSectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress: featureScrollProgress } = useScroll({ target: featureSectionRef, offset: ["start start", "end end"] });
  const growthSectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress: growthScrollProgress } = useScroll({ target: growthSectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-16%"]);
  const heroCopyY = useTransform(heroScrollProgress, [0, 1], [0, -48]);
  const heroArtY = useTransform(heroScrollProgress, [0, 1], [0, -82]);
  const heroArtRotate = useTransform(heroScrollProgress, [0, 1], [0, 7]);
  const prefersReducedMotion = useReducedMotion();
  const planetY = useTransform(featureScrollProgress, [0, 1], [100, -70]);
  const flowerY = useTransform(featureScrollProgress, [0, 1], [-70, 60]);
  const ringY = useTransform(featureScrollProgress, [0, 1], [55, -95]);
  const featureRotate = useTransform(featureScrollProgress, [0, 1], [-12, 24]);
  const growthY = useTransform(growthScrollProgress, [0, 1], ["0%", "-48%"]);

  return (
    <main>
      <nav className="nav-wrap">
        <a href="#home" className="brand panda-brand nav-brand"><PandaeceLogoMark /><span><PandaeceWordmark /><small>EDUCATION GROWTH</small></span></a>
        <div className="nav-links"><a href="#work">Who we help</a><a href="#animate">Our approach</a><a href="#about">About</a><a href="#contact">Contact</a></div>
        <a className="availability nav-cta" href="mailto:hello@pandaece.com">Let&apos;s talk <span>↗</span></a>
      </nav>

      <section className="portfolio-hero" id="home" ref={heroSectionRef}>
        <div className="portfolio-card">
          <div className="portfolio-topline"><a className="portfolio-logo panda-portfolio-logo" href="#home"><PandaeceLogoMark /><PandaeceWordmark /></a><span className="portfolio-status"><i /> EDUCATION GROWTH</span><span className="portfolio-file"><b>▰</b><span>PANDAeCe<small>EDUCATION MARKETING</small></span></span></div>
          <div className="portfolio-layout">
            <motion.div className="portfolio-copy" style={prefersReducedMotion ? undefined : { y: heroCopyY }}><span className="portfolio-kicker"><i /> YOUR EDUCATION GROWTH PARTNER</span><h1>Hey,<br />Education<br />Brands.</h1><div className="portfolio-role">Grow Student Admissions.</div><span className="portfolio-subtitle">MARKETING THAT FILLS CLASSROOMS.</span><p>At PANDAeCe, we turn education brands into student acquisition engines through performance marketing, lead generation and marketing automation.</p><a className="portfolio-cta" href="#contact">Grow Your Institution <span>↗</span></a></motion.div>
            <motion.div className="portfolio-art" aria-label="Indian students and education team collaborating" role="img" style={prefersReducedMotion ? undefined : { y: heroArtY, rotate: heroArtRotate }}>
              <div className="portrait-frame"><div className="portrait-photo" /><span className="portrait-shape shape-sun">✦</span><span className="portrait-shape shape-flower">✿</span><span className="portrait-shape shape-star">✳</span><span className="portrait-scribble">〰</span><span className="portrait-flight-tag" aria-hidden="true"><small>STUDENT</small><b>GROWTH <i>↗</i></b></span></div>
              <div className="portrait-caption"><b>PANDAeCe EDUCATION</b><span>STUDENT GROWTH IN MOTION ↗</span></div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="audience-marquee" aria-label="Education sectors PANDAeCe works with">
        <span className="visually-hidden">Little Millennium – Preschools. K-12 Schools. Colleges & Universities. Coaching & EdTech. Partner With Us.</span>
        <div className="audience-marquee-window">
          {[0, 1].map((copy) => <div className="audience-marquee-track" aria-hidden={copy === 1} key={copy}>
            <span className="audience-item audience-lm-logo" aria-label="Little Millennium, the first big step"><span className="lm-flower" aria-hidden="true">✿</span><span className="lm-lockup"><span className="lm-little" aria-hidden="true"><i>L</i><i>I</i><i>T</i><i>T</i><i>L</i><i>E</i></span><strong>Millennium</strong><small>THE FIRST BIG STEP</small></span><span className="lm-sector">Preschools</span></span><i className="audience-separator">✳</i>
            <span className="audience-item">K-12 <small>Schools</small></span><i className="audience-separator">✳</i>
            <span className="audience-item">Colleges <small>&amp; Universities</small></span><i className="audience-separator">✳</i>
            <span className="audience-item">Coaching <small>&amp; EdTech</small></span><i className="audience-separator">✳</i>
            {copy === 0 ? <a className="audience-partner" href="#contact">Partner With Us <span>↗</span></a> : <span className="audience-partner">Partner With Us <span>↗</span></span>}
            <i className="audience-separator">✳</i>
          </div>)}
        </div>
      </section>

      <section className="animate-section" id="animate" aria-labelledby="animate-title">
        <div className="animate-topline"><span>PANDAeCe EDUCATION</span><span>SCROLL TO GROW ↘</span></div>
        <div className="animate-stage">
          <div className="animate-pinwheel" aria-hidden="true"><i /><i /><i /><i /></div>
          <motion.h2 id="animate-title" aria-label="Empower Education" initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.6 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.2 } } }}>
            {["Empower", "Education."].map((word, wordIndex) => <motion.span className={`animate-word animate-word-${wordIndex}`} key={word} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.032, delayChildren: 0.05 } } }}>
              {word.split("").map((letter, index) => <motion.span className="animate-letter" aria-hidden="true" key={`${word}-${index}`} variants={{ hidden: { y: "115%", opacity: 0, rotateX: -75 }, visible: { y: "0%", opacity: 1, rotateX: 0, transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] } } }}>{letter}</motion.span>)}
            </motion.span>)}
            <span className="visually-hidden">Empower Education</span>
          </motion.h2>
          <svg className="animate-squiggle" viewBox="0 0 160 230" fill="none" aria-hidden="true"><path d="M83 5C17 23 141 34 75 56C11 78 145 87 79 111C17 134 147 144 79 167C14 190 144 199 84 225" stroke="url(#squiggle-gradient)" strokeWidth="24" strokeLinecap="round"/><defs><linearGradient id="squiggle-gradient" x1="54" y1="3" x2="115" y2="218" gradientUnits="userSpaceOnUse"><stop stopColor="#9C67FF"/><stop offset=".55" stopColor="#E985F5"/><stop offset="1" stopColor="#FF8EAA"/></linearGradient></defs></svg>
        </div>
        <div className="animate-bottomline"><p>Empowering institutions. <em>Growing futures.</em></p><a href="#contact">GROW WITH PANDAeCe <span>↗</span></a></div>
      </section>

      <section className="animate-feature-section" ref={featureSectionRef} aria-labelledby="growth-capabilities-title">
        <div className="animate-feature-stage">
          <div className="feature-copy">
            <motion.span className="feature-tag feature-tag-pink" initial={{ y: 38, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: false, amount: 0.55 }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>Education Growth</motion.span>
            <motion.span className="feature-tag feature-tag-orange" initial={{ y: 38, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: false, amount: 0.55 }} transition={{ duration: 0.72, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}>From first click to enrolment</motion.span>
            <h2 id="growth-capabilities-title">We connect performance marketing, lead generation and automation to help education brands reach the right families, build trust and grow admissions.</h2>
          </div>
          <div className="feature-scene" aria-hidden="true">
            <motion.div className="feature-ring" style={{ y: ringY, rotate: featureRotate }} />
            <motion.div className="feature-flower" style={{ y: flowerY, rotate: featureRotate }}><i /><i /><i /><i /></motion.div>
            <motion.div className="feature-hourglass" style={{ y: ringY, rotate: featureRotate }} />
            <motion.div className="feature-diamond" style={{ y: flowerY, rotate: featureRotate }} />
            <motion.div className="feature-planet" style={{ y: planetY }} />
          </div>
        </div>
      </section>

      <section className="dazura-section" aria-labelledby="dazura-title" style={{ "--dazura-pink": dayPalettes[activePalette].accent, "--dazura-flame": dayPalettes[activePalette].flame, "--dazura-teal": dayPalettes[activePalette].lagoon, "--dazura-yellow": dayPalettes[activePalette].citrus } as React.CSSProperties}>
        <div className="dazura-page">
          <div className="dazura-hero">
            <div className="dazura-copy"><span className="dazura-version"><i /><i /><i /><i /> PANDAeCe · EDUCATION GROWTH</span><h2 id="dazura-title">Turn Student<br />Interest Into<br /><span className="admission-line"><span className="headline-highlight highlight-yellow">Real</span> <span className="headline-highlight highlight-flame">Admissions.</span></span></h2><p>PANDAeCe helps preschools, schools, colleges and EdTech brands attract quality student enquiries, increase admissions and scale through performance-driven digital marketing.</p><div className="dazura-ctas"><a className="dazura-primary" href="#contact">Grow Your Admissions <span>→</span></a><a className="dazura-secondary" href="#about">Explore Our Services</a></div><div className="dazura-rating"><span>↗</span><p>Performance-focused education marketing</p></div></div>
            <div className="dazura-visual"><div className="color-dial" aria-label="Choose a campaign palette">{dayPalettes.map((palette, index) => <button key={palette.name} className={`dial-stop dial-stop-${index}`} aria-label={`Choose ${palette.name} palette`} aria-pressed={activePalette === index} onClick={() => setActivePalette(index)}><i /></button>)}<span className="dial-label label-pink">PERFORMANCE</span><span className="dial-label label-flame">ADMISSIONS</span><span className="dial-label label-lagoon">LEAD GEN</span><span className="dial-label label-citrus">AUTOMATION</span></div>
              <div className="phone-device"><div className="phone-side-button" /><div className="phone-screen"><div className="phone-status"><span>9:41</span><span>● ▰</span></div><div className="phone-island" /><div className="phone-greeting"><span className="phone-theme-chip"><i /> {dayPalettes[activePalette].name}</span><small>TODAY · ADMISSIONS</small><b>New student enquiries</b><span className="phone-day-count">24 new leads</span><div className="phone-progress"><i /></div></div><div className="phone-tasks">{[["08:30","New student enquiry","B.Tech · Jaipur","yellow"],["10:00","Follow-up scheduled","Parent call · 10 min","flame"],["12:15","Campus visit booked","MBA · Mumbai","teal"],["15:00","Application started","School · Grade 8","pink"],["16:15","Fee reminder sent","2 applications","flame"]].map(([time,title,caption,tone]) => <div className={`phone-task task-${tone}`} key={title}><span>{time}</span><div><b>{title}</b><small>{caption}</small></div></div>)}</div><div className="phone-focus"><span>Admissions dashboard</span><b>LIVE</b></div></div></div>
              <p className="dial-instruction">TURN QUALITY ENQUIRIES INTO ADMISSIONS</p>
            </div>
          </div>
          <div className="dazura-proof education-proof"><span>GROWING EDUCATION BUSINESSES ACROSS</span><div className="education-markets"><b>Preschools</b><b>Schools</b><b>Colleges</b><b>EdTech</b></div></div>
        </div>
      </section>


      <section className="care-section" aria-labelledby="care-title">
        <div className="care-window">
          <div className="care-copy"><span className="care-kicker"><i /> GROWTH THAT INSPIRES</span><h2 id="care-title">Every Student&apos;s<br />Journey Starts Here.</h2><p className="care-description">Helping educational institutions reach more students, generate quality enquiries and turn aspirations into admissions.</p><div className="care-actions"><a href="#contact">Grow Your Admissions <span>↗</span></a><a href="#about">Our Services</a></div></div>
          <div className="care-orbit orbit-large" /><div className="care-orbit orbit-small" />
          {(() => {
            const center = careProfiles[activeProfile];
            const left = careProfiles[(activeProfile + careProfiles.length - 1) % careProfiles.length];
            const right = careProfiles[(activeProfile + 1) % careProfiles.length];
            return <div className="care-people">
              <div className="care-side care-left"><div className="care-toast"><span>✓</span><div><b>{left.status}</b><small>{left.note}</small></div></div><div key={left.name} className="care-portrait small-portrait" style={{ backgroundImage: `url("${left.image}")`, backgroundColor: left.color }} role="img" aria-label={`${left.name}, ${left.age}, ${left.place}`} /><strong>{left.name}, {left.age} · {left.place}</strong><small>{left.caption}</small></div>
              <button className="care-arrow arrow-left" onClick={() => setActiveProfile((activeProfile + careProfiles.length - 1) % careProfiles.length)} aria-label="Previous student">←</button>
              <div className="care-center"><div key={center.name} className="care-portrait main-portrait" style={{ backgroundImage: `url("${center.image}")`, backgroundColor: center.color }} role="img" aria-label={`${center.name}, ${center.age}, ${center.place}`} /><div className="sound-rings"><i /><i /><i /></div><div className="care-toast center-toast"><span>✓</span><div><b>{center.status}</b><small>{center.note}</small></div></div></div>
              <button className="care-arrow arrow-right" onClick={() => setActiveProfile((activeProfile + 1) % careProfiles.length)} aria-label="Next student">→</button>
              <div className="care-side care-right"><div className="care-toast"><span>✓</span><div><b>{right.status}</b><small>{right.note}</small></div></div><div key={right.name} className="care-portrait small-portrait" style={{ backgroundImage: `url("${right.image}")`, backgroundColor: right.color }} role="img" aria-label={`${right.name}, ${right.age}, ${right.place}`} /><strong>{right.name}, {right.age} · {right.place}</strong><small>{right.caption}</small></div>
            </div>;
          })()}
          <span className="care-footnote">CLEMENTINE · CARE, MADE CLEAR</span>
        </div>
      </section>

      <section className="intro section-pad book-section" id="about" aria-labelledby="about-book-title">
        <div className="section-kicker"><span>01 / ABOUT PANDAeCe</span><span>PAGES FLIP AUTOMATICALLY · HOVER TO PAUSE</span></div>
        <div className="book-stage">
          <div className="binder-book" onMouseEnter={() => setIsBookPaused(true)} onMouseLeave={() => setIsBookPaused(false)} onFocusCapture={() => setIsBookPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsBookPaused(false); }} onWheel={(event) => { const direction = Math.sign(event.deltaY); const nextPage = bookPage + direction; if (!direction || nextPage < 0 || nextPage >= bookPages.length || Date.now() - lastBookWheelRef.current < 650) return; event.preventDefault(); lastBookWheelRef.current = Date.now(); setBookPage(nextPage); }}>
            <div className="book-back-pages" aria-hidden="true"><i /><i /><i /></div>
            <article className="book-left-page">
              <div className="book-page-meta"><span>PANDAeCe EDUCATION</span><span>2026 — GROWING TOGETHER</span></div>
              <div className="book-profile-copy"><span className="book-kicker">YOUR EDUCATION GROWTH PARTNER</span><h2 id="about-book-title">PANDAeCe</h2><p>We help ambitious education brands grow with the students who are right for them.</p></div>
              <div className="book-photo" role="img" aria-label="Indian students learning together" style={{ backgroundImage: `url("${careProfiles[1].image}")` }}><span>EDUCATION · CONNECTION · GROWTH</span></div>
              <div className="book-left-footer"><span>OUR PURPOSE</span><b>More opportunities.<br />More student success.</b><span className="book-page-number">01</span></div>
            </article>
            <div className="book-rings" aria-hidden="true"><i /><i /><i /><i /></div>
            <article className="book-right-page" key={bookPage}>
              <div className="book-page-meta"><span>{bookPages[bookPage].label}</span><span>ABOUT PANDAeCe</span></div>
              <span className="book-section-eyebrow">{bookPages[bookPage].tab.toUpperCase()} · EDUCATION GROWTH</span>
              <h3>{bookPages[bookPage].title}</h3>
              <p className="book-page-copy">{bookPages[bookPage].copy}</p>
              <div className="book-contents-list">{bookPages[bookPage].rows.map(([number, title, detail]) => <div className="book-content-row" key={number}><span>{number}</span><b>{title}</b><small>{detail}</small><i>↗</i></div>)}</div>
              <div className="book-page-controls"><span>SELECT A TAB OR TURN THE PAGE</span><div><button onClick={() => setBookPage((bookPage + bookPages.length - 1) % bookPages.length)} aria-label="Turn to previous page">←</button><span>{String(bookPage + 1).padStart(2, "0")} / {String(bookPages.length).padStart(2, "0")}</span><button onClick={() => setBookPage((bookPage + 1) % bookPages.length)} aria-label="Turn to next page">→</button></div></div>
            </article>
            <nav className="book-tabs" aria-label="About PANDAeCe pages">{bookPages.map((page, index) => <button key={page.tab} className={bookPage === index ? "active" : ""} onClick={() => setBookPage(index)} aria-pressed={bookPage === index}>{page.tab}</button>)}</nav>
          </div>
          <p className="book-hint"><span>↕</span> USE THE TABS OR ARROWS TO TURN THE PAGES</p>
        </div>
      </section>

      <section className="work-reel" id="work" ref={reelRef}>
        <div className="work-sticky">
          <div className="work-heading"><div><span className="eyebrow">02 / EDUCATION WE HELP GROW</span><h2>Growing the future<br /><em>of education.</em></h2></div><span className="reel-hint"><ArrowDownRight size={18} /> KEEP SCROLLING<br />EXPLORE OUR EDUCATION SEGMENTS</span></div>
          <div className="segment-rope" aria-hidden="true" />
          <motion.div className="project-track" style={{ x }}>
            {educationSegments.map((segment) => <a className="segment-card" href="#contact" key={segment.n} style={{ "--segment-tint": segment.tint } as React.CSSProperties}>
              <span className="segment-string"><i /></span><span className="segment-index">/{segment.n}</span>
              <div className="segment-visual" style={{ backgroundColor: segment.tint, backgroundImage: `linear-gradient(180deg, #12121203 48%, #12121230 100%), url("${segment.image}")` }} role="img" aria-label={`${segment.title} education community`}><span className="segment-visual-title">{segment.title}</span></div>
              <span className="segment-swatches"><i /><i /><i /><i /></span>
              <div className="segment-info"><h3>{segment.title}</h3><span className="segment-detail">{segment.detail}</span><span className="segment-action">{segment.action} <MoveUpRight size={16} /></span></div>
            </a>)}
          </motion.div>
          <div className="reel-progress"><span>01</span><div><motion.i style={{ scaleX: scrollYProgress, transformOrigin: "left" }} /></div><span>06</span></div>
        </div>
      </section>

      <section className="growth-story" ref={growthSectionRef} aria-labelledby="growth-story-title">
        <div className="growth-story-stage">
          <div className="growth-story-copy"><span className="growth-story-label">03 / THE STUDENT GROWTH JOURNEY</span><h2 id="growth-story-title">From first click<br />to <em>first day.</em></h2><p>Turn student interest into measurable growth with marketing that supports every step from discovery to enrolment.</p><a href="#contact">Build your growth plan <span>↗</span></a><span className="growth-scroll-note">KEEP SCROLLING TO FOLLOW THE JOURNEY ↓</span></div>
          <div className="growth-story-viewport"><div className="growth-story-glow" /><motion.div className="growth-step-track" style={{ y: growthY }}>{growthSteps.map((step) => <article className={`growth-step ${step.shape}`} key={step.n} style={{ "--step-color": step.color } as React.CSSProperties}><div className="growth-step-top"><span>{step.n} / PANDAeCe</span><span className="growth-step-mark" aria-hidden="true"><i /><i /><i /><i /></span></div><span className="growth-step-tag">{step.tag}</span><h3>{step.title}</h3><p>{step.detail}</p><div className="growth-step-art" aria-hidden="true"><i /><i /><i /><i /></div></article>)}</motion.div></div>
        </div>
      </section>

      <section className="approach section-pad final-cta" aria-labelledby="final-cta-title">
        <div className="final-cta-panel" style={{ "--cta-image": `url("${educationSegments[1].image}")` } as React.CSSProperties} onPointerMove={(event) => { const bounds = event.currentTarget.getBoundingClientRect(); event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`); event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`); event.currentTarget.dataset.pointerActive = "true"; }} onPointerLeave={(event) => { event.currentTarget.dataset.pointerActive = "false"; }}>
          <span className="cta-cursor-follow" aria-hidden="true">LET&apos;S GROW <i>↗</i></span>
          <div className="final-cta-headline-wrap"><h2 id="final-cta-title">Get noticed by<br />the <span className="cta-word-success">right students.</span></h2></div>
          <div className="cta-result cta-result-1"><i>↗</i><span><b>New Student Enquiry</b><small>Quality lead received</small></span></div><div className="cta-result cta-result-2"><i>✓</i><span><b>Admission Lead Generated</b><small>Qualified student lead</small></span></div><div className="cta-result cta-result-3"><i>↗</i><span><b>Campaign Optimized</b><small>Performance improving</small></span></div><div className="cta-result cta-result-4"><i>✓</i><span><b>Lead Follow-up Active</b><small>Next interaction scheduled</small></span></div><div className="cta-result cta-result-5"><i>✦</i><span><b>Quality Leads Received</b><small>Ready for admissions</small></span></div>
          <p className="final-cta-copy">PANDAeCe is a performance marketing agency helping preschools, schools, colleges and EdTech brands generate quality enquiries, increase admissions and achieve measurable growth.</p>
          <div className="final-cta-actions"><a className="final-cta-primary" href="#contact">Book a Growth Call <span>↗</span></a><a className="final-cta-secondary" href="#work">Explore Our Services <span>↗</span></a></div>
        </div>
      </section>

      <footer className="footer" id="contact"><div className="footer-top"><span>READY WHEN YOU ARE</span></div><div className="footer-main"><div className="footer-planet" aria-hidden="true" /><span className="footer-ready-pill"><i /> EDUCATION GROWTH, BUILT TO PERFORM</span><h2 className="footer-title">Ready to grow<br />your institution?</h2><p className="footer-description">Get a clear plan to reach more students, generate quality enquiries and grow admissions.</p><a className="footer-primary" href="mailto:hello@pandaece.com?subject=Growth%20Strategy%20Call">Book a Growth Strategy Call <span>→</span></a></div><div className="footer-bottom"><a className="brand panda-brand" href="#home"><PandaeceLogoMark /><PandaeceWordmark /></a><span>STRATEGY, STORYTELLING & STUDENT GROWTH</span><div className="socials"><a href="https://linkedin.com" aria-label="Professional profile"><BriefcaseBusiness size={17} /></a><a href="mailto:hello@pandaece.com" aria-label="Email"><ArrowUpRight size={18} /></a></div></div></footer>
    </main>
  );
}
