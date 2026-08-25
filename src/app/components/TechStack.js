'use client';
import ScrollReveal from './ScrollReveal';

const techCategories = [
    {
        label: 'Frontend',
        color: '#3b82f6',
        icon: '🎨',
        techs: [
            { name: 'React.js', icon: '⚛️' },
            { name: 'Next.js', icon: '▲' },
            { name: 'TypeScript', icon: '𝙏𝙎' },
            { name: 'Tailwind CSS', icon: '🌊' },
            { name: 'Redux Toolkit', icon: '🔄' },
            { name: 'Zustand', icon: '🐻' },
        ],
    },
    {
        label: 'Backend',
        color: '#8b5cf6',
        icon: '⚙️',
        techs: [
            { name: 'Node.js', icon: '🟢' },
            { name: 'Express.js', icon: '🚂' },
            { name: 'Socket.io', icon: '🔴' },
            { name: 'REST APIs', icon: '🔌' },
            { name: 'JWT Auth', icon: '🔐' },
            { name: 'BullMQ', icon: '🐂' },
        ],
    },
    {
        label: 'Database & Cache',
        color: '#06b6d4',
        icon: '🗄️',
        techs: [
            { name: 'MongoDB', icon: '🍃' },
            { name: 'PostgreSQL', icon: '🐘' },
            { name: 'Prisma ORM', icon: '◮' },
            { name: 'MSSQL', icon: '📊' },
            { name: 'Redis', icon: '⚡' },
        ],
    },
    {
        label: 'DevOps & Integrations',
        color: '#ec4899',
        icon: '☁️',
        techs: [
            { name: 'AWS (EC2, S3)', icon: '🏗️' },
            { name: 'Vercel', icon: '△' },
            { name: 'Stripe', icon: '💳' },
            { name: 'Shopify API', icon: '🛍️' },
            { name: 'OpenAI API', icon: '🤖' },
            { name: 'Git & GitHub', icon: '🐙' },
        ],
    },
];

function TechCard({ tech, color, delay }) {
    return (
        <ScrollReveal delay={delay}>
            <div
                style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '12px 16px',
                    background: 'rgba(10,20,45,0.5)',
                    border: `1px solid rgba(${hexToRgb(color)}, 0.2)`,
                    borderRadius: 12,
                    cursor: 'default',
                    transition: 'all 0.25s ease',
                    backdropFilter: 'blur(8px)',
                }}
                onMouseEnter={e => {
                    e.currentTarget.style.background = `rgba(${hexToRgb(color)}, 0.12)`;
                    e.currentTarget.style.borderColor = color;
                    e.currentTarget.style.boxShadow = `0 0 16px rgba(${hexToRgb(color)}, 0.35)`;
                    e.currentTarget.style.transform = 'translateY(-3px) scale(1.02)';
                }}
                onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(10,20,45,0.5)';
                    e.currentTarget.style.borderColor = `rgba(${hexToRgb(color)}, 0.2)`;
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.transform = 'none';
                }}>
                <span style={{ fontSize: '1.1rem' }}>{tech.icon}</span>
                <span style={{ fontSize: '0.87rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                    {tech.name}
                </span>
            </div>
        </ScrollReveal>
    );
}

function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
        ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
        : '99, 102, 241';
}

export default function TechStack() {
    return (
        <section id="stack" style={{ position: 'relative', background: 'var(--bg-secondary)', overflow: 'hidden' }}>
            <div style={{
                position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
                width: '60%', height: 1,
                background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.4), transparent)',
            }} />

            <div className="section-container">
                <ScrollReveal style={{ textAlign: 'center', marginBottom: 60 }}>
                    <p className="section-label">Tech Stack</p>
                    <h2 className="section-heading">
                        Tools I <span className="gradient-text">Master</span>
                    </h2>
                    <p style={{ color: 'var(--text-muted)', maxWidth: 520, margin: '0 auto', fontSize: '0.95rem' }}>
                        A curated set of technologies I use to build scalable, secure, and high-performance applications.
                    </p>
                </ScrollReveal>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                    gap: 28,
                }}>
                    {techCategories.map((cat, ci) => (
                        <ScrollReveal key={cat.label} delay={ci * 100}>
                            <div className="glass-card" style={{
                                padding: '28px 24px',
                                transition: 'all 0.3s ease',
                            }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.borderColor = `rgba(${hexToRgb(cat.color)}, 0.4)`;
                                    e.currentTarget.style.boxShadow = `0 0 30px rgba(${hexToRgb(cat.color)}, 0.12)`;
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.borderColor = 'rgba(99,102,241,0.2)';
                                    e.currentTarget.style.boxShadow = 'none';
                                }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                                    <div style={{
                                        width: 40, height: 40, borderRadius: 10,
                                        background: `rgba(${hexToRgb(cat.color)}, 0.15)`,
                                        border: `1px solid rgba(${hexToRgb(cat.color)}, 0.3)`,
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontSize: '1.2rem',
                                    }}>{cat.icon}</div>
                                    <div>
                                        <div style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>
                                            CATEGORY
                                        </div>
                                        <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                                            {cat.label}
                                        </div>
                                    </div>
                                </div>

                                <div style={{
                                    height: 2, borderRadius: 1, marginBottom: 18,
                                    background: `linear-gradient(90deg, ${cat.color}, transparent)`, opacity: 0.6
                                }} />

                                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                                    {cat.techs.map((tech, ti) => (
                                        <TechCard key={tech.name} tech={tech} color={cat.color} delay={ci * 60 + ti * 40} />
                                    ))}
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}