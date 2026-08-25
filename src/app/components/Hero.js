'use client';
import { useEffect, useState } from 'react';

/* Floating orb decorations */
function Orb({ size, top, left, color, delay }) {
    return (
        <div style={{
            position: 'absolute', top, left,
            width: size, height: size,
            borderRadius: '50%',
            background: color,
            filter: 'blur(80px)',
            opacity: 0.25,
            animation: `float ${6 + delay}s ease-in-out ${delay}s infinite`,
            pointerEvents: 'none',
        }} />
    );
}

/* Grid line background */
function GridBg() {
    return (
        <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: `
        linear-gradient(rgba(99,102,241,0.07) 1px, transparent 1px),
        linear-gradient(90deg, rgba(99,102,241,0.07) 1px, transparent 1px)
      `,
            backgroundSize: '60px 60px',
            animation: 'gridMove 8s linear infinite',
            pointerEvents: 'none',
        }} />
    );
}

/* Floating particles */
function Particles() {
    const [particles, setParticles] = useState([]);

    useEffect(() => {
        setParticles(
            Array.from({ length: 20 }, (_, i) => ({
                id: i,
                left: (Math.random() * 100).toFixed(4),
                delay: (Math.random() * 12).toFixed(4),
                duration: (8 + Math.random() * 10).toFixed(4),
                size: (2 + Math.random() * 3).toFixed(4),
            }))
        );
    }, []);

    return (
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
            {particles.map(p => (
                <div key={p.id} style={{
                    position: 'absolute',
                    left: `${p.left}%`,
                    bottom: '-10px',
                    width: `${p.size}px`, height: `${p.size}px`,
                    borderRadius: '50%',
                    background: p.id % 3 === 0 ? 'var(--neon-cyan)'
                        : p.id % 3 === 1 ? 'var(--neon-purple)'
                            : 'var(--neon-blue)',
                    opacity: 0,
                    animation: `particleDrift ${p.duration}s linear ${p.delay}s infinite`,
                    boxShadow: `0 0 6px currentColor`,
                }} />
            ))}
        </div>
    );
}

/* Typewriter hook */
function useTypewriter(words, speed = 80, pause = 2200) {
    const [display, setDisplay] = useState('');
    const [wordIdx, setWordIdx] = useState(0);
    const [charIdx, setCharIdx] = useState(0);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const word = words[wordIdx];
        let timeout;
        if (!deleting && charIdx < word.length) {
            timeout = setTimeout(() => setCharIdx(c => c + 1), speed);
        } else if (!deleting && charIdx === word.length) {
            timeout = setTimeout(() => setDeleting(true), pause);
        } else if (deleting && charIdx > 0) {
            timeout = setTimeout(() => setCharIdx(c => c - 1), speed / 2);
        } else if (deleting && charIdx === 0) {
            setDeleting(false);
            setWordIdx(i => (i + 1) % words.length);
        }
        setDisplay(word.slice(0, charIdx));
        return () => clearTimeout(timeout);
    }, [charIdx, deleting, wordIdx, words, speed, pause]);

    return display;
}

