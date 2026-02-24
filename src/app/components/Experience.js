'use client';
import ScrollReveal from './ScrollReveal';

const experiences = [
    {
        role: 'Full Stack MERN Developer',
        type: 'Independent / Freelance',
        period: 'Jan 2024 – Present',
        duration: '1+ Year',
        description:
            'Designed, developed, and deployed production-level web applications using the MERN stack, focusing on SaaS architecture, secure APIs, and cloud deployment.',
        achievements: [
            'Built 3+ SaaS platforms with subscription logic, tiered access, and billing integration.',
            'Implemented role-based access control (RBAC) systems for multi-user workflows.',
            'Developed secure REST APIs with JWT auth, input validation, and rate limiting.',
            'Deployed applications on AWS EC2, Vercel, and Render with environment management.',
            'Designed MongoDB schemas for complex relational-like data in NoSQL architecture.',
            'Built admin dashboards for platform management, user control, and analytics.',
        ],
        color: '#6366f1',
    },
    {
        role: 'Frontend Developer Intern',
        type: 'Early Experience',
        period: '2023',
        duration: '~6 Months',
        description:
            'Gained foundational experience building responsive UIs with React.js, working with REST APIs, and collaborating on team-based development workflows.',
        achievements: [
            'Developed reusable React components with props-driven architecture.',
            'Integrated REST APIs for dynamic data rendering and state management.',
            'Implemented responsive designs with CSS/Tailwind following mobile-first principles.',
            'Used Git & GitHub for version control and team collaboration.',
        ],
        color: '#06b6d4',
    },
];

const skills_summary = [
    { label: 'SaaS Development', pct: 90, color: '#6366f1' },
    { label: 'REST API Design', pct: 92, color: '#3b82f6' },
    { label: 'React / Next.js', pct: 88, color: '#06b6d4' },
    { label: 'MongoDB / Node.js', pct: 85, color: '#8b5cf6' },
    { label: 'Cloud Deployment', pct: 78, color: '#ec4899' },
];

function SkillBar({ label, pct, color, delay }) {
    return (
        <ScrollReveal delay={delay}>
            <div style={{ marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{label}</span>
                    <span style={{ fontSize: '0.8rem', color, fontFamily: 'var(--font-mono)' }}>{pct}%</span>
                </div>
                <div style={{ height: 6, background: 'rgba(99,102,241,0.1)', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{
                        height: '100%', borderRadius: 3,
                        background: `linear-gradient(90deg, ${color}, ${color}99)`,
                        width: `${pct}%`,
                        boxShadow: `0 0 8px ${color}66`,
                        animation: `revealLeft 1s ease ${delay}ms both`,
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
                background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.4), transparent)',
            }} />

            <div className="section-container">
                <ScrollReveal style={{ textAlign: 'center', marginBottom: 64 }}>
                    <p className="section-label">Experience</p>
                    <h2 className="section-heading">
                        My <span className="gradient-text">Journey</span>
                    </h2>
                </ScrollReveal>

                {/* Two column: timeline + skills */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 48 }}>
                    {/* Timeline */}
                    <div>
                        <div style={{ position: 'relative', paddingLeft: 30 }}>
                            {/* Vertical line */}
                            <div style={{
                                position: 'absolute', left: 9, top: 0, bottom: 0, width: 2,
                                background: 'linear-gradient(to bottom, var(--neon-indigo), var(--neon-cyan), transparent)',
                                opacity: 0.4,
                            }} />

                            {experiences.map((exp, i) => (
                                <ScrollReveal key={exp.role} direction="left" delay={i * 180}>
                                    <div style={{ position: 'relative', marginBottom: 48, paddingLeft: 24 }}>
                                        {/* Timeline dot */}
                                        <div style={{
                                            position: 'absolute', left: -21, top: 8,
                                            width: 18, height: 18, borderRadius: '50%',
                                            background: exp.color,
                                            border: '2px solid var(--bg-secondary)',
                                            boxShadow: `0 0 12px ${exp.color}80`,
                                            animation: 'dotPulse 2s ease-in-out infinite',
                                        }} />

                                        {/* Card */}
                                        <div className="glass-card" style={{ padding: '24px 22px', transition: 'all 0.3s ease' }}
                                            onMouseEnter={e => {
                                                e.currentTarget.style.borderColor = exp.color;
                                                e.currentTarget.style.boxShadow = `0 0 24px rgba(${hexToRgb(exp.color)},0.2)`;
                                            }}
                                            onMouseLeave={e => {
                                                e.currentTarget.style.borderColor = 'rgba(99,102,241,0.2)';
                                                e.currentTarget.style.boxShadow = 'none';
                                            }}>

                                            {/* Period badge */}
                                            <div style={{
                                                display: 'inline-flex', alignItems: 'center', gap: 6,
                                                background: `rgba(${hexToRgb(exp.color)},0.1)`,
                                                border: `1px solid rgba(${hexToRgb(exp.color)},0.3)`,
                                                borderRadius: 50, padding: '3px 12px',
                                                marginBottom: 12,
                                            }}>
                                                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: exp.color }}>
                                                    {exp.period}
                                                </span>
                                                <span style={{
                                                    padding: '1px 8px',
                                                    background: `rgba(${hexToRgb(exp.color)},0.2)`,
                                                    borderRadius: 10, fontSize: '0.68rem',
                                                    color: exp.color, fontWeight: 600,
                                                }}>{exp.duration}</span>
                                            </div>

                                            <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: 2, fontFamily: 'var(--font-display)' }}>
                                                {exp.role}
                                            </h3>
                                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 12 }}>{exp.type}</p>
                                            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: 14 }}>
                                                {exp.description}
                                            </p>

                                            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
                                                {exp.achievements.map(a => (
                                                    <li key={a} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                                                        <span style={{ color: exp.color, flexShrink: 0, marginTop: 2 }}>▸</span>
                                                        {a}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </ScrollReveal>
                            ))}
                        </div>
                    </div>

                    {/* Skills proficiency */}
                    <div>
                        <ScrollReveal direction="right">
                            <div className="glass-card" style={{ padding: '32px 28px' }}>
                                <h3 style={{
                                    fontSize: '1.1rem', fontWeight: 700,
                                    color: 'var(--text-primary)', marginBottom: 6,
                                    fontFamily: 'var(--font-display)',
                                }}>Skill Proficiency</h3>
                                <p style={{ fontSize: '0.83rem', color: 'var(--text-muted)', marginBottom: 28 }}>
                                    Self-assessed levels based on project experience.
                                </p>
                                {skills_summary.map((s, i) => (
                                    <SkillBar key={s.label} {...s} delay={i * 100} />
                                ))}

                                {/* Extra info */}
                                <div style={{
                                    marginTop: 32, padding: '16px', borderRadius: 12,
                                    background: 'rgba(99,102,241,0.06)',
                                    border: '1px solid rgba(99,102,241,0.15)',
                                }}>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
                                        Currently deepening expertise in <span style={{ color: 'var(--neon-cyan)' }}>microservices architecture</span>,{' '}
                                        <span style={{ color: 'var(--neon-purple)' }}>advanced TypeScript patterns</span>, and{' '}
                                        <span style={{ color: 'var(--neon-blue)' }}>AWS cloud services</span>.
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </div>
        </section>
    );
}

function hexToRgb(hex) {
    const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return r ? `${parseInt(r[1], 16)}, ${parseInt(r[2], 16)}, ${parseInt(r[3], 16)}` : '99,102,241';
}
