import React from 'react';
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import NewsSection from "./components/NewsSection";

gsap.registerPlugin(ScrollTrigger);

// ======================================
// GREETING BERDASARKAN WAKTU LOKAL
// ======================================
function getGreeting() {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 11) return "pagi";
  if (hour >= 11 && hour < 15) return "siang";
  if (hour >= 15 && hour < 18) return "sore";
  return "malam";
}

const navItems = [
  ["Tentang", "#about"],
  ["Eksplorasi", "#explore"],
  ["Berita Publikasi", "#publication"],
  ["Kontak", "#contact"],
];

const worlds = [
  {
    number: "01",
    eyebrow: "MATERI MATEMATIKA · TKA & UTBK · HARIAN",
    title: "Matematika",
    description: "Eksplorasi materi matematika, soal-soal UTBK, dan soal-soal harian.",
    tag: "Pembelajaran Matematika",
    symbol: "∑",
  },
  {
    number: "02",
    eyebrow: "STATISTIKA · SAINS DATA",
    title: "Shiotistics (Chi Data)",
    description: "Membaca cerita di balik data melalui statistika [COMING SOON]",
    tag: "Jasa Analisis Data",
    symbol: "σ",
  },
  {
    number: "03",
    eyebrow: "LEARNING · COMMUNITY",
    title: "Bimbel Shio",
    description: "Ruang diskusi untuk memahami persoalan, membangun intuisi, dan menemukan cara berpikir matematis.",
    tag: "Learning Space",
    symbol: "⌘",
  },
];

const activities = [
  { id: "A", title: "Belajar konsep", text: "Menyediakan rangkuman materi matematika yang dipublikasikan di laman sosial media Shio Mathverse.", icon: "∫" },
  { id: "B", title: "TKA & UTBK", text: "Membantu persiapan untuk tes berbasis komputer dan tes perguruan tinggi.", icon: "⌁" },
  { id: "C", title: "Shiotistics (Chi Data)", text: "Tempat terbaik untuk analisis data kamu [COMING SOON].", icon: "σ" },
];


const newsData = [
  {
    id: 1,
    category: "ANNOUNCEMENT",
    date: "23 DESEMBER 2026",
    title: "Mengenal Lebih Dekat Shio Mathverse",
    description:
      "Ruang eksplorasi matematika yang menggabungkan pengetahuan, kreativitas, dan penerapan nyata.",
    link: "#",
  },
  {
    id: 2,
    category: "LEARNING MATERIALS",
    date: "20 DESEMBER 2026",
    title: "Catatan Matematika: Kalkulus II",
    description:
      "Menjelajahi konsep dan teknik pengintegralan melalui catatan pembelajaran Shio Math.",
    link: "#",
  },
  {
    id: 3,
    category: "DATA & RESEARCH",
    date: "15 DESEMBER 2026",
    title: "Matematika di Balik Sistem Pity",
    description:
      "Eksplorasi probabilitas untuk memahami mekanisme peluang dalam video game.",
    link: "#",
  },
];

function WordReveal({ children, className = "" }) {
  return (
    <span className={`word-reveal ${className}`} data-word-reveal>
      {children}
    </span>
  );
}

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}

