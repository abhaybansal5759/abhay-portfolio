// import { useEffect, useRef } from "react";
// import BackgroundScene from "./scenes/BackgroundScene.jsx";
// import HeroScene from "./scenes/HeroScene.jsx";

// /* ============================================================
//    STYLES — black + electric-blue palette, all in one block
//    ============================================================ */
// const STYLES = `
// *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

// :root {
//   --bg:        #05080f;
//   --bg2:       #080d18;
//   --surface:   #0c1322;
//   --surface2:  #11192c;
//   --blue:      #3b82f6;
//   --blue-dim:  #2563eb;
//   --cyan:      #22d3ee;
//   --indigo:    #818cf8;
//   --text:      #dbeafe;
//   --text-muted:#64748b;
//   --border:    rgba(59,130,246,0.18);
//   --glow:      rgba(59,130,246,0.28);
// }

// html { scroll-behavior: smooth; }

// body {
//   background: var(--bg);
//   color: var(--text);
//   font-family: 'Geist', sans-serif;
//   overflow-x: hidden;
//   cursor: none;
// }

// body::before {
//   content: '';
//   position: fixed; inset: 0; z-index: 9990; pointer-events: none;
//   background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.025) 2px, rgba(0,0,0,0.025) 4px);
// }

// .cursor-block {
//   position: fixed; z-index: 9999; pointer-events: none;
//   width: 11px; height: 18px;
//   background: var(--blue);
//   box-shadow: 0 0 12px var(--glow);
//   animation: blink 1s step-end infinite;
// }
// @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }

// nav {
//   position: fixed; top: 0; left: 0; right: 0; z-index: 100;
//   display: flex; justify-content: space-between; align-items: center;
//   padding: 1rem 3rem;
//   background: rgba(5,8,15,0.78);
//   backdrop-filter: blur(16px);
//   border-bottom: 1px solid var(--border);
// }
// .nav-logo {
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 0.85rem; font-weight: 600;
//   color: var(--blue);
// }
// .nav-logo .dim { color: var(--text-muted); }

// .nav-links { display: flex; gap: 2rem; list-style: none; }
// .nav-links a {
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 0.73rem; color: var(--text-muted);
//   text-decoration: none; letter-spacing: 0.04em;
//   transition: color 0.15s;
// }
// .nav-links a::before { content: './'; color: var(--blue-dim); }
// .nav-links a:hover { color: var(--blue); }

// section { position: relative; z-index: 1; }

// /* ============================ HERO ============================ */
// #hero {
//   min-height: 100vh;
//   display: grid;
//   grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
//   gap: 3rem;
//   align-items: center;
//   padding: 6rem 5rem 4rem;
// }
// .hero-left { display: flex; flex-direction: column; }
// .hero-right {
//   height: 600px; width: 100%;
//   position: relative;
// }
// .hero-right::before {
//   content: '';
//   position: absolute; inset: 0;
//   background: radial-gradient(circle at 50% 50%, rgba(59,130,246,0.08) 0%, transparent 60%);
//   pointer-events: none;
// }

// .terminal-window {
//   background: var(--surface);
//   border: 1px solid var(--border);
//   border-radius: 8px;
//   max-width: 620px;
//   overflow: hidden;
// }
// .terminal-bar {
//   display: flex; align-items: center; gap: 0.5rem;
//   padding: 0.6rem 1rem;
//   background: var(--surface2);
//   border-bottom: 1px solid var(--border);
// }
// .t-dot { width: 11px; height: 11px; border-radius: 50%; }
// .t-dot.r { background: #ef4444; }
// .t-dot.a { background: var(--cyan); }
// .t-dot.g { background: var(--blue); }
// .t-title {
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 0.7rem; color: var(--text-muted); margin-left: 0.5rem;
// }
// .terminal-body { padding: 1.5rem 1.75rem 1.75rem; }
// .t-line {
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 0.78rem; line-height: 2.1;
//   color: var(--text-muted);
// }
// .t-line .p { color: var(--blue); }
// .t-line .c { color: var(--text); }
// .t-line .f { color: var(--cyan); }
// .t-line .s { color: #93c5fd; }
// .t-line .cm { color: #1e3a5f; }
// .t-line .ok { color: var(--blue); }
// .t-line .bl { color: var(--indigo); }

// .hero-name {
//   font-family: 'Geist', sans-serif;
//   font-weight: 900;
//   font-size: clamp(2.5rem, 5vw, 4.5rem);
//   line-height: 0.92; letter-spacing: -0.04em;
//   margin: 1.75rem 0 0.75rem;
// }
// .hero-name .outline {
//   color: transparent;
//   -webkit-text-stroke: 1.5px var(--blue);
// }
// .hero-role {
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 0.92rem; color: var(--blue);
//   margin-bottom: 1.25rem; min-height: 1.5rem;
// }
// .hero-role::before { content: '> '; color: var(--text-muted); }

// .hero-desc {
//   font-size: 0.95rem; color: var(--text-muted);
//   max-width: 520px; line-height: 1.75;
// }
//   .hero-desc strong { color: var(--blue); font-weight: 600; }


// .hero-cta { display: flex; gap: 1rem; margin-top: 1.75rem; flex-wrap: wrap; }
// .btn-t {
//   padding: 0.7rem 1.6rem;
//   border: 1px solid var(--blue);
//   color: var(--blue);
//   background: transparent;
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 0.78rem; font-weight: 600;
//   border-radius: 4px;
//   cursor: none; text-decoration: none;
//   transition: all 0.2s;
// }
// .btn-t::before { content: '$ '; color: var(--text-muted); }
// .btn-t:hover { background: rgba(59,130,246,0.1); box-shadow: 0 0 20px var(--glow); }
// .btn-g {
//   padding: 0.7rem 1.6rem;
//   border: 1px solid var(--border);
//   color: var(--text-muted);
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 0.78rem;
//   border-radius: 4px;
//   cursor: none; text-decoration: none;
//   transition: all 0.2s;
// }
// .btn-g:hover { border-color: var(--cyan); color: var(--cyan); }

// /* ----------------------- 3D LABEL STYLES ----------------------- */
// .core-label {
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 0.6rem;
//   font-weight: 700;
//   color: var(--text);
//   background: rgba(5,8,15,0.7);
//   border: 1px solid var(--border);
//   padding: 0.18rem 0.45rem;
//   border-radius: 3px;
//   letter-spacing: 0.1em;
//   text-transform: uppercase;
//   white-space: nowrap;
//   pointer-events: none;
//   user-select: none;
//   backdrop-filter: blur(4px);
// }
// .service-label {
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 0.62rem;
//   font-weight: 600;
//   color: var(--clr, var(--blue));
//   background: rgba(5,8,15,0.85);
//   border: 1px solid var(--clr, var(--blue));
//   padding: 0.18rem 0.5rem;
//   border-radius: 20px;
//   letter-spacing: 0.05em;
//   white-space: nowrap;
//   pointer-events: none;
//   user-select: none;
//   text-shadow: 0 0 8px var(--clr, var(--blue));
//   box-shadow: 0 0 12px rgba(0,0,0,0.4);
// }

// /* ============================ STATS ============================ */
// .stats-bar {
//   display: grid; grid-template-columns: repeat(4,1fr);
//   border-top: 1px solid var(--border);
//   border-bottom: 1px solid var(--border);
//   background: var(--bg2);
//   position: relative; z-index: 1;
// }
// .stat-item {
//   padding: 1.75rem 2.5rem;
//   border-right: 1px solid var(--border);
// }
// .stat-item:last-child { border-right: none; }
// .stat-num {
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 2rem; font-weight: 700; color: var(--blue);
// }
// .stat-label {
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 0.7rem; color: var(--text-muted);
//   letter-spacing: 0.04em; margin-top: 0.25rem;
// }
// .stat-label::before { content: '# '; opacity: 0.35; }

// .slabel {
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 0.7rem; color: var(--blue);
//   letter-spacing: 0.15em; margin-bottom: 0.75rem;
// }
// .slabel::before { content: '// '; opacity: 0.45; }

// h2 {
//   font-family: 'Geist', sans-serif;
//   font-weight: 700; font-size: clamp(1.8rem, 3.5vw, 2.6rem);
//   letter-spacing: -0.03em; line-height: 1.1; margin-bottom: 1.5rem;
// }

// /* ============================ ABOUT ============================ */
// #about {
//   padding: 7rem 5rem;
//   display: grid; grid-template-columns: 1fr 1fr;
//   gap: 5rem; align-items: start;
// }
// .about-text { color: var(--text-muted); line-height: 1.8; font-size: 0.95rem; }
// .about-text p { margin-bottom: 1rem; }
// .about-text strong { color: var(--blue); font-weight: 600; }

