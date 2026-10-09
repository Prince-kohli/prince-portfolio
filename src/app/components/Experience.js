'use client';
import ScrollReveal from './ScrollReveal';
import TiltCard from './TiltCard';

const experiences = [
    {
        role: 'Full Stack Developer',
        company: 'SEO Quartz',
        location: 'Mohali, Phase 8A',
        period: 'March 2026 – Present',
        duration: 'Present',
        type: 'Full-Time',
        color: '#0EA5E9',
        description:
            'Building production-grade SaaS platforms with real-time systems, third-party API integrations, and scalable backend architecture. Handling end-to-end feature ownership across multiple MERN-stack projects.',
        achievements: [
            'Worked on multiple MERN-stack projects — contributing to both frontend and backend modules.',
            'Developed SaaS applications with role-based access, subscription systems & third-party API integrations.',
            'Built real-time systems using Socket.io — chat, notifications & live activity tracking.',
            'Integrated Meta Ads, Google Ads, GMB, Facebook, Instagram, Shopify & Stripe APIs.',
            'Implemented post scheduling using BullMQ + Redis for background job processing.',
        ],
    },
    {
        role: 'MERN Developer',
        company: 'Univisionz',
        location: 'Mohali, Sector 74',
        period: 'June 2024 – March 2026',
        duration: '1.8 Years',
        type: 'Full-Time',
        color: '#8B5CF6',
        description:
            'Contributed to multiple MERN-stack projects (Internship → Full-time) — building SaaS applications with subscription systems, role-based admin panels, real estate platforms, and academic portals with cloud deployment.',
        achievements: [
            'Worked on multiple MERN-stack projects contributing to both frontend and backend.',
            'Developed SaaS-based applications with subscription systems & payment integration.',
            'Built role-based admin panels (Author/Admin) with protected routes & permissions.',
            'Hands-on with Zustand for global state management across large-scale applications.',
            'Deployed apps on AWS EC2 with S3 file storage & private server infrastructure.',
            'Delivered 3+ production projects including real estate & journal management systems.',
        ],
    },
];

const education = [
    {
        degree: 'BBA — Bachelor of Business Administration',
        institution: 'SCVB Degree College, Palampur',
        year: 'Graduated',
        icon: '🎓',
        color: '#0EA5E9',
    },
    {
        degree: '+2 (Senior Secondary)',
        institution: 'Govt Secondary School, Makol',
        year: 'March 2019 – March 2020',
        icon: '📚',
        color: '#06B6D4',
    },
];

const skills_summary = [
    { label: 'SaaS Development',              pct: 92, color: '#0EA5E9' },
    { label: 'React / Next.js',               pct: 90, color: '#38BDF8' },
    { label: 'REST API & TypeScript',          pct: 90, color: '#06B6D4' },
    { label: 'Real-Time (Socket.io + Redis)',  pct: 88, color: '#8B5CF6' },
    { label: 'MongoDB / PostgreSQL',           pct: 87, color: '#EC4899' },
    { label: 'AWS & Cloud Deployment',         pct: 82, color: '#F59E0B' },
];

function hexToRgb(hex) {
    const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return r ? `${parseInt(r[1], 16)}, ${parseInt(r[2], 16)}, ${parseInt(r[3], 16)}` : '14, 165, 233';
}

