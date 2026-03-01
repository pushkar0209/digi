import React, { useEffect, useRef } from 'react';
import './index.css';
import PipelineDemo from './PipelineDemo';

function App() {
  const elementsRef = useRef([]);
  const statsRef = useRef([]);

  useEffect(() => {
    // Scroll animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.1 });

    elementsRef.current.forEach((el) => {
      if (el) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
      }
    });

    // Counter animation
    function animateCounter(el, target, suffix = '', duration = 2000) {
      let start = 0;
      const step = target / (duration / 16);
      const update = () => {
        start = Math.min(start + step, target);
        el.textContent = (Number.isInteger(target) ? Math.floor(start) : start.toFixed(1)) + suffix;
        if (start < target) requestAnimationFrame(update);
      };
      update();
    }

    const statObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const el = e.target;
          let text = el.dataset.value || el.textContent;

          text = text.trim();

          if (text.endsWith('%')) {
            const num = parseFloat(text.replace('%', ''));
            if (!isNaN(num)) {
              animateCounter(el, num, '%');
            }
          } else if (text.includes('/')) {
            el.textContent = text; // Just set static text for fractions like 8/10
          } else {
            const num = parseFloat(text);
            if (!isNaN(num)) {
              animateCounter(el, num, '');
            } else {
              el.textContent = text;
            }
          }
          statObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    statsRef.current.forEach((el) => {
      if (el) statObserver.observe(el);
    });

    // Smooth scroll
    const handleSmoothScroll = (e) => {
      const href = e.currentTarget.getAttribute('href');
      if (href?.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    };

    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach((a) => a.addEventListener('click', handleSmoothScroll));

    return () => {
      links.forEach((a) => a.removeEventListener('click', handleSmoothScroll));
      observer.disconnect();
      statObserver.disconnect();
    };
  }, []);

  const addToRefs = (el) => {
    if (el && !elementsRef.current.includes(el)) {
      elementsRef.current.push(el);
    }
  };

  const addStatToRefs = (el) => {
    if (el && !statsRef.current.includes(el)) {
      statsRef.current.push(el);
    }
  };

  return (
    <>
      <nav>
        <div className="nav-logo">⚡ DignitySync</div>
        <div className="nav-links">
          <a href="#problem">Problem</a>
          <a href="#persona">Persona</a>
          <a href="#solution">Solution</a>
          <a href="#features">Features</a>
          <a href="#architecture">Architecture</a>
          <a href="#business">Business</a>
          <a href="#impact">Impact</a>
        </div>
        <a href="#ask" className="nav-cta">The Ask →</a>
      </nav>

      {/* ─── HERO ─────────────────────────────────────── */}
      <section className="hero">
        <div className="hero-orb orb1"></div>
        <div className="hero-orb orb2"></div>
        <div className="hero-orb orb3"></div>
        <div className="hero-content">
          <div className="hero-badge">🏆 Hackathon 2025 · EdTech · AI · Social Impact</div>
          <h1 className="hero-title">DignitySync</h1>
          <p className="hero-sub">A Linguistic Dignity Engine for Regional-Medium Scholars</p>
          <p className="hero-desc">
            We don't translate language. We map cognition. Real-time syntactical bridging that preserves a student's native thought architecture while building academic confidence.
          </p>
          <div className="hero-buttons">
            <a href="#solution" className="btn-primary">🎭 See the Breakthrough</a>
            <a href="#architecture" className="btn-secondary">⚙️ View Architecture</a>
          </div>
          <div className="hero-stats">
            <div className="stat-card">
              <div className="stat-num" ref={addStatToRefs} data-value="61.6%">61.6%</div>
              <div className="stat-label">Regional-language students feel their background is a significant obstacle</div>
            </div>
            <div className="stat-card">
              <div className="stat-num" ref={addStatToRefs} data-value="35%">35%</div>
              <div className="stat-label">of ALL Indian HE students face language comprehension difficulties</div>
            </div>
            <div className="stat-card">
              <div className="stat-num" ref={addStatToRefs} data-value="8/10">8/10</div>
              <div className="stat-label">Technical Feasibility Score — Hackathon-ready in &lt;100ms</div>
            </div>
          </div>
        </div>
      </section>

      <div className="divider"></div>

      {/* ─── PROBLEM ───────────────────────────────────── */}
      <section id="problem">
        <div className="container">
          <div className="section-tag orange">STEP 1 — HIDDEN PAIN</div>
          <h2 className="section-title">The <span className="gradient-text">Silent Classroom</span> Crisis</h2>
          <p className="section-desc">A systemic failure in educational equity that disproportionately penalizes India's first-generation scholars from vernacular backgrounds.</p>

          <div className="problem-grid">
            <div>
              <div className="big-stat-callout">
                <div className="stat-big" ref={addStatToRefs} data-value="61.6%">61.6%</div>
                <div className="stat-text">of regional-language students in Hyderabad feel their background is a <strong>SIGNIFICANT OBSTACLE</strong> to acquiring communicative competence.</div>
              </div>
              <div
                className="big-stat-callout"
                style={{
                  borderLeftColor: 'var(--teal)',
                  background: 'linear-gradient(135deg, rgba(0,212,255,0.12), rgba(0,212,255,0.04))'
                }}
              >
                <div className="stat-big" style={{ color: 'var(--teal)' }} ref={addStatToRefs} data-value="35%">
                  35%
                </div>
                <div className="stat-text">of ALL Indian higher education students experience language comprehension difficulties — <strong>15 million+ students affected.</strong></div>
              </div>
            </div>
            <div className="pain-pillars">
              <div className="pain-card" ref={addToRefs}>
                <div className="pain-icon">🎭</div>
                <div>
                  <div className="pain-title">Identity Concealment</div>
                  <div className="pain-desc">Students actively hide their regional-language backgrounds from peers, creating constant psychological stress and social fragmentation in the classroom.</div>
                </div>
              </div>
              <div className="pain-card" ref={addToRefs}>
                <div className="pain-icon">🧠</div>
                <div>
                  <div className="pain-title">Restricted Code Trap</div>
                  <div className="pain-desc">Students from rural/disadvantaged backgrounds use SOV-structured vernacular that is <em>structurally incompatible</em> with the elaborated SVO code of academic English.</div>
                </div>
              </div>
              <div className="pain-card" ref={addToRefs}>
                <div className="pain-icon">💔</div>
                <div>
                  <div className="pain-title">Language-Based Social Stigma</div>
                  <div className="pain-desc">Being labeled "dull" or "lacking finesse" for accents and grammatical errors leads to total social isolation and complete classroom disengagement.</div>
                </div>
              </div>
            </div>
          </div>

          <div className="failure-grid">
            <div className="failure-card">
              <div className="x-mark">❌</div>
              <h4>Generic Translation Apps</h4>
              <p>Treat language as a technical skill. Ignore the psychological isolation and real-time social stakes.</p>
            </div>
            <div className="failure-card">
              <div className="x-mark">❌</div>
              <h4>Remedial English Classes</h4>
              <p>Slow, stigmatizing, and miss the moment when dignity is threatened — right now, in this lecture.</p>
            </div>
            <div className="failure-card">
              <div className="x-mark">❌</div>
              <h4>Generic EdTech Platforms</h4>
              <p>View language as a "learning problem" — not the "social dignity problem" it actually is.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="divider"></div>

      {/* ─── PERSONA ───────────────────────────────────── */}
      <section id="persona">
        <div className="container">
          <div className="section-tag pink">STEP 2 — TARGET PERSONA</div>
          <h2 className="section-title">Meet <span className="gradient-text">Lakshmi</span></h2>
          <p className="section-desc">Our design target — the student DignitySync was built for.</p>

          <div className="persona-wrapper">
            <div className="avatar-card">
              <div className="avatar-circle">👩</div>
              <div className="avatar-name">Lakshmi</div>
              <div className="avatar-role">B.Tech CSE · Year 1 · JNTU Hyderabad</div>
              <div className="avatar-meta">
                <div className="meta-item"><span>📍</span><span>Rural Agency District, Telangana</span></div>
                <div className="meta-item"><span>👨‍👩‍👧</span><span>First-Generation Scholar</span></div>
                <div className="meta-item"><span>🌾</span><span>Parents: Farmers, Low Literacy</span></div>
                <div className="meta-item"><span>💰</span><span>Family&apos;s Entire Resources Invested</span></div>
                <div className="meta-item"><span>📚</span><span>Top of Class in Telugu-Medium</span></div>
                <div className="meta-item"><span>🎂</span><span>Age: 19</span></div>
              </div>
            </div>

            <div className="persona-content">
              <h2 className="section-title" style={{ fontSize: '1.8rem' }}>Her Story</h2>
              <p style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: 1.8, marginBottom: '16px' }}>
                Lakshmi has moved from a rural agency district in Telangana to Hyderabad to pursue engineering. She is brilliant in her native language — but in a classroom dominated by convent-educated peers, she faces a daily choice between silence and humiliation.
              </p>

              <div className="quote-block">
                "I understand everything in Telugu. But in class, I sit silent. Not because I don't know — but because I'm afraid of how I'll sound."
                <div className="quote-attr">— Lakshmi, B.Tech CSE Year 1</div>
              </div>

              <div className="behavior-tags">
                <span className="btag r">🔇 Silent in Classrooms</span>
                <span className="btag o">😰 Anxiety Before Presentations</span>
                <span className="btag t">📚 Top of Class in Telugu-Medium</span>
                <span className="btag g">💰 Family&apos;s Only Hope</span>
              </div>

              <div className="stakes-box">
                ⚠️ <strong>The Stakes:</strong> Any academic failure is not just personal — it is socially and economically catastrophic for her entire family, who have pooled everything into her education.
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="divider"></div>

      {/* ─── SOLUTION ──────────────────────────────────── */}
      <section id="solution">
        <div className="container">
          <div className="section-tag">STEP 3 — THE BREAKTHROUGH</div>
          <h2 className="section-title">The <span className="gradient-text">DignitySync</span> Engine</h2>
          <p className="section-desc">A non-obstructive, low-latency Linguistic Dignity Overlay that functions as a real-time cognitive bridge.</p>

          <div className="insight-box">
            <p>"The problem is not translation — it is <span>syntactical cognition</span>. Telugu follows <span>SOV</span> structure. English follows <span>SVO</span> structure. Lakshmi doesn't need words translated — she needs her entire <span>thought architecture</span> re-mapped in real-time — privately, invisibly, and without shame."</p>
          </div>

          <PipelineDemo />

          <div className="silent-demo">
            <h3>🎭 The "Silent Inquiry" Mask — Live Demo</h3>
            <div className="demo-row">
              <div className="demo-input">
                <div className="label">STUDENT INPUTS (Telugu/Broken English)</div>
                "ye formula kaise use karte hai is problem mein... mujhe samajh nahi aa raha"
              </div>
              <div className="demo-arrow">⚡</div>
              <div className="demo-output">
                <div className="label">DIGNITYSYNC OUTPUTS (Academic English)</div>
                "Could you please demonstrate the application of this formula within the context of the given problem? I would appreciate a step-by-step walkthrough."
              </div>
            </div>
            <div className="privacy-badge">
              🔒 100% On-Device Inference — The Student's Linguistic Struggle NEVER Leaves Her Device
            </div>
          </div>
        </div>
      </section>

      <div className="divider"></div>

      {/* ─── FEATURES ──────────────────────────────────── */}
      <section id="features">
        <div className="container">
          <div className="section-tag orange">STEP 4 — JUDGE-WOW FEATURES</div>
          <h2 className="section-title text-center">3 <span className="gradient-text">Breakthrough</span> Features</h2>
          <p className="section-desc text-center" style={{ margin: '0 auto' }}>Three deeply defensible innovations that no competitor can replicate.</p>

          <div className="features-grid">
            <div className="feature-card" ref={addToRefs}>
              <span className="f-badge core">⚙️ CORE ENGINE · DATA MOAT</span>
              <div className="f-icon">🧠</div>
              <h3>Syntactical Mapping Engine</h3>
              <div className="f-mechanism">
                <strong style={{ color: 'var(--teal)' }}>Technical:</strong> A transformer-based re-ordering algorithm that converts SVO English lecture transcripts into SOV Telugu logic in real-time, reducing cognitive load and "processing irritability" for L1 learners.
              </div>
              <div className="f-power">
                <strong>Strategic Power:</strong> Creates a proprietary inter-language interference dataset that generic models like GPT-4 fundamentally cannot see — a defensible moat that grows with every student interaction.
              </div>
              <div className="f-tags">
                <span className="f-tag">Transformer-Based</span>
                <span className="f-tag">SOV↔SVO</span>
                <span className="f-tag">Real-Time</span>
                <span className="f-tag">Proprietary Dataset</span>
              </div>
            </div>

            <div className="feature-card" ref={addToRefs}>
              <span className="f-badge social">🛡️ SOCIAL SAFETY TOOL · ZERO STIGMA</span>
              <div className="f-icon">🎭</div>
              <h3>The Silent Inquiry Mask</h3>
              <div className="f-mechanism">
                <strong style={{ color: 'var(--teal)' }}>Technical:</strong> Multimodal voice-to-text input that converts vernacular slang or broken English into "prestige" academic registers using register-transfer LLMs. Student's struggle stays PRIVATE and off-cloud.
              </div>
              <div className="f-power">
                <strong>Strategic Power:</strong> Directly addresses the social stigma of being labeled "dull" — transforms the most humiliating moment (asking a question) into an empowering one. Essential social-safety infrastructure.
              </div>
              <div className="f-tags">
                <span className="f-tag">Register Transfer</span>
                <span className="f-tag">Voice-to-Text</span>
                <span className="f-tag">Off-Cloud Privacy</span>
                <span className="f-tag">Social Safety</span>
              </div>
            </div>

            <div className="feature-card" ref={addToRefs}>
              <span className="f-badge boost">📚 COMPREHENSION BOOSTER · ZERO LATENCY</span>
              <div className="f-icon">📚</div>
              <h3>Bilingual Glossary Injector</h3>
              <div className="f-mechanism">
                <strong style={{ color: 'var(--teal)' }}>Technical:</strong> Real-time RAG (Retrieval-Augmented Generation) that identifies technical jargon and provides bilingual glossaries and diagrams on a mobile overlay — in the moment of confusion.
              </div>
              <div className="f-power">
                <strong>Strategic Power:</strong> Prevents the "perplexed state" by delivering immediate bilingual visual context before comprehension breaks down. Creates a continuously expanding domain-specific knowledge graph.
              </div>
              <div className="f-tags">
                <span className="f-tag">RAG Pipeline</span>
                <span className="f-tag">Bilingual</span>
                <span className="f-tag">Visual Overlays</span>
                <span className="f-tag">Domain Knowledge</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="divider"></div>

      {/* ─── ARCHITECTURE ──────────────────────────────── */}
      <section id="architecture">
        <div className="container">
          <div className="section-tag">STEP 5 — FEASIBILITY & ARCHITECTURE</div>
          <h2 className="section-title">Technical <span className="gradient-text">Architecture</span></h2>
          <p className="section-desc">A hybrid on-device + cloud architecture engineered for privacy-first, ultra-low latency linguistic processing.</p>

          <div className="arch-grid">
            <div>
              <div className="arch-layers">
                <div className="arch-layer" ref={addToRefs}>
                  <div className="layer-num">INPUT</div>
                  <div className="layer-content">
                    <h4>🎤 Multimodal Input Layer</h4>
                    <p>Chrome Extension + Mobile App (React Native) + Microphone feed</p>
                    <span className="tech-badge">Layer 1</span>
                  </div>
                </div>
                <div className="arch-layer" style={{ borderColor: 'rgba(255,107,53,0.3)' }} ref={addToRefs}>
                  <div className="layer-num" style={{ color: 'var(--saffron)' }}>ASR</div>
                  <div className="layer-content">
                    <h4>🌐 Bhashini ULCA WebSocket Pipeline</h4>
                    <p>Full-duplex real-time Automatic Speech Recognition for Telugu, Hindi, Urdu</p>
                    <span className="tech-badge" style={{ color: 'var(--saffron)', background: 'rgba(255,107,53,0.1)', borderColor: 'rgba(255,107,53,0.2)' }}>
                      &lt;100ms Latency
                    </span>
                  </div>
                </div>
                <div className="arch-layer" style={{ borderColor: 'rgba(0,229,160,0.3)' }} ref={addToRefs}>
                  <div className="layer-num" style={{ color: 'var(--green)' }}>SLM</div>
                  <div className="layer-content">
                    <h4>🔒 Microsoft Phi-3-mini On-Device</h4>
                    <p>Privacy-first small language model inference — runs entirely on student's device, zero data leakage</p>
                    <span className="tech-badge" style={{ color: 'var(--green)', background: 'rgba(0,229,160,0.08)', borderColor: 'rgba(0,229,160,0.2)' }}>
                      Privacy-First
                    </span>
                  </div>
                </div>
                <div className="arch-layer" style={{ borderColor: 'rgba(255,215,0,0.3)' }} ref={addToRefs}>
                  <div className="layer-num" style={{ color: 'var(--yellow)' }}>MAP</div>
                  <div className="layer-content">
                    <h4>🔄 Syntactical Mapping Engine</h4>
                    <p>Transformer-based SOV↔SVO re-ordering algorithm with register-transfer LLM</p>
                    <span className="tech-badge" style={{ color: 'var(--yellow)', background: 'rgba(255,215,0,0.08)', borderColor: 'rgba(255,215,0,0.2)' }}>
                      Core Innovation
                    </span>
                  </div>
                </div>
                <div className="arch-layer" style={{ borderColor: 'rgba(0,212,255,0.4)' }} ref={addToRefs}>
                  <div className="layer-num" style={{ color: 'var(--teal)' }}>OUT</div>
                  <div className="layer-content">
                    <h4>📊 Multi-Surface Output</h4>
                    <p>Professor Dashboard + Student Mobile Overlay + Bilingual Glossary RAG</p>
                    <span className="tech-badge">Layer 5</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="arch-right">
              <div className="feasibility-card">
                <h4>🎯 Technical Feasibility Score</h4>
                <div className="score-display">
                  <div className="score-num">8</div>
                  <div className="score-denom">/10</div>
                </div>
                <div className="score-bar"><div className="score-fill"></div></div>
                <p style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: '12px' }}>
                  Heavy-lifting via Bhashini ULCA pipelines + dignity-preserving re-registering via local SLM
                </p>
              </div>

              <div className="latency-card">
                <div className="ms">&lt;100ms</div>
                <div className="ms-label">End-to-end latency — from student whisper to polished academic output</div>
              </div>

              <div className="tech-stack-grid">
                <div className="tech-item"><div className="tech-dot" style={{ background: '#3b82f6' }}></div>Bhashini ULCA</div>
                <div className="tech-item"><div className="tech-dot" style={{ background: '#8b5cf6' }}></div>Phi-3-mini SLM</div>
                <div className="tech-item"><div className="tech-dot" style={{ background: 'var(--saffron)' }}></div>WebSocket API</div>
                <div className="tech-item"><div className="tech-dot" style={{ background: 'var(--green)' }}></div>RAG Pipeline</div>
                <div className="tech-item"><div className="tech-dot" style={{ background: 'var(--teal)' }}></div>Chrome Extension</div>
                <div className="tech-item"><div className="tech-dot" style={{ background: 'var(--pink)' }}></div>React Native</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="divider"></div>

      {/* ─── BUSINESS MODEL ─────────────────────────────── */}
      <section id="business">
        <div className="container">
          <div className="section-tag green">STEP 6 — SCALABILITY & BUSINESS MODEL</div>
          <h2 className="section-title">The <span className="gradient-text">$50M</span> Path</h2>
          <p className="section-desc">A B2B2C model that aligns institutional incentives with student dignity.</p>

          <div className="biz-grid">
            <div>
              <div className="b2b2c">
                <h3>B2B2C Model Flow</h3>
                <div className="flow-chain">
                  <div className="flow-node">
                    <span className="icon">🏛️</span>
                    <div>
                      <div className="node-title">Universities & Institutions</div>
                      <div className="node-desc">Pay "Inclusion Fee" — LMS Plugin License</div>
                    </div>
                  </div>
                  <div className="flow-down">↓</div>
                  <div className="flow-node">
                    <span className="icon">🤝</span>
                    <div>
                      <div className="node-title">DignitySync Platform</div>
                      <div className="node-desc">Mandatory accessibility plugin integrated with LMS</div>
                    </div>
                  </div>
                  <div className="flow-down">↓</div>
                  <div className="flow-node">
                    <span className="icon">🎓</span>
                    <div>
                      <div className="node-title">Marginalized Students</div>
                      <div className="node-desc">₹0 Cost — Free access to linguistic dignity</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="revenue-list mt-8">
                <div className="rev-item" ref={addToRefs}>
                  <div className="r-num">1</div>
                  <div><div className="r-title">University LMS Plugin Licenses</div><div className="r-desc">B2B SaaS — per-student annual subscription</div></div>
                </div>
                <div className="rev-item" ref={addToRefs}>
                  <div className="r-num">2</div>
                  <div><div className="r-title">Government Inclusion Mandates</div><div className="r-desc">Policy-driven adoption through NEP 2020 alignment</div></div>
                </div>
                <div className="rev-item" ref={addToRefs}>
                  <div className="r-num">3</div>
                  <div><div className="r-title">NGO & Social Impact Partnerships</div><div className="r-desc">CSR-funded access for tribal/rural colleges</div></div>
                </div>
                <div className="rev-item" ref={addToRefs}>
                  <div className="r-num">4</div>
                  <div><div className="r-title">Anonymized Research Data</div><div className="r-desc">Inter-language interference insights for linguistics research</div></div>
                </div>
              </div>
            </div>

            <div>
              <h3 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 800, fontSize: '1.1rem', marginBottom: '24px' }}>
                Market Size
              </h3>
              <div className="market-tier tier1" ref={addToRefs}>
                <div className="tier-label" style={{ color: 'var(--saffron)' }}>🎯 Target Valuation</div>
                <div className="tier-num" style={{ color: 'var(--saffron)' }}>$50M</div>
                <div className="tier-desc">Realistic startup valuation within 5 years of LMS integration</div>
              </div>
              <div className="market-tier tier2" ref={addToRefs}>
                <div className="tier-label" style={{ color: 'var(--teal)' }}>📊 Serviceable Market</div>
                <div className="tier-num" style={{ color: 'var(--teal)' }}>15M+</div>
                <div className="tier-desc">Indian HE students facing language comprehension difficulties (35% of total)</div>
              </div>
              <div className="market-tier tier3" ref={addToRefs}>
                <div className="tier-label" style={{ color: 'var(--green)' }}>🌱 Wedge Market</div>
                <div className="tier-num" style={{ color: 'var(--green)' }}>61.6%</div>
                <div className="tier-desc">Telangana regional-medium students — initial beachhead for pilots</div>
              </div>

              <div className="moat-box">
                <h4>🏰 The Unfair Advantage</h4>
                <p>
                  DignitySync's <strong style={{ color: 'var(--yellow)' }}>data moat</strong>: proprietary inter-language interference patterns from real Telugu→English cognitive mapping sessions. This is data GPT-4, Google Translate, and every generic AI model <strong>fundamentally cannot see or replicate.</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="divider"></div>

      {/* ─── IMPACT ─────────────────────────────────────── */}
      <section id="impact">
        <div className="container text-center">
          <div className="section-tag orange" style={{ marginBottom: '16px' }}>THE IMPACT</div>
          <h2 className="section-title">Measuring <span className="gradient-text">Dignity</span> at Scale</h2>
          <p className="section-desc" style={{ margin: '0 auto' }}>Real numbers behind the human story.</p>

          <div className="impact-metrics">
            <div className="impact-metric" ref={addToRefs}>
              <div className="im-num" ref={addStatToRefs} data-value="35%">35%</div>
              <div className="im-label">of Indian HE students affected by language barriers — DignitySync's target population</div>
            </div>
            <div className="impact-metric" ref={addToRefs}>
              <div className="im-num" ref={addStatToRefs} data-value="61.6%">61.6%</div>
              <div className="im-label">of Telangana regional-medium students say background is a significant obstacle</div>
            </div>
            <div className="impact-metric" ref={addToRefs}>
              <div className="im-num">₹0</div>
              <div className="im-label">Cost to students — linguistic dignity is a right, not a premium subscription</div>
            </div>
            <div className="impact-metric" ref={addToRefs}>
              <div className="im-num">&lt;100ms</div>
              <div className="im-label">Latency of linguistic liberation — faster than a heartbeat</div>
            </div>
          </div>

          <div className="mission-box">
            <div className="mission-quote">
              "Every student who stays silent in a classroom is a failure of the <em>system</em> — not of the student."
            </div>
            <div className="mission-vision">
              DignitySync aims to become a mandatory accessibility plugin in every Indian university Learning Management System by 2027, eliminating language-based social stigma from India's classrooms entirely.
            </div>
            <div className="year-badge">
              🎯 2027 Vision: Mandatory LMS Accessibility Plugin · All Indian Universities
            </div>
          </div>
        </div>
      </section>

      <div className="divider"></div>

      {/* ─── THE ASK ────────────────────────────────────── */}
      <section id="ask">
        <div className="container">
          <div className="section-tag pink">THE ASK</div>
          <h2 className="section-title">Partner With <span className="gradient-text">Us</span></h2>
          <p className="section-desc">What we need. What we offer. Why now.</p>

          <div className="ask-grid">
            <div className="ask-card" ref={addToRefs}>
              <h3><span style={{ fontSize: '1.5rem' }}>🙏</span> What We Need</h3>
              <div className="ask-list">
                <div className="ask-item"><span className="ask-icon">🏛️</span><div><strong>University LMS Partnership</strong> — Pilot deployment access to 500+ first-generation students in Telangana</div></div>
                <div className="ask-item"><span className="ask-icon">🌐</span><div><strong>Bhashini API Production Access</strong> — Scale beyond sandbox to full ULCA pipeline access</div></div>
                <div className="ask-item"><span className="ask-icon">🧑‍🏫</span><div><strong>EdTech & AI Accessibility Mentorship</strong> — Domain expertise in inclusive design and LMS integrations</div></div>
                <div className="ask-item"><span className="ask-icon">💰</span><div><strong>Seed Funding: ₹50 Lakhs</strong> — For 12-month pilot across 3 Telangana engineering colleges</div></div>
              </div>
            </div>

            <div className="ask-card" style={{ borderColor: 'rgba(0,212,255,0.2)', background: 'linear-gradient(135deg, rgba(0,212,255,0.06), var(--card-bg))' }} ref={addToRefs}>
              <h3><span style={{ fontSize: '1.5rem' }}>🎁</span> What We Offer</h3>
              <div className="ask-list">
                <div className="ask-item"><span className="ask-icon">🥇</span><div><strong>The Only Solution</strong> treating language as a DIGNITY problem, not a learning problem — unique positioning</div></div>
                <div className="ask-item"><span className="ask-icon">⚡</span><div><strong>Hackathon-Ready Demo</strong> — Chrome Extension + Mobile App demonstrating Silent Inquiry in &lt;100ms</div></div>
                <div className="ask-item"><span className="ask-icon">🏰</span><div><strong>Defensible Data Moat</strong> — Inter-language interference patterns no competitor can replicate</div></div>
                <div className="ask-item"><span className="ask-icon">🌏</span><div><strong>Scalable to 22+ Languages</strong> via Bhashini ULCA — from Telugu to Tamil, Odia, Marathi, and beyond</div></div>
              </div>
            </div>
          </div>

          <div className="closing-hero">
            <h2>"DignitySync: Because Every Scholar Deserves to Be Heard."</h2>
            <p>The silent students in India's classrooms are not failures of intelligence — they are failures of design. DignitySync rewrites the design. One student, one question, one moment of dignity at a time.</p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="#problem" className="btn-primary">🔍 Revisit the Problem</a>
              <a href="#solution" className="btn-secondary">⚡ See the Solution</a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─────────────────────────────────────── */}
      <footer>
        <div className="footer-logo">⚡ DignitySync</div>
        <div className="footer-tagline">Where Language Meets Dignity — Real-Time Cognitive Bridges for Every Scholar</div>
        <div className="footer-links">
          <a href="#problem">Problem</a>
          <a href="#persona">Persona</a>
          <a href="#solution">Solution</a>
          <a href="#features">Features</a>
          <a href="#architecture">Architecture</a>
          <a href="#business">Business Model</a>
          <a href="#impact">Impact</a>
          <a href="#ask">The Ask</a>
        </div>
        <div className="footer-badges">
          <span className="fbadge">🌐 Bhashini ULCA</span>
          <span className="fbadge">🤖 Microsoft Phi-3-mini</span>
          <span className="fbadge">⚡ WebSocket Full-Duplex</span>
          <span className="fbadge">🔍 RAG Pipeline</span>
          <span className="fbadge">🇮🇳 Made for India</span>
          <span className="fbadge">🏆 Hackathon 2025</span>
        </div>
        <div className="footer-copy">Built with ❤️ for India's silent scholars · DignitySync 2025 · Empowering First-Generation Education</div>
      </footer>
    </>
  );
}

export default App;
