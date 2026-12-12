"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, MoveUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const educationSegments = [
  { n: "01", title: "Preschools", detail: "Little Millennium · Early learning centres", action: "Grow Parent Enquiries", image: "https://images.openai.com/static-rsc-4/q9XHLUQoIu_6IZVC7lZk6iG6XO55ANG9CXqvI8_Ertu5ocKF70s1SfXxH2pZ3qIgq_SNa78F0X0sLXcIiYbyqwiSVuTNs0CxRiJmm-kzrtra_vHfNs9EihsDlB5F3jZoTrgQz7TmleCN_EKAE0U9C17qCirbWZAOserVtRZjtLk?purpose=inline", tint: "#f2bad8" },
  { n: "02", title: "K-12 Schools", detail: "Private schools · International schools", action: "Increase Admissions", image: "https://images.openai.com/static-rsc-4/U0vvOm2exwbeRxNZe7ZeDXYmAKJbLsaikEuwz64hR5IF5LJI18CjEOFlDDftSp7byyuQi2HYn3PwLqshbchF26O7CggmM79O74Ma0nhVmbaRiu0q3_tjsTEPXE80-lN1u4GUbNwGo_WibuvxODlO6buSIrcNGjCkhwcccBwlJDY?purpose=inline", tint: "#f5d780" },
  { n: "03", title: "Colleges", detail: "Universities · Higher education", action: "Drive Enrolments", image: "https://images.openai.com/static-rsc-4/lJ0Py-kQh07QKHuQrnM6aBNK7AMfAGJLYwWCumWYnNB9yZ1IaGzP3BAabcJERYDpHTenJI1M0-Q2VOxxZ64r7v2jqAG-pmg9eg96MUxbPGxPxdH5UGPrp6ILuZvr504iPWIm2oemnyM4619urTkAMmJW07VOSSnu8p4eS8oV2Sg?purpose=inline", tint: "#b8d6ed" },
  { n: "04", title: "Coaching Institutes", detail: "Competitive exams · Training centres", action: "Generate Quality Leads", image: "https://images.openai.com/static-rsc-4/TwHOzxIlvKOKqMdfIVsVxJiLNtyNwtrRPppGnTxOnXJJANVJ1mjnh1ymcXeRVo7pAxavTpz8h-2EXnyMKhl43CRi_uFygY8cIgQ5K58TKcsHAvo6ccO3AzokcwGsBPjhVPqNpC09D_p592GzAosOJ5eOpt8hCF2vDuYiRp8BWhE?purpose=inline", tint: "#f2ad86" },
  { n: "05", title: "EdTech Brands", detail: "Online courses · Learning platforms", action: "Scale Course Sales", image: "https://images.openai.com/static-rsc-4/8CfXQCA7-9GcCTp-2ZkcFhVZoEK36IjxPclB2oqXu8ww2fraveQWPRJFxdR-qlZvf_PP5T8BhMgMWstFpYJpPGcDIEDMzIBjR17MhtgZMfM-m7MmIzeG5uuj3Ak8ysVRAH6iaVAm0w4MdBYMXqIjnC6VbG20TuO39ZxKkOeM7rvQwUzR1hwmdWOX5DJ3sJYP?purpose=inline", tint: "#9fd9c9" },
  { n: "06", title: "Skill Development", detail: "Professional training · Certification", action: "Boost Registrations", image: "https://images.openai.com/static-rsc-4/53gsmFGQA0km24y7VZS7rtRPwH6VzoJ69Nw-2m8pSIllevp1_Tn49MX74Hk93HHmKsvor__LMSf3Ic5pv_MGPemZoE-akmV5m7Pp5Ku3t-WQv2TD4v1HOmX7mffmyX1i6wagoKTA5SynajVoAG0ILA0wj9Z9rmblE-3TcXIscF0?purpose=inline", tint: "#c8b4e6" },
];
const whoWeHelpSegments = [
  { ...educationSegments[0], title: "Pre-Schools & Play Schools", detail: "Early learning · Play-based education" },
  { ...educationSegments[1], title: "K-12 Schools", detail: "Private · International · Day schools" },
  { ...educationSegments[2], title: "Colleges & Universities", detail: "Undergraduate · Postgraduate programmes" },
  { ...educationSegments[3], title: "Coaching & Test-Prep Centers", detail: "Competitive exams · Entrance preparation" },
  { ...educationSegments[4], title: "EdTech & Online Programs", detail: "Online courses · Digital learning platforms" },
  { ...educationSegments[5], title: "Skill & Certification Academies", detail: "Professional skills · Career credentials" },
  { ...educationSegments[2], n: "07", title: "B-Schools & MBA Institutes", detail: "MBA · Management programmes", action: "Attract Applicants" },
  { ...educationSegments[1], n: "08", title: "Franchise Education Brands", detail: "Multi-location · Franchise growth", action: "Grow Across Locations" },
];



