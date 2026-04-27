'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useRef } from 'react';
import { Shield, Zap, BookOpen, Target, Layers, Lock, Eye } from 'lucide-react';
import './home.css';

function ParallaxImage({ src, alt, style, ...props }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  
  return (
    <motion.div ref={ref} style={{ overflow: 'hidden', ...style }} {...props}>
      <motion.div style={{ y }}>
        <Image src={src} alt={alt} width={800} height={600} style={{ width: '100%', height: 'auto', display: 'block' }} />
      </motion.div>
    </motion.div>
  );
}

function FadeInOnScroll({ children, delay = 0, direction = 'up', style, className }) {
  const initial = {
    opacity: 0,
    y: direction === 'up' ? 60 : direction === 'down' ? -60 : 0,
    x: direction === 'left' ? 60 : direction === 'right' ? -60 : 0,
    scale: direction === 'scale' ? 0.9 : 1,
  };
  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.1, 0.25, 1] }}
      style={style}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const heroOpacity = useTransform(heroProgress, [0, 0.7], [1, 0]);
  const heroScale = useTransform(heroProgress, [0, 0.7], [1, 0.92]);
  const heroY = useTransform(heroProgress, [0, 0.7], ["0%", "15%"]);

  const fullwidthRef = useRef(null);
  const { scrollYProgress: fwProgress } = useScroll({
    target: fullwidthRef,
    offset: ["start end", "end start"]
  });
  const fwY = useTransform(fwProgress, [0, 1], ["-15%", "15%"]);
  const fwScale = useTransform(fwProgress, [0, 0.5, 1], [1.15, 1, 1.15]);

  const marqueeItems = [
    "SQL Injection", "Cross-Site Scripting", "CSRF", "SSRF", "Authentication",
    "Access Control", "XXE Injection", "Command Injection", "Path Traversal",
    "Business Logic", "Information Disclosure", "WebSockets",
    "SQL Injection", "Cross-Site Scripting", "CSRF", "SSRF", "Authentication",
    "Access Control", "XXE Injection", "Command Injection", "Path Traversal",
    "Business Logic", "Information Disclosure", "WebSockets",
  ];

  return (
    <>
      {/* ======== HERO ======== */}
      <motion.section ref={heroRef} style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}>
        <div className="container hero">
          <div className="hero-glow" />
          <motion.div
            className="hero-text"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="hero-badge">
                <span className="dot" />
                PortSwigger Labs — Step-by-step solutions
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.15 }}
            >
              Master the Art <br />
              of <span className="text-gradient">Ethical Hacking</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
            >
              Your complete companion for Web Application Penetration Testing. 
              Explore structured learning pathways, understand vulnerabilities at a 
              molecular level, and conquer every PortSwigger lab with confidence.
            </motion.p>

            <motion.div
              className="hero-buttons"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
            >
              <Link href="/pathway" className="btn-primary">Start Your Journey</Link>
              <Link href="#showcase" className="btn-outline">See How It Works</Link>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-image-wrap"
            initial={{ opacity: 0, scale: 0.85, x: 60 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <Image src="/cyber_hero.png" width={580} height={580} alt="Cyber Security" priority style={{ objectFit: 'contain', borderRadius: '24px' }} />
          </motion.div>
        </div>
      </motion.section>

      {/* ======== SCROLLING MARQUEE ======== */}
      <div className="marquee-section">
        <div className="marquee-track">
          {marqueeItems.map((item, i) => (
            <span key={i}>● {item}</span>
          ))}
        </div>
      </div>

      {/* ======== STICKY PARALLAX SHOWCASE ======== */}
      <section id="showcase" className="container parallax-showcase">
        <FadeInOnScroll>
          <h2 style={{ fontSize: '3.5rem', marginBottom: '1rem', textAlign: 'center' }}>
            How <span className="text-gradient">InterudeX</span> Works
          </h2>
          <p style={{ color: 'var(--text-secondary)', textAlign: 'center', maxWidth: '650px', margin: '0 auto 5rem auto', fontSize: '1.15rem' }}>
            We've engineered a learning experience that mirrors how professional security researchers think. 
            Follow our battle-tested methodology from first principles to advanced exploitation.
          </p>
        </FadeInOnScroll>

        <div className="parallax-showcase-inner">
          <div className="parallax-sticky-image">
            <div className="img-glow" />
            <ParallaxImage src="/hacker_terminal.png" alt="Hacker Terminal" style={{ borderRadius: '20px' }} />
          </div>
          <div className="parallax-content-stack">
            <FadeInOnScroll delay={0.1}>
              <div className="parallax-content-item">
                <div className="step-number">01</div>
                <h3>Understand the Theory</h3>
                <p>
                  Every vulnerability class starts with a deep-dive into the underlying mechanism. 
                  We explain how the flaw originates, why it exists in modern applications, and what 
                  real-world impact it carries — from data theft to full system compromise. 
                  You'll build an attacker's intuition before touching a single lab.
                </p>
              </div>
            </FadeInOnScroll>
            <FadeInOnScroll delay={0.1}>
              <div className="parallax-content-item">
                <div className="step-number">02</div>
                <h3>Follow Guided Lab Solutions</h3>
                <p>
                  Each PortSwigger lab is broken down into crystal-clear, numbered steps. 
                  We walk you through intercepting requests in Burp Suite, crafting precise payloads, 
                  and understanding why each step works. No guesswork. No frustration. 
                  Just methodical, repeatable exploitation techniques.
                </p>
              </div>
            </FadeInOnScroll>
            <FadeInOnScroll delay={0.1}>
              <div className="parallax-content-item">
                <div className="step-number">03</div>
                <h3>Progress Through Pathways</h3>
                <p>
                  Our structured pathways take you from Apprentice-level labs to Expert challenges 
                  in a logical sequence. Each vulnerability category builds on the last, 
                  reinforcing concepts while introducing increasingly sophisticated attack vectors. 
                  Track your progress and watch your skills compound.
                </p>
              </div>
            </FadeInOnScroll>
          </div>
        </div>
      </section>

      {/* ======== FULL-WIDTH PARALLAX IMAGE ======== */}
      <div className="fullwidth-image-section" ref={fullwidthRef}>
        <motion.div style={{ y: fwY, scale: fwScale }}>
          <Image src="/network_shield.png" width={1920} height={600} alt="Network Shield" style={{ width: '100%', height: '600px', objectFit: 'cover', display: 'block' }} />
        </motion.div>
        <div className="fullwidth-overlay">
          <FadeInOnScroll direction="scale">
            <h2>
              Think Like an <span className="text-gradient">Attacker.</span><br />
              Defend Like a <span className="text-gradient">Pro.</span>
            </h2>
          </FadeInOnScroll>
        </div>
      </div>

      {/* ======== STATS SECTION ======== */}
      <section className="container stats-section">
        <FadeInOnScroll>
          <h2>The Numbers Speak for <span className="text-gradient">Themselves</span></h2>
          <p>Our platform covers the breadth and depth required to become a proficient web application security tester.</p>
        </FadeInOnScroll>

        <div className="stats-grid">
          {[
            { number: '30+', label: 'Vulnerability Categories', color: 'var(--accent-cyan)' },
            { number: '250+', label: 'Lab Solutions', color: 'var(--accent-purple)' },
            { number: '100%', label: 'PortSwigger Aligned', color: 'var(--text-primary)' },
            { number: '24/7', label: 'Always Accessible', color: 'var(--accent-cyan)' },
          ].map((stat, i) => (
            <FadeInOnScroll key={i} delay={i * 0.1}>
              <div className="glass-panel stat-card">
                <div className="stat-number" style={{ color: stat.color }}>{stat.number}</div>
                <p>{stat.label}</p>
              </div>
            </FadeInOnScroll>
          ))}
        </div>
      </section>

      {/* ======== SECOND PARALLAX IMAGE WITH TEXT ======== */}
      <section className="container" style={{ padding: '6rem 0' }}>
        <div className="split-content">
          <FadeInOnScroll direction="left" style={{ flex: 1 }}>
            <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem', lineHeight: 1.1 }}>
              Built for <span className="text-gradient">Security Researchers</span>,<br />
              by Security Researchers
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>
              We understand the frustration of staring at a lab for hours without progress. 
              That's why every solution on InterudeX is written by practitioners who have 
              completed these labs themselves — battle-tested, verified, and designed to teach 
              the "why" behind the "how".
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.8, marginBottom: '2rem' }}>
              Whether you're preparing for the BSCP certification, building a career in 
              application security, or simply sharpening your offensive skills — we've got 
              your back with the most comprehensive PortSwigger resource available.
            </p>
            <Link href="/pathway" className="btn-primary" style={{ padding: '1rem 2rem' }}>
              Browse Pathways →
            </Link>
          </FadeInOnScroll>
          <FadeInOnScroll direction="right" style={{ flex: 1 }}>
            <ParallaxImage src="/vulnerability_scan.png" alt="Vulnerability Scanning" style={{ borderRadius: '20px', overflow: 'hidden' }} />
          </FadeInOnScroll>
        </div>
      </section>

      {/* ======== FEATURES SECTION ======== */}
      <section className="container features-section">
        <FadeInOnScroll>
          <h2>Everything You Need to <span className="text-gradient">Succeed</span></h2>
          <p className="features-subtitle">From foundational concepts to expert-level exploitation, our platform is designed to accelerate your journey.</p>
        </FadeInOnScroll>

        <div className="features-grid">
          {[
            { icon: Target, title: 'Targeted Learning', desc: 'Each pathway zeroes in on a specific vulnerability class so you develop deep expertise, not surface-level awareness.' },
            { icon: BookOpen, title: 'Step-by-Step Solutions', desc: 'Every PortSwigger lab is deconstructed into precise, repeatable steps with full payload explanations.' },
            { icon: Layers, title: 'Progressive Difficulty', desc: 'Labs are organized from Apprentice to Expert, building your skills in a logical and confidence-boosting sequence.' },
            { icon: Zap, title: 'Fast & Modern UI', desc: 'A distraction-free, beautiful interface built with performance in mind. Focus on learning, not fighting the platform.' },
            { icon: Lock, title: 'Real-World Relevance', desc: 'Every technique maps to real-world attack scenarios you will encounter in professional pentesting engagements.' },
            { icon: Eye, title: 'Deep Conceptual Insight', desc: 'Go beyond memorizing payloads. Understand the root cause of every vulnerability and learn to think like an attacker.' },
          ].map((feature, i) => (
            <FadeInOnScroll key={i} delay={i * 0.08}>
              <div className="glass-panel feature-card">
                <div className="feature-icon">
                  <feature.icon color="var(--accent-cyan)" size={26} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            </FadeInOnScroll>
          ))}
        </div>
      </section>

      {/* ======== CTA SECTION ======== */}
      <section className="container cta-section">
        <div className="cta-glow" />
        <FadeInOnScroll direction="scale">
          <h2>Ready to Break Things <span className="text-gradient">Responsibly?</span></h2>
          <p>Jump into your first pathway and start solving PortSwigger labs today. No signup required.</p>
          <Link href="/pathway" className="btn-primary">Get Started — It's Free</Link>
        </FadeInOnScroll>
      </section>
    </>
  );
}
