'use client';
import ScrollReveal from './ScrollReveal';
import TiltCard from './TiltCard';

const stats = [
    { value: '2+',   label: 'Years Experience',    icon: '📅' },
    { value: '5+',   label: 'Production Projects',  icon: '🚀' },
    { value: '15+',  label: 'API Integrations',     icon: '🔌' },
    { value: '100%', label: 'Client Satisfaction',  icon: '⭐' },
];

const highlights = [
    {
        icon: '⚡',
        color: '#0EA5E9',
        title: 'SaaS Architecture',
        desc: 'Built multi-role SaaS platforms with Stripe subscriptions, tiered access & billing automation.',
    },
    {
        icon: '🔴',
        color: '#8B5CF6',
        title: 'Real-Time Systems',
        desc: 'Socket.io chat with typing indicators, read receipts, group DMs & live activity tracking.',
    },
    {
        icon: '🔌',
        color: '#06B6D4',
        title: 'API Integrations',
        desc: 'Meta Ads, Google Ads, GMB, Shopify, Stripe, OpenAI, Firebase & custom third-party APIs.',
    },
    {
        icon: '⚙️',
        color: '#EC4899',
        title: 'Background Jobs',
        desc: 'BullMQ + Redis for post scheduling, PDF generation via Puppeteer & queue-based processing.',
    },
];

export default function About() {
    return (
        <section id="about" style={{ position: 'relative', overflow: 'hidden', background: 'var(--bg-primary)' }}>
            {/* Top neon divider */}
            <div style={{
                position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
                width: '60%', height: 1,
                background: 'linear-gradient(90deg, transparent, rgba(14,165,233,0.45), transparent)',
            }} />

            {/* Ambient glow */}
            <div style={{
                position: 'absolute', top: '30%', right: '-10%',
                width: 400, height: 400, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(14,165,233,0.06), transparent)',
                filter: 'blur(60px)', pointerEvents: 'none',
            }} />

            <div className="section-container">
                <ScrollReveal style={{ textAlign: 'center', marginBottom: 60 }}>
                    <p className="section-label">About Me</p>
                    <h2 className="section-heading">
                        Who I Am &{' '}
                        <span className="gradient-text">What I Build</span>
                    </h2>
                </ScrollReveal>

                {/* Stats Grid */}
                <ScrollReveal delay={100}>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                        gap: 20,
                        marginBottom: 60,
                    }}>
                        {stats.map(({ value, label, icon }, i) => (
                            <TiltCard key={label} intensity={8} scale={1.04}>
                                <div className="glass-card" style={{
                                    padding: '28px 20px',
                                    textAlign: 'center',
                                    cursor: 'default',
                                    animation: `countUp 0.6s ease ${i * 100}ms both`,
                                }}>
                                    <div style={{ fontSize: '1.5rem', marginBottom: 8 }}>{icon}</div>
                                    <div className="stat-number" style={{ marginBottom: 4 }}>{value}</div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>{label}</div>
                                </div>
                            </TiltCard>
                        ))}
                    </div>
                </ScrollReveal>

                {/* Main content grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 40 }}>

                    {/* Left: Bio */}
                    <ScrollReveal direction="left">
                        <TiltCard intensity={5} scale={1.01} style={{ height: '100%' }}>
                            <div className="glass-card" style={{ padding: '36px 32px', height: '100%' }}>
                                {/* Avatar area */}
                                <div style={{
                                    display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24,
                                }}>
                                    <div style={{
                                        width: 56, height: 56, borderRadius: 16,
                                        background: 'linear-gradient(135deg, rgba(14,165,233,0.2), rgba(139,92,246,0.2))',
                                        border: '1px solid rgba(14,165,233,0.3)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontSize: '1.8rem',
                                    }}>👨‍💻</div>
                                    <div>
                                        <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
                                            Prince Kohli
                                        </div>
                                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--neon-cyan)', letterSpacing: '0.06em' }}>
                                            Full Stack MERN Developer
                                        </div>
                                    </div>
                                </div>

                                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 16, fontSize: '0.93rem' }}>
                                    I&apos;m a passionate Full Stack Developer with <strong style={{ color: 'var(--text-primary)' }}>2+ years of production experience</strong> building
                                    scalable SaaS platforms, real-time systems, and admin dashboards that solve real-world business problems.
                                </p>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 16, fontSize: '0.93rem' }}>
                                    Currently at <strong style={{ color: 'var(--neon-blue)' }}>SEO Quartz</strong>, I independently handle
                                    frontend, backend, and deployment across production projects — from Stripe SaaS platforms to
                                    real-time chat with <strong style={{ color: 'var(--text-primary)' }}>Socket.io, Redis & BullMQ</strong>.
                                </p>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.93rem' }}>
                                    Strong in database design (MongoDB, PostgreSQL/Prisma, MSSQL) and cloud deployment on
                                    <strong style={{ color: 'var(--text-primary)' }}> AWS EC2, S3, Vercel</strong>, and private servers.
                                </p>

                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 24 }}>
                                    {['MERN Stack', 'Next.js', 'TypeScript', 'SaaS', 'Socket.io', 'AWS'].map(tag => (
                                        <span key={tag} className="tech-badge">{tag}</span>
                                    ))}
                                </div>

                                {/* Contact row */}
                                <div style={{
                                    marginTop: 24, paddingTop: 20,
                                    borderTop: '1px solid rgba(14,165,233,0.12)',
                                    display: 'flex', flexWrap: 'wrap', gap: 16,
                                }}>
                                    {[
                                        { icon: '📍', text: 'Mohali, India' },
                                        { icon: '📞', text: '8580855629' },
                                        { icon: '✉️', text: 'princekohli295@gmail.com' },
                                    ].map(({ icon, text }) => (
                                        <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                            <span style={{ fontSize: '0.85rem' }}>{icon}</span>
                                            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>{text}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </TiltCard>
                    </ScrollReveal>

                    {/* Right: Highlights grid */}
                    <ScrollReveal direction="right">
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                            {highlights.map(({ icon, color, title, desc }, i) => (
                                <ScrollReveal key={title} delay={i * 80}>
                                    <TiltCard intensity={12} scale={1.03}>
                                        <div className="glass-card" style={{
                                            padding: '24px 18px',
                                            cursor: 'default',
                                            transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
                                        }}
                                            onMouseEnter={e => {
                                                e.currentTarget.style.borderColor = `${color}55`;
                                                e.currentTarget.style.boxShadow = `0 0 24px ${color}22`;
                                            }}
                                            onMouseLeave={e => {
                                                e.currentTarget.style.borderColor = 'var(--border-glass)';
                                                e.currentTarget.style.boxShadow = 'none';
                                            }}>
                                            <div style={{
                                                width: 40, height: 40, borderRadius: 10,
                                                background: `${color}18`,
                                                border: `1px solid ${color}35`,
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                fontSize: '1.3rem', marginBottom: 12,
                                            }}>{icon}</div>
                                            <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>{title}</div>
                                            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{desc}</div>
                                        </div>
                                    </TiltCard>
                                </ScrollReveal>
                            ))}
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
}