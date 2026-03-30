import { useState, useEffect, useRef } from "react";

// ─── CONFIG ────────────────────────────────────────────────────────────────
const WA_NUMBER = "529612684088";
const WA_MSG = encodeURIComponent(
  "Hola, buenos días. Vi su propiedad en venta ubicada en Calle Valle de México, Colonia del Valle, Tonalá, Chiapas — el complejo de 4 casas con patio interior. Me gustaría recibir más información y, de ser posible, agendar una visita. Muchas gracias."
);
const WA_URL = `https://wa.me/${WA_NUMBER}?text=${WA_MSG}`;

// ─── VIDEO — YouTube Short (vertical)
const HERO_VIDEO_ID = "fGhZuN1SqOQ";
const HERO_VIDEO_EMBED = `https://www.youtube.com/embed/${HERO_VIDEO_ID}?rel=0&playsinline=1`;

// ─── GOOGLE MAPS EMBED (Calle Valle de México, Tonalá, Chiapas) ─────────────
const MAPS_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3823.5!2d-93.756!3d16.094!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85ecd4b1a0000001%3A0x1!2sCalle+Valle+de+M%C3%A9xico%2C+Colonia+del+Valle%2C+Tonal%C3%A1%2C+Chiapas!5e0!3m2!1ses!2smx!4v1700000000000";