// .skills-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; }
// .skill-card {
//   background: var(--surface);
//   border: 1px solid var(--border);
//   border-radius: 6px; padding: 1rem 1.25rem;
//   transition: all 0.25s;
// }
// .skill-card:hover { border-color: var(--blue); background: var(--surface2); transform: translateY(-2px); }
// .skill-card-label {
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 0.63rem; color: var(--cyan);
//   letter-spacing: 0.12em; margin-bottom: 0.6rem;
// }
// .skill-card-label::before { content: '→ '; color: var(--text-muted); }
// .skill-tags { display: flex; flex-wrap: wrap; gap: 0.35rem; }
// .skill-tag {
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 0.68rem; padding: 0.18rem 0.5rem;
//   border-radius: 3px;
//   background: rgba(59,130,246,0.07);
//   color: #93c5fd;
//   border: 1px solid rgba(59,130,246,0.2);
// }

// /* ============================ EXPERIENCE ============================ */
// #experience { padding: 7rem 5rem; background: var(--bg2); }
// .exp-grid { margin-top: 3.5rem; display: flex; flex-direction: column; gap: 1.25rem; }
// .exp-card {
//   display: grid; grid-template-columns: 180px 1fr;
//   gap: 2.5rem; padding: 2rem 2.5rem;
//   background: var(--surface);
//   border: 1px solid var(--border);
//   border-radius: 8px; transition: all 0.3s;
//   position: relative; overflow: hidden;
// }
// .exp-card::before {
//   content: '';
//   position: absolute; left: 0; top: 0; bottom: 0;
//   width: 3px; background: var(--blue);
//   opacity: 0; transition: opacity 0.3s;
// }
// .exp-card:hover { border-color: rgba(59,130,246,0.35); }
// .exp-card:hover::before { opacity: 1; }

// .exp-date {
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 0.7rem; color: var(--text-muted); line-height: 1.7;
// }
// .exp-tag {
//   display: inline-block;
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 0.63rem; padding: 0.15rem 0.5rem;
//   border: 1px solid var(--border);
//   border-radius: 20px; color: var(--text-muted);
//   margin-right: 0.35rem; margin-top: 0.75rem;
// }
// .exp-company {
//   font-family: 'Geist', sans-serif;
//   font-size: 1.15rem; font-weight: 700;
//   color: var(--blue); margin-bottom: 0.25rem;
// }
// .exp-role {
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 0.77rem; color: var(--cyan); margin-bottom: 1.25rem;
// }
// .exp-bullets { list-style: none; display: flex; flex-direction: column; gap: 0.55rem; }
// .exp-bullets li {
//   font-size: 0.88rem; color: var(--text-muted);
//   line-height: 1.65; padding-left: 1.2rem; position: relative;
// }
// .exp-bullets li::before { content: '▹'; position: absolute; left: 0; color: var(--blue); font-size: 0.8rem; }
// .exp-bullets li strong { color: var(--text); font-weight: 600; }

// /* ============================ PROJECTS ============================ */
// #projects { padding: 7rem 5rem; }
// .projects-grid {
//   display: grid; grid-template-columns: repeat(2,1fr);
//   gap: 1.25rem; margin-top: 3.5rem;
// }
// .project-card {
//   background: var(--surface);
//   border: 1px solid var(--border);
//   border-radius: 8px; padding: 2rem 2rem 1.75rem;
//   transition: all 0.35s; position: relative; overflow: hidden;
//   will-change: transform;
// }
// .project-card::after {
//   content: '';
//   position: absolute; inset: 0;
//   background: radial-gradient(600px circle at var(--mx, 50%) var(--my, 50%), rgba(59,130,246,0.08), transparent 40%);
//   opacity: 0; transition: opacity 0.3s;
//   pointer-events: none;
// }
// .project-card:hover::after { opacity: 1; }
// .project-card:hover {
//   border-color: rgba(59,130,246,0.4);
//   box-shadow: 0 16px 50px rgba(0,0,0,0.55), 0 0 30px rgba(59,130,246,0.08);
// }
// .project-num {
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 0.63rem; color: var(--text-muted); margin-bottom: 0.75rem;
// }
// .project-num .idx { color: var(--cyan); }
// .project-name {
//   font-family: 'Geist', sans-serif;
//   font-size: 1.15rem; font-weight: 700;
//   margin-bottom: 0.75rem; line-height: 1.3;
// }
// .project-desc {
//   font-size: 0.86rem; color: var(--text-muted);
//   line-height: 1.7; margin-bottom: 1.5rem;
// }
// .project-desc strong { color: var(--blue); font-weight: 600; }
// .project-stack { display: flex; flex-wrap: wrap; gap: 0.4rem; }
// .stack-tag {
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 0.65rem; color: var(--cyan);
//   padding: 0.18rem 0.55rem;
//   background: rgba(34,211,238,0.07);
//   border: 1px solid rgba(34,211,238,0.22);
//   border-radius: 3px;
// }

// /* ============================ CONTACT ============================ */
// #contact { padding: 7rem 5rem; background: var(--bg2); }
// .contact-inner { max-width: 680px; }
// .contact-heading {
//   font-family: 'Geist', sans-serif;
//   font-size: clamp(2.5rem, 5vw, 4.5rem);
//   font-weight: 900; letter-spacing: -0.04em; line-height: 1;
//   margin-bottom: 1.5rem;
// }
// .contact-heading .outline {
//   color: transparent; -webkit-text-stroke: 1.5px var(--blue);
// }
// .contact-sub {
//   font-size: 0.93rem; color: var(--text-muted);
//   line-height: 1.75; margin-bottom: 2.5rem; max-width: 450px;
// }
// .contact-links { display: flex; flex-direction: column; gap: 0.6rem; }
// .contact-link {
//   display: flex; align-items: center; gap: 1.25rem;
//   padding: 0.9rem 1.5rem;
//   border: 1px solid var(--border);
//   border-radius: 6px; text-decoration: none;
//   transition: all 0.2s; color: var(--text-muted);
//   background: var(--surface);
// }
// .contact-link:hover { border-color: var(--blue); color: var(--blue); background: rgba(59,130,246,0.05); transform: translateX(4px); }
// .c-key {
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 0.72rem; color: var(--blue); width: 90px; flex-shrink: 0;
// }
// .c-val { font-family: 'JetBrains Mono', monospace; font-size: 0.78rem; }

// footer {
//   padding: 1.5rem 5rem;
//   border-top: 1px solid var(--border);
//   display: flex; justify-content: space-between; align-items: center;
//   position: relative; z-index: 1;
// }
// footer p {
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 0.68rem; color: var(--text-muted);
// }
// footer span { color: var(--blue); }

// .reveal {
//   opacity: 0; transform: translateY(22px);
//   transition: opacity 0.7s ease, transform 0.7s ease;
// }
// .reveal.visible { opacity: 1; transform: none; }

// @media (max-width: 1100px) {
//   #hero {
//     grid-template-columns: 1fr;
//     padding: 6rem 1.5rem 3rem;
//   }
//   .hero-right { height: 420px; order: -1; }
//   .terminal-window { max-width: 100%; }
// }
// @media (max-width: 900px) {
//   nav { padding: 1rem 1.5rem; }
//   .nav-links { display: none; }
//   .terminal-body { padding: 1.25rem; }
//   .hero-name { font-size: 2.5rem; }
//   #about { padding: 5rem 1.5rem; grid-template-columns: 1fr; gap: 3rem; }
//   .stats-bar { grid-template-columns: repeat(2,1fr); }
//   #experience, #projects, #contact { padding: 5rem 1.5rem; }
//   .exp-card { grid-template-columns: 1fr; gap: 0.5rem; padding: 1.5rem; }
//   .projects-grid { grid-template-columns: 1fr; }
//   .hero-right { height: 360px; }
//   footer { flex-direction: column; gap: 0.5rem; padding: 1.5rem; text-align: center; }
// }
// `;

// /* ============================================================
//    COMPONENT
//    ============================================================ */
// export default function Portfolio() {
//   const cursorRef = useRef(null);
//   const roleRef = useRef(null);

//   /* Inject Google Fonts once */
//   useEffect(() => {
//     const a = document.createElement("link");
//     a.rel = "preconnect";
//     a.href = "https://fonts.googleapis.com";
//     document.head.appendChild(a);

//     const b = document.createElement("link");
//     b.rel = "stylesheet";
//     b.href =
//       "https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,300;0,400;0,600;0,700;1,300&family=Geist:wght@300;400;500;600;700;900&display=swap";
//     document.head.appendChild(b);

//     return () => {
//       document.head.removeChild(a);
//       document.head.removeChild(b);
//     };
//   }, []);

//   /* Custom blinking-block cursor */
//   useEffect(() => {
//     const cur = cursorRef.current;
//     if (!cur) return;
//     const handler = (e) => {
//       cur.style.left = e.clientX + "px";
//       cur.style.top = e.clientY + "px";
//     };
//     document.addEventListener("mousemove", handler);
//     return () => document.removeEventListener("mousemove", handler);
//   }, []);

