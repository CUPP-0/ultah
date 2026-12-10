"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  ArrowDown, ArrowUpRight, Heart, Sparkles, Gift, Star,
  Music2, Infinity, PartyPopper, Camera, MoonStar
} from "lucide-react";

const photos = [
  { src: "https://images.unsplash.com/photo-1530103862676-de8c9deBAD1?auto=format&fit=crop&w=700&q=85", note: "the little moments", className: "photo-a" },
  { src: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=700&q=85", note: "your happy days", className: "photo-b" },
  { src: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=700&q=85", note: "a day to remember", className: "photo-c" },
  { src: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=700&q=85", note: "always celebrating you", className: "photo-d" },
];

const memories = [
  { date: "THE BEGINNING", title: "The day it started", text: "Dari hal sederhana, ternyata ada cerita indah yang pelan-pelan tumbuh.", image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=85", tag: "01 / FIRST CHAPTER" },
  { date: "LITTLE MOMENTS", title: "The moments in between", text: "Obrolan random, tawa kecil, dan momen yang mungkin terlihat biasa bagi orang lain.", image: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1000&q=85", tag: "02 / THE LITTLE THINGS" },
  { date: "GROWING TOGETHER", title: "A thousand memories", text: "Banyak hal sudah dilewati. Semoga selalu ada ruang untuk cerita-cerita baru.", image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=85", tag: "03 / MORE TO COME" },
  { date: "RIGHT NOW", title: "And here we are", text: "Satu halaman baru dimulai hari ini. Happy birthday, and keep shining.", image: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1000&q=85", tag: "04 / TODAY & ALWAYS" },
];


const letterLines = [
  "Selamat ulang tahun, ya.",
  "Hari ini adalah hari spesialmu.",
  "Aku harap kamu selalu bahagia.",
  "Terima kasih sudah menjadi dirimu sendiri.",
  "Terima kasih untuk semua cerita dan tawa.",
  "Semoga sehat selalu dan panjang umur.",
  "Semoga semua urusanmu dimudahkan.",
  "Semoga impianmu satu per satu terwujud.",
  "Jangan terlalu keras pada dirimu sendiri.",
  "Tetap jadi seseorang yang selalu bersinar.",
  "You deserve all the beautiful things.",
  "Happy birthday! ♡",
];

function LetterSequence() {
  const [activeLine, setActiveLine] = useState(0);
  const locked = useRef(false);
  const boundaryLocked = useRef(false);
  const touchStart = useRef(null);
  const isComplete = activeLine === letterLines.length - 1;

  function moveLine(direction) {
    if (locked.current) return;
    const next = activeLine + direction;
    if (next < 0 || next >= letterLines.length) return;
    locked.current = true;
    setActiveLine(next);
    window.setTimeout(() => { locked.current = false; }, 650);
  }

  function handleTouchEnd(event) {
    if (touchStart.current === null) return;
    const distance = touchStart.current - event.changedTouches[0].clientY;
    if (Math.abs(distance) > 35) moveLine(distance > 0 ? 1 : -1);
    touchStart.current = null;
  }

  useEffect(() => {
    function lockPageScroll(event) {
      if (Math.abs(event.deltaY) < 1) return;

      const section = document.getElementById("wishes");
      if (!section) return;

      const bounds = section.getBoundingClientRect();
      const sectionIsEngaged =
        bounds.top < window.innerHeight && bounds.bottom > 0;

      if (!sectionIsEngaged) return;

      const direction = event.deltaY > 0 ? 1 : -1;
      const isLastLine = activeLine === letterLines.length - 1;
      const isFirstLine = activeLine === 0;
      const atBoundary = (direction > 0 && isLastLine) || (direction < 0 && isFirstLine);

      // Jangan mengandalkan native scroll chaining: wishes memakai overflow:hidden
      // dan overscroll-behavior:none, jadi pindah section dilakukan secara eksplisit.
      if (atBoundary) {
        event.preventDefault();
        event.stopImmediatePropagation();

        if (boundaryLocked.current) return;
        boundaryLocked.current = true;

        const target = document.getElementById(direction > 0 ? "journey" : "home");
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });

        window.setTimeout(() => {
          boundaryLocked.current = false;
        }, 1000);
        return;
      }

      event.preventDefault();
      event.stopImmediatePropagation();

      if (locked.current) return;

      if (Math.abs(bounds.top) > 1) {
        window.scrollTo({ top: window.scrollY + bounds.top, behavior: "auto" });
      }

      moveLine(direction);
    }

    window.addEventListener("wheel", lockPageScroll, { passive: false, capture: true });
    return () => window.removeEventListener("wheel", lockPageScroll, true);
  }, [activeLine]);

  return (
    <div className={`letter-sequence ${isComplete ? "is-complete" : "is-locked"}`}
      onTouchStart={(event) => { touchStart.current = event.touches[0].clientY; }}
      onTouchEnd={handleTouchEnd}>
      <div className="letter-top"><span>✳ A LETTER FOR YOU</span><Heart size={19} /></div>
      <div className="letter-step-count">{String(activeLine + 1).padStart(2, "0")} <span>/ {String(letterLines.length).padStart(2, "0")}</span></div>
      <div className="letter-stage" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.p key={activeLine} className={activeLine === letterLines.length - 1 ? "letter-last" : ""}
            initial={{ opacity: 0, y: 55, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -45, filter: "blur(6px)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            {letterLines[activeLine]}
          </motion.p>
        </AnimatePresence>
      </div>
      <div className="letter-progress" aria-hidden="true">
        {letterLines.map((_, index) => <span key={index} className={index <= activeLine ? "active" : ""} />)}
      </div>
      <span className="letter-scroll-hint">
        {isComplete ? "MESSAGE COMPLETE — SCROLL TO CONTINUE ↓" : "SCROLL DOWN — ONE LINE AT A TIME ↓"}
      </span>
      <div className="letter-sign"><span>with love,</span><strong>Someone who cares about you.</strong><Heart size={17} fill="currentColor" /></div>
    </div>
  );
}

const reveal = {
  hidden: { opacity: 0, y: 48 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } },
};

function SectionLabel({ children }) {
  return <span className="section-label"><i />{children}</span>;
}

export default function BirthdayPage() {
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [activeMemory, setActiveMemory] = useState(0);
  const journeyLocked = useRef(false);
  const journeyBoundaryLocked = useRef(false);
  const journeyTouchStart = useRef(null);

  function moveMemory(direction) {
    const next = activeMemory + direction;
    if (next < 0 || next >= memories.length) {
      if (journeyBoundaryLocked.current) return;
      journeyBoundaryLocked.current = true;
      const target = document.getElementById(direction > 0 ? "gift" : "wishes");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(() => { journeyBoundaryLocked.current = false; }, 1000);
      return;
    }

    if (journeyLocked.current) return;
    journeyLocked.current = true;
    setActiveMemory(next);
    window.setTimeout(() => { journeyLocked.current = false; }, 700);
  }

  useEffect(() => {
    function handleJourneyWheel(event) {
      if (Math.abs(event.deltaY) < 1) return;
      const section = document.getElementById("journey");
      if (!section) return;

      const bounds = section.getBoundingClientRect();
      const sectionIsEngaged =
        bounds.top < window.innerHeight * 0.35 &&
        bounds.bottom > window.innerHeight * 0.65;
      if (!sectionIsEngaged) return;

      event.preventDefault();
      event.stopImmediatePropagation();

      if (Math.abs(bounds.top) > 2 && bounds.top > 0) {
        window.scrollTo({ top: window.scrollY + bounds.top, behavior: "auto" });
      }
      moveMemory(event.deltaY > 0 ? 1 : -1);
    }

    window.addEventListener("wheel", handleJourneyWheel, { passive: false, capture: true });
    return () => window.removeEventListener("wheel", handleJourneyWheel, true);
  }, [activeMemory]);

  function handleJourneyTouchEnd(event) {
    if (journeyTouchStart.current === null) return;
    const distance = journeyTouchStart.current - event.changedTouches[0].clientY;
    if (Math.abs(distance) > 35) moveMemory(distance > 0 ? 1 : -1);
    journeyTouchStart.current = null;
  }

  function openGift() {
    if (opened) return;
    setOpened(true);
    confetti({ particleCount: 150, spread: 85, startVelocity: 38, origin: { y: 0.62 }, colors: ["#fff7e8", "#d8b77a", "#f4a6a6", "#ffffff"] });
  }

  return (
    <main className="site-shell">
      <div className="grain" aria-hidden="true" />
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="star-field" aria-hidden="true">
        {Array.from({ length: 42 }).map((_, i) => <span key={i} style={{ left: `${(i * 43) % 100}%`, top: `${(i * 61) % 100}%`, animationDelay: `${(i % 8) * .45}s` }}>✦</span>)}
      </div>

      <header className="nav">
        <a href="#home" className="brand"><span className="brand-mark"><Heart size={13} fill="currentColor" /></span> A LITTLE SOMETHING</a>
        <div className="nav-right"><span>MADE WITH LOVE · 2026</span><a href="#wishes" aria-label="Go to wishes"><ArrowUpRight size={18} /></a></div>
      </header>

      <section className="hero" id="home">
        <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
        <motion.div className="hero-copy" initial="hidden" animate="visible" variants={reveal}>
          <div className="eyebrow"><Sparkles size={14} /> TODAY IS YOUR DAY <Sparkles size={14} /></div>
          <h1>Happy<br /><em>Birthday</em><span className="hero-dot">.</span></h1>
          <p className="hero-description">A little celebration for someone<br />who makes ordinary days feel special.</p>
          <a className="discover-link" href="#wishes"><span className="discover-icon"><ArrowDown size={15} /></span> SCROLL TO DISCOVER</a>
        </motion.div>

        {photos.map((photo, i) => (
          <motion.figure key={photo.className} className={`polaroid ${photo.className}`}
            initial={{ opacity: 0, scale: .65, rotate: 0 }}
            animate={{ opacity: 1, scale: 1, rotate: i % 2 ? 8 : -8, y: [0, -13, 0] }}
            transition={{ opacity: { delay: .55 + i * .16, duration: .7 }, scale: { delay: .55 + i * .16, duration: .7 }, y: { duration: 5 + i, repeat: Infinity, ease: "easeInOut" } }}>
            <img src={photo.src} alt="Birthday celebration memory" />
            <figcaption>{photo.note} <span>♡</span></figcaption>
          </motion.figure>
        ))}
        <div className="hero-side-note">A DAY WORTH<br />REMEMBERING <span>✳</span></div>
        <div className="hero-bottom"><span>01 — A SPECIAL DAY</span><span>SCROLL DOWN ↓</span><span>WITH ALL MY HEART ♡</span></div>
      </section>

      <section className="wishes section-wrap" id="wishes">
        <motion.div className="section-intro" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <SectionLabel>01 — A NOTE FROM ME</SectionLabel>
          <h2>Some words,<br /><em>just for you.</em></h2>
          <p>Not everything can be captured in a photograph. Some things are better said from the heart.</p>
        </motion.div>
        <motion.article className="letter" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <LetterSequence />
          <span className="letter-stamp">FOR<br />YOU</span>
        </motion.article>
      </section>

      <section
        className="journey section-wrap"
        id="journey"
        onTouchStart={(event) => { journeyTouchStart.current = event.touches[0].clientY; }}
        onTouchEnd={handleJourneyTouchEnd}
      >
        <motion.div className="section-intro centered" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <SectionLabel>02 — THE STORY SO FAR</SectionLabel>
          <h2>Collected<br /><em>moments.</em></h2>
          <p>Every chapter, every laugh, every little thing.<br />A timeline of memories worth keeping.</p>
        </motion.div>
        <div className="timeline">
          <div className="timeline-line" />
          <AnimatePresence mode="wait">
            <motion.article
              key={activeMemory}
              className={`memory-row ${activeMemory % 2 ? "reverse" : ""}`}
              variants={reveal}
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="memory-photo-wrap">
                <div className="memory-photo"><img src={memories[activeMemory].image} alt={memories[activeMemory].title} /><span className="photo-corner">✳</span></div>
                <span className="memory-index">{memories[activeMemory].tag}</span>
              </div>
              <div className="memory-copy">
                <span className="memory-date">{memories[activeMemory].date}</span>
                <h3>{memories[activeMemory].title}</h3>
                <p>{memories[activeMemory].text}</p>
                <span className="memory-heart"><Heart size={15} /> A MOMENT TO KEEP</span>
              </div>
              <span className="timeline-node">{String(activeMemory + 1).padStart(2, "0")}</span>
            </motion.article>
          </AnimatePresence>
        </div>
        <div className="journey-progress">
          <div className="journey-progress-count">{String(activeMemory + 1).padStart(2, "0")} <span>/ {String(memories.length).padStart(2, "0")}</span></div>
          <div className="journey-progress-track">
            {memories.map((memory, index) => <span key={memory.title} className={index <= activeMemory ? "active" : ""} />)}
          </div>
          <span className="journey-scroll-hint">
            {activeMemory === memories.length - 1 ? "STORY COMPLETE — SCROLL TO CONTINUE ↓" : "SCROLL DOWN — NEXT MEMORY ↓"}
          </span>
        </div>
      </section>

      <section className="gift-section section-wrap" id="gift">
        <motion.div className="gift-inner" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <div className="gift-spark gift-spark-a">✳</div><div className="gift-spark gift-spark-b">✦</div>
          <SectionLabel>03 — ONE LAST SURPRISE</SectionLabel>
          <h2>A little gift<br /><em>for you.</em></h2>
          <p>There is one more thing waiting for you.<br />Go ahead, open it. You deserve a surprise.</p>
          <motion.button className={`gift-button ${opened ? "is-open" : ""}`} onClick={openGift} whileHover={!opened ? { scale: 1.06, rotate: 2 } : {}} whileTap={!opened ? { scale: .95 } : {}} aria-label="Open your birthday gift">
            {opened ? <motion.div initial={{ scale: 0, rotate: -35 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 170 }}><Sparkles size={75} /></motion.div> : <div className="gift-art"><Gift size={82} strokeWidth={1} /><span>OPEN ME</span></div>}
          </motion.button>
          {opened ? <motion.div className="gift-reveal" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}><PartyPopper size={22} /><h3>One wish, just for you.</h3><p>Semoga tahun ini membawa lebih banyak alasan untuk tersenyum, lebih banyak kesempatan untuk tumbuh, dan lebih banyak hal indah yang tidak pernah kamu duga. Keep shining. ♡</p></motion.div> : <span className="gift-hint">TAP THE BOX TO REVEAL YOUR SURPRISE</span>}
        </motion.div>
      </section>

      <section className="ending section-wrap" id="thankyou">
        <motion.div className="ending-content" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <div className="ending-icon"><Heart size={24} fill="currentColor" /></div>
          <SectionLabel>04 — UNTIL THE NEXT CHAPTER</SectionLabel>
          <h2>Thank<br /><em>you.</em></h2>
          <p>For being you. For all the memories.<br />And for all the beautiful moments still waiting ahead.</p>
          <div className="ending-stars"><Star size={13} /><Heart size={14} fill="currentColor" /><Star size={13} /></div>
          <span className="ending-sign">THIS LITTLE PAGE IS YOURS, ALWAYS.</span>
          <a href="#home" className="back-top">BACK TO THE BEGINNING <ArrowUpRight size={15} /></a>
        </motion.div>
      </section>

      <footer className="footer"><span>© A LITTLE SOMETHING</span><span>DESIGNED WITH <Heart size={11} fill="currentColor" /> FOR YOU</span><span>END OF PAGE · BEGINNING OF MORE</span></footer>
      <button className="music-toggle" onClick={() => setMusicOn(!musicOn)} aria-label="Toggle music indicator"><Music2 size={16} /><span>{musicOn ? "MUSIC ON" : "MUSIC OFF"}</span><i className={musicOn ? "playing" : ""} /></button>
    </main>
  );
}