// ─── STYLES ────────────────────────────────────────────────────────────────
const G = {
  cream:     "#F7F3EE",
  obsidian:  "#0C0C0C",
  charcoal:  "#161412",
  panel:     "#1C1916",
  muted:     "#7A6F68",
  gold:      "#C9A96E",
  goldLt:    "#E8D5A8",
  border:    "rgba(201,169,110,0.18)",
  borderDim: "rgba(201,169,110,0.07)",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --cream: #F7F3EE;
    --obsidian: #0C0C0C;
    --charcoal: #161412;
    --panel: #1C1916;
    --muted: #7A6F68;
    --gold: #C9A96E;
    --gold-lt: #E8D5A8;
    --border: rgba(201,169,110,0.18);
    --border-dim: rgba(201,169,110,0.07);
    --ff: 'Cormorant Garamond', Georgia, serif;
    --fb: 'DM Sans', sans-serif;
  }

  html { scroll-behavior: smooth; }

  body {
    background: var(--obsidian);
    color: var(--cream);
    font-family: var(--fb);
    font-weight: 300;
    line-height: 1.65;
    overflow-x: hidden;
  }

  /* NAV */
  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; justify-content: space-between; align-items: center;
    padding: 1.4rem 2.8rem;
    background: linear-gradient(to bottom, rgba(12,12,12,0.97), transparent);
    backdrop-filter: blur(8px);
    border-bottom: 1px solid var(--border-dim);
    transition: background 0.3s;
  }
  .nav-logo { font-family: var(--ff); font-size: 1rem; letter-spacing: 0.22em; color: var(--gold); text-transform: uppercase; cursor: default; }
  .nav-links { display: flex; gap: 2rem; list-style: none; }
  .nav-links a { color: var(--cream); text-decoration: none; font-size: 0.74rem; letter-spacing: 0.14em; text-transform: uppercase; opacity: 0.6; transition: opacity 0.2s, color 0.2s; cursor: pointer; }
  .nav-links a:hover, .nav-links a.active { opacity: 1; color: var(--gold); }
  .nav-cta { background: var(--gold) !important; color: var(--obsidian) !important; padding: 0.48rem 1.4rem; border-radius: 2px; opacity: 1 !important; font-weight: 500 !important; transition: background 0.2s !important; }
  .nav-cta:hover { background: var(--gold-lt) !important; }

  /* HERO */
  .hero {
    position: relative; min-height: 100vh;
    display: flex; align-items: flex-end; overflow: hidden;
    background: #0C0C0C;
  }
  .hero-bg {
    position: absolute; inset: 0;
    background:
      radial-gradient(ellipse 55% 70% at 70% 35%, rgba(201,169,110,0.07) 0%, transparent 60%),
      radial-gradient(ellipse 45% 55% at 15% 80%, rgba(194,113,74,0.05) 0%, transparent 55%),
      linear-gradient(155deg, #0C0C0C, #181410 45%, #0C0C0C);
  }
  .hero-grid {
    position: absolute; inset: 0;
    background-image: linear-gradient(rgba(201,169,110,0.034) 1px, transparent 1px), linear-gradient(90deg, rgba(201,169,110,0.034) 1px, transparent 1px);
    background-size: 72px 72px;
    animation: gridMove 22s linear infinite;
  }
  @keyframes gridMove { to { transform: translate(72px, 72px); } }

  .hero-content { position: relative; z-index: 2; max-width: 1320px; margin: 0 auto; padding: 0 2.8rem 8rem; width: 100%; }

  .badge {
    display: inline-flex; align-items: center; gap: 0.6rem;
    font-size: 0.67rem; letter-spacing: 0.22em; text-transform: uppercase;
    color: var(--gold); border: 1px solid var(--border);
    padding: 0.42rem 1rem; border-radius: 2px; margin-bottom: 2.5rem;
    animation: fadeUp 0.8s ease both;
  }
  .badge-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--gold); animation: pulse 2s infinite; }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }

  .hero-title {
    font-family: var(--ff);
    font-size: clamp(3.6rem, 8vw, 8.2rem);
    font-weight: 300; line-height: 0.93; letter-spacing: -0.01em;
    margin-bottom: 1.8rem;
    animation: fadeUp 0.9s 0.1s ease both;
  }
  .hero-title em { font-style: italic; color: var(--gold); }
  .hero-title .sub { font-size: clamp(1.7rem, 3.8vw, 3.8rem); display: block; color: rgba(247,243,238,0.48); font-style: normal; margin-top: 0.4rem; }

  .hero-sub {
    font-size: clamp(0.95rem, 1.8vw, 1.15rem);
    color: rgba(247,243,238,0.58);
    max-width: 500px; margin-bottom: 3rem; line-height: 1.78;
    animation: fadeUp 1s 0.2s ease both;
  }
  .hero-sub strong { color: var(--gold-lt); font-weight: 400; }

  .hero-actions { display: flex; gap: 1rem; flex-wrap: wrap; animation: fadeUp 1.1s 0.3s ease both; }

  .hero-stats {
    position: absolute; right: 2.8rem; bottom: 8rem; z-index: 2;
    display: flex; flex-direction: column; gap: 2.2rem;
    animation: fadeIn 1.2s 0.6s ease both;
  }
  .stat { text-align: right; }
  .stat-n { font-family: var(--ff); font-size: 3rem; font-weight: 300; color: var(--gold); line-height: 1; }
  .stat-l { font-size: 0.65rem; letter-spacing: 0.16em; text-transform: uppercase; color: var(--muted); margin-top: 0.2rem; }

  .scroll-hint {
    position: absolute; bottom: 2.2rem; left: 50%; transform: translateX(-50%);
    z-index: 2; display: flex; flex-direction: column; align-items: center; gap: 0.5rem;
    opacity: 0.4; animation: float 2.5s ease-in-out infinite;
  }
  .scroll-hint span { font-size: 0.62rem; letter-spacing: 0.22em; text-transform: uppercase; }
  .scroll-line { width: 1px; height: 36px; background: linear-gradient(to bottom, var(--gold), transparent); }

  @keyframes fadeUp { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
  @keyframes fadeIn { from{opacity:0} to{opacity:1} }
  @keyframes float { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(7px)} }

  /* BUTTONS */
  .btn { background: var(--gold); color: var(--obsidian); padding: 0.95rem 2.2rem; font-family: var(--fb); font-size: 0.8rem; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase; text-decoration: none; border-radius: 2px; border: none; cursor: pointer; transition: background 0.2s, transform 0.2s; display: inline-block; }
  .btn:hover { background: var(--gold-lt); transform: translateY(-1px); }
  .btn-ghost { background: transparent; color: var(--cream); padding: 0.95rem 2.2rem; font-family: var(--fb); font-size: 0.8rem; font-weight: 300; letter-spacing: 0.12em; text-transform: uppercase; text-decoration: none; border-radius: 2px; border: 1px solid rgba(247,243,238,0.22); cursor: pointer; transition: border-color 0.2s, color 0.2s; display: inline-block; }
  .btn-ghost:hover { border-color: var(--gold); color: var(--gold); }
  .btn-sm { padding: 0.65rem 1.4rem; font-size: 0.74rem; }

  /* SECTIONS */
  .section { padding: 6rem 2.8rem; }
  .cnt { max-width: 1320px; margin: 0 auto; }
  .s-tag { font-size: 0.67rem; letter-spacing: 0.26em; text-transform: uppercase; color: var(--gold); display: block; margin-bottom: 1rem; }
  .s-title { font-family: var(--ff); font-size: clamp(2.2rem, 4.5vw, 3.8rem); font-weight: 300; line-height: 1.08; margin-bottom: 1.2rem; }
  .s-title em { font-style: italic; color: var(--gold); }
  .s-lead { font-size: 1rem; color: rgba(247,243,238,0.58); max-width: 520px; line-height: 1.75; }
  .rule { width: 36px; height: 1px; background: var(--gold); margin: 1.4rem 0; }

  /* REVEAL */
  .reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.7s ease, transform 0.7s ease; }
  .reveal.visible { opacity: 1; transform: translateY(0); }
  .d1 { transition-delay: 0.1s; }
  .d2 { transition-delay: 0.2s; }
  .d3 { transition-delay: 0.3s; }

  /* VIDEO SECTION — vertical short */
  .video-hero-wrap {
    background: var(--obsidian); border-top: 1px solid var(--border-dim);
  }
  .video-hero-inner {
    display: flex; flex-direction: column; align-items: center;
    padding: 4rem 2.8rem;
    background: linear-gradient(160deg, #161210, #0c0c0c);
  }
  .video-vertical-frame {
    position: relative; width: 100%; max-width: 420px;
    aspect-ratio: 9/16;
    background: #0d0d0b;
    border: 1px solid var(--border);
    border-radius: 4px;
    overflow: hidden;
    box-shadow: 0 24px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(201,169,110,0.08);
  }
  .video-vertical-frame iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: none; }
  .play-btn {
    position: absolute; inset: 0; z-index: 2;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    gap: 1.2rem; cursor: pointer; transition: background 0.25s;
  }
  .play-btn:hover { background: rgba(0,0,0,0.15); }
  .play-circle {
    width: 72px; height: 72px; border-radius: 50%;
    border: 2px solid var(--gold);
    display: flex; align-items: center; justify-content: center;
    transition: background 0.25s, transform 0.25s;
    background: rgba(0,0,0,0.4);
  }
  .play-btn:hover .play-circle { background: rgba(201,169,110,0.2); transform: scale(1.06); }
  .play-circle svg { fill: var(--gold); margin-left: 4px; }
  .play-label { font-size: 0.68rem; letter-spacing: 0.2em; text-transform: uppercase; color: rgba(247,243,238,0.6); }

  .video-cta-bar {
    width: 100%; max-width: 420px; margin-top: 0;
    background: var(--charcoal); border: 1px solid var(--border-dim);
    border-top: none; border-radius: 0 0 4px 4px;
    padding: 1.4rem 1.8rem;
    display: flex; align-items: center; justify-content: space-between;
    flex-wrap: wrap; gap: 1rem;
  }
  .video-cta-text p:first-child { font-family: var(--ff); font-size: 1.1rem; font-style: italic; font-weight: 300; color: rgba(247,243,238,0.7); }
  .video-cta-text p:last-child { font-size: 0.74rem; color: var(--muted); margin-top: 0.2rem; letter-spacing: 0.04em; }

  /* CASAS CARDS */
  .casas-section { background: var(--charcoal); padding: 6rem 2.8rem; border-top: 1px solid var(--border-dim); }
  .casas-header { text-align: center; margin-bottom: 3.5rem; }
  .casas-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1px; background: var(--border); border: 1px solid var(--border); }
  .casa-card {
    background: var(--panel); padding: 2.5rem 2.2rem;
    position: relative; overflow: hidden; transition: background 0.3s;
  }
  .casa-card:hover { background: #221e18; }
  .casa-card::after {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
    background: var(--gold); transform: scaleX(0); transform-origin: left;
    transition: transform 0.4s ease;
  }
  .casa-card:hover::after { transform: scaleX(1); }
  .casa-card-header { display: flex; align-items: baseline; gap: 1rem; margin-bottom: 1.4rem; }
  .casa-num-badge {
    font-size: 0.62rem; letter-spacing: 0.2em; text-transform: uppercase;
    color: var(--gold); border: 1px solid var(--border); padding: 0.3rem 0.7rem; border-radius: 1px;
    flex-shrink: 0;
  }
  .casa-card-title { font-family: var(--ff); font-size: 1.5rem; font-weight: 300; font-style: italic; }
  .casa-specs-row {
    display: flex; flex-wrap: wrap; gap: 0.6rem; margin-bottom: 1.4rem;
  }
  .casa-spec-pill {
    display: flex; align-items: center; gap: 0.45rem;
    background: rgba(201,169,110,0.07); border: 1px solid var(--border-dim);
    padding: 0.35rem 0.8rem; border-radius: 1px;
    font-size: 0.75rem; color: rgba(247,243,238,0.7); letter-spacing: 0.04em;
  }
  .casa-spec-pill svg { stroke: var(--gold); flex-shrink: 0; }
  .casa-desc { font-size: 0.88rem; color: rgba(247,243,238,0.52); line-height: 1.72; }
  .casa-highlight {
    display: inline-block; margin-top: 1.2rem;
    font-size: 0.7rem; letter-spacing: 0.12em; text-transform: uppercase;
    color: var(--gold); border-bottom: 1px solid var(--border); padding-bottom: 0.15rem;
  }

  /* WHY BUY */
  .why-section { background: var(--charcoal); border-top: 1px solid var(--border-dim); }
  .why-intro-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5rem; align-items: end; margin-bottom: 4rem; }
  .why-quote { font-family: var(--ff); font-size: clamp(1.3rem, 2.8vw, 2rem); font-style: italic; color: rgba(247,243,238,0.7); line-height: 1.38; border-left: 2px solid var(--gold); padding-left: 1.5rem; }
  .cards-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: var(--border); border: 1px solid var(--border); }
  .card { background: var(--panel); padding: 2.5rem 2rem; position: relative; overflow: hidden; transition: background 0.3s; }
  .card:hover { background: #221e18; }
  .card::after { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: var(--gold); transform: scaleX(0); transform-origin: left; transition: transform 0.4s ease; }
  .card:hover::after { transform: scaleX(1); }
  .card-ico { width: 38px; height: 38px; border: 1px solid var(--border); border-radius: 2px; display: flex; align-items: center; justify-content: center; margin-bottom: 1.4rem; }
  .card-ico svg { stroke: var(--gold); }
  .card-title { font-family: var(--ff); font-size: 1.45rem; font-weight: 400; margin-bottom: 0.7rem; }
  .card-body { font-size: 0.87rem; color: rgba(247,243,238,0.56); line-height: 1.72; }
  .card-tag { display: inline-block; font-size: 0.68rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--gold); border-bottom: 1px solid var(--border); padding-bottom: 0.14rem; margin-top: 1.2rem; }

  .roi-strip { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; background: var(--border); border: 1px solid var(--border); margin-top: 3.5rem; }
  .roi-item { background: var(--panel); padding: 2rem 1.5rem; text-align: center; }
  .roi-n { font-family: var(--ff); font-size: 2.8rem; font-weight: 300; color: var(--gold); line-height: 1; }
  .roi-d { font-size: 0.67rem; letter-spacing: 0.13em; text-transform: uppercase; color: var(--muted); margin-top: 0.4rem; }

  /* SPECS */
  .pitch-section { background: var(--obsidian); border-top: 1px solid var(--border-dim); }
  .pitch-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6rem; align-items: start; }
  .pitch-text p { font-size: 0.94rem; color: rgba(247,243,238,0.58); line-height: 1.8; margin-top: 1rem; }
  .pitch-text p + p { margin-top: 0.9rem; }
  .pitch-text strong { color: var(--gold-lt); font-weight: 400; }
  .specs { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; background: var(--border); border: 1px solid var(--border); margin-top: 2.5rem; }
  .spec { background: var(--obsidian); padding: 1.6rem 1rem; text-align: center; }
  .spec-n { font-family: var(--ff); font-size: 2rem; font-weight: 300; color: var(--gold); line-height: 1; }
  .spec-d { font-size: 0.66rem; letter-spacing: 0.13em; text-transform: uppercase; color: var(--muted); margin-top: 0.35rem; }

  /* ZONA + MAP */
  .zona-section { background: var(--charcoal); border-top: 1px solid var(--border-dim); }
  .zona-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5rem; align-items: start; }
  .zona-addr { font-family: var(--ff); font-size: 1.3rem; font-style: italic; color: var(--gold-lt); margin: 1.2rem 0 1.6rem; line-height: 1.4; }
  .zona-desc { font-size: 0.9rem; color: rgba(247,243,238,0.56); line-height: 1.8; }
  .zona-points { list-style: none; display: flex; flex-direction: column; gap: 0.9rem; margin-top: 1.8rem; }
  .zona-points li { display: flex; gap: 1rem; align-items: center; font-size: 0.87rem; color: rgba(247,243,238,0.62); }
  .dot { width: 5px; height: 5px; border-radius: 50%; background: var(--gold); flex-shrink: 0; }
  .map-frame { width: 100%; aspect-ratio: 1; border: 1px solid var(--border); border-radius: 2px; overflow: hidden; filter: grayscale(80%) contrast(1.1) brightness(0.75); }
  .map-frame iframe { width: 100%; height: 100%; border: none; }

  /* CTA */
  .cta-section { position: relative; text-align: center; padding: 9rem 2.8rem; overflow: hidden; background: var(--obsidian); }
  .cta-section::before { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse 65% 75% at 50% 50%, rgba(201,169,110,0.055) 0%, transparent 70%); }
  .cta-title { font-family: var(--ff); font-size: clamp(2.8rem, 6.5vw, 6rem); font-weight: 300; line-height: 1.05; max-width: 720px; margin: 0 auto 1.4rem; position: relative; z-index: 1; }
  .cta-title em { font-style: italic; color: var(--gold); }
  .cta-lead { font-size: 0.94rem; color: rgba(247,243,238,0.5); max-width: 380px; margin: 0 auto 3rem; line-height: 1.75; position: relative; z-index: 1; }
  .cta-btns { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; position: relative; z-index: 1; }
  .trust-bar { display: flex; gap: 2.5rem; justify-content: center; flex-wrap: wrap; margin-top: 3rem; position: relative; z-index: 1; }
  .trust-item { display: flex; align-items: center; gap: 0.6rem; font-size: 0.7rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); }
  .trust-item svg { stroke: var(--gold); }

  /* MODAL */
  .overlay { position: fixed; inset: 0; z-index: 200; background: rgba(0,0,0,0.88); backdrop-filter: blur(10px); display: flex; align-items: center; justify-content: center; opacity: 0; pointer-events: none; transition: opacity 0.3s; }
  .overlay.open { opacity: 1; pointer-events: all; }
  .modal { background: var(--charcoal); border: 1px solid var(--border); border-radius: 2px; padding: 3rem; width: min(95vw, 510px); transform: translateY(18px); transition: transform 0.3s; position: relative; }
  .overlay.open .modal { transform: translateY(0); }
  .modal-x { position: absolute; top: 1.4rem; right: 1.4rem; background: none; border: none; color: var(--muted); font-size: 1.4rem; line-height: 1; padding: 0.3rem; cursor: pointer; transition: color 0.2s; }
  .modal-x:hover { color: var(--cream); }
  .modal-title { font-family: var(--ff); font-size: 2rem; font-weight: 300; margin-bottom: 0.3rem; }
  .modal-sub { font-size: 0.82rem; color: var(--muted); margin-bottom: 2rem; }
  .field { margin-bottom: 1.1rem; }
  .field label { display: block; font-size: 0.7rem; letter-spacing: 0.13em; text-transform: uppercase; color: var(--muted); margin-bottom: 0.45rem; }
  .field input, .field select, .field textarea { width: 100%; background: rgba(255,255,255,0.04); border: 1px solid var(--border); color: var(--cream); padding: 0.76rem 1rem; font-family: var(--fb); font-size: 0.87rem; border-radius: 2px; outline: none; transition: border-color 0.2s; }
  .field input:focus, .field select:focus, .field textarea:focus { border-color: var(--gold); }
  .field textarea { height: 88px; resize: vertical; }
  .field select option { background: var(--charcoal); }

  /* WA float */
  .wa-float { position: fixed; bottom: 1.8rem; right: 1.8rem; z-index: 90; width: 56px; height: 56px; border-radius: 50%; background: #25D366; display: flex; align-items: center; justify-content: center; text-decoration: none; box-shadow: 0 4px 22px rgba(37,211,102,0.38); transition: transform 0.2s, box-shadow 0.2s; }
  .wa-float:hover { transform: translateY(-3px) scale(1.06); box-shadow: 0 8px 32px rgba(37,211,102,0.52); }
  .wa-float svg { fill: #fff; }

  /* FOOTER */
  footer { background: var(--obsidian); border-top: 1px solid var(--border-dim); padding: 2.8rem; text-align: center; }
  .f-logo { font-family: var(--ff); font-size: 1.15rem; color: var(--gold); letter-spacing: 0.22em; text-transform: uppercase; margin-bottom: 0.9rem; }
  .f-addr { font-size: 0.78rem; color: var(--muted); letter-spacing: 0.05em; line-height: 1.8; }
  .f-legal { font-size: 0.67rem; color: rgba(122,111,104,0.42); margin-top: 1.8rem; }

  /* SUCCESS */
  .succ { text-align: center; padding: 2rem 1rem; }
  .succ svg { stroke: var(--gold); margin-bottom: 1rem; }
  .succ h3 { font-family: var(--ff); font-size: 1.8rem; font-weight: 300; }
  .succ p { font-size: 0.87rem; color: var(--muted); margin-top: 0.5rem; line-height: 1.65; }

  /* RESPONSIVE */
  @media (max-width: 920px) {
    .nav { padding: 1.2rem 1.5rem; }
    .nav-links { display: none; }
    .hero-content { padding: 0 1.5rem 6rem; }
    .hero-stats { display: none; }
    .section { padding: 4rem 1.5rem; }
    .casas-section { padding: 4rem 1.5rem; }
    .casas-grid { grid-template-columns: 1fr; }
    .video-hero-inner { padding: 3rem 1.5rem; }
    .video-cta-bar { max-width: 100%; }
    .cards-grid { grid-template-columns: 1fr; }
    .roi-strip { grid-template-columns: 1fr 1fr; }
    .specs { grid-template-columns: 1fr 1fr; }
    .pitch-grid, .why-intro-grid, .zona-grid { grid-template-columns: 1fr; gap: 3rem; }

  }
`;

// ─── HELPERS ───────────────────────────────────────────────────────────────
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); } }),
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

// ─── VERTICAL VIDEO ────────────────────────────────────────────────────────
function VerticalVideo() {
  const [clicked, setClicked] = useState(false);

  return (
    <div className="video-vertical-frame">
      {!clicked ? (
        /* Thumbnail overlay — click to load iframe */
        <div
          className="play-btn"
          onClick={() => setClicked(true)}
          style={{ background: "linear-gradient(145deg,#1e1a14,#0d0d0b)" }}
        >
          {/* YouTube thumbnail */}
          <img
            src={`https://img.youtube.com/vi/${HERO_VIDEO_ID}/hqdefault.jpg`}
            alt="Tour de la propiedad"
            style={{
              position: "absolute", inset: 0, width: "100%", height: "100%",
              objectFit: "cover", opacity: 0.65,
            }}
          />
          <div className="play-circle" style={{ position: "relative", zIndex: 2 }}>
            <svg width="22" height="22" viewBox="0 0 24 24">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
          </div>
          <span className="play-label" style={{ position: "relative", zIndex: 2 }}>
            Ver tour completo
          </span>
        </div>
      ) : (
        <iframe
          src={`${HERO_VIDEO_EMBED}&autoplay=1`}
          title="Tour completo de la propiedad — Valle de México, Tonalá"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: "none" }}
        />
      )}
    </div>
  );
}