export default function Hero() {
    const typed = useTypewriter([
        'Full Stack MERN Developer',
        'SaaS Platform Architect',
        'Real-Time Systems Builder',
        'Next.js & TypeScript Expert',
        'Stripe & API Integration Specialist',
    ]);

    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        const t = setTimeout(() => setMounted(true), 100);
        return () => clearTimeout(t);
    }, []);

    return (
        <section id="home" style={{
            position: 'relative', minHeight: '100vh',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            overflow: 'hidden',
            background: 'var(--bg-primary)',
        }}>
            {/* Backgrounds */}
            <GridBg />
            <Particles />

            {/* Glow orbs */}
            <Orb size="500px" top="-100px" left="-150px" color="radial-gradient(circle, #3b82f6, transparent)" delay={0} />
            <Orb size="400px" top="20%" left="60%" color="radial-gradient(circle, #8b5cf6, transparent)" delay={2} />
            <Orb size="350px" top="60%" left="10%" color="radial-gradient(circle, #06b6d4, transparent)" delay={4} />

            {/* Decorative ring */}
            <div style={{
                position: 'absolute', top: '50%', right: '5%',
                transform: 'translate(0,-50%)',
                width: 400, height: 400,
                border: '1px solid rgba(99,102,241,0.15)',
                borderRadius: '50%',
                pointerEvents: 'none',
            }}>
                <div style={{
                    position: 'absolute', top: '50%', left: '50%',
                    transform: 'translate(-50%,-50%)',
                    width: 250, height: 250,
                    border: '1px solid rgba(6,182,212,0.12)',
                    borderRadius: '50%',
                }} />
                <div style={{
                    position: 'absolute', top: '50%', left: '50%',
                    width: 10, height: 10, borderRadius: '50%',
                    background: 'var(--neon-cyan)',
                    boxShadow: '0 0 12px var(--neon-cyan)',
                    animation: 'orbit 6s linear infinite',
                    marginTop: -5, marginLeft: -5,
                }} />
            </div>

            {/* Hero content */}
            <div style={{
                position: 'relative', zIndex: 1,
                textAlign: 'center',
                padding: '0 24px',
                maxWidth: 900,
                opacity: mounted ? 1 : 0,
                transform: mounted ? 'translateY(0)' : 'translateY(30px)',
                transition: 'opacity 0.8s ease, transform 0.8s ease',
            }}>
                {/* Label */}
                <div style={{
                    display: 'inline-flex', alignItems: 'center', gap: 10,
                    background: 'rgba(99,102,241,0.1)',
                    border: '1px solid rgba(99,102,241,0.25)',
                    borderRadius: 50, padding: '6px 18px',
                    marginBottom: 28,
                    opacity: mounted ? 1 : 0,
                    transform: mounted ? 'translateY(0)' : 'translateY(20px)',
                    transition: 'opacity 0.6s ease 0.2s, transform 0.6s ease 0.2s',
                }}>
                    <span style={{ fontSize: 8, color: 'var(--neon-cyan)' }}>●</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text-secondary)', letterSpacing: '0.08em' }}>
                        Available for opportunities
                    </span>
                </div>

                {/* Name */}
                <h1 style={{
                    fontSize: 'clamp(2.8rem, 8vw, 6rem)',
                    fontWeight: 900,
                    letterSpacing: '-0.03em',
                    marginBottom: 8,
                    fontFamily: 'var(--font-display)',
                    opacity: mounted ? 1 : 0,
                    transform: mounted ? 'translateY(0)' : 'translateY(20px)',
                    transition: 'opacity 0.6s ease 0.3s, transform 0.6s ease 0.3s',
                }}>
                    <span style={{ color: 'var(--text-primary)' }}>Prince </span>
                    <span className="gradient-text">Kohli</span>
                </h1>

                {/* Typewriter */}
                <div style={{
                    fontSize: 'clamp(1.1rem, 3vw, 1.6rem)',
                    fontWeight: 600,
                    color: 'var(--neon-cyan)',
                    fontFamily: 'var(--font-display)',
                    marginBottom: 20,
                    minHeight: '2em',
                    opacity: mounted ? 1 : 0,
                    transition: 'opacity 0.6s ease 0.45s',
                }}>
                    {typed}
                    <span style={{
                        display: 'inline-block', width: 2, height: '1em',
                        background: 'var(--neon-cyan)',
                        marginLeft: 3, verticalAlign: 'middle',
                        animation: 'blink 1s ease infinite',
                    }} />
                </div>

                {/* Tagline */}
                <p style={{
                    fontSize: 'clamp(1rem, 2vw, 1.15rem)',
                    color: 'var(--text-secondary)',
                    maxWidth: 600, margin: '0 auto 40px',
                    lineHeight: 1.7,
                    opacity: mounted ? 1 : 0,
                    transform: mounted ? 'translateY(0)' : 'translateY(20px)',
                    transition: 'opacity 0.6s ease 0.55s, transform 0.6s ease 0.55s',
                }}>
                    Building scalable SaaS platforms & secure web systems.
                    <br />Turning complex ideas into production-ready applications.
                </p>

                {/* CTA Buttons */}
                <div style={{
                    display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap',
                    opacity: mounted ? 1 : 0,
                    transform: mounted ? 'translateY(0)' : 'translateY(20px)',
                    transition: 'opacity 0.6s ease 0.7s, transform 0.6s ease 0.7s',
                }}>
                    <a href="#projects" className="btn-gradient"
                        onClick={e => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
                            <rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
                        </svg>
                        Explore Projects
                    </a>

                    {/* 👇 Updated Resume Link 👇 */}
                    <a
                        href="/Prince_CV_Updated (1).pdf"
                        download="Prince_Kohli_Resume.pdf"
                        className="btn-outline"
                        style={{ borderColor: 'rgba(6,182,212,0.5)', color: 'var(--neon-cyan)' }}
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
                        </svg>
                        Download CV
                    </a>

                    <a href="#contact" className="btn-outline"
                        onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
                        Contact Me
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </a>
                </div>

                {/* Scroll indicator */}
                <div style={{
                    marginTop: 72, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                    opacity: mounted ? 0.6 : 0, transition: 'opacity 0.6s ease 1.2s',
                }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', letterSpacing: '0.12em' }}>
                        SCROLL
                    </span>
                    <div style={{
                        width: 20, height: 34,
                        border: '1.5px solid rgba(99,102,241,0.4)',
                        borderRadius: 10, display: 'flex', justifyContent: 'center', paddingTop: 6,
                    }}>
                        <div style={{
                            width: 3, height: 8, borderRadius: 2,
                            background: 'var(--neon-indigo)',
                            animation: 'floatSlow 1.8s ease-in-out infinite',
                        }} />
                    </div>
                </div>
            </div>
        </section>
    );
}