'use client';
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

/* 3D Model: Glowing Quantum Cyber Core (Right side 3D element) */
const HeroSphere = dynamic(() => import('./HeroSphere'), { ssr: false, loading: () => null });

/* Full-Screen Interactive Neural Constellation Background (Mouse reactive) */
const NeuralConstellation = dynamic(() => import('./NeuralConstellation'), { ssr: false, loading: () => null });

/* ── Typewriter Hook ───────────────────────────────────────────── */
function useTypewriter(words, speed = 75, pause = 2000) {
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

/* ── Ambient Floating Particles ────────────────────────────────── */
function CSSParticles() {
    const [particles, setParticles] = useState([]);
    useEffect(() => {
        setParticles(
            Array.from({ length: 22 }, (_, i) => ({
                id: i,
                left: (Math.random() * 100).toFixed(3),
                delay: (Math.random() * 14).toFixed(3),
                duration: (10 + Math.random() * 12).toFixed(3),
                size: (2 + Math.random() * 3).toFixed(3),
                color: i % 3 === 0 ? '#00F0FF' : i % 3 === 1 ? '#6366F1' : '#0EA5E9',
            }))
        );
    }, []);

    return (
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
            {particles.map(p => (
                <div key={p.id} style={{
                    position: 'absolute',
                    left: `${p.left}%`,
                    bottom: '-10px',
                    width: `${p.size}px`,
                    height: `${p.size}px`,
                    borderRadius: '50%',
                    background: p.color,
                    opacity: 0,
                    animation: `particleDrift ${p.duration}s linear ${p.delay}s infinite`,
                    boxShadow: `0 0 10px ${p.color}`,
                }} />
            ))}
        </div>
    );
}

/* ── High-Contrast Cyber Grid ─────────────────────────────────── */
function GridBg() {
    return (
        <div style={{
            position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0,
            backgroundImage: `
                linear-gradient(rgba(14, 165, 233, 0.08) 1px, transparent 1px),
                linear-gradient(90deg, rgba(14, 165, 233, 0.08) 1px, transparent 1px)
            `,
            backgroundSize: '64px 64px',
            animation: 'gridMove 12s linear infinite',
        }} />
    );
}

/* ── Main Hero Component ───────────────────────────────────────── */
export default function Hero() {
    const typed = useTypewriter([
        'Full Stack MERN Developer',
        'SaaS Platform Architect',
        'Real-Time Systems Builder',
        'Next.js & TypeScript Expert',
        'API Integration Specialist',
    ]);

    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        const t = setTimeout(() => setMounted(true), 80);
        return () => clearTimeout(t);
    }, []);

    return (
        <section id="home" style={{
            position: 'relative',
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            overflow: 'hidden',
            background: 'var(--bg-primary)',
        }}>
            {/* Background 1: Interactive Neural Constellation Network */}
            <NeuralConstellation />

            {/* Background 2: Cyber Grid & Floating Orbs */}
            <GridBg />
            <CSSParticles />

            {/* Glowing Radial Neon Orbs (Matching 2nd image background richness) */}
            <div style={{
                position: 'absolute', top: '-12%', left: '-8%', width: 620, height: 620,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(14, 165, 233, 0.16) 0%, transparent 65%)',
                filter: 'blur(75px)', pointerEvents: 'none', zIndex: 0,
            }} />
            <div style={{
                position: 'absolute', bottom: '-8%', right: '-4%', width: 600, height: 600,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(99, 102, 241, 0.16) 0%, transparent 65%)',
                filter: 'blur(75px)', pointerEvents: 'none', zIndex: 0,
            }} />

            {/* Content Container (Two Column Split: Text Left + 3D Model Right) */}
            <div style={{
                position: 'relative', zIndex: 1,
                maxWidth: 1200, margin: '0 auto',
                padding: '80px 24px 40px',
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 40,
            }}>
                {/* ── LEFT COLUMN: Text & CTAs ── */}
                <div style={{
                    flex: '1 1 520px',
                    maxWidth: 560,
                    opacity: mounted ? 1 : 0,
                    transform: mounted ? 'translateX(0)' : 'translateX(-30px)',
                    transition: 'opacity 0.8s ease, transform 0.8s ease',
                }}>
                    {/* Status Badge */}
                    <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: 10,
                        background: 'rgba(14, 165, 233, 0.08)',
                        border: '1px solid rgba(14, 165, 233, 0.35)',
                        borderRadius: 50, padding: '6px 18px',
                        marginBottom: 26,
                        opacity: mounted ? 1 : 0,
                        transition: 'opacity 0.6s ease 0.2s',
                    }}>
                        <span style={{
                            display: 'inline-block', width: 8, height: 8, borderRadius: '50%',
                            background: '#22C55E', boxShadow: '0 0 10px #22C55E, 0 0 20px #22C55E',
                            animation: 'pulseGlow 2s ease-in-out infinite',
                        }} />
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--neon-cyan)', letterSpacing: '0.1em' }}>
                            Available for opportunities
                        </span>
                    </div>

                    {/* Name with Electric Gradient */}
                    <h1 style={{
                        fontSize: 'clamp(2.8rem, 6vw, 5rem)',
                        fontWeight: 900,
                        letterSpacing: '-0.03em',
                        marginBottom: 8,
                        fontFamily: 'var(--font-display)',
                        lineHeight: 1.05,
                        opacity: mounted ? 1 : 0,
                        transform: mounted ? 'translateY(0)' : 'translateY(20px)',
                        transition: 'opacity 0.6s ease 0.3s, transform 0.6s ease 0.3s',
                    }}>
                        <span style={{ color: 'var(--text-primary)' }}>Prince </span>
                        <span className="gradient-text">Kohli</span>
                    </h1>

                    {/* Location */}
                    <div style={{
                        display: 'flex', alignItems: 'center', gap: 6,
                        marginBottom: 16,
                        opacity: mounted ? 1 : 0,
                        transition: 'opacity 0.5s ease 0.38s',
                    }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--neon-cyan)' }}>
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                        </svg>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text-muted)', letterSpacing: '0.08em' }}>
                            Mohali, India • +91 8580855629
                        </span>
                    </div>

                    {/* Typewriter text */}
                    <div style={{
                        fontSize: 'clamp(1.1rem, 2.5vw, 1.55rem)',
                        fontWeight: 600,
                        color: 'var(--neon-sky)',
                        fontFamily: 'var(--font-display)',
                        marginBottom: 20,
                        minHeight: '2.2em',
                        opacity: mounted ? 1 : 0,
                        transition: 'opacity 0.6s ease 0.45s',
                    }}>
                        {typed}
                        <span style={{
                            display: 'inline-block', width: 2.5, height: '1em',
                            background: 'var(--neon-blue)',
                            marginLeft: 4, verticalAlign: 'middle',
                            animation: 'blink 1s ease infinite',
                            boxShadow: '0 0 10px var(--neon-blue)',
                        }} />
                    </div>

                    {/* Tagline */}
                    <p style={{
                        fontSize: 'clamp(0.95rem, 1.8vw, 1.08rem)',
                        color: 'var(--text-secondary)',
                        maxWidth: 520,
                        lineHeight: 1.75,
                        marginBottom: 36,
                        opacity: mounted ? 1 : 0,
                        transform: mounted ? 'translateY(0)' : 'translateY(15px)',
                        transition: 'opacity 0.6s ease 0.55s, transform 0.6s ease 0.55s',
                    }}>
                        Full Stack MERN Developer with <strong style={{ color: 'var(--text-primary)' }}>2+ years</strong> of production experience building scalable SaaS platforms, real-time systems, and secure APIs.
                        Independently handling frontend, backend, and cloud deployment.
                    </p>

                    {/* Action Buttons */}
                    <div style={{
                        display: 'flex', gap: 14, flexWrap: 'wrap',
                        opacity: mounted ? 1 : 0,
                        transform: mounted ? 'translateY(0)' : 'translateY(15px)',
                        transition: 'opacity 0.6s ease 0.68s, transform 0.6s ease 0.68s',
                    }}>
                        <a href="#projects" className="btn-gradient"
                            style={{
                                background: 'linear-gradient(135deg, #0EA5E9 0%, #00F0FF 50%, #6366F1 100%)',
                                boxShadow: '0 0 25px rgba(14, 165, 233, 0.45)',
                            }}
                            onClick={e => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }}>
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
                                <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
                            </svg>
                            View Projects
                        </a>

                        <a href="/Prince_Kohli_MERN_Developer.pdf" download="Prince_Kohli_Resume.pdf" className="btn-outline"
                            style={{ borderColor: 'rgba(0, 240, 255, 0.45)', color: '#00F0FF', background: 'rgba(0, 240, 255, 0.05)' }}>
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>
                            </svg>
                            Download CV
                        </a>

                        <a href="#contact" className="btn-outline"
                            style={{ borderColor: 'rgba(99, 102, 241, 0.45)', color: 'var(--neon-purple)', background: 'rgba(99, 102, 241, 0.05)' }}
                            onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
                            Hire Me
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7"/>
                            </svg>
                        </a>
                    </div>

                    {/* Social Links Row */}
                    <div style={{
                        display: 'flex', alignItems: 'center', gap: 16,
                        marginTop: 32,
                        opacity: mounted ? 1 : 0,
                        transition: 'opacity 0.5s ease 0.85s',
                    }}>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)' }}>CONNECT</span>
                        <div style={{ flex: 1, height: 1, background: 'rgba(14, 165, 233, 0.2)' }} />
                        {[
                            { href: 'https://www.linkedin.com/in/prince-kohli-373239266/', label: 'LinkedIn', icon: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z' },
                            { href: 'https://github.com/Prince-kohli', label: 'GitHub', icon: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22' },
                            { href: 'mailto:princekohli295@gmail.com', label: 'Email', icon: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z' },
                        ].map(({ href, label, icon }) => (
                            <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                                title={label}
                                style={{
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    width: 36, height: 36, borderRadius: 10,
                                    background: 'rgba(14, 165, 233, 0.07)',
                                    border: '1px solid rgba(14, 165, 233, 0.2)',
                                    color: 'var(--text-secondary)',
                                    transition: 'all 0.2s ease',
                                    textDecoration: 'none',
                                }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.background = 'rgba(14, 165, 233, 0.18)';
                                    e.currentTarget.style.borderColor = 'var(--neon-blue)';
                                    e.currentTarget.style.color = 'var(--neon-sky)';
                                    e.currentTarget.style.boxShadow = '0 0 16px rgba(14, 165, 233, 0.35)';
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.background = 'rgba(14, 165, 233, 0.07)';
                                    e.currentTarget.style.borderColor = 'rgba(14, 165, 233, 0.2)';
                                    e.currentTarget.style.color = 'var(--text-secondary)';
                                    e.currentTarget.style.boxShadow = 'none';
                                }}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                    <path d={icon}/>
                                    {label === 'Email' && <polyline points="2 7 12 13 22 7" />}
                                </svg>
                            </a>
                        ))}
                    </div>
                </div>

                {/* ── RIGHT COLUMN: 3D Quantum Cyber Core (Exact 2nd image matching) ── */}
                <div className="hero-sphere-wrap" style={{
                    flex: '0 0 490px',
                    height: 490,
                    position: 'relative',
                    opacity: mounted ? 1 : 0,
                    transform: mounted ? 'translateX(0)' : 'translateX(30px)',
                    transition: 'opacity 1s ease 0.4s, transform 1s ease 0.4s',
                }}>
                    <HeroSphere />
                    {/* Glowing Tech Label */}
                    <div style={{
                        position: 'absolute', bottom: 18, left: '50%',
                        transform: 'translateX(-50%)',
                        fontFamily: 'var(--font-mono)', fontSize: '0.66rem',
                        color: 'rgba(0, 240, 255, 0.75)',
                        letterSpacing: '0.2em', textTransform: 'uppercase',
                        whiteSpace: 'nowrap',
                        background: 'rgba(0, 240, 255, 0.08)',
                        padding: '5px 16px',
                        borderRadius: 20,
                        border: '1px solid rgba(0, 240, 255, 0.3)',
                        backdropFilter: 'blur(8px)',
                        boxShadow: '0 0 15px rgba(0, 240, 255, 0.15)',
                    }}>
                        ◈ QUANTUM 3D CORE • INTERACTIVE MOTION
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div style={{
                position: 'absolute', bottom: 28, left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                opacity: mounted ? 0.6 : 0,
                transition: 'opacity 0.6s ease 1.2s',
                zIndex: 1,
            }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-muted)', letterSpacing: '0.15em' }}>
                    SCROLL
                </span>
                <div style={{
                    width: 18, height: 30,
                    border: '1.5px solid rgba(14, 165, 233, 0.35)',
                    borderRadius: 9, display: 'flex', justifyContent: 'center', paddingTop: 5,
                }}>
                    <div style={{
                        width: 3, height: 7, borderRadius: 2,
                        background: 'var(--neon-blue)',
                        animation: 'floatSlow 1.8s ease-in-out infinite',
                    }} />
                </div>
            </div>
        </section>
    );
}