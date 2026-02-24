'use client';
import { useState } from 'react';
import ScrollReveal from './ScrollReveal';
import emailjs from '@emailjs/browser';

const socials = [
    {
        label: 'Email',
        value: 'princekohli295@gmail.com',
        href: 'mailto:princekohli295@gmail.com',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M2 7l10 7 10-7" />
            </svg>
        ),
        color: '#6366f1',
    },
    {
        label: 'LinkedIn',
        value: 'linkedin.com/in/prince-kohli',
        href: 'https://www.linkedin.com/in/prince-kohli-373239266/',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" />
            </svg>
        ),
        color: '#3b82f6',
    },
    {
        label: 'GitHub',
        value: 'github.com/Prince-kohli',
        href: 'https://github.com/Prince-kohli',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12c0 5.303 3.438 9.8 8.207 11.385.6.11.793-.26.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.51 11.51 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
            </svg>
        ),
        color: '#8b5cf6',
    },
];

function inputStyle(focused) {
    return {
        width: '100%',
        padding: '14px 16px',
        background: 'rgba(10,20,45,0.6)',
        border: `1px solid ${focused ? 'rgba(99,102,241,0.6)' : 'rgba(99,102,241,0.2)'}`,
        borderRadius: 10,
        color: 'var(--text-primary)',
        fontFamily: 'var(--font-sans)',
        fontSize: '0.9rem',
        outline: 'none',
        transition: 'border-color 0.2s, box-shadow 0.2s',
        boxShadow: focused ? '0 0 16px rgba(99,102,241,0.2)' : 'none',
        resize: 'none',
    };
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

        const templateParams = {
            name: form.name,     // Updated: matches {{name}} in your template
            email: form.email,   // Updated: matches {{email}} in your template
            message: form.message,
            title: "New Query"   // Added: for {{title}} in subject
        };

        try {
            const response = await emailjs.send(
                'service_09gc3pu',
                'template_dtamfub',  // ✅ Corrected template ID
                templateParams,
                'vPeHtNimRpbHVWgOz'
            );

            console.log('SUCCESS!', response.status, response.text);
            setSent(true);
            setForm({ name: '', email: '', message: '' });
            setTimeout(() => setSent(false), 4000);
        } catch (err) {
            console.error('FAILED...', err);
            setError(err.text || 'Failed to send message. Please try again.');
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
                background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.4), transparent)',
            }} />

            {/* Background orbs */}
            <div style={{
                position: 'absolute', bottom: '-100px', left: '10%',
                width: 400, height: 400, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(99,102,241,0.1), transparent)',
                filter: 'blur(60px)', pointerEvents: 'none',
            }} />
            <div style={{
                position: 'absolute', top: '10%', right: '-50px',
                width: 300, height: 300, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(6,182,212,0.08), transparent)',
                filter: 'blur(60px)', pointerEvents: 'none',
            }} />

            <div className="section-container">
                <ScrollReveal style={{ textAlign: 'center', marginBottom: 64 }}>
                    <p className="section-label">Contact</p>
                    <h2 className="section-heading">
                        Let&apos;s Build Something <span className="gradient-text">Remarkable</span>
                    </h2>
                    <p style={{
                        fontSize: 'clamp(1rem, 2vw, 1.15rem)',
                        color: 'var(--text-secondary)', maxWidth: 600,
                        margin: '0 auto', lineHeight: 1.7,
                    }}>
                        Let&apos;s build scalable and secure digital products.
                        <br />Open to full-time roles, freelance projects, and collaborations.
                    </p>
                </ScrollReveal>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 40 }}>
                    {/* Contact form */}
                    <ScrollReveal direction="left">
                        <div className="glass-card" style={{ padding: '36px 32px' }}>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6, fontFamily: 'var(--font-display)' }}>
                                Send a Message
                            </h3>
                            <p style={{ fontSize: '0.83rem', color: 'var(--text-muted)', marginBottom: 28 }}>
                                I typically respond within 24 hours.
                            </p>

                            {error && (
                                <div style={{
                                    padding: '12px 16px', marginBottom: 20,
                                    background: 'rgba(239,68,68,0.1)',
                                    border: '1px solid rgba(239,68,68,0.3)',
                                    borderRadius: 10, fontSize: '0.87rem',
                                    color: '#ef4444', textAlign: 'center',
                                }}>
                                    ⚠️ {error}
                                </div>
                            )}

                            {sent && (
                                <div style={{
                                    padding: '12px 16px', marginBottom: 20,
                                    background: 'rgba(6,182,212,0.1)',
                                    border: '1px solid rgba(6,182,212,0.3)',
                                    borderRadius: 10, fontSize: '0.87rem',
                                    color: 'var(--neon-cyan)', textAlign: 'center',
                                }}>
                                    ✓ Message sent! I&apos;ll get back to you soon.
                                </div>
                            )}

                            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 6, fontWeight: 500 }}>
                                        Your Name
                                    </label>
                                    <input
                                        type="text" required placeholder="John Doe"
                                        value={form.name}
                                        onChange={e => setForm({ ...form, name: e.target.value })}
                                        onFocus={() => setFocus({ ...focus, name: true })}
                                        onBlur={() => setFocus({ ...focus, name: false })}
                                        style={inputStyle(focus.name)}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 6, fontWeight: 500 }}>
                                        Email Address
                                    </label>
                                    <input
                                        type="email" required placeholder="john@company.com"
                                        value={form.email}
                                        onChange={e => setForm({ ...form, email: e.target.value })}
                                        onFocus={() => setFocus({ ...focus, email: true })}
                                        onBlur={() => setFocus({ ...focus, email: false })}
                                        style={inputStyle(focus.email)}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 6, fontWeight: 500 }}>
                                        Message
                                    </label>
                                    <textarea
                                        required rows={5} placeholder="Tell me about your project or opportunity..."
                                        value={form.message}
                                        onChange={e => setForm({ ...form, message: e.target.value })}
                                        onFocus={() => setFocus({ ...focus, message: true })}
                                        onBlur={() => setFocus({ ...focus, message: false })}
                                        style={inputStyle(focus.message)}
                                    />
                                </div>
                                <button type="submit" className="btn-gradient" style={{ width: '100%', justifyContent: 'center', padding: '14px' }} disabled={loading}>
                                    {loading ? (
                                        <>
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ animation: 'spin 1s linear infinite' }}>
                                                <path d="M21 12a9 9 0 11-6.219-8.56" />
                                            </svg>
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
                                            </svg>
                                            Send Message
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </ScrollReveal>

                    {/* Social links + info */}
                    <ScrollReveal direction="right">
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                            {socials.map(({ label, value, href, icon, color }) => (
                                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: 16,
                                        padding: '20px 22px',
                                        background: 'var(--bg-card)',
                                        backdropFilter: 'blur(12px)',
                                        border: '1px solid rgba(99,102,241,0.15)',
                                        borderRadius: 14, textDecoration: 'none',
                                        transition: 'all 0.25s ease',
                                    }}
                                    onMouseEnter={e => {
                                        e.currentTarget.style.borderColor = color;
                                        e.currentTarget.style.boxShadow = `0 0 24px rgba(${hR(color)},0.2)`;
                                        e.currentTarget.style.transform = 'translateX(6px)';
                                    }}
                                    onMouseLeave={e => {
                                        e.currentTarget.style.borderColor = 'rgba(99,102,241,0.15)';
                                        e.currentTarget.style.boxShadow = 'none';
                                        e.currentTarget.style.transform = 'translateX(0)';
                                    }}>
                                    <div style={{
                                        width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                                        background: `rgba(${hR(color)},0.1)`,
                                        border: `1px solid rgba(${hR(color)},0.25)`,
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        color,
                                    }}>{icon}</div>
                                    <div>
                                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 500, marginBottom: 2 }}>{label}</div>
                                        <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 600 }}>{value}</div>
                                    </div>
                                    <svg style={{ marginLeft: 'auto', color: 'var(--text-muted)' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </a>
                            ))}

                            {/* Availability card */}
                            <div style={{
                                padding: '20px 22px',
                                background: 'rgba(6,182,212,0.05)',
                                border: '1px solid rgba(6,182,212,0.2)',
                                borderRadius: 14,
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                                    <span style={{
                                        display: 'inline-block', width: 10, height: 10, borderRadius: '50%',
                                        background: 'var(--neon-cyan)', boxShadow: '0 0 8px var(--neon-cyan)',
                                        animation: 'pulseGlow 2s ease-in-out infinite',
                                    }} />
                                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--neon-cyan)' }}>Available for hire</span>
                                </div>
                                <p style={{ fontSize: '0.83rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                                    Open to full-time, contract, and freelance opportunities. Based in India, open to remote worldwide.
                                </p>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>

                {/* Footer */}
                <ScrollReveal>
                    <div style={{
                        textAlign: 'center', marginTop: 80, paddingTop: 32,
                        borderTop: '1px solid rgba(99,102,241,0.1)',
                    }}>
                        <p style={{
                            fontFamily: 'var(--font-mono)', fontSize: '0.8rem',
                            color: 'var(--text-muted)', lineHeight: 1.7,
                        }}>
                            Designed & Built by{' '}
                            <span style={{ color: 'var(--neon-indigo)', fontWeight: 600 }}>Prince kohli</span>
                            {' '}• {new Date().getFullYear()}
                            {' '}• <span style={{ color: 'var(--neon-cyan)' }}>Full Stack MERN Developer</span>
                        </p>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}

function hR(hex) {
    const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return r ? `${parseInt(r[1], 16)},${parseInt(r[2], 16)},${parseInt(r[3], 16)}` : '99,102,241';
}