//   /* Scroll-reveal observer */
//   useEffect(() => {
//     const obs = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((e, i) => {
//           if (e.isIntersecting) {
//             setTimeout(() => e.target.classList.add("visible"), i * 65);
//           }
//         });
//       },
//       { threshold: 0.08 }
//     );
//     document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
//     return () => obs.disconnect();
//   }, []);

//   /* Project card 3D tilt + radial glow follow */
//   useEffect(() => {
//     const cards = document.querySelectorAll(".project-card");
//     const handlers = [];
//     cards.forEach((card) => {
//       const onMove = (e) => {
//         const r = card.getBoundingClientRect();
//         const px = (e.clientX - r.left) / r.width;
//         const py = (e.clientY - r.top) / r.height;
//         card.style.setProperty("--mx", px * 100 + "%");
//         card.style.setProperty("--my", py * 100 + "%");
//         const x = px - 0.5;
//         const y = py - 0.5;
//         card.style.transform = `perspective(700px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`;
//       };
//       const onLeave = () => {
//         card.style.transform = "";
//       };
//       card.addEventListener("mousemove", onMove);
//       card.addEventListener("mouseleave", onLeave);
//       handlers.push({ card, onMove, onLeave });
//     });
//     return () => {
//       handlers.forEach(({ card, onMove, onLeave }) => {
//         card.removeEventListener("mousemove", onMove);
//         card.removeEventListener("mouseleave", onLeave);
//       });
//     };
//   }, []);

//   /* Typewriter for hero role */
//   useEffect(() => {
//     const roleEl = roleRef.current;
//     if (!roleEl) return;
//     const roles = [
//       "Backend Engineer @ Renxo Technology",
//       "Golang & Python Backend Developer",
//       "Modular Monolith Architect",
//       "Real-time Systems Builder",
//       "Open to Roles & Freelance — Remote OK",
//     ];
//     let ri = 0, ci = 0, del = false;
//     let timeoutId;
//     const typeRole = () => {
//       const cur = roles[ri];
//       if (!del) {
//         roleEl.textContent = cur.slice(0, ci + 1);
//         ci++;
//         if (ci === cur.length) {
//           del = true;
//           timeoutId = setTimeout(typeRole, 2200);
//           return;
//         }
//       } else {
//         roleEl.textContent = cur.slice(0, ci - 1);
//         ci--;
//         if (ci === 0) {
//           del = false;
//           ri = (ri + 1) % roles.length;
//         }
//       }
//       timeoutId = setTimeout(typeRole, del ? 32 : 72);
//     };
//     timeoutId = setTimeout(typeRole, 1400);
//     return () => clearTimeout(timeoutId);
//   }, []);

//   /* ---------------------------- RENDER ---------------------------- */
//   return (
//     <>
//       <style>{STYLES}</style>

//       <div className="cursor-block" ref={cursorRef} />

//       {/* R3F atmospheric background — covers full viewport */}
//       <BackgroundScene />

//       <nav>
//         <div className="nav-logo">
//           <span className="dim">~/</span>abhay<span className="dim">@</span>dev
//           <span className="dim">:~$</span>
//         </div>
//         <ul className="nav-links">
//           <li><a href="#about">about</a></li>
//           <li><a href="#experience">experience</a></li>
//           <li><a href="#projects">projects</a></li>
//           <li><a href="#contact">contact</a></li>
//         </ul>
//       </nav>

//       {/* HERO — 2-column with interactive 3D scene */}
//       <section id="hero">
//         <div className="hero-left">
//           <div className="terminal-window reveal">
//             <div className="terminal-bar">
//               <div className="t-dot r" />
//               <div className="t-dot a" />
//               <div className="t-dot g" />
//               <div className="t-title">bash — abhay@devbox:~ — 80×24</div>
//             </div>
//             <div className="terminal-body">
//               <div className="t-line"><span className="p">$ </span><span className="c">whoami</span></div>
//               <div className="t-line"><span className="s">abhay_bansal</span> <span className="cm">// backend-engineer · golang · python</span></div>
//               <div className="t-line" style={{ marginTop: "0.3rem" }}><span className="p">$ </span><span className="c">cat </span><span className="s">stack.json</span></div>
//               <div className="t-line">
//                 {"{ "}<span className="f">"lang"</span>: <span className="s">["Golang","Python","C++"]</span>, <span className="f">"arch"</span>: <span className="s">"microservice" || "modular-monolith"</span>{" }"}
//               </div>
//               <div className="t-line" style={{ marginTop: "0.3rem" }}><span className="p">$ </span><span className="c">curl </span><span className="bl">https://api.dev/health</span></div>
//               <div className="t-line"><span className="ok">{`{"status":"ok","p95":"<200ms"}`}</span></div>
//             </div>
//           </div>

//           <h1 className="hero-name">
//             ABHAY<br /><span className="outline">BANSAL</span>
//           </h1>
//           <div className="hero-role" ref={roleRef}>
//             Backend Engineer @ Renxo Technology
//           </div>
//           {/* <p className="hero-desc">
//             Building scalable Golang &amp; Python backends, real-time multiplayer systems,
//             and modular-monolith architectures across gaming, real-estate, ad-tech and supply-chain domains.
//           </p> */}
//           <p className="hero-desc">
//             Building scalable Golang &amp; Python backends and real-time multiplayer systems —
//             comfortable across both <strong>modular-monolith</strong> and <strong>microservices</strong> architectures.
//             Open to full-time roles and freelance work.
//           </p>
//           <div className="hero-cta">
//             <a href="#projects" className="btn-t">view_projects</a>
//             <a href="#contact" className="btn-g">./contact_me</a>
//           </div>
//         </div>

//         {/* INTERACTIVE 3D SCENE — modular-monolith visualisation */}
//         <div className="hero-right">
//           <HeroScene />
//         </div>
//       </section>

//       {/* STATS */}
//       <div className="stats-bar">
//         <div className="stat-item reveal">
//           <div className="stat-num">1.5+</div>
//           <div className="stat-label">years experience</div>
//         </div>
//         <div className="stat-item reveal">
//           <div className="stat-num">~25%</div>
//           <div className="stat-label">p95 latency reduction</div>
//         </div>
//         <div className="stat-item reveal">
//           <div className="stat-num">2×</div>
//           <div className="stat-label">geo search speedup</div>
//         </div>
//         <div className="stat-item reveal">
//           <div className="stat-num">9.28</div>
//           <div className="stat-label">cgpa — b.tech it</div>
//         </div>
//       </div>

