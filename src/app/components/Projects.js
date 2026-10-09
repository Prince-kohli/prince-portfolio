'use client';
import ScrollReveal from './ScrollReveal';
import TiltCard from './TiltCard';

const projects = [
    {
        title: 'Trackscop — SaaS Marketing Platform',
        company: 'SEO Quartz',
        emoji: '📊',
        color: '#0EA5E9',
        description:
            'A role-based SaaS marketing platform (Admin/Manager/User) with Stripe subscription automation, Meta & Google Ads integration, GMB analytics, AI-powered SEO insights (OpenAI), real-time chat, post scheduling, and PDF report generation.',
        tech: ['Next.js', 'Node.js', 'MongoDB', 'Socket.io', 'Redis', 'BullMQ', 'Stripe', 'OpenAI', 'Cloudinary'],
        features: [
            'Role-based access (Admin/Manager/User) with Stripe monthly/yearly subscriptions',
            'Meta Ads, Google Ads, GMB, Facebook & Instagram Graph API integrations',
            'Real-time chat — group, DMs, typing indicators, read receipts (Socket.io)',
            'Post scheduling & PDF report generation using BullMQ + Redis + Puppeteer',
            'SEO Audit using Cheerio — on-page analysis & insights',
        ],
    },
    {
        title: 'Guper — Merchant Reward System',
        company: 'SEO Quartz',
        emoji: '🛍️',
        color: '#8B5CF6',
        description:
            'Complete Node.js + Express + TypeScript backend for merchant account creation, API key verification, automated customer reward point calculation on purchases via Shopify Webhooks & Stripe payments.',
        tech: ['Node.js', 'Express.js', 'TypeScript', 'PostgreSQL', 'Prisma ORM', 'Shopify API', 'Stripe'],
        features: [
            'Merchant account creation with API key/credential verification',
            'Customer purchase validation & automated reward point allocation',
            'Shopify Webhooks for real-time order events',
            'Stripe subscription plans & transaction management for merchants',
        ],
    },
    {
        title: 'Active Adult Living — Real Estate',
        company: 'Univisionz',
        emoji: '🏠',
        color: '#06B6D4',
        description:
            'A full-stack community-based Real Estate Management web application with advanced property search, filtering, role-based access control, email notifications, and user engagement tracking.',
        tech: ['Next.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Vercel'],
        features: [
            'Advanced property search with filtering & click tracking',
            'Role-based access control for secure operations',
            'Email notifications & newsletter subscription system',
            'Deployed on Vercel with cloud-optimized database architecture',
        ],
        url: 'https://www.activeadultliving.com',
    },
    {
        title: 'Synergy World Press — Journal Portal',
        company: 'Univisionz',
        emoji: '📚',
        color: '#EC4899',
        description:
            'A role-based PhD journal submission & review system with Author/Reviewer/Editor workflows, PDF submission management, automated email notifications, and Cron-based scheduling. Deployed on AWS EC2 with S3.',
        tech: ['React.js', 'Node.js', 'MongoDB', 'AWS EC2', 'AWS S3', 'Cron Jobs'],
        features: [
            'Author / Reviewer / Editor role-based workflows',
            'PDF submission management with AWS S3 storage',
            'Automated email notifications with verification',
            'Cron-based scheduling for reminders & status updates',
        ],
        url: 'https://www.synergyworldpress.com',
    },
    {
        title: 'MCGL — Secure Well Data Platform',
        company: 'Univisionz',
        emoji: '🔐',
        color: '#F59E0B',
        description:
            'A secure SaaS platform for well data management with admin-controlled membership plans, LAS file in-browser preview, download limits, email-verified authentication & subscription validation. Deployed on private server.',
        tech: ['React.js', 'Node.js', 'MSSQL', 'JWT', 'Private Server'],
        features: [
            'Admin dashboard for membership plans & access rules',
            'LAS file in-browser preview (industry-first feature)',
            'Download limits & subscription-based access control',
            'Email verification auth on private server deployment',
        ],
        url: 'https://www.mcglonline.com',
    },
];

function hexToRgb(hex) {
    const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return r ? `${parseInt(r[1], 16)}, ${parseInt(r[2], 16)}, ${parseInt(r[3], 16)}` : '14, 165, 233';
}