function SkillBar({ label, pct, color, delay }) {
    return (
        <ScrollReveal delay={delay}>
            <div style={{ marginBottom: 18 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 7 }}>
                    <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{label}</span>
                    <span style={{ fontSize: '0.78rem', color, fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{pct}%</span>
                </div>
                <div style={{ height: 5, background: 'rgba(14,165,233,0.08)', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{
                        height: '100%', borderRadius: 3,
                        background: `linear-gradient(90deg, ${color}, ${color}88)`,
                        width: `${pct}%`,
                        boxShadow: `0 0 10px ${color}55`,
                        animation: `revealLeft 1.1s ease ${delay}ms both`,
                    }} />
                </div>
            </div>
        </ScrollReveal>
    );
}

export default function Experience() {
    return (
        <section id="experience" style={{ position: 'relative', background: 'var(--bg-secondary)', overflow: 'hidden' }}>
            {/* Top divider */}
            <div style={{
                position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
                width: '60%', height: 1,
                background: 'linear-gradient(90deg, transparent, rgba(14,165,233,0.45), transparent)',
            }} />

            {/* Ambient */}
            <div style={{
                position: 'absolute', top: '40%', right: '-8%',
                width: 350, height: 350, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(139,92,246,0.07), transparent)',
                filter: 'blur(60px)', pointerEvents: 'none',
            }} />

            <div className="section-container">
                <ScrollReveal style={{ textAlign: 'center', marginBottom: 64 }}>
                    <p className="section-label">Experience</p>
                    <h2 className="section-heading">
                        My <span className="gradient-text">Journey</span>
                    </h2>
                </ScrollReveal>

                {/* ── Two column: timeline + skills ── */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 48 }}>

                    {/* ── LEFT: Work Timeline ── */}
                    <div>
                        <ScrollReveal>
                            <div style={{
                                fontFamily: 'var(--font-mono)', fontSize: '0.72rem',
                                color: 'var(--neon-cyan)', letterSpacing: '0.15em',
                                marginBottom: 28, textTransform: 'uppercase',
                            }}>
                                ◈ Work Experience
                            </div>
                        </ScrollReveal>

                        <div style={{ position: 'relative', paddingLeft: 30 }}>
                            {/* Vertical line */}
                            <div style={{
                                position: 'absolute', left: 9, top: 0, bottom: 0, width: 2,
                                background: 'linear-gradient(to bottom, var(--neon-blue), var(--neon-purple), transparent)',
                                opacity: 0.4,
                            }} />

                            {experiences.map((exp, i) => {
                                const rgb = hexToRgb(exp.color);
                                return (
                                    <ScrollReveal key={exp.company} direction="left" delay={i * 160}>
                                        <div style={{ position: 'relative', marginBottom: 44, paddingLeft: 24 }}>
                                            {/* Dot */}
                                            <div style={{
                                                position: 'absolute', left: -21, top: 10,
                                                width: 18, height: 18, borderRadius: '50%',
                                                background: exp.color,
                                                border: '2px solid var(--bg-secondary)',
                                                boxShadow: `0 0 16px ${exp.color}80`,
                                                animation: 'dotPulse 2.2s ease-in-out infinite',
                                            }} />

                                            {/* Card */}
                                            <TiltCard intensity={5} scale={1.01}>
                                                <div className="glass-card" style={{ padding: '24px 22px', transition: 'border-color 0.3s ease, box-shadow 0.3s ease' }}
                                                    onMouseEnter={e => {
                                                        e.currentTarget.style.borderColor = `rgba(${rgb}, 0.4)`;
                                                        e.currentTarget.style.boxShadow = `0 0 28px rgba(${rgb}, 0.16)`;
                                                    }}
                                                    onMouseLeave={e => {
                                                        e.currentTarget.style.borderColor = 'var(--border-glass)';
                                                        e.currentTarget.style.boxShadow = 'none';
                                                    }}>

                                                    {/* Period + type badge */}
                                                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
                                                        <div style={{
                                                            display: 'inline-flex', alignItems: 'center', gap: 6,
                                                            background: `rgba(${rgb}, 0.1)`,
                                                            border: `1px solid rgba(${rgb}, 0.3)`,
                                                            borderRadius: 50, padding: '3px 12px',
                                                        }}>
                                                            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: exp.color }}>
                                                                {exp.period}
                                                            </span>
                                                            <span style={{
                                                                padding: '1px 8px',
                                                                background: `rgba(${rgb}, 0.2)`,
                                                                borderRadius: 10, fontSize: '0.66rem',
                                                                color: exp.color, fontWeight: 700,
                                                            }}>{exp.duration}</span>
                                                        </div>
                                                        <div style={{
                                                            display: 'inline-flex', alignItems: 'center',
                                                            background: 'rgba(14,165,233,0.06)',
                                                            border: '1px solid rgba(14,165,233,0.15)',
                                                            borderRadius: 50, padding: '3px 10px',
                                                        }}>
                                                            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: 'var(--text-muted)' }}>
                                                                {exp.type}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: 2, fontFamily: 'var(--font-display)' }}>
                                                        {exp.role}
                                                    </h3>
                                                    <p style={{ fontSize: '0.8rem', color: 'var(--neon-cyan)', marginBottom: 2, fontWeight: 500 }}>
                                                        {exp.company}
                                                    </p>
                                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 12 }}>
                                                        📍 {exp.location}
                                                    </p>
                                                    <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.68, marginBottom: 14 }}>
                                                        {exp.description}
                                                    </p>

                                                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
                                                        {exp.achievements.map(a => (
                                                            <li key={a} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                                                                <span style={{ color: exp.color, flexShrink: 0, marginTop: 2, fontSize: '0.7rem' }}>▸</span>
                                                                {a}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </TiltCard>
                                        </div>
                                    </ScrollReveal>
                                );
                            })}
                        </div>

                        {/* ── Education ── */}
                        <ScrollReveal delay={200}>
                            <div style={{
                                fontFamily: 'var(--font-mono)', fontSize: '0.72rem',
                                color: 'var(--neon-cyan)', letterSpacing: '0.15em',
                                marginBottom: 20, textTransform: 'uppercase',
                                marginTop: 8,
                            }}>
                                ◈ Education
                            </div>
                        </ScrollReveal>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                            {education.map((edu, i) => {
                                const rgb = hexToRgb(edu.color);
                                return (
                                    <ScrollReveal key={edu.degree} direction="left" delay={300 + i * 100}>
                                        <TiltCard intensity={8} scale={1.02}>
                                            <div className="glass-card" style={{ padding: '18px 20px' }}>
                                                <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                                                    <div style={{
                                                        width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                                                        background: `rgba(${rgb}, 0.12)`,
                                                        border: `1px solid rgba(${rgb}, 0.28)`,
                                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                        fontSize: '1.2rem',
                                                    }}>{edu.icon}</div>
                                                    <div>
                                                        <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 2 }}>
                                                            {edu.degree}
                                                        </div>
                                                        <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: 2 }}>
                                                            {edu.institution}
                                                        </div>
                                                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: edu.color }}>
                                                            {edu.year}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </TiltCard>
                                    </ScrollReveal>
                                );
                            })}
                        </div>
                    </div>

                    {/* ── RIGHT: Skill Bars + Learning ── */}
                    <div>
                        <ScrollReveal direction="right">
                            <div style={{
                                fontFamily: 'var(--font-mono)', fontSize: '0.72rem',
                                color: 'var(--neon-cyan)', letterSpacing: '0.15em',
                                marginBottom: 28, textTransform: 'uppercase',
                            }}>
                                ◈ Skill Proficiency
                            </div>
                        </ScrollReveal>

                        <ScrollReveal direction="right">
                            <TiltCard intensity={4} scale={1.01}>
                                <div className="glass-card" style={{ padding: '32px 28px', marginBottom: 24 }}>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 28 }}>
                                        Self-assessed levels based on 2+ years of production experience.
                                    </p>
                                    {skills_summary.map((s, i) => (
                                        <SkillBar key={s.label} {...s} delay={i * 100} />
                                    ))}

                                    {/* Currently learning */}
                                    <div style={{
                                        marginTop: 28, padding: '16px',
                                        background: 'rgba(14,165,233,0.05)',
                                        border: '1px solid rgba(14,165,233,0.14)',
                                        borderRadius: 12,
                                        animation: 'neonBorder 3s ease-in-out infinite',
                                    }}>
                                        <div style={{
                                            fontFamily: 'var(--font-mono)', fontSize: '0.68rem',
                                            color: 'var(--neon-cyan)', letterSpacing: '0.12em',
                                            marginBottom: 8, textTransform: 'uppercase',
                                        }}>
                                            Currently Exploring
                                        </div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
                                            Deepening expertise in{' '}
                                            <span style={{ color: 'var(--neon-sky)' }}>microservices architecture</span>,{' '}
                                            <span style={{ color: 'var(--neon-purple)' }}>advanced Redis + BullMQ patterns</span>, and{' '}
                                            <span style={{ color: 'var(--neon-cyan)' }}>Docker & AWS ECS deployments</span>.
                                        </div>
                                    </div>
                                </div>
                            </TiltCard>
                        </ScrollReveal>

                        {/* Key Skills summary chips */}
                        <ScrollReveal direction="right" delay={200}>
                            <div className="glass-card" style={{ padding: '24px 22px' }}>
                                <div style={{
                                    fontFamily: 'var(--font-mono)', fontSize: '0.68rem',
                                    color: 'var(--neon-cyan)', letterSpacing: '0.12em',
                                    marginBottom: 16, textTransform: 'uppercase',
                                }}>
                                    Key Skills
                                </div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                                    {[
                                        'React.js', 'Next.js', 'Node.js', 'Express.js',
                                        'MongoDB', 'PostgreSQL', 'TypeScript', 'JavaScript',
                                        'Tailwind CSS', 'Redux Toolkit', 'Zustand', 'Firebase',
                                        'SQL', 'Socket.io', 'Redis', 'BullMQ',
                                        'AWS EC2', 'AWS S3', 'Vercel', 'Stripe',
                                        'Git & GitHub',
                                    ].map(skill => (
                                        <span key={skill} className="tech-badge">{skill}</span>
                                    ))}
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </div>
        </section>
    );
}