//       {/* ABOUT */}
//       <section id="about">
//         <div className="reveal">
//           <div className="slabel">about me</div>
//           <h2>Backends that perform in production</h2>
//           <div className="about-text">
//             {/* <p>
//               I&apos;m a Software Developer at <strong>Renxo Technology</strong>, engineering Golang &amp; Python
//               backends that power real products — from <strong>multiplayer game servers</strong> to{" "}
//               <strong>property brokerage</strong>, <strong>ad-marketplace</strong> and <strong>supply-chain</strong> platforms.
//             </p>
//             <p>
//               My focus: <strong>modular monolith</strong> design with clear domain boundaries, event-driven real-time systems,
//               and access control built for production from day one. I care about <strong>measurable outcomes</strong> —
//               latency numbers, query plans, and clean schema design.
//             </p>
//             <p>Based in Karnal, Haryana. Open to remote and hybrid backend roles across India and globally.</p> */}
//             <p>
//               I&apos;m a Software Developer at <strong>Renxo Technology</strong>, engineering Golang &amp; Python
//               backends that power real products in production — from <strong>multiplayer game servers</strong> to{" "}
//               <strong>property brokerage</strong>, <strong>ad-marketplace</strong> and{" "}
//               <strong>supply-chain</strong> platforms. I ship end-to-end, from schema to API to deployment.
//             </p>
//             <p>
//               Comfortable across both <strong>modular monolith</strong> and <strong>microservice</strong> architectures —
//               I pick what fits the domain, not the trend. Clear service boundaries, event-driven real-time flows,
//               and access control wired in from day one. What I care about most: <strong>measurable outcomes</strong> —
//               latency numbers, query plans, and schemas that don&apos;t fight you six months later.
//             </p>
//             <p>
//               Based in Karnal, Haryana. Open to <strong>full-time backend roles</strong> and{" "}
//               <strong>freelance / contract work</strong> — remote , across India and globally. Let&apos;s talk
//               if you need a backend that scales.
//             </p>
//           </div>
//         </div>
//         <div className="reveal">
//           <div className="slabel">tech stack</div>
//           <div className="skills-grid">
//             <div className="skill-card">
//               <div className="skill-card-label">Languages</div>
//               <div className="skill-tags">
//                 <span className="skill-tag">Golang</span>
//                 <span className="skill-tag">Python</span>
//                 <span className="skill-tag">C++</span>
//               </div>
//             </div>
//             <div className="skill-card">
//               <div className="skill-card-label">Backend</div>
//               <div className="skill-tags">
//                 <span className="skill-tag">REST APIs</span>
//                 <span className="skill-tag">WebSocket</span>
//                 <span className="skill-tag">gRPC</span>
//                 <span className="skill-tag">Modular Monolith</span>
//                 <span className="skill-tag">Microservices</span>
//               </div>
//             </div>
//             <div className="skill-card">
//               <div className="skill-card-label">Databases</div>
//               <div className="skill-tags">
//                 <span className="skill-tag">PostgreSQL</span>
//                 <span className="skill-tag">Redis</span>
//                 <span className="skill-tag">MongoDB</span>
//                 <span className="skill-tag">MySQL</span>
//                 <span className="skill-tag">RethinkDB</span>
//               </div>
//             </div>
//             <div className="skill-card">
//               <div className="skill-card-label">Auth &amp; Security</div>
//               <div className="skill-tags">
//                 <span className="skill-tag">JWT</span>
//                 <span className="skill-tag">OAuth2</span>
//                 <span className="skill-tag">RBAC</span>
//                 <span className="skill-tag">ABAC</span>
//               </div>
//             </div>
//             <div className="skill-card">
//               <div className="skill-card-label">Infra &amp; Cloud</div>
//               <div className="skill-tags">
//                 <span className="skill-tag">Docker</span>
//                 <span className="skill-tag">AWS EC2/S3</span>
//                 <span className="skill-tag">Linux</span>
//                 <span className="skill-tag">Git</span>
//               </div>
//             </div>
//             <div className="skill-card">
//               <div className="skill-card-label">Messaging</div>
//               <div className="skill-tags">
//                 <span className="skill-tag">Kafka</span>
//                 <span className="skill-tag">FCM</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* EXPERIENCE */}
//       <section id="experience">
//         <div className="reveal">
//           <div className="slabel">experience</div>
//           <h2>Where I&apos;ve shipped code</h2>
//         </div>
//         <div className="exp-grid">
//           <div className="exp-card reveal">
//             <div>
//               <div className="exp-date">Jan 2025<br />→ Present</div>
//               <span className="exp-tag">Full-time</span>
//               <span className="exp-tag">Karnal</span>
//             </div>
//             <div>
//               <div className="exp-company">Renxo Technology Pvt. Ltd.</div>
//               <div className="exp-role">Software Developer</div>
//               <ul className="exp-bullets">
//                 <li>Architected scalable <strong>modular-monolith</strong> Golang backend powering multiple product domains (gaming, brokerage, ad-marketplace, supply-chain) — reduced new module onboarding by <strong>30–40%</strong> through shared infrastructure and unified auth.</li>
//                 <li>Engineered real-time backend using <strong>WebSocket + FCM</strong>, supporting concurrent event-driven updates at <strong>&lt;200ms latency</strong> — powers multiplayer game sessions and live booking flows.</li>
//                 <li>Secured systems with RBAC, ABAC, and license-based authorization for fine-grained multi-service access control.</li>
//                 <li>Redis caching + query optimization reduced <strong>P95 latency by ~25%</strong> under concurrent load.</li>
//                 <li>Geospatial query APIs with indexed location data → <strong>2× faster</strong> location-based search responses (used in brokerage and hoarding-discovery flows).</li>
//                 <li>Implemented structured logging (debug / info / warn / error / fatal) for production observability across services.</li>
//               </ul>
//             </div>
//           </div>
//           <div className="exp-card reveal">
//             <div>
//               <div className="exp-date">Mar 2024<br />→ Jul 2024</div>
//               <span className="exp-tag">Internship</span>
//               <span className="exp-tag">Jaipur</span>
//             </div>
//             <div>
//               <div className="exp-company">Cyntexa Labs Pvt. Ltd.</div>
//               <div className="exp-role">Developer Intern</div>
//               <ul className="exp-bullets">
//                 <li>Developed and customized backend logic for Salesforce CRM using Apex, SOQL/SOSL, and JavaScript in an Agile environment.</li>
//                 <li>Delivered enterprise-scale Salesforce customizations for client-specific CRM workflows.</li>
//               </ul>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* PROJECTS */}
//       <section id="projects">
//         <div className="reveal">
//           <div className="slabel">projects</div>
//           <h2>Things I&apos;ve shipped</h2>
//         </div>
//         <div className="projects-grid">
//           <div className="project-card reveal">
//             <div className="project-num"><span className="idx">[01]</span> Production — Renxo</div>
//             <div className="project-name">Multiplayer Game Server</div>
//             <div className="project-desc">
//               Real-time multiplayer backend handling concurrent player sessions with <strong>WebSocket</strong> bi-directional channels, room/lobby management, and authoritative game-state sync. Tick-based event broadcasting and Redis-backed presence keep latency under <strong>200ms</strong> under live load.
//             </div>
//             <div className="project-stack">
//               <span className="stack-tag">Golang</span>
//               <span className="stack-tag">WebSocket</span>
//               <span className="stack-tag">Redis</span>
//               <span className="stack-tag">Modular Monolith</span>
//               <span className="stack-tag">RethinkDB</span>
//             </div>
//           </div>

//           <div className="project-card reveal">
//             <div className="project-num"><span className="idx">[02]</span> Production — Renxo</div>
//             <div className="project-name">Property Brokerage Platform — Backend + Frontend</div>
//             <div className="project-desc">
//               End-to-end brokerage system shipped with both server and web frontend. Agent &amp; buyer flows, MongoDB <strong>2dsphere geospatial</strong> search for nearby listings, role-based dashboards, lead workflows and transactional listing updates secured with <strong>JWT + RBAC</strong>.
//             </div>
//             <div className="project-stack">
//               <span className="stack-tag">Golang</span>
//               <span className="stack-tag">MongoDB</span>
//               <span className="stack-tag">Geospatial</span>
//               <span className="stack-tag">Frontend</span>
//               <span className="stack-tag">JWT</span>
//             </div>
//           </div>

//           <div className="project-card reveal">
//             <div className="project-num"><span className="idx">[03]</span> Production — Renxo</div>
//             <div className="project-name">AdMarketplace — Hoarding Booking Server</div>
//             <div className="project-desc">
//               Outdoor-advertising marketplace for booking hoardings &amp; billboards. Inventory + availability calendar, slot-conflict resolution with transactional locks, advertiser/owner dashboards, and pricing APIs feeding ad-campaign workflows. Geospatial discovery for nearby hoardings.
//             </div>
//             <div className="project-stack">
//               <span className="stack-tag">Golang</span>
//               <span className="stack-tag">PostgreSQL</span>
//               <span className="stack-tag">Redis</span>
//               <span className="stack-tag">REST API</span>
//               <span className="stack-tag">RBAC</span>
//             </div>
//           </div>

//           <div className="project-card reveal">
//             <div className="project-num"><span className="idx">[04]</span> Production — Renxo</div>
//             <div className="project-name">Supply Chain Management System</div>
//             <div className="project-desc">
//               Modular-monolith backend covering SKU/inventory tracking, multi-warehouse stock movements, and order/dispatch lifecycle with real-time status events. Clear domain boundaries between orders, inventory and logistics — Python services for analytics &amp; reporting layered on top of the Go core.
//             </div>
//             <div className="project-stack">
//               <span className="stack-tag">Golang</span>
//               <span className="stack-tag">Python</span>
//               <span className="stack-tag">PostgreSQL</span>
//               <span className="stack-tag">Modular Monolith</span>
//               <span className="stack-tag">gRPC</span>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CONTACT */}
//       <section id="contact">
//         <div className="contact-inner reveal">
//           <div className="slabel">contact</div>
//           <div className="contact-heading">Let&apos;s build<br /><span className="outline">something.</span></div>
//           <p className="contact-sub">
//             Actively looking for backend engineering roles. Building systems that need to scale —
//             APIs, real-time infra, distributed services — let&apos;s talk.
//           </p>
//           <div className="contact-links">
//             <a href="mailto:abhaybansal478@gmail.com" className="contact-link">
//               <span className="c-key">→ email</span>
//               <span className="c-val">abhaybansal478@gmail.com</span>
//             </a>
//             <a href="https://www.linkedin.com/in/abhay-bansal-865695218/" target="_blank" rel="noopener noreferrer" className="contact-link">
//               <span className="c-key">→ linkedin</span>
//               <span className="c-val">linkedin.com/in/abhay-bansal</span>
//             </a>
//             <a href="https://github.com/abhaybansal5759" target="_blank" rel="noopener noreferrer" className="contact-link">
//               <span className="c-key">→ github</span>
//               <span className="c-val">github.com/abhaybansal</span>
//             </a>
//             <a href="tel:+919782094062" className="contact-link">
//               <span className="c-key">→ phone</span>
//               <span className="c-val">+91 97820 94062</span>
//             </a>
//           </div>
//         </div>
//       </section>

//       <footer>
//         <p>© 2025 <span>Abhay Bansal</span> — Delhi</p>
//         <p>Let's Connect...<span>To Build Something Amazing</span></p>
//       </footer>
//     </>
//   );
// }





