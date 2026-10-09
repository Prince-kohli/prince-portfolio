'use client';
import ScrollReveal from './ScrollReveal';
import TiltCard from './TiltCard';

const techCategories = [
    {
        label: 'Frontend',
        color: '#0EA5E9',
        icon: '🎨',
        techs: [
            { name: 'React.js',      icon: '⚛️' },
            { name: 'Next.js',       icon: '▲' },
            { name: 'TypeScript',    icon: '𝙏𝙎' },
            { name: 'Tailwind CSS',  icon: '🌊' },
            { name: 'Redux Toolkit', icon: '🔄' },
            { name: 'Zustand',       icon: '🐻' },
        ],
    },
    {
        label: 'Backend',
        color: '#8B5CF6',
        icon: '⚙️',
        techs: [
            { name: 'Node.js',    icon: '🟢' },
            { name: 'Express.js', icon: '🚂' },
            { name: 'Socket.io',  icon: '🔴' },
            { name: 'REST APIs',  icon: '🔌' },
            { name: 'JWT Auth',   icon: '🔐' },
            { name: 'BullMQ',     icon: '🐂' },
        ],
    },
    {
        label: 'Database & Cache',
        color: '#06B6D4',
        icon: '🗄️',
        techs: [
            { name: 'MongoDB',    icon: '🍃' },
            { name: 'PostgreSQL', icon: '🐘' },
            { name: 'Prisma ORM', icon: '◮' },
            { name: 'MSSQL',      icon: '📊' },
            { name: 'Redis',      icon: '⚡' },
            { name: 'Firebase',   icon: '🔥' },
        ],
    },
    {
        label: 'DevOps & Cloud',
        color: '#EC4899',
        icon: '☁️',
        techs: [
            { name: 'AWS (EC2/S3)', icon: '🏗️' },
            { name: 'Vercel',       icon: '△' },
            { name: 'Stripe',       icon: '💳' },
            { name: 'Shopify API',  icon: '🛍️' },
            { name: 'OpenAI API',   icon: '🤖' },
            { name: 'Git & GitHub', icon: '🐙' },
        ],
    },
];

function hexToRgb(hex) {
    const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return r ? `${parseInt(r[1], 16)}, ${parseInt(r[2], 16)}, ${parseInt(r[3], 16)}` : '14, 165, 233';
}

function TechItem({ tech, color, delay }) {
    const rgb = hexToRgb(color);
    return (
        <ScrollReveal delay={delay}>
            <div style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '11px 14px',
                background: `rgba(${rgb}, 0.06)`,
                border: `1px solid rgba(${rgb}, 0.18)`,
                borderRadius: 10,
                cursor: 'default',
                transition: 'all 0.22s ease',
            }}
                onMouseEnter={e => {
                    e.currentTarget.style.background = `rgba(${rgb}, 0.15)`;
                    e.currentTarget.style.borderColor = color;
                    e.currentTarget.style.boxShadow = `0 0 16px rgba(${rgb}, 0.3)`;
                    e.currentTarget.style.transform = 'translateX(4px)';
                }}
                onMouseLeave={e => {
                    e.currentTarget.style.background = `rgba(${rgb}, 0.06)`;
                    e.currentTarget.style.borderColor = `rgba(${rgb}, 0.18)`;
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.transform = 'none';
                }}>
                <span style={{ fontSize: '1rem', lineHeight: 1 }}>{tech.icon}</span>
                <span style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                    {tech.name}
                </span>
            </div>
        </ScrollReveal>
    );
}

export default function TechStack() {
    return (
        <section id="stack" style={{ position: 'relative', background: 'var(--bg-secondary)', overflow: 'hidden' }}>
            {/* Neon top divider */}
            <div style={{
                position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
                width: '60%', height: 1,
                background: 'linear-gradient(90deg, transparent, rgba(14,165,233,0.45), transparent)',
            }} />

            {/* Ambient glow */}
            <div style={{
                position: 'absolute', bottom: '10%', left: '-5%',
                width: 450, height: 450, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(139,92,246,0.07), transparent)',
                filter: 'blur(60px)', pointerEvents: 'none',
            }} />

            <div className="section-container">
                <ScrollReveal style={{ textAlign: 'center', marginBottom: 60 }}>
                    <p className="section-label">Tech Stack</p>
                    <h2 className="section-heading">
                        Tools I <span className="gradient-text">Master</span>
                    </h2>
                    <p style={{ color: 'var(--text-muted)', maxWidth: 500, margin: '0 auto', fontSize: '0.93rem', lineHeight: 1.7 }}>
                        A curated set of technologies I use daily to build scalable, secure, and high-performance applications.
                    </p>
                </ScrollReveal>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                    gap: 24,
                }}>
                    {techCategories.map((cat, ci) => {
                        const rgb = hexToRgb(cat.color);
                        return (
                            <ScrollReveal key={cat.label} delay={ci * 100}>
                                <TiltCard intensity={6} scale={1.02} style={{ height: '100%' }}>
                                    <div className="glass-card" style={{
                                        padding: '28px 24px',
                                        height: '100%',
                                        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
                                    }}
                                        onMouseEnter={e => {
                                            e.currentTarget.style.borderColor = `rgba(${rgb}, 0.4)`;
                                            e.currentTarget.style.boxShadow = `0 0 32px rgba(${rgb}, 0.12)`;
                                        }}
                                        onMouseLeave={e => {
                                            e.currentTarget.style.borderColor = 'var(--border-glass)';
                                            e.currentTarget.style.boxShadow = 'none';
                                        }}>

                                        {/* Category header */}
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
                                            <div style={{
                                                width: 42, height: 42, borderRadius: 12,
                                                background: `rgba(${rgb}, 0.14)`,
                                                border: `1px solid rgba(${rgb}, 0.3)`,
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                fontSize: '1.2rem',
                                            }}>{cat.icon}</div>
                                            <div>
                                                <div style={{ fontSize: '0.68rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', letterSpacing: '0.12em' }}>
                                                    CATEGORY
                                                </div>
                                                <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                                                    {cat.label}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Colored divider */}
                                        <div style={{
                                            height: 2, borderRadius: 1, marginBottom: 16,
                                            background: `linear-gradient(90deg, ${cat.color}, transparent)`,
                                            opacity: 0.7,
                                        }} />

                                        {/* Tech items */}
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                                            {cat.techs.map((tech, ti) => (
                                                <TechItem
                                                    key={tech.name}
                                                    tech={tech}
                                                    color={cat.color}
                                                    delay={ci * 60 + ti * 35}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </TiltCard>
                            </ScrollReveal>
                        );
                    })}
                </div>

                {/* Bottom summary bar */}
                <ScrollReveal delay={400} style={{ marginTop: 48 }}>
                    <div style={{
                        display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12,
                        padding: '20px 24px',
                        background: 'rgba(14,165,233,0.04)',
                        border: '1px solid rgba(14,165,233,0.12)',
                        borderRadius: 16,
                    }}>
                        {['SQL', 'JavaScript', 'Render', 'Cheerio', 'Puppeteer', 'Cloudinary', 'Cron Jobs', 'Prisma', 'Zustand'].map(tag => (
                            <span key={tag} className="tech-badge">{tag}</span>
                        ))}
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}