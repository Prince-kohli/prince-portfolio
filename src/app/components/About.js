'use client';
import ScrollReveal from './ScrollReveal';

const stats = [
    { value: '1+', label: 'Year Experience' },
    { value: '3+', label: 'SaaS Products Built' },
    { value: '10+', label: 'Projects Delivered' },
    { value: '100%', label: 'Production Ready' },
];

const highlights = [
    {
        icon: '⚡',
        title: 'SaaS Architecture',
        desc: 'Designed and deployed multi-tenant SaaS platforms with subscription logic, billing, and real-time features.',
    },
    {
        icon: '🔐',
        title: 'Secure API Design',
        desc: 'Built production-grade REST APIs with JWT auth, role-based access control, rate limiting, and input validation.',
    },
    {
        icon: '🚀',
        title: 'Cloud Deployment',
        desc: 'Deployed full-stack applications on AWS EC2, Vercel, and Render with CI/CD pipelines and environment management.',
    },
    {
        icon: '🧠',
        title: 'Full Stack Ownership',
        desc: 'Took end-to-end ownership of features — from database schema design to deploying pixel-perfect UIs.',
    },
];

export default function About() {
    return (
        <section id="about" style={{ position: 'relative', overflow: 'hidden', background: 'var(--bg-primary)' }}>
            {/* Subtle section divider glow */}
            <div style={{
                position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
                width: '60%', height: 1,
                background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.4), transparent)',
            }} />

            <div className="section-container">
                {/* Label */}
                <ScrollReveal>
                    <p className="section-label">About Me</p>
                    <h2 className="section-heading">
                        Who I Am &amp; <span className="gradient-text">What I Build</span>
                    </h2>
                </ScrollReveal>

                {/* Stats Row */}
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

                {/* Main content: bio + highlights */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 40 }}>
                    {/* Bio */}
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
                                I&apos;m a passionate Full Stack Developer with <strong style={{ color: 'var(--text-primary)' }}>1+ year of hands-on experience</strong> building
                                production-level SaaS applications and web systems that solve real-world problems.
                            </p>
                            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 16, fontSize: '0.95rem' }}>
                                My focus is on building <strong style={{ color: 'var(--text-primary)' }}>secure, scalable, and maintainable</strong> systems
                                — from architecting robust REST APIs with role-based access control to deploying full-stack apps
                                on cloud infrastructure.
                            </p>
                            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.95rem' }}>
                                I thrive in fast-paced environments where I can take full ownership of features and
                                ship products that matter.
                            </p>

                            {/* Tags */}
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 24 }}>
                                {['MERN Stack', 'SaaS Builder', 'API Design', 'AWS', 'TypeScript'].map(tag => (
                                    <span key={tag} className="tech-badge">{tag}</span>
                                ))}
                            </div>
                        </div>
                    </ScrollReveal>

                    {/* Highlight cards */}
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