function PandaeceLogoMark() {
  return <Image className="panda-mark" src="/pandaece-circle-logo.png" alt="PANDAeCe circular logo" width={236} height={236} />;
}

function PandaeceWordmark() {
  return <span className="panda-wordmark"><span>PANDA</span><span>eCe</span></span>;
}

export default function Home() {
  const heroSectionRef = useRef<HTMLElement>(null);
  const reelRef = useRef<HTMLElement>(null);
  const [solutionFocus, setSolutionFocus] = useState<"others" | "pandaece">("pandaece");
  const bookSectionRef = useRef<HTMLElement>(null);
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  const [bookPage, setBookPage] = useState(0);
  const lastBookWheelRef = useRef(0);
  const bookPageRef = useRef(0);
  const bookTouchStartRef = useRef<{ x: number; y: number; canTurn: boolean } | null>(null);
  const bookPages = [
    { tab: "Little Millennium", label: "07 / SOCIAL PROOF · 01", title: "Institutions That Trust PANDAeCe", copy: "Little Millennium", category: "PRE-SCHOOLS · ACROSS INDIA", image: educationSegments[0].image, logo: "https://cdn.schoolsuniverse.com/media/uploads/2024-10-30%2011%3A57%3A41.2901022024-04-22.png" },
    { tab: "Bachpan", label: "07 / SOCIAL PROOF · 02", title: "Institutions That Trust PANDAeCe", copy: "Bachpan", category: "PRE-SCHOOLS · ACROSS INDIA", image: educationSegments[1].image, logo: "https://as2.in/bachpan-copy-2/images/bachpanlogo.png" },
    { tab: "Colleges", label: "07 / SOCIAL PROOF · 03", title: "Institutions That Trust PANDAeCe", copy: "Leading Colleges", category: "ACROSS INDIA", image: educationSegments[2].image, logo: "" },
    { tab: "Universities", label: "07 / SOCIAL PROOF · 04", title: "Institutions That Trust PANDAeCe", copy: "Leading Universities", category: "ACROSS INDIA", image: educationSegments[5].image, logo: "" },
    { tab: "Coaching Centers", label: "07 / SOCIAL PROOF · 05", title: "Institutions That Trust PANDAeCe", copy: "Coaching Centers", category: "ACROSS INDIA", image: educationSegments[3].image, logo: "" },
  ];
  useEffect(() => { bookPageRef.current = bookPage; }, [bookPage]);
  useEffect(() => {
    if (solutionFocus !== "others") return;
    const timer = window.setTimeout(() => setSolutionFocus("pandaece"), 5000);
    return () => window.clearTimeout(timer);
  }, [solutionFocus]);
  useEffect(() => {
    const section = bookSectionRef.current;
    if (!section) return;
    const handleBookWheel = (event: WheelEvent) => {
      const book = section.querySelector<HTMLElement>(".binder-book");
      if (!book) return;
      const bounds = book.getBoundingClientRect();
      const nav = document.querySelector<HTMLElement>(".nav-wrap");
      const visibleTop = nav?.getBoundingClientRect().bottom ?? 0;
      if (bounds.top < visibleTop || bounds.bottom > window.innerHeight) return;
      const direction = Math.sign(event.deltaY);
      const currentPage = bookPageRef.current;
      const nextPage = currentPage + direction;
      if (!direction) return;
      if (nextPage < 0 || nextPage >= bookPages.length) {
        if (Date.now() - lastBookWheelRef.current < 650) event.preventDefault();
        return;
      }
      event.preventDefault();
      if (Date.now() - lastBookWheelRef.current < 650) return;
      lastBookWheelRef.current = Date.now();
      bookPageRef.current = nextPage;
      setBookPage(nextPage);
    };
    const isBookPinned = () => {
      const book = section.querySelector<HTMLElement>(".binder-book");
      if (!book) return false;
      const bounds = book.getBoundingClientRect();
      const nav = document.querySelector<HTMLElement>(".nav-wrap");
      const visibleTop = nav?.getBoundingClientRect().bottom ?? 0;
      return bounds.top >= visibleTop && bounds.bottom <= window.innerHeight;
    };
    const handleTouchStart = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) return;
      const book = section.querySelector<HTMLElement>(".binder-book");
      const insideBook = !!book && book.contains(document.elementFromPoint(touch.clientX, touch.clientY));
      bookTouchStartRef.current = { x: touch.clientX, y: touch.clientY, canTurn: insideBook && isBookPinned() };
    };
    const handleTouchMove = (event: TouchEvent) => {
      const start = bookTouchStartRef.current;
      const touch = event.touches[0];
      if (!start?.canTurn || !touch) return;
      const deltaY = touch.clientY - start.y;
      if (Math.abs(deltaY) < 10) return;
      const nextPage = bookPageRef.current + (deltaY < 0 ? 1 : -1);
      if (nextPage >= 0 && nextPage < bookPages.length) event.preventDefault();
    };
    const handleTouchEnd = (event: TouchEvent) => {
      const start = bookTouchStartRef.current;
      const touch = event.changedTouches[0];
      bookTouchStartRef.current = null;
      if (!start?.canTurn || !touch || !isBookPinned()) return;
      const deltaY = touch.clientY - start.y;
      const deltaX = touch.clientX - start.x;
      if (Math.abs(deltaY) < 42 || Math.abs(deltaY) < Math.abs(deltaX) * 1.2) return;
      const nextPage = bookPageRef.current + (deltaY < 0 ? 1 : -1);
      if (nextPage < 0 || nextPage >= bookPages.length || Date.now() - lastBookWheelRef.current < 650) return;
      lastBookWheelRef.current = Date.now();
      bookPageRef.current = nextPage;
      setBookPage(nextPage);
    };
    section.addEventListener("wheel", handleBookWheel, { passive: false });
    section.addEventListener("touchstart", handleTouchStart, { passive: true });
    section.addEventListener("touchmove", handleTouchMove, { passive: false });
    section.addEventListener("touchend", handleTouchEnd, { passive: true });
    return () => {
      section.removeEventListener("wheel", handleBookWheel);
      section.removeEventListener("touchstart", handleTouchStart);
      section.removeEventListener("touchmove", handleTouchMove);
      section.removeEventListener("touchend", handleTouchEnd);
    };
  }, [bookPages.length]);
  const { scrollYProgress } = useScroll({ target: reelRef, offset: ["start start", "end end"] });
  const { scrollYProgress: heroScrollProgress } = useScroll({ target: heroSectionRef, offset: ["start start", "end start"] });
  const servicesSectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress: servicesScrollProgress } = useScroll({ target: servicesSectionRef, offset: ["start start", "end end"] });
  const featureSectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress: featureScrollProgress } = useScroll({ target: featureSectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-38%"]);
  const heroCopyY = useTransform(heroScrollProgress, [0, 1], [0, -48]);
  const heroArtY = useTransform(heroScrollProgress, [0, 1], [0, -82]);
  const heroArtRotate = useTransform(heroScrollProgress, [0, 1], [0, 7]);
  const servicesCardsY = useTransform(servicesScrollProgress, [0, 1], ["0%", "-70%"]);
  const prefersReducedMotion = useReducedMotion();
  const planetY = useTransform(featureScrollProgress, [0, 1], [100, -70]);
  const flowerY = useTransform(featureScrollProgress, [0, 1], [-70, 60]);
  const ringY = useTransform(featureScrollProgress, [0, 1], [55, -95]);
  const featureRotate = useTransform(featureScrollProgress, [0, 1], [-12, 24]);
  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 760px)");
    const updateLayout = () => setIsSmallScreen(mediaQuery.matches);
    updateLayout();
    mediaQuery.addEventListener("change", updateLayout);
    return () => mediaQuery.removeEventListener("change", updateLayout);
  }, []);

  return (
    <main>
      <nav className="nav-wrap">
        <a href="#home" className="brand panda-brand nav-brand"><PandaeceLogoMark /><span><PandaeceWordmark /><small>EDUCATION GROWTH</small></span></a>
        <div className="nav-links"><a href="#work">Who we help</a><a href="#services-stack-title">Our approach</a><a href="#about">About</a><a href="#contact">Contact</a></div>
        <a className="availability nav-cta" href="mailto:hello@pandaece.com">Let&apos;s talk <span>↗</span></a>
      </nav>

      <section className="portfolio-hero" id="home" ref={heroSectionRef}>
        <div className="portfolio-card">
          <div className="portfolio-topline"><a className="portfolio-logo panda-portfolio-logo" href="#home"><PandaeceLogoMark /><PandaeceWordmark /></a><span className="portfolio-status"><i /> EDUCATION GROWTH</span><span className="portfolio-file"><b>▰</b><span>PANDAeCe<small>EDUCATION MARKETING</small></span></span></div>
          <div className="portfolio-layout">
            <motion.div className="portfolio-copy admission-copy" style={prefersReducedMotion ? undefined : { y: heroCopyY }}><span className="portfolio-kicker"><i /> For Pre-Schools • Schools • Colleges • Universities • B-Schools • Coaching Centers</span><h1>Stop Buying Clicks.<br /><em>Start Closing</em><br />Admissions.</h1><p className="admission-description">PANDAeCe runs performance-engineered Google, Meta &amp; Programmatic campaigns that fill your admission pipeline with parents and students who are ready to enroll — not just “interested.”</p><div className="admission-offer"><span>🎁 <strong>1 MONTH FREE TRIAL</strong></span><b>+</b><span><strong>All-In-One Admissions CRM</strong> worth ₹25,000 — <strong>FREE</strong></span><small>No contract. No setup fee. No obligation. Continue only if the leads convert.</small></div><div className="admission-actions"><a className="portfolio-cta" href="#contact">Claim My Free Admission Audit <span>→</span></a><a className="admission-whatsapp" href="https://wa.me/?text=Hi%20PANDAeCe%2C%20I%E2%80%99d%20like%20to%20talk%20about%20admissions." target="_blank" rel="noreferrer">WhatsApp Us Now</a></div><p className="admission-trust">Trusted by brands like <strong>Little Millennium</strong>, <strong>Bachpan</strong>, and leading colleges &amp; universities across India.</p></motion.div>
            <motion.div className="portfolio-art" aria-label="Indian students and education team collaborating" role="img" style={prefersReducedMotion ? undefined : { y: heroArtY, rotate: heroArtRotate }}>
              <div className="portrait-frame"><div className="portrait-photo" /><span className="portrait-shape shape-sun">✦</span><span className="portrait-shape shape-flower">✿</span><span className="portrait-shape shape-star">✳</span><span className="portrait-scribble">〰</span><span className="portrait-flight-tag" aria-hidden="true"><small>STUDENT</small><b>GROWTH <i>↗</i></b></span></div>
              <div className="portrait-caption"><b>PANDAeCe EDUCATION</b><span>STUDENT GROWTH IN MOTION ↗</span></div>
            </motion.div>
          </div>
        </div>
        <section className="audience-marquee" aria-label="Education sectors PANDAeCe works with">
          <span className="visually-hidden">Little Millennium – Preschools. K-12 Schools. Colleges &amp; Universities. Coaching &amp; EdTech. Partner With Us.</span>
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
      </section>

      <section className="problem-section" aria-labelledby="problem-title">
        <div className="problem-inner">
          <div className="problem-heading"><span className="problem-eyebrow">WHY PANDAeCe · ADMISSIONS GROWTH CHECK</span><h2 id="problem-title">Every Day Without a Lead Engine Is a <em>Seat Lost Forever.</em></h2><p>Admission season doesn&apos;t wait. And right now:</p></div>
          <ul className="problem-list">
            <li><span>🙏</span><p>Your ad budget is burning on clicks that never call back</p></li>
            <li><span>📉</span><p>Leads sit in Excel sheets while competitors call them first</p></li>
            <li><span>🎯</span><p>Your counselor team has no idea which lead is hot, warm or dead</p></li>
            <li><span>🤖</span><p>Agencies show you &quot;reach&quot; and &quot;impressions&quot; — never <strong>enrollments</strong></p></li>
            <li><span>📊</span><p>Last year&apos;s inquiries are still unused data, not revenue</p></li>
          </ul>
          <div className="problem-close"><span>THE ADMISSIONS CLOCK</span><p><strong>A seat unfilled in July cannot be sold in August.</strong><br />The clock is the only thing that&apos;s free.</p></div>
        </div>
      </section>

      <section className="solution-section" aria-labelledby="solution-title">
        <div className="solution-inner">
          <span className="solution-eyebrow">03 / THE SOLUTION · BUILT EXCLUSIVELY FOR EDUCATION</span>
          <h2 id="solution-title">We Don&apos;t Run Ads.<br /><em>We Engineer Admissions.</em></h2>
          <p className="solution-intro">PANDAeCe is a performance marketing and media buying strategy firm built <strong>exclusively around education.</strong> Every rupee is mapped to one metric: <strong>Cost Per Admission.</strong></p>
          <div className="solution-switch" role="group" aria-label="Choose a comparison column to highlight">
            <button type="button" className={solutionFocus === "others" ? "active" : ""} aria-pressed={solutionFocus === "others"} onClick={() => setSolutionFocus("others")}>What Others Give You</button>
            <button type="button" className={solutionFocus === "pandaece" ? "active" : ""} aria-pressed={solutionFocus === "pandaece"} onClick={() => setSolutionFocus("pandaece")}>What <span className="solution-highlight-word">PANDAeCe</span> Delivers</button>
          </div>
          <div className="solution-showcase">
            <div className="solution-visual" aria-hidden="true">
              <div className="solution-orbit solution-orbit-one" /><div className="solution-orbit solution-orbit-two" />
              <div className="solution-cpa-badge"><strong>CPA</strong><small>COST PER ADMISSION</small></div>
              <motion.div className={`solution-outcome ${solutionFocus === "pandaece" ? "solution-outcome-win" : "solution-outcome-stuck"}`} key={solutionFocus} initial={{ opacity: 0, y: 22, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .45, ease: [0.22, 1, 0.36, 1] }}>
                <span className="solution-outcome-emoji">{solutionFocus === "pandaece" ? "🚀" : "😵‍💫"}</span>
                <span className="solution-outcome-meter"><i /></span>
                <strong>{solutionFocus === "pandaece" ? "Growth Unlocked!" : "Still Stuck?"}</strong>
                <small>{solutionFocus === "pandaece" ? "More Reach. Better Leads. Bigger Results." : "Wasted Budget. Missed Leads. Slow Growth."}</small>
              </motion.div>
            </div>
            <div className="solution-points" aria-live="polite">
              <h3>{solutionFocus === "pandaece" ? <>What <span className="solution-highlight-word">PANDAeCe</span> Delivers</> : "What Others Give You"}</h3>
              {solutionFocus === "pandaece" ? <ul className="solution-points-deliver">
                <li><span>🚀</span><p><strong>Admission-ready leads:</strong> Intent scoring that helps your team prioritize families ready to enroll.</p></li>
                <li><span>🎨</span><p><strong>Parent-first creatives:</strong> Messaging shaped around parent psychology.</p></li>
                <li><span>🧩</span><p><strong>Free admissions CRM:</strong> Every lead auto-routed into your CRM.</p></li>
                <li><span>📈</span><p><strong>Daily optimization:</strong> Budget moves to the campaigns that are winning.</p></li>
                <li><span>🔓</span><p><strong>30 days free:</strong> Try the system, then decide what works for you.</p></li>
              </ul> : <ul className="solution-points-others">
                <li><span>📣</span><p><strong>Impressions &amp; reach reports</strong> without admission outcomes.</p></li>
                <li><span>🖼️</span><p><strong>Generic ad creatives</strong> that miss parent motivations.</p></li>
                <li><span>📄</span><p><strong>Leads dumped in a sheet</strong> with no follow-up system.</p></li>
                <li><span>🗓️</span><p><strong>Monthly “we&apos;ll optimize”</strong> with slow adjustments.</p></li>
                <li><span>🔒</span><p><strong>Locked annual contracts</strong> before results are proven.</p></li>
              </ul>}
            </div>
          </div>
        </div>
      </section>

      <section className="services-stack" ref={servicesSectionRef} aria-labelledby="services-stack-title">
        <div className="services-stack-inner">
          <div className="services-stack-copy">
            <span className="services-stack-eyebrow">04 / THE STUDENT GROWTH JOURNEY</span>
            <h2 id="services-stack-title">Your Complete Admission Growth Stack</h2>
            <p>One connected system to attract the right families, capture demand, and turn every enquiry into a measurable admission.</p>
            <a href="#contact">Build your growth plan <span>↗</span></a>
            <span className="services-stack-scroll">A FULL-FUNNEL PLAN, BUILT FOR EDUCATION ↓</span>
          </div>
          <div className="services-stack-cards"><motion.div className="services-stack-track" style={prefersReducedMotion || isSmallScreen ? undefined : { y: servicesCardsY }}>
            <article className="service-stack-card service-meta"><div className="service-card-top"><span>01 / PANDAeCe</span><b aria-hidden="true">🎯</b></div><span className="service-card-label">SOCIAL · DISCOVERY</span><h3>Meta Ads <small>(Facebook + Instagram)</small></h3><p>Hyper-local parent targeting by pincode, income band, child age, and school-search behavior. Lead forms that pre-qualify before your counselor dials.</p><i className="service-card-shape" aria-hidden="true" /></article>
            <article className="service-stack-card service-google"><div className="service-card-top"><span>02 / PANDAeCe</span><b aria-hidden="true">🔍</b></div><span className="service-card-label">SEARCH · HIGH INTENT</span><h3>Google Ads <small>(Search + YouTube + Display)</small></h3><p>Capture high-intent searches like “best pre-school near me”, “top MBA college in [city]”, and “NEET coaching admission 2026” at the exact moment of decision.</p><i className="service-card-shape" aria-hidden="true" /></article>
            <article className="service-stack-card service-programmatic"><div className="service-card-top"><span>03 / PANDAeCe</span><b aria-hidden="true">📡</b></div><span className="service-card-label">RETARGETING · ALWAYS ON</span><h3>Programmatic Advertising</h3><p>Follow your prospect across news apps, OTT, and websites with retargeting that keeps your institute top-of-mind until the fee is paid.</p><i className="service-card-shape" aria-hidden="true" /></article>
            <article className="service-stack-card service-crm"><div className="service-card-top"><span>04 / PANDAeCe</span><b aria-hidden="true">🧩</b></div><span className="service-card-label">AUTOMATION · ADMISSIONS CRM</span><h3>All-In-One Admissions CRM <small>(₹25,000 — Yours Free)</small></h3><p>Every enquiry gets captured, assigned, and followed up without slipping through the cracks.</p><ul><li>Auto lead capture</li><li>WhatsApp &amp; SMS automation</li><li>Counselor assignment &amp; reminders</li><li>Stage-wise funnel &amp; real-time ROI dashboard</li></ul><i className="service-card-shape" aria-hidden="true" /></article>
            <article className="service-stack-card service-analytics"><div className="service-card-top"><span>05 / PANDAeCe</span><b aria-hidden="true">📊</b></div><span className="service-card-label">MEDIA BUYING · MEASUREMENT</span><h3>Media Buying Strategy &amp; Analytics</h3><p>Budget planning, channel mix, creative testing, and a weekly report that shows <strong>leads → walk-ins → admissions</strong>, not vanity metrics.</p><i className="service-card-shape" aria-hidden="true" /></article>
          </motion.div></div>
        </div>
      </section>

      <section className="offer-section" aria-labelledby="offer-title">
        <div className="offer-inner">
          <div className="offer-copy">
            <span className="offer-eyebrow">05 / THE OFFER · RISK REVERSAL</span>
            <h2 id="offer-title">30 Days.<br /><em>Zero Risk.</em><br />Full Firepower.</h2>
            <p>We&apos;re so confident in our system, we&apos;ll prove it before you pay a retainer.</p>
            <blockquote>You only pay us when you&apos;ve already seen what we can do.</blockquote>
          </div>
          <div className="offer-card">
            <div className="offer-card-top"><span>YOUR FIRST MONTH</span><strong>₹0</strong></div>
            <ul>
              <li><span>✓</span><p><strong>Month 1 service fee:</strong> ₹0</p></li>
              <li><span>✓</span><p><strong>All-In-One CRM worth ₹25,000:</strong> FREE</p></li>
              <li><span>✓</span><p>Dedicated media buying strategist assigned</p></li>
              <li><span>✓</span><p>Full campaign setup — Google + Meta</p></li>
              <li><span>✓</span><p>Weekly performance reviews</p></li>
              <li><span>✓</span><p>If you&apos;re not convinced, walk away. No obligation whatsoever.</p></li>
            </ul>
            <a className="offer-cta" href="#contact">Start My Free Month <span>→</span></a>
            <small>No retainer during your trial. Continue only if you&apos;re convinced.</small>
          </div>
        </div>
      </section>

      <section className="process-section" aria-labelledby="process-title">
        <div className="process-inner">
          <span className="process-eyebrow">OUR PROCESS</span>
          <h2 id="process-title">How PANDAeCe Works. <em>Step by step.</em></h2>
          <p className="process-intro">A clear path from your first audit to a confident decision, with your admissions growth in focus at every step.</p>
          <div className="process-timeline">
            <article className="process-step process-step-blue"><div className="process-marker">01</div><span className="process-level">DAY 1</span><h3>Free Admission Audit</h3><p>We analyze your current spend, competitors, local demand and leakage points.</p></article>
            <article className="process-step process-step-purple"><div className="process-marker">02</div><span className="process-level">DAY 2–5</span><h3>Strategy &amp; Launch</h3><p>Campaign architecture, creatives, landing pages, CRM setup — live within a week.</p></article>
            <article className="process-step process-step-pink"><div className="process-marker">03</div><span className="process-level">WEEK 1–2</span><h3>Leads Start Flowing</h3><p>Qualified inquiries land directly in your CRM with instant WhatsApp follow-up.</p></article>
            <article className="process-step process-step-orange"><div className="process-marker">04</div><span className="process-level">WEEK 3–4</span><h3>Optimize &amp; Scale</h3><p>We cut what doesn&apos;t convert, double down on what does, and lower your cost per admission.</p></article>
            <article className="process-step process-step-final"><div className="process-marker">★</div><span className="process-level">DAY 30 · YOUR CALL</span><h3>You Decide</h3><p>Impressed? Retain us. Not impressed? No obligation. Keep the learnings.</p></article>
          </div>
        </div>
      </section>

      <section className="intro section-pad book-section" id="about" aria-labelledby="social-proof-book-title" ref={bookSectionRef}>
        <div className="section-kicker"><span>07 / SOCIAL PROOF</span><span>SCROLL TO TURN THE PAGES · THEN CONTINUE BELOW</span></div>
        <div className="book-stage">
          <div className="binder-book">
            <div className="book-back-pages" aria-hidden="true"><i /><i /><i /></div>
            <article className="book-left-page">
              <div className="book-page-meta"><span>PANDAeCe · SOCIAL PROOF</span><span>07 — ONE INSTITUTION PER PAGE</span></div>
              <div className="book-profile-copy"><span className="book-kicker">{bookPages[bookPage].category}</span><h2 id="social-proof-book-title">{bookPages[bookPage].copy}</h2><p>Institutions that trust PANDAeCe to help more students find their next step.</p></div>
              <div className="book-brand-cover">
                <img className="book-brand-photo" src={bookPages[bookPage].image} alt={`${bookPages[bookPage].copy} learning environment`} />
                <div className="book-brand-identity">{bookPages[bookPage].logo ? <img src={bookPages[bookPage].logo} alt={`${bookPages[bookPage].copy} logo`} /> : <strong>{bookPages[bookPage].copy}</strong>}<span>{bookPages[bookPage].category}</span></div>
              </div>
              <div className="book-left-footer"><span>INSTITUTIONS THAT TRUST PANDAeCe</span><b>Education teams<br />across India.</b><span className="book-page-number">{String(bookPage + 1).padStart(2, "0")}</span></div>
            </article>
            <div className="book-rings" aria-hidden="true"><i /><i /><i /><i /></div>
            <article className="book-right-page" key={bookPage}>
              <div className="book-page-meta"><span>{bookPages[bookPage].label}</span><span>ABOUT PANDAeCe</span></div>
              <span className="book-section-eyebrow">{bookPages[bookPage].label}</span>
              <h3>{bookPages[bookPage].title}</h3>
              <p className="book-page-copy">{bookPages[bookPage].copy} · {bookPages[bookPage].category}</p>
              <img className="book-mobile-photo" src={bookPages[bookPage].image} alt={`${bookPages[bookPage].copy} learning environment`} />
              <div className="book-social-proof">
                <p className="book-testimonial-note"><strong>ADD AN APPROVED CLIENT TESTIMONIAL</strong><br />Use a verified quote and confirmed metrics only. Do not publish unconfirmed numbers.</p>
                <blockquote className="book-testimonial">&quot;[Approved quote about student enquiry quality, admissions support, or counselor follow-up]&quot;<cite>— [Director name], [Institution]</cite></blockquote>
              </div>
              <div className="book-page-controls"><span>SCROLL OR SELECT A TAB TO TURN THE PAGE</span><div><button onClick={() => { const page = (bookPage + bookPages.length - 1) % bookPages.length; bookPageRef.current = page; setBookPage(page); }} aria-label="Turn to previous page">←</button><span>{String(bookPage + 1).padStart(2, "0")} / {String(bookPages.length).padStart(2, "0")}</span><button onClick={() => { const page = (bookPage + 1) % bookPages.length; bookPageRef.current = page; setBookPage(page); }} aria-label="Turn to next page">→</button></div></div>
            </article>
            <nav className="book-tabs" aria-label="About PANDAeCe pages">{bookPages.map((page, index) => <button key={page.tab} className={bookPage === index ? "active" : ""} onClick={() => { bookPageRef.current = index; setBookPage(index); }} aria-pressed={bookPage === index}>{page.tab}</button>)}</nav>
          </div>
          <p className="book-hint"><span>↕</span> SCROLL THROUGH EACH PAGE · KEEP SCROLLING TO CONTINUE AFTER THE LAST PAGE</p>
        </div>
      </section>

      <section className="work-reel" id="work" ref={reelRef}>
        <div className="work-sticky">
          <div className="work-heading"><div><span className="eyebrow">08 / WHO THIS IS FOR</span><h2>Built for decision-makers<br /><em>at every level.</em></h2></div><span className="reel-hint"><ArrowDownRight size={18} /> KEEP SCROLLING<br />EXPLORE WHO WE HELP</span></div>
          <div className="segment-rope" aria-hidden="true" />
          <motion.div className="project-track" style={{ x }}>
            {whoWeHelpSegments.map((segment) => <a className="segment-card" href="#contact" key={segment.n} style={{ "--segment-tint": segment.tint } as React.CSSProperties}>
              <span className="segment-string"><i /></span><span className="segment-index">/{segment.n}</span>
              <div className="segment-visual" style={{ backgroundColor: segment.tint, backgroundImage: `linear-gradient(180deg, #12121203 48%, #12121230 100%), url("${segment.image}")` }} role="img" aria-label={`${segment.title} education community`}><span className="segment-visual-title">{segment.title}</span></div>
              <span className="segment-swatches"><i /><i /><i /><i /></span>
              <div className="segment-info"><h3>{segment.title}</h3><span className="segment-detail">{segment.detail}</span><span className="segment-action">{segment.action} <MoveUpRight size={16} /></span></div>
            </a>)}
          </motion.div>
          <div className="reel-progress"><span>01</span><div><motion.i style={{ scaleX: scrollYProgress, transformOrigin: "left" }} /></div><span>08</span></div>
        </div>
      </section>

      <section className="animate-feature-section urgency-feature-section" ref={featureSectionRef} aria-labelledby="urgency-title">
        <div className="animate-feature-stage">
          <div className="feature-copy urgency-feature-copy">

            <motion.span className="feature-tag feature-tag-orange" initial={{ y: 38, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: false, amount: 0.55 }} transition={{ duration: 0.72, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}>Admission Season Rewards the Early, Not the Best.</motion.span>
            <h2 id="urgency-title">Parents are searching <strong>right now</strong>. The institute that reaches them first — and follows up fastest — wins the seat.</h2>
            <p className="feature-urgency-city">⏳ <strong>We onboard a limited number of institutes per city</strong> to avoid competing against our own clients. Once a seat in your city is taken, we won&apos;t take your competitor.</p>
            <a className="feature-urgency-cta" href="#contact">Reserve My City Slot — Free Month <span>→</span></a>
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

      <section className="approach section-pad final-cta" aria-labelledby="final-cta-title">
        <div className="final-cta-panel" style={{ "--cta-image": `url("${educationSegments[1].image}")` } as React.CSSProperties} onPointerMove={(event) => { const bounds = event.currentTarget.getBoundingClientRect(); event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`); event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`); event.currentTarget.dataset.pointerActive = "true"; }} onPointerLeave={(event) => { event.currentTarget.dataset.pointerActive = "false"; }}>
          <span className="cta-cursor-follow" aria-hidden="true">LET&apos;S GROW <i>↗</i></span>
          <div className="final-cta-headline-wrap"><h2 id="final-cta-title">Your Next Batch Is Already Searching.<br /><span className="cta-word-success">Be the Institute They Find.</span></h2></div>
          <div className="cta-result cta-result-1"><i>↗</i><span><b>New Student Enquiry</b><small>Quality lead received</small></span></div><div className="cta-result cta-result-2"><i>✓</i><span><b>Admission Lead Generated</b><small>Qualified student lead</small></span></div><div className="cta-result cta-result-3"><i>↗</i><span><b>Campaign Optimized</b><small>Performance improving</small></span></div><div className="cta-result cta-result-4"><i>✓</i><span><b>Lead Follow-up Active</b><small>Next interaction scheduled</small></span></div><div className="cta-result cta-result-5"><i>✦</i><span><b>Quality Leads Received</b><small>Ready for admissions</small></span></div>
          <p className="final-cta-copy"><strong>Get your free Admission Growth Audit + 1 month of performance marketing + a ₹25,000 CRM — at zero cost.</strong></p>
          <div className="final-cta-actions"><a className="final-cta-primary" href="#contact">Yes — Start My Free Month <span>→</span></a></div>
        </div>
      </section>

      <section className="admission-form-section" id="contact" aria-labelledby="admission-form-title">
        <div className="admission-form-inner">
          <span className="admission-form-eyebrow">YOUR FREE ADMISSION GROWTH AUDIT</span>
          <h2 id="admission-form-title">Start your free month.</h2>
          <p>Share a few details and our team will get in touch.</p>
          <form className="final-cta-form" action="mailto:hello@pandaece.com?subject=Free%20Admission%20Growth%20Audit" method="post" encType="text/plain">
            <label>Institute Name<input name="Institute Name" autoComplete="organization" required /></label>
            <label>Your Name<input name="Your Name" autoComplete="name" required /></label>
            <label>Designation<input name="Designation" autoComplete="organization-title" required /></label>
            <label>Phone / WhatsApp<input name="Phone / WhatsApp" type="tel" autoComplete="tel" required /></label>
            <label>City<input name="City" autoComplete="address-level2" required /></label>
            <label>Institute Type<select name="Institute Type" defaultValue="" required><option value="" disabled>Select institute type</option><option>Pre-School</option><option>School</option><option>College</option><option>University</option><option>B-School</option><option>Coaching Center</option><option>Other</option></select></label>
            <label className="form-budget">Monthly Ad Budget <span>(optional)</span><input name="Monthly Ad Budget" inputMode="numeric" /></label>
            <div className="final-cta-submit"><button className="final-cta-primary" type="submit">Yes — Start My Free Month <span>→</span></button><small>No contract. No obligation. Cancel anytime.</small></div>
          </form>
          <div className="final-cta-contact"><span>📞 Call/WhatsApp: <strong>[Your Number]</strong></span><a href="https://www.pandaece.com/">🌐 www.pandaece.com</a><a href="mailto:hello@pandaece.com">✉️ hello@pandaece.com</a></div>
        </div>
      </section>

      <footer className="site-footer">
        <a href="#home" className="brand panda-brand site-footer-brand"><PandaeceLogoMark /><span><PandaeceWordmark /></span></a>
        <span className="site-footer-item">📞 [Your Number]</span>
        <span className="site-footer-item">📍 India</span>
        <span className="site-footer-item">© 2026 PANDAeCe. All rights reserved.</span>
      </footer>

    </main>
  );
}