import { useEffect, useRef } from "react";
import BackgroundScene from "./scenes/BackgroundScene.jsx";
import HeroScene from "./scenes/HeroScene.jsx";

/* ============================================================
   STYLES — black + electric-blue palette, all in one block
   ============================================================ */
const STYLES = `
*, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

:root {
  --bg:        #05080f;
  --bg2:       #080d18;
  --surface:   #0c1322;
  --surface2:  #11192c;
  --blue:      #3b82f6;
  --blue-dim:  #2563eb;
  --cyan:      #22d3ee;
  --indigo:    #818cf8;
  --text:      #dbeafe;
  --text-muted:#64748b;
  --border:    rgba(59,130,246,0.18);
  --glow:      rgba(59,130,246,0.28);
}

html { scroll-behavior: smooth; }

body {
  background: var(--bg);
  color: var(--text);
  font-family: 'Geist', sans-serif;
  overflow-x: hidden;
  cursor: none;
}

body::before {
  content: '';
  position: fixed; inset: 0; z-index: 9990; pointer-events: none;
  background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.025) 2px, rgba(0,0,0,0.025) 4px);
}

.cursor-block {
  position: fixed; z-index: 9999; pointer-events: none;
  width: 11px; height: 18px;
  background: var(--blue);
  box-shadow: 0 0 12px var(--glow);
  animation: blink 1s step-end infinite;
}
@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }

nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  display: flex; justify-content: space-between; align-items: center;
  padding: 0 3rem;
  height: 62px;
  background: rgba(5,8,15,0.88);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border-bottom: 1px solid rgba(59,130,246,0.12);
  box-shadow: 0 1px 0 rgba(59,130,246,0.06), 0 4px 32px rgba(0,0,0,0.45);
}

/* LEFT — logo block */
.nav-logo {
  display: flex; align-items: center; gap: 0.85rem;
  text-decoration: none;
}
.nav-logo-icon {
  width: 32px; height: 32px; border-radius: 6px;
  background: linear-gradient(135deg, var(--blue) 0%, var(--indigo) 100%);
  display: flex; align-items: center; justify-content: center;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem; font-weight: 700; color: #fff;
  box-shadow: 0 0 16px rgba(59,130,246,0.45);
  flex-shrink: 0;
}
.nav-logo-text {
  display: flex; flex-direction: column; line-height: 1.15;
}
.nav-logo-name {
  font-family: 'Geist', sans-serif;
  font-size: 0.88rem; font-weight: 700; color: var(--text);
  letter-spacing: -0.01em;
}
.nav-logo-tag {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.6rem; color: var(--blue);
  letter-spacing: 0.06em;
}

/* STATUS PILL */
.nav-status {
  display: flex; align-items: center; gap: 0.45rem;
  padding: 0.3rem 0.75rem;
  border: 1px solid rgba(34,211,238,0.22);
  border-radius: 20px;
  background: rgba(34,211,238,0.06);
}
.nav-status-dot {
  width: 6px; height: 6px; border-radius: 50%;
  background: var(--cyan);
  box-shadow: 0 0 6px var(--cyan);
  animation: pulse-dot 2s ease-in-out infinite;
}
@keyframes pulse-dot {
  0%,100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.4; transform: scale(0.7); }
}
.nav-status-text {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.6rem; color: var(--cyan); letter-spacing: 0.05em;
  white-space: nowrap;
}

/* RIGHT — nav links */
.nav-right { display: flex; align-items: center; gap: 0.25rem; }
.nav-links { display: flex; gap: 0.25rem; list-style: none; }
.nav-links a {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem; color: var(--text-muted);
  text-decoration: none; letter-spacing: 0.04em;
  padding: 0.38rem 0.75rem;
  border-radius: 4px;
  border: 1px solid transparent;
  transition: color 0.18s, border-color 0.18s, background 0.18s;
  position: relative;
}
.nav-links a::after {
  content: '';
  position: absolute; bottom: 5px; left: 0.75rem; right: 0.75rem;
  height: 1px; background: var(--blue);
  transform: scaleX(0); transform-origin: left;
  transition: transform 0.22s ease;
}
.nav-links a:hover {
  color: var(--text);
  border-color: var(--border);
  background: rgba(59,130,246,0.06);
}
.nav-links a:hover::after { transform: scaleX(1); }
.nav-cta-btn {
  margin-left: 0.75rem;
  padding: 0.38rem 1rem;
  border: 1px solid var(--blue);
  border-radius: 4px;
  background: rgba(59,130,246,0.08);
  color: var(--blue);
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem; font-weight: 600;
  text-decoration: none; cursor: none;
  transition: all 0.18s;
  white-space: nowrap;
}
.nav-cta-btn:hover {
  background: rgba(59,130,246,0.18);
  box-shadow: 0 0 18px rgba(59,130,246,0.3);
  color: #fff;
}

section { position: relative; z-index: 1; }

/* ============================ HERO ============================ */
#hero {
  min-height: 100vh;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  gap: 3rem;
  align-items: center;
  padding: 6rem 5rem 4rem;
}
.hero-left { display: flex; flex-direction: column; }
.hero-right {
  height: 600px; width: 100%;
  position: relative;
}
.hero-right::before {
  content: '';
  position: absolute; inset: 0;
  background: radial-gradient(circle at 50% 50%, rgba(59,130,246,0.08) 0%, transparent 60%);
  pointer-events: none;
}

.terminal-window {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  max-width: 620px;
  overflow: hidden;
}
.terminal-bar {
  display: flex; align-items: center; gap: 0.5rem;
  padding: 0.6rem 1rem;
  background: var(--surface2);
  border-bottom: 1px solid var(--border);
}
.t-dot { width: 11px; height: 11px; border-radius: 50%; }
.t-dot.r { background: #ef4444; }
.t-dot.a { background: var(--cyan); }
.t-dot.g { background: var(--blue); }
.t-title {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem; color: var(--text-muted); margin-left: 0.5rem;
}
.terminal-body { padding: 1.5rem 1.75rem 1.75rem; }
.t-line {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem; line-height: 2.1;
  color: var(--text-muted);
}
.t-line .p { color: var(--blue); }
.t-line .c { color: var(--text); }
.t-line .f { color: var(--cyan); }
.t-line .s { color: #93c5fd; }
.t-line .cm { color: #1e3a5f; }
.t-line .ok { color: var(--blue); }
.t-line .bl { color: var(--indigo); }

.hero-name {
  font-family: 'Geist', sans-serif;
  font-weight: 900;
  font-size: clamp(2.5rem, 5vw, 4.5rem);
  line-height: 0.92; letter-spacing: -0.04em;
  margin: 1.75rem 0 0.75rem;
}
.hero-name .outline {
  color: transparent;
  -webkit-text-stroke: 1.5px var(--blue);
}
.hero-role {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.92rem; color: var(--blue);
  margin-bottom: 1.25rem; min-height: 1.5rem;
}
.hero-role::before { content: '> '; color: var(--text-muted); }

.hero-desc {
  font-size: 0.95rem; color: var(--text-muted);
  max-width: 520px; line-height: 1.75;
}
  .hero-desc strong { color: var(--blue); font-weight: 600; }


.hero-cta { display: flex; gap: 1rem; margin-top: 1.75rem; flex-wrap: wrap; }
.btn-t {
  padding: 0.7rem 1.6rem;
  border: 1px solid var(--blue);
  color: var(--blue);
  background: transparent;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem; font-weight: 600;
  border-radius: 4px;
  cursor: none; text-decoration: none;
  transition: all 0.2s;
}
.btn-t::before { content: '$ '; color: var(--text-muted); }
.btn-t:hover { background: rgba(59,130,246,0.1); box-shadow: 0 0 20px var(--glow); }
.btn-g {
  padding: 0.7rem 1.6rem;
  border: 1px solid var(--border);
  color: var(--text-muted);
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem;
  border-radius: 4px;
  cursor: none; text-decoration: none;
  transition: all 0.2s;
}
.btn-g:hover { border-color: var(--cyan); color: var(--cyan); }

/* ----------------------- 3D LABEL STYLES ----------------------- */
.core-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.6rem;
  font-weight: 700;
  color: var(--text);
  background: rgba(5,8,15,0.7);
  border: 1px solid var(--border);
  padding: 0.18rem 0.45rem;
  border-radius: 3px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  white-space: nowrap;
  pointer-events: none;
  user-select: none;
  backdrop-filter: blur(4px);
}
.service-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.62rem;
  font-weight: 600;
  color: var(--clr, var(--blue));
  background: rgba(5,8,15,0.85);
  border: 1px solid var(--clr, var(--blue));
  padding: 0.18rem 0.5rem;
  border-radius: 20px;
  letter-spacing: 0.05em;
  white-space: nowrap;
  pointer-events: none;
  user-select: none;
  text-shadow: 0 0 8px var(--clr, var(--blue));
  box-shadow: 0 0 12px rgba(0,0,0,0.4);
}

/* ============================ STATS ============================ */
.stats-bar {
  display: grid; grid-template-columns: repeat(4,1fr);
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  background: var(--bg2);
  position: relative; z-index: 2;
}
.stat-item {
  padding: 1.75rem 2.5rem;
  border-right: 1px solid var(--border);
}
.stat-item:last-child { border-right: none; }
.stat-num {
  font-family: 'JetBrains Mono', monospace;
  font-size: 2rem; font-weight: 700; color: var(--blue);
}
.stat-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem; color: var(--text-muted);
  letter-spacing: 0.04em; margin-top: 0.25rem;
}
.stat-label::before { content: '# '; opacity: 0.35; }

.slabel {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem; color: var(--blue);
  letter-spacing: 0.15em; margin-bottom: 0.75rem;
}
.slabel::before { content: '// '; opacity: 0.45; }

h2 {
  font-family: 'Geist', sans-serif;
  font-weight: 700; font-size: clamp(1.8rem, 3.5vw, 2.6rem);
  letter-spacing: -0.03em; line-height: 1.1; margin-bottom: 1.5rem;
}

/* ============================ ABOUT ============================ */
#about {
  padding: 7rem 5rem;
  display: grid; grid-template-columns: 1fr 1fr;
  gap: 5rem; align-items: start;
  background: var(--bg);
  position: relative; z-index: 2;
}
.about-text { color: var(--text-muted); line-height: 1.8; font-size: 0.95rem; }
.about-text p { margin-bottom: 1rem; }
.about-text strong { color: var(--blue); font-weight: 600; }

.skills-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; }
.skill-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 6px; padding: 1rem 1.25rem;
  transition: all 0.25s;
}
.skill-card:hover { border-color: var(--blue); background: var(--surface2); transform: translateY(-2px); }
.skill-card-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.63rem; color: var(--cyan);
  letter-spacing: 0.12em; margin-bottom: 0.6rem;
}
.skill-card-label::before { content: '→ '; color: var(--text-muted); }
.skill-tags { display: flex; flex-wrap: wrap; gap: 0.35rem; }
.skill-tag {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.68rem; padding: 0.18rem 0.5rem;
  border-radius: 3px;
  background: rgba(59,130,246,0.07);
  color: #93c5fd;
  border: 1px solid rgba(59,130,246,0.2);
}

/* ============================ EXPERIENCE ============================ */
#experience { padding: 7rem 5rem; background: var(--bg2); position: relative; z-index: 2; }
.exp-grid { margin-top: 3.5rem; display: flex; flex-direction: column; gap: 1.25rem; }
.exp-card {
  display: grid; grid-template-columns: 180px 1fr;
  gap: 2.5rem; padding: 2rem 2.5rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px; transition: all 0.3s;
  position: relative; overflow: hidden;
}
.exp-card::before {
  content: '';
  position: absolute; left: 0; top: 0; bottom: 0;
  width: 3px; background: var(--blue);
  opacity: 0; transition: opacity 0.3s;
}
.exp-card:hover { border-color: rgba(59,130,246,0.35); }
.exp-card:hover::before { opacity: 1; }

.exp-date {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem; color: var(--text-muted); line-height: 1.7;
}
.exp-tag {
  display: inline-block;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.63rem; padding: 0.15rem 0.5rem;
  border: 1px solid var(--border);
  border-radius: 20px; color: var(--text-muted);
  margin-right: 0.35rem; margin-top: 0.75rem;
}
.exp-company {
  font-family: 'Geist', sans-serif;
  font-size: 1.15rem; font-weight: 700;
  color: var(--blue); margin-bottom: 0.25rem;
}
.exp-role {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.77rem; color: var(--cyan); margin-bottom: 1.25rem;
}
.exp-bullets { list-style: none; display: flex; flex-direction: column; gap: 0.55rem; }
.exp-bullets li {
  font-size: 0.88rem; color: var(--text-muted);
  line-height: 1.65; padding-left: 1.2rem; position: relative;
}
.exp-bullets li::before { content: '▹'; position: absolute; left: 0; color: var(--blue); font-size: 0.8rem; }
.exp-bullets li strong { color: var(--text); font-weight: 600; }

/* ============================ PROJECTS ============================ */
#projects { padding: 7rem 5rem; background: var(--bg); position: relative; z-index: 2; }
.projects-grid {
  display: grid; grid-template-columns: repeat(2,1fr);
  gap: 1.25rem; margin-top: 3.5rem;
}
.project-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px; padding: 2rem 2rem 1.75rem;
  transition: all 0.35s; position: relative; overflow: hidden;
  will-change: transform;
}
.project-card::after {
  content: '';
  position: absolute; inset: 0;
  background: radial-gradient(600px circle at var(--mx, 50%) var(--my, 50%), rgba(59,130,246,0.08), transparent 40%);
  opacity: 0; transition: opacity 0.3s;
  pointer-events: none;
}
.project-card:hover::after { opacity: 1; }
.project-card:hover {
  border-color: rgba(59,130,246,0.4);
  box-shadow: 0 16px 50px rgba(0,0,0,0.55), 0 0 30px rgba(59,130,246,0.08);
}
.project-num {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.63rem; color: var(--text-muted); margin-bottom: 0.75rem;
}
.project-num .idx { color: var(--cyan); }
.project-name {
  font-family: 'Geist', sans-serif;
  font-size: 1.15rem; font-weight: 700;
  margin-bottom: 0.75rem; line-height: 1.3;
}
.project-desc {
  font-size: 0.86rem; color: var(--text-muted);
  line-height: 1.7; margin-bottom: 1.5rem;
}
.project-desc strong { color: var(--blue); font-weight: 600; }
.project-stack { display: flex; flex-wrap: wrap; gap: 0.4rem; }
.stack-tag {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.65rem; color: var(--cyan);
  padding: 0.18rem 0.55rem;
  background: rgba(34,211,238,0.07);
  border: 1px solid rgba(34,211,238,0.22);
  border-radius: 3px;
}

/* ============================ CONTACT ============================ */
#contact { padding: 7rem 5rem; background: var(--bg2); position: relative; z-index: 2; }
.contact-inner { max-width: 680px; }
.contact-heading {
  font-family: 'Geist', sans-serif;
  font-size: clamp(2.5rem, 5vw, 4.5rem);
  font-weight: 900; letter-spacing: -0.04em; line-height: 1;
  margin-bottom: 1.5rem;
}
.contact-heading .outline {
  color: transparent; -webkit-text-stroke: 1.5px var(--blue);
}
.contact-sub {
  font-size: 0.93rem; color: var(--text-muted);
  line-height: 1.75; margin-bottom: 2.5rem; max-width: 450px;
}
.contact-links { display: flex; flex-direction: column; gap: 0.6rem; }
.contact-link {
  display: flex; align-items: center; gap: 1.25rem;
  padding: 0.9rem 1.5rem;
  border: 1px solid var(--border);
  border-radius: 6px; text-decoration: none;
  transition: all 0.2s; color: var(--text-muted);
  background: var(--surface);
}
.contact-link:hover { border-color: var(--blue); color: var(--blue); background: rgba(59,130,246,0.05); transform: translateX(4px); }
.c-key {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem; color: var(--blue); width: 90px; flex-shrink: 0;
}
.c-val { font-family: 'JetBrains Mono', monospace; font-size: 0.78rem; }

footer {
  padding: 1.5rem 5rem;
  border-top: 1px solid var(--border);
  display: flex; justify-content: space-between; align-items: center;
  position: relative; z-index: 2;
  background: var(--bg);
}
footer p {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.68rem; color: var(--text-muted);
}
footer span { color: var(--blue); }

.reveal {
  opacity: 0; transform: translateY(22px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}
.reveal.visible { opacity: 1; transform: none; }

@media (max-width: 1100px) {
  #hero {
    grid-template-columns: 1fr;
    padding: 6rem 1.5rem 3rem;
  }
  .hero-right { height: 420px; order: -1; }
  .terminal-window { max-width: 100%; }
}
@media (max-width: 900px) {
  nav { padding: 0 1.5rem; }
  .nav-links { display: none; }
  .nav-status { display: none; }
  .nav-cta-btn { margin-left: 0; }
  .terminal-body { padding: 1.25rem; }
  .hero-name { font-size: 2.5rem; }
  #about { padding: 5rem 1.5rem; grid-template-columns: 1fr; gap: 3rem; }
  .stats-bar { grid-template-columns: repeat(2,1fr); }
  #experience, #projects, #contact { padding: 5rem 1.5rem; }
  .exp-card { grid-template-columns: 1fr; gap: 0.5rem; padding: 1.5rem; }
  .projects-grid { grid-template-columns: 1fr; }
  .hero-right { height: 360px; }
  footer { flex-direction: column; gap: 0.5rem; padding: 1.5rem; text-align: center; }
}
`;