export default function App() {
  const greeting = getGreeting();
  const root = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Split heading text into word spans and reveal each word on scroll.
      gsap.utils.toArray("[data-word-reveal]").forEach((element) => {
        const words = element.textContent.trim().split(/\s+/);
        element.innerHTML = words.map((word) => `<span class="word-mask"><span class="word">${word}</span></span>`).join(" ");
        gsap.from(element.querySelectorAll(".word"), {
          yPercent: 115,
          opacity: 0,
          duration: 0.85,
          stagger: 0.095,
          ease: "power4.out",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            once: true,
          },
        });
      });

      gsap.from(".hero-kicker, .hero-copy, .hero-actions", {
        y: 24,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        delay: 0.2,
        ease: "power3.out",
      });

      gsap.from(".hero-orbit", {
        scale: 0.78,
        opacity: 0,
        rotate: -18,
        duration: 1.4,
        delay: 0.25,
        ease: "power3.out",
      });

      gsap.utils.toArray(".line-reveal").forEach((el) => {
        gsap.from(el, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1.1,
          ease: "power3.inOut",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      gsap.utils.toArray(".fade-up").forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
    }, root);

    // Lenis smooth scroll, synchronized with GSAP ScrollTrigger.
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.4,
    });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      ctx.revert();
      lenis.destroy();
      gsap.ticker.remove(tick);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main ref={root}>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="ambient ambient-three" />

      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Shio Math home">
          <span className="brand-mark">S<span>∴</span></span>
          <span className="brand-name">shio<span>math</span></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          <span /><span />
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navItems.map(([label, href]) => (
            <a key={href} href={href} onClick={closeMenu}>{label}</a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Mari terhubung <Arrow diagonal /></a>
        </nav>
      </header>

      <section className="hero section-shell" id="home">
        <div className="hero-content">
          <div className="hero-kicker"><span className="status-dot" /> OFFICIAL WEBSITE OF SHIO MATHVERSE </div>
          <h1>
            <WordReveal>Halo, selamat {greeting}!</WordReveal>
            <WordReveal className="gradient-text">di balik angka.</WordReveal>
          </h1>
          <p className="hero-copy">
            Selamat datang di laman <strong>Shio Math</strong>, ruang untuk belajar mandiri,
            memahami data, dan menemukan bagaimana keduanya hadir dalam kehidupan.
          </p>
          <div className="hero-actions">
            <a href="#explore" className="button button-dark">Jelajahi dunia Shio <Arrow /></a>
            <a href="#about" className="text-link">Kenali Shio Math <Arrow diagonal /></a>
          </div>
          <div className="hero-footnote"><span>MATEMATIKA · TKA & UTBK · STATISTIKA & SAINS DATA</span></div>
        </div>

        <div className="hero-art" aria-label="Abstract mathematical aurora illustration">
          <div className="hero-orbit">
            <div className="orbit-ring ring-one" />
            <div className="orbit-ring ring-two" />
            <div className="orbit-ring ring-three" />
            <div className="orbit-core"><span>∫</span><small>SHIO<br />MATH</small></div>
            <span className="float-symbol symbol-one">π</span>
            <span className="float-symbol symbol-two">∑</span>
            <span className="float-symbol symbol-three">∞</span>
            <span className="float-symbol symbol-four">x²</span>
            <div className="orbit-caption">THE LANGUAGE<br />OF THE UNIVERSE</div>
          </div>
          <div className="art-note"><span className="note-star">✳</span><span>Mathematics is<br />an ongoing journey.</span></div>
        </div>
        <div className="hero-bottom-label">EST. 2025 <span>✳</span> SHIO MATHVERSE | INDEPENDENT LEARNING INITIATIVE</div>
      </section>

      <section className="intro-section section-shell" id="about">
        <div className="section-index fade-up"><span>01</span> / ABOUT US</div>
        <div className="intro-grid">
          <h2 className="section-heading"><WordReveal>Matematika bukan sekadar</WordReveal> <WordReveal className="muted-word">menghafal rumus.</WordReveal></h2>
          <div className="intro-copy fade-up">
            <p>Matematika adalah dasar dari segala hal. ~ Zibai</p>
            <p> Shio Mathverse merupakan platform pembelajaran mandiri yang menyediakan edukasi matematika serta layanan analisis dan konsultasi data. </p>
            <p>Kami menggabungkan pembelajaran konseptual, visual, dan penerapan nyata agar setiap ide punya ruang untuk berkembang.</p>
            <a className="underlined-link" href="#explore">Kenali ruang eksplorasi kami <Arrow /></a>
          </div>
        </div>
        
<div className="principle-section">
  {/* HEADER */}
  <div className="principle-heading fade-up">
    <h2> </h2>
    <h3>
      Konten Shio Math</h3>
    <p>
      Konten Shio Math terdiri dari 3 konten utama.
      Strategi pembelajaran Shio Mathverse menggunakan
      konsep 5W + 1H untuk membedah masalah matematika.
    </p>
  </div>

  {/* CONTENT */}
  <div className="principle-strip line-reveal">

    <div>
      <span>01</span>
      <strong>Materi</strong>
      <small>
        Bagian ini membahas secara mendalam
        (What, Why, dan How). Mulai dari konsep
        utama hingga penurunan rumus.
      </small>
    </div>

    <div>
      <span>02</span>
      <strong>TKA & UTBK</strong>
      <small>
        Bagian ini membantu teman-teman yang akan
        menempuh tes TKA serta UTBK.
      </small>
    </div>

    <div>
      <span>03</span>
      <strong>Harian</strong>
      <small>
        Bagian ini menjelaskan di mana (Where)
        dan kapan (When) menggunakan perhitungan
        matematis serta siapa (Who) yang dapat
        menggunakannya.
      </small>
    </div>

  </div>
</div>

      </section>

      <section className="explore-section section-shell" id="explore">
        <div className="section-topline">
          <div className="section-index"><span>02</span> / BIDANG KAMI</div>
        </div>
        <div className="explore-heading">
          <h2 className="section-heading"><WordReveal>Jelajahi Shio</WordReveal> <WordReveal className="gradient-text">Mathverse.</WordReveal></h2>
        </div>
        <div className="world-grid">
          {worlds.map((world, index) => (
            <motion.article
              className={`world-card world-card-${index + 1}`}
              key={world.number}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -9, transition: { duration: 0.25 } }}
            >
              <div className="card-top"><span>WORLD {world.number}</span><span className="card-arrow"><Arrow diagonal /></span></div>
              <div className="card-symbol">{world.symbol}</div>
              <div className="card-content">
                <span className="card-eyebrow">{world.eyebrow}</span>
                <h3>{world.title}</h3>
                <p>{world.description}</p>
              </div>
              <div className="card-bottom"><span>{world.tag}</span><span>EXPLORE <Arrow /></span></div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="approach-section section-shell">
        <div className="approach-visual fade-up">
          <div className="visual-glow" />
          <div className="formula-card formula-main"><span>IDEA / 001</span><strong>f(x) = ?</strong><small>Every question begins somewhere.</small></div>
          <div className="formula-card formula-small"><span>DATA POINT</span><strong>μ · σ²</strong></div>
          <div className="visual-orbit orbit-a" /><div className="visual-orbit orbit-b" />
          <span className="visual-cross">✳</span>
        </div>
        <div className="approach-copy">
          <div className="section-index"><span>03</span> / OUR APPROACH</div>
          <h2 className="section-heading"><WordReveal>Ide besar,</WordReveal> <WordReveal className="gradient-text">dimulai dari</WordReveal> <WordReveal>pertanyaan sederhana.</WordReveal></h2>
          <p className="approach-description fade-up">Kami percaya proses belajar yang baik tidak berhenti pada jawaban akhir. Ada proses bertanya, mencoba, menguji, dan menghubungkan pengetahuan dengan konteks yang lebih luas.</p>
          <div className="activity-list">
            {activities.map((item) => (
              <div className="activity-item fade-up" key={item.id}>
                <span className="activity-icon">{item.icon}</span>
                <div><h3>{item.title}</h3><p>{item.text}</p></div>
                <span className="activity-id">{item.id}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      
<section className="publication-section section-shell" id="publication">
  <div className="section-topline">
    <div className="section-index">
      <span>04</span> / NEWS & UPDATES
    </div>
    <span className="mono-label">SHIO MATH JOURNAL · 2026</span>
  </div>

  <div className="publication-heading">
    <h2 className="section-heading">
      <WordReveal>Berita dari</WordReveal>{" "}
      <WordReveal className="gradient-text">
        ruang eksplorasi.
      </WordReveal>
    </h2>
    <p className="fade-up">
      Informasi terbaru, materi pembelajaran, dan berbagai
      eksplorasi dari Shio Math.
    </p>
  </div>

  <div className="news-grid">
    {newsData.map((news) => (
      <motion.article
        className="news-card"
        key={news.id}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.7,
          delay: (news.id - 1) * 0.12,
        }}
      >
        <div className="news-card-top">
          <span>0{news.id}</span>
          <span>{news.category}</span>
        </div>

        <div className="news-card-content">
          <span className="news-date">{news.date}</span>
          <h3>{news.title}</h3>
          <p>{news.description}</p>
        </div>

        <a
          href={news.link}
          target="_blank"
          rel="noopener noreferrer"
          className="news-link"
        >
          READ ARTICLE <Arrow diagonal />
        </a>
      </motion.article>
    ))}
  </div>
</section>

      <section className="contact-section section-shell" id="contact">
        <div className="contact-orb" />
        <div className="section-index"><span>05</span> / BEGIN A CONVERSATION</div>
        <h2><WordReveal>Punya ide untuk</WordReveal><br /><WordReveal className="gradient-text">dijelajahi bersama?</WordReveal></h2>
        <p>Mari bertukar gagasan, belajar bersama, atau membuka peluang kolaborasi.</p>
        <a href="mailto:shio.mathverse@gmail.com" className="button button-dark">Hubungi Shio Math <Arrow diagonal /></a>
        <span className="contact-decoration">∴</span>
      </section>

      <footer className="site-footer section-shell">
        <div className="footer-main">
          <a className="brand footer-brand" href="#home"><span className="brand-mark">S<span>∴</span></span><span className="brand-name">shio<span>math</span></span></a>
          <p>A ruang untuk belajar matematika,<br />konsultasi statistika, dan penerapannya.</p>
          <div className="footer-social"><a href="https://www.instagram.com/shiomath_/" target="_blank" rel="noreferrer">Instagram <Arrow diagonal /></a><a href="#contact">Email <Arrow diagonal /></a></div>
        </div>
        <div className="footer-bottom"><span>© 2025 SHIO MATH. ALL RIGHTS RESERVED.</span><span>MADE WITH LOVE <i>✳</i></span><a href="#home">BACK TO TOP ↑</a></div>
      </footer>
    </main>
  );
}