// ─── MODAL ─────────────────────────────────────────────────────────────────
function Modal({ open, onClose }) {
  const [sent, setSent] = useState(false);
  const nomRef = useRef(); const telRef = useRef(); const intRef = useRef(); const msgRef = useRef();

  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);
  useEffect(() => { if (!open) setTimeout(() => setSent(false), 400); }, [open]);

  const send = () => {
    const n = nomRef.current.value.trim();
    const t = telRef.current.value.trim();
    const i = intRef.current.value;
    const m = msgRef.current.value.trim();
    if (!n || !t) { alert("Por favor ingresa tu nombre y teléfono."); return; }
    const text = `Hola, buenos días. Vi su propiedad en venta en Calle Valle de México, Colonia del Valle, Tonalá, Chiapas — el complejo de 4 casas con patio interior.\n\n*Nombre:* ${n}\n*Teléfono:* ${t}${i ? `\n*Interés:* ${i}` : ""}${m ? `\n*Mensaje:* ${m}` : ""}\n\nMe gustaría recibir más información. Muchas gracias.`;
    setSent(true);
    setTimeout(() => window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, "_blank"), 600);
  };

  return (
    <div className={`overlay${open ? " open" : ""}`} onClick={(e) => e.target.classList.contains("overlay") && onClose()}>
      <div className="modal" role="dialog" aria-modal="true">
        <button className="modal-x" onClick={onClose} aria-label="Cerrar">✕</button>
        {!sent ? (
          <>
            <div className="modal-title">Hablemos.</div>
            <div className="modal-sub">Trato directo con los dueños · Sin intermediarios · Sin compromiso.</div>
            <div className="field"><label>Tu nombre</label><input ref={nomRef} type="text" placeholder="Nombre completo" autoComplete="name" /></div>
            <div className="field"><label>Teléfono / WhatsApp</label><input ref={telRef} type="tel" placeholder="+52 000 000 0000" autoComplete="tel" /></div>
            <div className="field">
              <label>¿Qué buscas?</label>
              <select ref={intRef}>
                <option value="">— Selecciona —</option>
                <option>Comprar para vivir y rentar las demás</option>
                <option>Comprar solo para inversión y renta</option>
                <option>Comprar para vivir con mi familia</option>
                <option>Comprar la propiedad completa</option>
                <option>Agendar visita presencial</option>
                <option>Solo quiero más información</option>
              </select>
            </div>
            <div className="field"><label>Mensaje (opcional)</label><textarea ref={msgRef} placeholder="¿Tienes alguna pregunta?" /></div>
            <button className="btn" style={{ width: "100%", marginTop: "0.4rem" }} onClick={send}>
              Enviar y abrir WhatsApp →
            </button>
          </>
        ) : (
          <div className="succ">
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <h3>¡Abriendo WhatsApp!</h3>
            <p>Tu mensaje va directo a los dueños.<br />Si no se abrió automáticamente:</p>
            <a href={WA_URL} className="btn btn-sm" style={{ display: "inline-block", marginTop: "1.4rem" }} target="_blank" rel="noopener">
              Abrir WhatsApp →
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── MAIN APP ──────────────────────────────────────────────────────────────
export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  useReveal();

  const openModal = () => setModalOpen(true);
  const ir = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <style>{css}</style>

      {/* NAV */}
      <nav className="nav">
        <div className="nav-logo">Valle de México</div>
        <ul className="nav-links">
          <li><a onClick={() => ir("propiedad")}>Propiedad</a></li>
          <li><a onClick={() => ir("videos")}>Galería</a></li>
          <li><a onClick={() => ir("inversion")}>Inversión</a></li>
          <li><a onClick={() => ir("ubicacion")}>Ubicación</a></li>
          <li><a onClick={openModal} className="nav-cta">Contactar</a></li>
        </ul>
      </nav>

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-grid" />
        <div className="hero-content">
          <div className="badge">
            <span className="badge-dot" />
            Tonalá, Chiapas · Propiedad en Venta · Trato con Dueños
          </div>
          <h1 className="hero-title">
            Tu próxima<br />
            <em>inversión</em><br />
            <span className="sub">también es tu hogar.</span>
          </h1>
          <p className="hero-sub">
            Cuatro casas con patio privado compartido, en una colonia tranquila y segura de Tonalá.
            Una propiedad que puede <strong>generarte ingresos de renta</strong> mientras tu familia vive en ella.
          </p>
          <div className="hero-actions">
            <button className="btn" onClick={openModal}>Quiero más información</button>
            <button className="btn-ghost" onClick={() => ir("videos")}>Ver la propiedad</button>
          </div>
        </div>
        <div className="hero-stats">
          <div className="stat"><div className="stat-n">4</div><div className="stat-l">Casas</div></div>
          <div className="stat"><div className="stat-n">1</div><div className="stat-l">Patio privado</div></div>
          <div className="stat"><div className="stat-n">Col.</div><div className="stat-l">Del Valle</div></div>
        </div>
        <div className="scroll-hint">
          <span>Descubrir</span>
          <div className="scroll-line" />
        </div>
      </section>

      {/* ── VIDEO PRINCIPAL ── */}
      <div className="video-hero-wrap" id="videos">
        <div className="video-hero-inner">
          <VerticalVideo />
          <div className="video-cta-bar">
            <div className="video-cta-text">
              <p>¿Quieres conocer cada casa?</p>
              <p>Mira las descripciones detalladas de cada unidad más abajo.</p>
            </div>
            <button className="btn btn-sm" onClick={() => ir("casas")}>
              Recorre cada casa →
            </button>
          </div>
        </div>
      </div>

      {/* ── POR QUÉ COMPRAR ── */}
      <section className="section why-section" id="inversion">
        <div className="cnt">
          <div className="why-intro-grid">
            <div className="reveal">
              <span className="s-tag">¿Por qué comprar?</span>
              <h2 className="s-title">Dos razones poderosas.<br /><em>Una sola propiedad.</em></h2>
            </div>
            <p className="why-quote reveal d1">
              "Vive en la que quieras.<br />Renta las demás.<br />Recupera tu inversión<br />sin mudarte."
            </p>
          </div>
          <div className="cards-grid">
            <div className="card reveal">
              <div className="card-ico">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" />
                </svg>
              </div>
              <div className="card-title">Genera ingresos de renta</div>
              <p className="card-body">Vive en una casa y renta las otras tres. Flujo de caja positivo desde el primer mes — directamente en tu bolsillo, sin intermediarios.</p>
              <span className="card-tag">Ingreso mensual desde el día 1 →</span>
            </div>
            <div className="card reveal d1">
              <div className="card-ico">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
                </svg>
              </div>
              <div className="card-title">Vive en un hogar cálido y seguro</div>
              <p className="card-body">Colonia del Valle: tranquila, familiar y con todos los servicios básicos. Una zona donde vivir con la calma que tu familia merece.</p>
              <span className="card-tag">Zona segura y consolidada →</span>
            </div>
            <div className="card reveal d2">
              <div className="card-ico">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z" /><circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div className="card-title">Plusvalía en una ciudad que crece</div>
              <p className="card-body">Tonalá es un municipio en expansión. El mercado inmobiliario en Chiapas muestra crecimiento sostenido. Comprar hoy es asegurar un patrimonio mayor mañana.</p>
              <span className="card-tag">Valor que aumenta con el tiempo →</span>
            </div>
          </div>
          <div className="roi-strip reveal">
            <div className="roi-item"><div className="roi-n">4</div><div className="roi-d">Unidades en venta</div></div>
            <div className="roi-item"><div className="roi-n">3</div><div className="roi-d">Pueden rentarse</div></div>
            <div className="roi-item"><div className="roi-n">1</div><div className="roi-d">Para vivir tú</div></div>
            <div className="roi-item"><div className="roi-n">↑</div><div className="roi-d">Plusvalía garantizada</div></div>
          </div>
        </div>
      </section>

      {/* ── PROPIEDAD ── */}
      <section className="section pitch-section" id="propiedad">
        <div className="cnt">
          <div className="pitch-grid">
            <div className="pitch-text reveal">
              <span className="s-tag">La Propiedad</span>
              <h2 className="s-title">Un complejo <em>único</em><br />en Tonalá</h2>
              <div className="rule" />
              <p>Se trata de <strong>cuatro casas independientes</strong> unidas por un patio interior privado, formando un pequeño complejo residencial exclusivo en la Colonia del Valle.</p>
              <p>Cada unidad es completamente autónoma. Puedes vivir en una, rentar las demás y <strong>recuperar tu inversión mientras disfrutas tu hogar.</strong></p>
              <p>La zona es <strong>segura, familiar y con todos los servicios básicos</strong> muy cerca: agua, luz, drenaje, escuelas, transporte y comercios.</p>
              <div className="specs">
                <div className="spec"><div className="spec-n">4</div><div className="spec-d">Casas</div></div>
                <div className="spec"><div className="spec-n">1</div><div className="spec-d">Patio privado</div></div>
                <div className="spec"><div className="spec-n">Col.</div><div className="spec-d">Del Valle</div></div>
                <div className="spec"><div className="spec-n">Tlá</div><div className="spec-d">Chiapas</div></div>
              </div>
            </div>
            <div className="reveal d1" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <button className="btn" style={{ alignSelf: "flex-start" }} onClick={openModal}>
                Solicitar información
              </button>
              <p style={{ fontSize: "0.82rem", color: "rgba(247,243,238,0.45)", lineHeight: 1.7 }}>
                Sin precios al aire — cada comprador merece atención personalizada. Escríbenos y te damos todos los detalles, sin compromiso.
              </p>
              <a href={WA_URL} target="_blank" rel="noopener" className="btn-ghost btn-sm" style={{ alignSelf: "flex-start", marginTop: "0.5rem" }}>
                Escribir por WhatsApp →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4 CASAS ── */}
      <section className="casas-section" id="casas">
        <div className="cnt">
          <div className="casas-header reveal">
            <span className="s-tag">Las 4 Unidades</span>
            <h2 className="s-title">Una propiedad, <em>cuatro hogares.</em></h2>
            <p className="s-lead" style={{ margin: "0 auto", textAlign: "center" }}>
              Cada casa es independiente y completamente funcional. Todas cuentan con sala, cocina y área de lavado propios.
            </p>
          </div>
          <div className="casas-grid">

            {/* Casa 1 */}
            <div className="casa-card reveal">
              <div className="casa-card-header">
                <span className="casa-num-badge">Casa 01</span>
                <span className="casa-card-title">La más espaciosa</span>
              </div>
              <div className="casa-specs-row">
                <span className="casa-spec-pill"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>3 cuartos</span>
                <span className="casa-spec-pill"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l2 2 4-4"/><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>2 baños</span>
                <span className="casa-spec-pill"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3h18v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3z"/><path d="M3 8h18"/></svg>Sala · Cocina</span>
                <span className="casa-spec-pill"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 12h8M12 8v8"/></svg>Área de lavado</span>
              </div>
              <p className="casa-desc">La unidad más grande del complejo. Con 3 cuartos tiene espacio de sobra para una familia — o para combinar habitaciones y rentarla a mayor precio. Ideal para quien quiera vivir aquí.</p>
              <span className="casa-highlight">Mayor capacidad · Ideal para familia →</span>
            </div>

            {/* Casa 2 */}
            <div className="casa-card reveal d1">
              <div className="casa-card-header">
                <span className="casa-num-badge">Casa 02</span>
                <span className="casa-card-title">Compacta y rentable</span>
              </div>
              <div className="casa-specs-row">
                <span className="casa-spec-pill"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>2 cuartos</span>
                <span className="casa-spec-pill"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l2 2 4-4"/><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>2 baños</span>
                <span className="casa-spec-pill"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3h18v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3z"/><path d="M3 8h18"/></svg>Sala · Cocina</span>
                <span className="casa-spec-pill"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 12h8M12 8v8"/></svg>Área de lavado</span>
              </div>
              <p className="casa-desc">Distribución eficiente con 2 cuartos bien aprovechados. Perfecta para parejas o estudiantes — fácil de rentar y de mantener. Excelente relación espacio-precio.</p>
              <span className="casa-highlight">Alta demanda de renta · Fácil de mantener →</span>
            </div>

            {/* Casa 3 */}
            <div className="casa-card reveal">
              <div className="casa-card-header">
                <span className="casa-num-badge">Casa 03</span>
                <span className="casa-card-title">Espaciosa y versátil</span>
              </div>
              <div className="casa-specs-row">
                <span className="casa-spec-pill"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>3 cuartos</span>
                <span className="casa-spec-pill"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l2 2 4-4"/><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>2 baños</span>
                <span className="casa-spec-pill"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3h18v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3z"/><path d="M3 8h18"/></svg>Sala · Cocina</span>
                <span className="casa-spec-pill"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 12h8M12 8v8"/></svg>Área de lavado</span>
              </div>
              <p className="casa-desc">3 cuartos con buena distribución. Una opción muy atractiva para familias medianas o para quien busca un cuarto extra como oficina o área de trabajo desde casa.</p>
              <span className="casa-highlight">3 cuartos · Ideal para familia mediana →</span>
            </div>

            {/* Casa 4 */}
            <div className="casa-card reveal d1">
              <div className="casa-card-header">
                <span className="casa-num-badge">Casa 04</span>
                <span className="casa-card-title">El cuarto sorpresa</span>
              </div>
              <div className="casa-specs-row">
                <span className="casa-spec-pill"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>2 cuartos</span>
                <span className="casa-spec-pill"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l2 2 4-4"/><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>2 baños</span>
                <span className="casa-spec-pill"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3h18v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3z"/><path d="M3 8h18"/></svg>Sala · Cocina</span>
                <span className="casa-spec-pill"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 12h8M12 8v8"/></svg>Área de lavado</span>
              </div>
              <p className="casa-desc">2 cuartos donde uno de ellos tiene el doble del tamaño estándar. Puede funcionar como recámara principal con sala privada, home office amplio, o incluso dividirse en dos espacios.</p>
              <span className="casa-highlight">Cuarto doble · Máxima flexibilidad →</span>
            </div>

          </div>
        </div>
      </section>

      {/* ── UBICACIÓN + MAPA ── */}
      <section className="section zona-section" id="ubicacion">
        <div className="cnt">
          <div className="zona-grid">
            <div className="reveal">
              <span className="s-tag">Ubicación</span>
              <h2 className="s-title">Tonalá, Chiapas.<br /><em>Donde vivir sí importa.</em></h2>
              <div className="rule" />
              <div className="zona-addr">Calle Valle de México<br />Colonia del Valle · Tonalá, Chiapas</div>
              <p className="zona-desc">Tonalá es una ciudad activa y en crecimiento. La Colonia del Valle es una de sus zonas más tranquilas, familiares y bien consolidadas — con todos los servicios básicos y excelente acceso a las avenidas principales.</p>
              <ul className="zona-points">
                <li><span className="dot" />Zona familiar, tranquila y segura</li>
                <li><span className="dot" />Agua, luz y drenaje en perfectas condiciones</li>
                <li><span className="dot" />Escuelas, mercado y farmacia muy cerca</li>
                <li><span className="dot" />Transporte público accesible</li>
                <li><span className="dot" />Acceso rápido a avenidas principales</li>
                <li><span className="dot" />Ciudad en expansión · alta plusvalía</li>
              </ul>
            </div>
            <div className="map-frame reveal d1">
              <iframe
                src={MAPS_URL}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Calle Valle de México, Tonalá, Chiapas"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section" id="contacto">
        <span className="s-tag" style={{ display: "block", textAlign: "center", marginBottom: "1.2rem", position: "relative", zIndex: 1 }}>
          ¿Te interesa? Hablemos.
        </span>
        <h2 className="cta-title">
          Esta propiedad<br />no espera<br /><em>para siempre.</em>
        </h2>
        <p className="cta-lead">
          Sin precios al aire — porque cada comprador merece atención personalizada. Escríbenos y te damos todos los detalles, sin compromiso.
        </p>
        <div className="cta-btns">
          <button className="btn" onClick={openModal}>Solicitar información</button>
          <a href={WA_URL} className="btn-ghost" target="_blank" rel="noopener">Escribir por WhatsApp</a>
        </div>
        <div className="trust-bar">
          <div className="trust-item">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
            Venta directa con dueños
          </div>
          <div className="trust-item">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
            Sin intermediarios
          </div>
          <div className="trust-item">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
            Respuesta en menos de 24h
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="f-logo">Valle de México</div>
        <div className="f-addr">Calle Valle de México · Colonia del Valle · Tonalá, Chiapas · México</div>
        <div className="f-legal">© 2025 · Propiedad en venta · Trato directo con los dueños · Todos los derechos reservados</div>
      </footer>

      {/* WA float */}
      <a className="wa-float" href={WA_URL} target="_blank" rel="noopener" aria-label="Contactar por WhatsApp">
        <svg width="26" height="26" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
        </svg>
      </a>

      {/* MODAL */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