/* ============================================================
   COMPONENT
   ============================================================ */
export default function Portfolio() {
  const cursorRef = useRef(null);
  const roleRef = useRef(null);

  /* Inject Google Fonts once */
  useEffect(() => {
    const a = document.createElement("link");
    a.rel = "preconnect";
    a.href = "https://fonts.googleapis.com";
    document.head.appendChild(a);

    const b = document.createElement("link");
    b.rel = "stylesheet";
    b.href =
      "https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,300;0,400;0,600;0,700;1,300&family=Geist:wght@300;400;500;600;700;900&display=swap";
    document.head.appendChild(b);

    return () => {
      document.head.removeChild(a);
      document.head.removeChild(b);
    };
  }, []);

  /* Custom blinking-block cursor */
  useEffect(() => {
    const cur = cursorRef.current;
    if (!cur) return;
    const handler = (e) => {
      cur.style.left = e.clientX + "px";
      cur.style.top = e.clientY + "px";
    };
    document.addEventListener("mousemove", handler);
    return () => document.removeEventListener("mousemove", handler);
  }, []);

  /* Scroll-reveal observer */
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e, i) => {
          if (e.isIntersecting) {
            setTimeout(() => e.target.classList.add("visible"), i * 65);
          }
        });
      },
      { threshold: 0.08 }
    );
    document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  /* Project card 3D tilt + radial glow follow */
  useEffect(() => {
    const cards = document.querySelectorAll(".project-card");
    const handlers = [];
    cards.forEach((card) => {
      const onMove = (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        card.style.setProperty("--mx", px * 100 + "%");
        card.style.setProperty("--my", py * 100 + "%");
        const x = px - 0.5;
        const y = py - 0.5;
        card.style.transform = `perspective(700px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`;
      };
      const onLeave = () => {
        card.style.transform = "";
      };
      card.addEventListener("mousemove", onMove);
      card.addEventListener("mouseleave", onLeave);
      handlers.push({ card, onMove, onLeave });
    });
    return () => {
      handlers.forEach(({ card, onMove, onLeave }) => {
        card.removeEventListener("mousemove", onMove);
        card.removeEventListener("mouseleave", onLeave);
      });
    };
  }, []);

  /* Typewriter for hero role */
  useEffect(() => {
    const roleEl = roleRef.current;
    if (!roleEl) return;
    const roles = [
      "Backend Engineer @ Renxo Technology",
      "Golang & Python Backend Developer",
      "Modular Monolith Architect",
      "Real-time Systems Builder",
      "Open to Roles & Freelance — Remote OK",
    ];
    let ri = 0, ci = 0, del = false;
    let timeoutId;
    const typeRole = () => {
      const cur = roles[ri];
      if (!del) {
        roleEl.textContent = cur.slice(0, ci + 1);
        ci++;
        if (ci === cur.length) {
          del = true;
          timeoutId = setTimeout(typeRole, 2200);
          return;
        }
      } else {
        roleEl.textContent = cur.slice(0, ci - 1);
        ci--;
        if (ci === 0) {
          del = false;
          ri = (ri + 1) % roles.length;
        }
      }
      timeoutId = setTimeout(typeRole, del ? 32 : 72);
    };
    timeoutId = setTimeout(typeRole, 1400);
    return () => clearTimeout(timeoutId);
  }, []);

  /* ---------------------------- RENDER ---------------------------- */
  return (
    <>
      <style>{STYLES}</style>

      <div className="cursor-block" ref={cursorRef} />

      {/* R3F atmospheric background — covers full viewport */}
      <BackgroundScene />

      <nav>
        <div className="nav-logo">
          <div className="nav-logo-icon">AB</div>
          <div className="nav-logo-text">
            <span className="nav-logo-name">Abhay Bansal</span>
            <span className="nav-logo-tag">Backend Engineer</span>
          </div>
        </div>

        <div className="nav-status">
          <div className="nav-status-dot" />
          <span className="nav-status-text">open to work</span>
        </div>

        <div className="nav-right">
          <ul className="nav-links">
            <li><a href="#about">about</a></li>
            <li><a href="#experience">experience</a></li>
            <li><a href="#projects">projects</a></li>
          </ul>
          <a href="#contact" className="nav-cta-btn">contact →</a>
        </div>
      </nav>

      {/* HERO — 2-column with interactive 3D scene */}
      <section id="hero">
        <div className="hero-left">
          <div className="terminal-window reveal">
            <div className="terminal-bar">
              <div className="t-dot r" />
              <div className="t-dot a" />
              <div className="t-dot g" />
              <div className="t-title">bash — abhay@devbox:~ — 80×24</div>
            </div>
            <div className="terminal-body">
              <div className="t-line"><span className="p">$ </span><span className="c">whoami</span></div>
              <div className="t-line"><span className="s">abhay_bansal</span> <span className="cm">// backend-engineer · golang · python</span></div>
              <div className="t-line" style={{ marginTop: "0.3rem" }}><span className="p">$ </span><span className="c">cat </span><span className="s">stack.json</span></div>
              <div className="t-line">
                {"{ "}<span className="f">"lang"</span>: <span className="s">["Golang","Python","C++"]</span>, <span className="f">"arch"</span>: <span className="s">"microservice" || "modular-monolith"</span>{" }"}
              </div>
              <div className="t-line" style={{ marginTop: "0.3rem" }}><span className="p">$ </span><span className="c">curl </span><span className="bl">https://api.dev/health</span></div>
              <div className="t-line"><span className="ok">{`{"status":"ok","p95":"<200ms"}`}</span></div>
            </div>
          </div>

          <h1 className="hero-name">
            ABHAY<br /><span className="outline">BANSAL</span>
          </h1>
          <div className="hero-role" ref={roleRef}>
            Backend Engineer @ Renxo Technology
          </div>
          {/* <p className="hero-desc">
            Building scalable Golang &amp; Python backends, real-time multiplayer systems,
            and modular-monolith architectures across gaming, real-estate, ad-tech and supply-chain domains.
          </p> */}
          <p className="hero-desc">
            Building scalable Golang &amp; Python backends and real-time multiplayer systems —
            comfortable across both <strong>modular-monolith</strong> and <strong>microservices</strong> architectures.
            Open to full-time roles and freelance work.
          </p>
          <div className="hero-cta">
            <a href="#projects" className="btn-t">view_projects</a>
            <a href="#contact" className="btn-g">./contact_me</a>
          </div>
        </div>

        {/* INTERACTIVE 3D SCENE — modular-monolith visualisation */}
        <div className="hero-right">
          <HeroScene />
        </div>
      </section>

      {/* STATS */}
      <div className="stats-bar">
        <div className="stat-item reveal">
          <div className="stat-num">1.5+</div>
          <div className="stat-label">years experience</div>
        </div>
        <div className="stat-item reveal">
          <div className="stat-num">~25%</div>
          <div className="stat-label">p95 latency reduction</div>
        </div>
        <div className="stat-item reveal">
          <div className="stat-num">2×</div>
          <div className="stat-label">geo search speedup</div>
        </div>
        <div className="stat-item reveal">
          <div className="stat-num">9.28</div>
          <div className="stat-label">cgpa — b.tech it</div>
        </div>
      </div>

      {/* ABOUT */}
      <section id="about">
        <div className="reveal">
          <div className="slabel">about me</div>
          <h2>Backends that perform in production</h2>
          <div className="about-text">
            {/* <p>
              I&apos;m a Software Developer at <strong>Renxo Technology</strong>, engineering Golang &amp; Python
              backends that power real products — from <strong>multiplayer game servers</strong> to{" "}
              <strong>property brokerage</strong>, <strong>ad-marketplace</strong> and <strong>supply-chain</strong> platforms.
            </p>
            <p>
              My focus: <strong>modular monolith</strong> design with clear domain boundaries, event-driven real-time systems,
              and access control built for production from day one. I care about <strong>measurable outcomes</strong> —
              latency numbers, query plans, and clean schema design.
            </p>
            <p>Based in Karnal, Haryana. Open to remote and hybrid backend roles across India and globally.</p> */}
            <p>
              I&apos;m a Software Developer at <strong>Renxo Technology</strong>, engineering Golang &amp; Python
              backends that power real products in production — from <strong>multiplayer game servers</strong> to{" "}
              <strong>property brokerage</strong>, <strong>ad-marketplace</strong> and{" "}
              <strong>supply-chain</strong> platforms. I ship end-to-end, from schema to API to deployment.
            </p>
            <p>
              Comfortable across both <strong>modular monolith</strong> and <strong>microservice</strong> architectures —
              I pick what fits the domain, not the trend. Clear service boundaries, event-driven real-time flows,
              and access control wired in from day one. What I care about most: <strong>measurable outcomes</strong> —
              latency numbers, query plans, and schemas that don&apos;t fight you six months later.
            </p>
            <p>
              Based in Karnal, Haryana. Open to <strong>full-time backend roles</strong> and{" "}
              <strong>freelance / contract work</strong> — remote , across India and globally. Let&apos;s talk
              if you need a backend that scales.
            </p>
          </div>
        </div>
        <div className="reveal">
          <div className="slabel">tech stack</div>
          <div className="skills-grid">
            <div className="skill-card">
              <div className="skill-card-label">Languages</div>
              <div className="skill-tags">
                <span className="skill-tag">Golang</span>
                <span className="skill-tag">Python</span>
                <span className="skill-tag">C++</span>
              </div>
            </div>
            <div className="skill-card">
              <div className="skill-card-label">Backend</div>
              <div className="skill-tags">
                <span className="skill-tag">REST APIs</span>
                <span className="skill-tag">WebSocket</span>
                <span className="skill-tag">gRPC</span>
                <span className="skill-tag">Modular Monolith</span>
                <span className="skill-tag">Microservices</span>
              </div>
            </div>
            <div className="skill-card">
              <div className="skill-card-label">Databases</div>
              <div className="skill-tags">
                <span className="skill-tag">PostgreSQL</span>
                <span className="skill-tag">Redis</span>
                <span className="skill-tag">MongoDB</span>
                <span className="skill-tag">MySQL</span>
                <span className="skill-tag">RethinkDB</span>
              </div>
            </div>
            <div className="skill-card">
              <div className="skill-card-label">Auth &amp; Security</div>
              <div className="skill-tags">
                <span className="skill-tag">JWT</span>
                <span className="skill-tag">OAuth2</span>
                <span className="skill-tag">RBAC</span>
                <span className="skill-tag">ABAC</span>
              </div>
            </div>
            <div className="skill-card">
              <div className="skill-card-label">Infra &amp; Cloud</div>
              <div className="skill-tags">
                <span className="skill-tag">Docker</span>
                <span className="skill-tag">AWS EC2/S3</span>
                <span className="skill-tag">Linux</span>
                <span className="skill-tag">Git</span>
              </div>
            </div>
            <div className="skill-card">
              <div className="skill-card-label">Messaging</div>
              <div className="skill-tags">
                <span className="skill-tag">Kafka</span>
                <span className="skill-tag">FCM</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience">
        <div className="reveal">
          <div className="slabel">experience</div>
          <h2>Where I&apos;ve shipped code</h2>
        </div>
        <div className="exp-grid">
          <div className="exp-card reveal">
            <div>
              <div className="exp-date">Jan 2025<br />→ Present</div>
              <span className="exp-tag">Full-time</span>
              <span className="exp-tag">Karnal</span>
            </div>
            <div>
              <div className="exp-company">Renxo Technology Pvt. Ltd.</div>
              <div className="exp-role">Software Developer</div>
              <ul className="exp-bullets">
                <li>Architected scalable <strong>modular-monolith</strong> Golang backend powering multiple product domains (gaming, brokerage, ad-marketplace, supply-chain) — reduced new module onboarding by <strong>30–40%</strong> through shared infrastructure and unified auth.</li>
                <li>Engineered real-time backend using <strong>WebSocket + FCM</strong>, supporting concurrent event-driven updates at <strong>&lt;200ms latency</strong> — powers multiplayer game sessions and live booking flows.</li>
                <li>Secured systems with RBAC, ABAC, and license-based authorization for fine-grained multi-service access control.</li>
                <li>Redis caching + query optimization reduced <strong>P95 latency by ~25%</strong> under concurrent load.</li>
                <li>Geospatial query APIs with indexed location data → <strong>2× faster</strong> location-based search responses (used in brokerage and hoarding-discovery flows).</li>
                <li>Implemented structured logging (debug / info / warn / error / fatal) for production observability across services.</li>
              </ul>
            </div>
          </div>
          <div className="exp-card reveal">
            <div>
              <div className="exp-date">Mar 2024<br />→ Jul 2024</div>
              <span className="exp-tag">Internship</span>
              <span className="exp-tag">Jaipur</span>
            </div>
            <div>
              <div className="exp-company">Cyntexa Labs Pvt. Ltd.</div>
              <div className="exp-role">Developer Intern</div>
              <ul className="exp-bullets">
                <li>Developed and customized backend logic for Salesforce CRM using Apex, SOQL/SOSL, and JavaScript in an Agile environment.</li>
                <li>Delivered enterprise-scale Salesforce customizations for client-specific CRM workflows.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects">
        <div className="reveal">
          <div className="slabel">projects</div>
          <h2>Things I&apos;ve shipped</h2>
        </div>
        <div className="projects-grid">
          <div className="project-card reveal">
            <div className="project-num"><span className="idx">[01]</span> Production — Renxo</div>
            <div className="project-name">Multiplayer Game Server</div>
            <div className="project-desc">
              Real-time multiplayer backend handling concurrent player sessions with <strong>WebSocket</strong> bi-directional channels, room/lobby management, and authoritative game-state sync. Tick-based event broadcasting and Redis-backed presence keep latency under <strong>200ms</strong> under live load.
            </div>
            <div className="project-stack">
              <span className="stack-tag">Golang</span>
              <span className="stack-tag">WebSocket</span>
              <span className="stack-tag">Redis</span>
              <span className="stack-tag">Modular Monolith</span>
              <span className="stack-tag">RethinkDB</span>
            </div>
          </div>

          <div className="project-card reveal">
            <div className="project-num"><span className="idx">[02]</span> Production — Renxo</div>
            <div className="project-name">Property Brokerage Platform — Backend + Frontend</div>
            <div className="project-desc">
              End-to-end brokerage system shipped with both server and web frontend. Agent &amp; buyer flows, MongoDB <strong>2dsphere geospatial</strong> search for nearby listings, role-based dashboards, lead workflows and transactional listing updates secured with <strong>JWT + RBAC</strong>.
            </div>
            <div className="project-stack">
              <span className="stack-tag">Golang</span>
              <span className="stack-tag">MongoDB</span>
              <span className="stack-tag">Geospatial</span>
              <span className="stack-tag">Frontend</span>
              <span className="stack-tag">JWT</span>
            </div>
          </div>

          <div className="project-card reveal">
            <div className="project-num"><span className="idx">[03]</span> Production — Renxo</div>
            <div className="project-name">AdMarketplace — Hoarding Booking Server</div>
            <div className="project-desc">
              Outdoor-advertising marketplace for booking hoardings &amp; billboards. Inventory + availability calendar, slot-conflict resolution with transactional locks, advertiser/owner dashboards, and pricing APIs feeding ad-campaign workflows. Geospatial discovery for nearby hoardings.
            </div>
            <div className="project-stack">
              <span className="stack-tag">Golang</span>
              <span className="stack-tag">PostgreSQL</span>
              <span className="stack-tag">Redis</span>
              <span className="stack-tag">REST API</span>
              <span className="stack-tag">RBAC</span>
            </div>
          </div>

          <div className="project-card reveal">
            <div className="project-num"><span className="idx">[04]</span> Production — Renxo</div>
            <div className="project-name">Supply Chain Management System</div>
            <div className="project-desc">
              Modular-monolith backend covering SKU/inventory tracking, multi-warehouse stock movements, and order/dispatch lifecycle with real-time status events. Clear domain boundaries between orders, inventory and logistics — Python services for analytics &amp; reporting layered on top of the Go core.
            </div>
            <div className="project-stack">
              <span className="stack-tag">Golang</span>
              <span className="stack-tag">Python</span>
              <span className="stack-tag">PostgreSQL</span>
              <span className="stack-tag">Modular Monolith</span>
              <span className="stack-tag">gRPC</span>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <div className="contact-inner reveal">
          <div className="slabel">contact</div>
          <div className="contact-heading">Let&apos;s build<br /><span className="outline">something.</span></div>
          <p className="contact-sub">
            Actively looking for backend engineering roles. Building systems that need to scale —
            APIs, real-time infra, distributed services — let&apos;s talk.
          </p>
          <div className="contact-links">
            <a href="mailto:abhaybansal478@gmail.com" className="contact-link">
              <span className="c-key">→ email</span>
              <span className="c-val">abhaybansal478@gmail.com</span>
            </a>
            <a href="https://www.linkedin.com/in/abhay-bansal-865695218/" target="_blank" rel="noopener noreferrer" className="contact-link">
              <span className="c-key">→ linkedin</span>
              <span className="c-val">linkedin.com/in/abhay-bansal</span>
            </a>
            <a href="https://github.com/abhaybansal5759" target="_blank" rel="noopener noreferrer" className="contact-link">
              <span className="c-key">→ github</span>
              <span className="c-val">github.com/abhaybansal</span>
            </a>
            <a href="tel:+919782094062" className="contact-link">
              <span className="c-key">→ phone</span>
              <span className="c-val">+91 97820 94062</span>
            </a>
          </div>
        </div>
      </section>

      <footer>
        <p>© 2025 <span>Abhay Bansal</span> — Delhi</p>
        <p>Let's Connect...<span>To Build Something Amazing</span></p>
      </footer>
    </>
  );
}