function ProjectCard({ project, index }) {
    const rgb = hexToRgb(project.color);

    return (
        <ScrollReveal delay={index * 120}>
            <TiltCard intensity={8} scale={1.025} style={{ height: '100%' }}>
                <div style={{
                    position: 'relative',
                    overflow: 'hidden',
                    background: 'var(--bg-card)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    border: '1px solid var(--border-glass)',
                    borderRadius: 20,
                    padding: '32px 28px',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'border-color 0.35s ease, box-shadow 0.35s ease',
                }}
                    onMouseEnter={e => {
                        e.currentTarget.style.borderColor = `rgba(${rgb}, 0.5)`;
                        e.currentTarget.style.boxShadow = `0 20px 60px rgba(${rgb}, 0.18), 0 0 40px rgba(${rgb}, 0.1)`;
                    }}
                    onMouseLeave={e => {
                        e.currentTarget.style.borderColor = 'var(--border-glass)';
                        e.currentTarget.style.boxShadow = 'none';
                    }}>

                    {/* Top accent bar */}
                    <div style={{
                        position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                        background: `linear-gradient(90deg, ${project.color}, ${project.color}55, transparent)`,
                        borderRadius: '20px 20px 0 0',
                    }} />

                    {/* Corner glow */}
                    <div style={{
                        position: 'absolute', top: -50, right: -50,
                        width: 140, height: 140, borderRadius: '50%',
                        background: `radial-gradient(circle, rgba(${rgb}, 0.14), transparent)`,
                        pointerEvents: 'none',
                    }} />

                    {/* Header */}
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 18 }}>
                        <div style={{
                            width: 52, height: 52, borderRadius: 14, flexShrink: 0,
                            background: `rgba(${rgb}, 0.12)`,
                            border: `1px solid rgba(${rgb}, 0.3)`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '1.5rem',
                        }}>{project.emoji}</div>

                        <div style={{ flex: 1, minWidth: 0 }}>
                            <h3 style={{
                                fontSize: '1.02rem', fontWeight: 800,
                                color: 'var(--text-primary)',
                                fontFamily: 'var(--font-display)',
                                lineHeight: 1.3, marginBottom: 6,
                            }}>{project.title}</h3>

                            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                                {/* Company badge */}
                                <div style={{
                                    display: 'inline-flex', alignItems: 'center', gap: 4,
                                    background: `rgba(${rgb}, 0.1)`,
                                    border: `1px solid rgba(${rgb}, 0.28)`,
                                    borderRadius: 50, padding: '2px 10px',
                                }}>
                                    <span style={{ fontSize: 7, color: project.color }}>●</span>
                                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: project.color }}>
                                        {project.company}
                                    </span>
                                </div>

                                {/* Live link */}
                                {project.url && (
                                    <a href={project.url} target="_blank" rel="noopener noreferrer"
                                        style={{
                                            display: 'inline-flex', alignItems: 'center', gap: 3,
                                            fontFamily: 'var(--font-mono)', fontSize: '0.67rem',
                                            color: 'var(--text-muted)',
                                            background: 'rgba(255,255,255,0.04)',
                                            border: '1px solid rgba(255,255,255,0.08)',
                                            borderRadius: 50, padding: '2px 8px',
                                            textDecoration: 'none',
                                            transition: 'all 0.2s ease',
                                        }}
                                        onMouseEnter={e => { e.currentTarget.style.color = 'var(--neon-sky)'; e.currentTarget.style.borderColor = 'rgba(14,165,233,0.3)'; }}
                                        onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}>
                                        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
                                        </svg>
                                        Live
                                    </a>
                                )}

                                <div style={{
                                    fontFamily: 'var(--font-mono)', fontSize: '0.67rem',
                                    color: 'var(--text-muted)',
                                    background: 'rgba(255,255,255,0.04)',
                                    border: '1px solid rgba(255,255,255,0.08)',
                                    borderRadius: 50, padding: '2px 8px',
                                }}>
                                    Production
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Description */}
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.86rem', lineHeight: 1.72, marginBottom: 18 }}>
                        {project.description}
                    </p>

                    {/* Key Features */}
                    <div style={{ marginBottom: 18, flex: 1 }}>
                        <div style={{ fontSize: '0.68rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', letterSpacing: '0.12em', marginBottom: 10 }}>
                            KEY HIGHLIGHTS
                        </div>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 7 }}>
                            {project.features.map(f => (
                                <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                                    <span style={{ color: project.color, marginTop: 2, flexShrink: 0, fontSize: '0.7rem' }}>▸</span>
                                    {f}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Tech badges */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
                        {project.tech.map(t => (
                            <span key={t} style={{
                                padding: '3px 10px',
                                background: `rgba(${rgb}, 0.08)`,
                                border: `1px solid rgba(${rgb}, 0.22)`,
                                borderRadius: 20, fontSize: '0.71rem',
                                color: project.color,
                                fontFamily: 'var(--font-mono)',
                                fontWeight: 500,
                            }}>{t}</span>
                        ))}
                    </div>

                    {/* Footer */}
                    <div style={{
                        display: 'flex', alignItems: 'center', gap: 8,
                        padding: '9px 14px',
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.07)',
                        borderRadius: 10, color: 'var(--text-muted)',
                        fontSize: '0.78rem', fontFamily: 'var(--font-mono)',
                    }}>
                        <span>🔒</span>
                        <span>Enterprise Project • Proprietary Codebase</span>
                    </div>
                </div>
            </TiltCard>
        </ScrollReveal>
    );
}

export default function Projects() {
    return (
        <section id="projects" style={{ position: 'relative', background: 'var(--bg-primary)', overflow: 'hidden' }}>
            <div style={{
                position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
                width: '60%', height: 1,
                background: 'linear-gradient(90deg, transparent, rgba(14,165,233,0.45), transparent)',
            }} />

            {/* Ambient */}
            <div style={{
                position: 'absolute', top: '20%', right: '-5%',
                width: 400, height: 400, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(14,165,233,0.06), transparent)',
                filter: 'blur(80px)', pointerEvents: 'none',
            }} />

            <div className="section-container">
                <ScrollReveal style={{ textAlign: 'center', marginBottom: 60 }}>
                    <p className="section-label">Production Experience</p>
                    <h2 className="section-heading">
                        Enterprise <span className="gradient-text">Systems</span>
                    </h2>
                    <p style={{ color: 'var(--text-muted)', maxWidth: 540, margin: '0 auto', fontSize: '0.93rem', lineHeight: 1.7 }}>
                        Production-grade SaaS architectures, real-time systems, and full-stack platforms engineered for scale.
                    </p>
                </ScrollReveal>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                    gap: 28,
                }}>
                    {projects.map((project, i) => (
                        <ProjectCard key={project.title} project={project} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}