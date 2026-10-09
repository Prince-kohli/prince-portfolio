'use client';
import { useState, useEffect } from 'react';

const navLinks = [
    { label: 'About',      href: '#about' },
    { label: 'Stack',      href: '#stack' },
    { label: 'Projects',   href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact',    href: '#contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');

    /* Scroll effect */
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    /* Active section via IntersectionObserver */
    useEffect(() => {
        const ids = navLinks.map(l => l.href.slice(1));
        const observers = ids.map(id => {
            const el = document.getElementById(id);
            if (!el) return null;
            const obs = new IntersectionObserver(
                ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
                { rootMargin: '-40% 0px -55% 0px' }
            );
            obs.observe(el);
            return obs;
        });
        return () => observers.forEach(o => o?.disconnect());
    }, []);

    const handleNav = (href) => {
        setMenuOpen(false);
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <nav style={{
            position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
            padding: '0 24px',
            transition: 'all 0.3s ease',
            background: scrolled
                ? 'rgba(0, 8, 20, 0.88)'
                : 'transparent',
            backdropFilter: scrolled ? 'blur(24px)' : 'none',
            WebkitBackdropFilter: scrolled ? 'blur(24px)' : 'none',
            borderBottom: scrolled ? '1px solid rgba(14,165,233,0.12)' : '1px solid transparent',
            boxShadow: scrolled ? '0 0 40px rgba(14,165,233,0.04)' : 'none',
        }}>
            <div style={{
                maxWidth: 1200, margin: '0 auto',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                height: 72,
            }}>
                {/* Logo */}
                <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                    <div style={{ width: '46px', height: '46px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <img src="/pk-logo-animated.svg" alt="PK Logo"
                            style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                    </div>
                </button>

                {/* Desktop nav */}
                <ul style={{ display: 'flex', gap: 4, listStyle: 'none', alignItems: 'center' }}
                    className="desktop-nav">
                    {navLinks.map(({ label, href }) => {
                        const id = href.slice(1);
                        const isActive = activeSection === id;
                        return (
                            <li key={href}>
                                <button onClick={() => handleNav(href)} style={{
                                    background: 'none', border: 'none', cursor: 'pointer',
                                    padding: '8px 16px',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: '0.88rem', fontWeight: 500,
                                    color: isActive ? 'var(--neon-sky)' : 'var(--text-secondary)',
                                    borderRadius: 8,
                                    transition: 'all 0.2s ease',
                                    position: 'relative',
                                    letterSpacing: '0.01em',
                                }}
                                    onMouseEnter={e => { if (!isActive) e.currentTarget.style.color = 'var(--text-primary)'; }}
                                    onMouseLeave={e => { if (!isActive) e.currentTarget.style.color = 'var(--text-secondary)'; }}>
                                    {label}
                                    {isActive && (
                                        <span style={{
                                            position: 'absolute', bottom: 2, left: '50%',
                                            transform: 'translateX(-50%)',
                                            width: 20, height: 2,
                                            background: 'var(--neon-blue)',
                                            borderRadius: 2,
                                            boxShadow: '0 0 10px var(--neon-blue)',
                                        }} />
                                    )}
                                </button>
                            </li>
                        );
                    })}
                    <li>
                        <button onClick={() => handleNav('#contact')}
                            className="btn-gradient"
                            style={{ padding: '8px 22px', fontSize: '0.86rem' }}>
                            Hire Me
                        </button>
                    </li>
                </ul>

                {/* Hamburger */}
                <button onClick={() => setMenuOpen(!menuOpen)}
                    className="hamburger"
                    style={{
                        display: 'none', background: 'none', border: 'none', cursor: 'pointer',
                        padding: 8, flexDirection: 'column', gap: 5,
                    }}>
                    {[0, 1, 2].map(i => (
                        <span key={i} style={{
                            display: 'block', width: 24, height: 2,
                            background: menuOpen && i === 1 ? 'transparent' : 'var(--text-primary)',
                            borderRadius: 2,
                            transition: 'all 0.3s ease',
                            transform: menuOpen
                                ? i === 0 ? 'translateY(7px) rotate(45deg)'
                                    : i === 2 ? 'translateY(-7px) rotate(-45deg)'
                                        : 'scaleX(0)'
                                : 'scaleX(1)',
                        }} />
                    ))}
                </button>
            </div>

            {/* Mobile menu */}
            <div style={{
                overflow: 'hidden',
                transition: 'max-height 0.4s ease, opacity 0.3s ease',
                maxHeight: menuOpen ? '320px' : '0px',
                opacity: menuOpen ? 1 : 0,
                background: 'rgba(0, 8, 20, 0.97)',
                backdropFilter: 'blur(24px)',
                borderTop: menuOpen ? '1px solid rgba(14,165,233,0.12)' : 'none',
            }}>
                <ul style={{ listStyle: 'none', padding: '16px 0' }}>
                    {navLinks.map(({ label, href }) => (
                        <li key={href}>
                            <button onClick={() => handleNav(href)} style={{
                                display: 'block', width: '100%', textAlign: 'left',
                                background: 'none', border: 'none', cursor: 'pointer',
                                padding: '13px 24px',
                                color: 'var(--text-secondary)',
                                fontFamily: 'var(--font-sans)', fontSize: '1rem',
                                transition: 'color 0.2s ease',
                            }}
                                onMouseEnter={e => { e.currentTarget.style.color = 'var(--neon-sky)'; }}
                                onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-secondary)'; }}>
                                {label}
                            </button>
                        </li>
                    ))}
                    <li style={{ padding: '8px 24px' }}>
                        <button onClick={() => handleNav('#contact')} className="btn-gradient"
                            style={{ width: '100%', justifyContent: 'center', padding: '11px' }}>
                            Hire Me
                        </button>
                    </li>
                </ul>
            </div>
        </nav>
    );
}
