'use client';
import { useState } from 'react';
import ScrollReveal from './ScrollReveal';
import TiltCard from './TiltCard';
import emailjs from '@emailjs/browser';

const socials = [
    {
        label: 'Email',
        value: 'princekohli295@gmail.com',
        href: 'mailto:princekohli295@gmail.com',
        color: '#0EA5E9',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="4" width="20" height="16" rx="2"/>
                <path d="M2 7l10 7 10-7"/>
            </svg>
        ),
    },
    {
        label: 'LinkedIn',
        value: 'linkedin.com/in/prince-kohli',
        href: 'https://www.linkedin.com/in/prince-kohli-373239266/',
        color: '#38BDF8',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
                <circle cx="4" cy="4" r="2"/>
            </svg>
        ),
    },
    {
        label: 'GitHub',
        value: 'github.com/Prince-kohli',
        href: 'https://github.com/Prince-kohli',
        color: '#8B5CF6',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12c0 5.303 3.438 9.8 8.207 11.385.6.11.793-.26.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.51 11.51 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
            </svg>
        ),
    },
    {
        label: 'Phone',
        value: '+91 8580855629',
        href: 'tel:+918580855629',
        color: '#06B6D4',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
            </svg>
        ),
    },
];

function inputStyle(focused) {
    return {
        width: '100%',
        padding: '13px 16px',
        background: 'rgba(8, 20, 48, 0.7)',
        border: `1px solid ${focused ? 'rgba(14,165,233,0.6)' : 'rgba(14,165,233,0.18)'}`,
        borderRadius: 10,
        color: 'var(--text-primary)',
        fontFamily: 'var(--font-sans)',
        fontSize: '0.9rem',
        outline: 'none',
        transition: 'border-color 0.2s, box-shadow 0.2s',
        boxShadow: focused ? '0 0 18px rgba(14,165,233,0.18)' : 'none',
        resize: 'none',
    };
}

