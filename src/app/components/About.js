'use client';
import ScrollReveal from './ScrollReveal';

const stats = [
    { value: '1.5+', label: 'Years Experience' },
    { value: '5+', label: 'Production Projects' },
    { value: '10+', label: 'API Integrations' },
    { value: '100%', label: 'Client Satisfaction' },
];

const highlights = [
    {
        icon: '⚡',
        title: 'SaaS Architecture',
        desc: 'Built multi-role SaaS platforms with Stripe subscriptions, tiered access & billing automation.',
    },
    {
        icon: '🔴',
        title: 'Real-Time Systems',
        desc: 'Developed Socket.io chat systems with typing indicators, read receipts & live activity tracking.',
    },
    {
        icon: '🔌',
        title: 'API Integrations',
        desc: 'Integrated Meta Ads, Google Ads, GMB, Shopify, Stripe, OpenAI & custom third-party APIs.',
    },
    {
        icon: '⚙️',
        title: 'Background Jobs',
        desc: 'Implemented BullMQ + Redis for post scheduling, PDF generation & queue-based processing.',
    },
];

export default function About() {
    return (
        <section id="about" style={{ position: 'relative', overflow: 'hidden', background: 'var(--bg-primary)' }}>
            <div style={{
                position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
                width: '60%', height: 1,
                background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.4), transparent)',
            }} />

            <div className="section-container">
                <ScrollReveal>
                    <p className="section-label">About Me</p>
                    <h2 className="section-heading">
                        Who I Am &amp; <span className="gradient-text">What I Build</span>
                    </h2>
                </ScrollReveal>

                <ScrollReveal delay={100}>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                        gap: 20, marginBottom: 56, marginTop: 40,
                    }}>
                        {stats.map(({ value, label }) => (
                            <div key={label} className="glass-card" style={{
                                padding: '24px 20px', textAlign: 'center',
                                transition: 'all 0.3s ease',
                            }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.transform = 'translateY(-4px)';
                                    e.currentTarget.style.boxShadow = 'var(--glow-card)';
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = 'none';
                                }}>
                                <div style={{
                                    fontSize: '2.2rem', fontWeight: 800,
                                    fontFamily: 'var(--font-display)',
                                    background: 'var(--gradient-hero)',
                                    backgroundSize: '200% 200%',
                                    WebkitBackgroundClip: 'text',
                                    backgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    animation: 'gradientShift 4s ease infinite',
                                    marginBottom: 4,
                                }}>{value}</div>
                                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 500 }}>{label}</div>
                            </div>
                        ))}
                    </div>
                </ScrollReveal>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 40 }}>
                    <ScrollReveal direction="left">
                        <div className="glass-card" style={{ padding: '36px 32px', height: '100%' }}>
                            <div style={{
                                width: 48, height: 48, borderRadius: 12,
                                background: 'var(--gradient-card)',
                                border: '1px solid rgba(99,102,241,0.3)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: '1.5rem', marginBottom: 20,
                            }}>👋</div>

                            <h3 style={{ fontSize: '1.3rem', color: 'var(--text-primary)', marginBottom: 16, fontFamily: 'var(--font-display)' }}>
                                Full Stack MERN Developer
                            </h3>

                            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 16, fontSize: '0.95rem' }}>
                                I&apos;m a passionate Full Stack Developer with <strong style={{ color: 'var(--text-primary)' }}>1.5+ years of production experience</strong> building
                                scalable SaaS platforms, real-time systems, and admin dashboards that solve real-world business problems.
                            </p>
                            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 16, fontSize: '0.95rem' }}>
                                Currently working at <strong style={{ color: 'var(--text-primary)' }}>SEO Quartz</strong>, I&apos;ve independently handled
                                frontend, backend, and deployment across multiple production projects — from Stripe subscription platforms to
                                real-time chat systems with <strong style={{ color: 'var(--text-primary)' }}>Socket.io, Redis & BullMQ</strong>.
                            </p>
                            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.95rem' }}>
                                My strength lies in taking ownership of complex features — from database schema design (MongoDB, PostgreSQL with Prisma)
                                to deploying scalable apps on AWS EC2, Vercel, and private servers.
                            </p>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 24 }}>
                                {['MERN Stack', 'Next.js', 'TypeScript', 'SaaS Builder', 'Socket.io', 'AWS'].map(tag => (
                                    <span key={tag} className="tech-badge">{tag}</span>
                                ))}
                            </div>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal direction="right">
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                            {highlights.map(({ icon, title, desc }, i) => (
                                <ScrollReveal key={title} delay={i * 80}>
                                    <div className="glass-card" style={{
                                        padding: '22px 18px', cursor: 'default',
                                        transition: 'all 0.3s ease',
                                    }}
                                        onMouseEnter={e => {
                                            e.currentTarget.style.transform = 'translateY(-4px)';
                                            e.currentTarget.style.borderColor = 'rgba(99,102,241,0.45)';
                                            e.currentTarget.style.boxShadow = 'var(--glow-card)';
                                        }}
                                        onMouseLeave={e => {
                                            e.currentTarget.style.transform = 'translateY(0)';
                                            e.currentTarget.style.borderColor = 'rgba(99,102,241,0.2)';
                                            e.currentTarget.style.boxShadow = 'none';
                                        }}>
                                        <div style={{ fontSize: '1.6rem', marginBottom: 10 }}>{icon}</div>
                                        <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>{title}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{desc}</div>
                                    </div>
                                </ScrollReveal>
                            ))}
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
}