function hR(hex) {
    const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return r ? `${parseInt(r[1], 16)},${parseInt(r[2], 16)},${parseInt(r[3], 16)}` : '14,165,233';
}

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [focus, setFocus] = useState({});
    const [sent, setSent] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await emailjs.send(
                'service_09gc3pu',
                'template_dtamfub',
                {
                    name: form.name,
                    email: form.email,
                    message: form.message,
                    title: 'New Portfolio Query',
                },
                'vPeHtNimRpbHVWgOz'
            );
            console.log('SUCCESS!', response.status);
            setSent(true);
            setForm({ name: '', email: '', message: '' });
            setTimeout(() => setSent(false), 5000);
        } catch (err) {
            console.error('FAILED...', err);
            setError(err?.text || 'Failed to send. Please try again or email directly.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <section id="contact" style={{ position: 'relative', background: 'var(--bg-primary)', overflow: 'hidden' }}>
            {/* Top divider */}
            <div style={{
                position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
                width: '60%', height: 1,
                background: 'linear-gradient(90deg, transparent, rgba(14,165,233,0.45), transparent)',
            }} />

            {/* Ambient glows */}
            <div style={{
                position: 'absolute', bottom: '-100px', left: '5%',
                width: 450, height: 450, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(14,165,233,0.09), transparent)',
                filter: 'blur(70px)', pointerEvents: 'none',
            }} />
            <div style={{
                position: 'absolute', top: '5%', right: '-50px',
                width: 350, height: 350, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(139,92,246,0.08), transparent)',
                filter: 'blur(70px)', pointerEvents: 'none',
            }} />

            <div className="section-container">
                <ScrollReveal style={{ textAlign: 'center', marginBottom: 64 }}>
                    <p className="section-label">Contact</p>
                    <h2 className="section-heading">
                        Let&apos;s Build Something <span className="gradient-text">Remarkable</span>
                    </h2>
                    <p style={{
                        fontSize: 'clamp(0.95rem, 1.8vw, 1.1rem)',
                        color: 'var(--text-secondary)', maxWidth: 580,
                        margin: '0 auto', lineHeight: 1.75,
                    }}>
                        Open to full-time roles, freelance projects, and collaborations.
                        I typically respond within 24 hours.
                    </p>
                </ScrollReveal>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 40 }}>

                    {/* ── Contact Form ── */}
                    <ScrollReveal direction="left">
                        <TiltCard intensity={4} scale={1.01} style={{ height: '100%' }}>
                            <div className="glass-card" style={{ padding: '36px 32px', height: '100%' }}>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6, fontFamily: 'var(--font-display)' }}>
                                    Send a Message
                                </h3>
                                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 28 }}>
                                    Fill out the form and I&apos;ll get back to you soon.
                                </p>

                                {error && (
                                    <div style={{
                                        padding: '12px 16px', marginBottom: 20,
                                        background: 'rgba(239,68,68,0.08)',
                                        border: '1px solid rgba(239,68,68,0.3)',
                                        borderRadius: 10, fontSize: '0.85rem',
                                        color: '#EF4444', textAlign: 'center',
                                    }}>
                                        ⚠️ {error}
                                    </div>
                                )}

                                {sent && (
                                    <div style={{
                                        padding: '12px 16px', marginBottom: 20,
                                        background: 'rgba(14,165,233,0.08)',
                                        border: '1px solid rgba(14,165,233,0.3)',
                                        borderRadius: 10, fontSize: '0.85rem',
                                        color: 'var(--neon-sky)', textAlign: 'center',
                                    }}>
                                        ✓ Message sent! I&apos;ll get back to you soon.
                                    </div>
                                )}

                                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                                    {[
                                        { key: 'name', label: 'Your Name', type: 'text', placeholder: 'John Doe' },
                                        { key: 'email', label: 'Email Address', type: 'email', placeholder: 'john@company.com' },
                                    ].map(({ key, label, type, placeholder }) => (
                                        <div key={key}>
                                            <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 6, fontWeight: 500 }}>
                                                {label}
                                            </label>
                                            <input
                                                type={type} required placeholder={placeholder}
                                                value={form[key]}
                                                onChange={e => setForm({ ...form, [key]: e.target.value })}
                                                onFocus={() => setFocus({ ...focus, [key]: true })}
                                                onBlur={() => setFocus({ ...focus, [key]: false })}
                                                style={inputStyle(focus[key])}
                                            />
                                        </div>
                                    ))}

                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 6, fontWeight: 500 }}>
                                            Message
                                        </label>
                                        <textarea
                                            required rows={5}
                                            placeholder="Tell me about your project or opportunity..."
                                            value={form.message}
                                            onChange={e => setForm({ ...form, message: e.target.value })}
                                            onFocus={() => setFocus({ ...focus, message: true })}
                                            onBlur={() => setFocus({ ...focus, message: false })}
                                            style={inputStyle(focus.message)}
                                        />
                                    </div>

                                    <button type="submit" className="btn-gradient"
                                        style={{ width: '100%', justifyContent: 'center', padding: '14px' }}
                                        disabled={loading}>
                                        {loading ? (
                                            <>
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                                                    style={{ animation: 'spin 1s linear infinite' }}>
                                                    <path d="M21 12a9 9 0 11-6.219-8.56"/>
                                                </svg>
                                                Sending...
                                            </>
                                        ) : (
                                            <>
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                                                </svg>
                                                Send Message
                                            </>
                                        )}
                                    </button>
                                </form>
                            </div>
                        </TiltCard>
                    </ScrollReveal>

                    {/* ── Social + Availability ── */}
                    <ScrollReveal direction="right">
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            {socials.map(({ label, value, href, icon, color }) => (
                                <TiltCard key={label} intensity={8} scale={1.03}>
                                    <a href={href} target="_blank" rel="noopener noreferrer"
                                        style={{
                                            display: 'flex', alignItems: 'center', gap: 16,
                                            padding: '20px 22px',
                                            background: 'var(--bg-card)',
                                            backdropFilter: 'blur(16px)',
                                            border: '1px solid var(--border-glass)',
                                            borderRadius: 14, textDecoration: 'none',
                                            transition: 'border-color 0.25s ease, box-shadow 0.25s ease, transform 0.15s ease',
                                        }}
                                        onMouseEnter={e => {
                                            e.currentTarget.style.borderColor = `rgba(${hR(color)}, 0.5)`;
                                            e.currentTarget.style.boxShadow = `0 0 28px rgba(${hR(color)}, 0.18)`;
                                        }}
                                        onMouseLeave={e => {
                                            e.currentTarget.style.borderColor = 'var(--border-glass)';
                                            e.currentTarget.style.boxShadow = 'none';
                                        }}>
                                        <div style={{
                                            width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                                            background: `rgba(${hR(color)}, 0.1)`,
                                            border: `1px solid rgba(${hR(color)}, 0.25)`,
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            color,
                                        }}>{icon}</div>
                                        <div style={{ flex: 1, minWidth: 0 }}>
                                            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 500, marginBottom: 2 }}>{label}</div>
                                            <div style={{ fontSize: '0.88rem', color: 'var(--text-primary)', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{value}</div>
                                        </div>
                                        <svg style={{ color: 'var(--text-muted)', flexShrink: 0 }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M5 12h14M12 5l7 7-7 7"/>
                                        </svg>
                                    </a>
                                </TiltCard>
                            ))}

                            {/* Availability card */}
                            <TiltCard intensity={6} scale={1.02}>
                                <div style={{
                                    padding: '22px',
                                    background: 'rgba(14,165,233,0.05)',
                                    border: '1px solid rgba(14,165,233,0.2)',
                                    borderRadius: 14,
                                    animation: 'neonBorder 3s ease-in-out infinite',
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                                        <span style={{
                                            display: 'inline-block', width: 10, height: 10, borderRadius: '50%',
                                            background: '#22C55E', boxShadow: '0 0 10px #22C55E',
                                            animation: 'pulseGlow 2s ease-in-out infinite',
                                        }} />
                                        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#22C55E' }}>Available for hire</span>
                                    </div>
                                    <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>
                                        Open to full-time, contract & freelance opportunities.
                                        Based in Mohali, India — open to remote worldwide.
                                    </p>
                                </div>
                            </TiltCard>

                            {/* Download Resume quick link */}
                            <a href="/Prince_Kohli_MERN_Developer.pdf" download="Prince_Kohli_Resume.pdf"
                                style={{
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                                    padding: '16px',
                                    background: 'rgba(14,165,233,0.06)',
                                    border: '1px solid rgba(14,165,233,0.22)',
                                    borderRadius: 14,
                                    color: 'var(--neon-sky)',
                                    fontWeight: 600, fontSize: '0.9rem',
                                    textDecoration: 'none',
                                    transition: 'all 0.25s ease',
                                }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.background = 'rgba(14,165,233,0.14)';
                                    e.currentTarget.style.boxShadow = '0 0 24px rgba(14,165,233,0.25)';
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.background = 'rgba(14,165,233,0.06)';
                                    e.currentTarget.style.boxShadow = 'none';
                                }}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>
                                </svg>
                                Download Resume (PDF)
                            </a>
                        </div>
                    </ScrollReveal>
                </div>

                {/* Footer */}
                <ScrollReveal>
                    <div style={{
                        textAlign: 'center', marginTop: 80, paddingTop: 32,
                        borderTop: '1px solid rgba(14,165,233,0.1)',
                    }}>
                        <p style={{
                            fontFamily: 'var(--font-mono)', fontSize: '0.78rem',
                            color: 'var(--text-muted)', lineHeight: 1.7,
                        }}>
                            Designed & Built by{' '}
                            <span style={{ color: 'var(--neon-blue)', fontWeight: 600 }}>Prince Kohli</span>
                            {' '}•{' '}{new Date().getFullYear()}
                            {' '}•{' '}
                            <span style={{ color: 'var(--neon-cyan)' }}>Full Stack MERN Developer</span>
                        </p>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}
