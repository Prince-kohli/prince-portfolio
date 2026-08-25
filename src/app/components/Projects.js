'use client';
import ScrollReveal from './ScrollReveal';

const projects = [
    {
        title: 'Trackscop — SaaS Marketing Platform',
        company: 'SEO Quartz',
        emoji: '📊',
        color: '#6366f1',
        description:
            'A role-based SaaS marketing platform (Admin/Manager/User) with Stripe subscription automation, Meta & Google Ads integration, GMB analytics, AI-powered SEO insights (OpenAI), real-time chat, post scheduling, and PDF report generation.',
        tech: ['Next.js', 'Node.js', 'MongoDB', 'Socket.io', 'Redis', 'BullMQ', 'Stripe', 'OpenAI', 'Cloudinary'],
        features: [
            'Role-based access (Admin/Manager/User) with Stripe monthly/yearly subscriptions',
            'Meta Ads, Google Ads, GMB, Facebook & Instagram API integrations',
            'Real-time chat with typing indicators, read receipts & online status (Socket.io)',
            'Post scheduling & PDF report generation using BullMQ + Redis + Puppeteer',
        ],
    },
    {
        title: 'Guper — Merchant Reward System',
        company: 'SEO Quartz',
        emoji: '🛍️',
        color: '#8b5cf6',
        description:
            'Complete Node.js + Express + TypeScript backend for merchant account creation, API key/credential verification, automated customer reward point calculation on purchases via Shopify Webhooks & Stripe payments.',
        tech: ['Node.js', 'Express.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Shopify API', 'Stripe'],
        features: [
            'Merchant account creation with API key verification system',
            'Customer purchase validation & automated reward point allocation',
            'Shopify Webhooks integration for real-time order events',
            'Stripe subscription plans & transaction management for merchants',
        ],
    },
    {
        title: 'Active Adult Living — Real Estate Platform',
        company: 'Univisionz',
        emoji: '🏠',
        color: '#3b82f6',
        description:
            'A full-stack community-based Real Estate Management web application with advanced property search, filtering, role-based access control, email notifications, and user engagement tracking.',
        tech: ['Next.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Vercel'],
        features: [
            'Advanced property search with filtering & click tracking',
            'Role-based access control for secure operations',
            'Email notifications & newsletter subscription system',
            'Deployed with cloud-based optimized database architecture',
        ],
    },
    {
        title: 'Synergy World Press — Journal Portal',
        company: 'Univisionz',
        emoji: '📚',
        color: '#06b6d4',
        description:
            'A role-based PhD journal submission & review system with Author/Reviewer/Editor workflows, PDF submission management, automated email notifications, and Cron-based scheduling. Deployed on AWS EC2 with S3 storage.',
        tech: ['React.js', 'Node.js', 'MongoDB', 'AWS EC2', 'AWS S3', 'Cron Jobs'],
        features: [
            'Author / Reviewer / Editor role-based workflows',
            'PDF submission management with AWS S3 storage',
            'Automated email notifications with verification',
            'Cron-based scheduling for reminders & status updates',
        ],
    },
    {
        title: 'MCGL — Secure Well Data Platform',
        company: 'Univisionz',
        emoji: '🔐',
        color: '#f59e0b',
        description:
            'A secure SaaS platform for well data management with admin-controlled membership plans, LAS file in-browser preview, download limits, email-verified authentication & subscription validation. Deployed on private server.',
        tech: ['React.js', 'Node.js', 'MSSQL', 'JWT', 'Private Server'],
        features: [
            'Admin dashboard for membership plans & access rules',
            'LAS file in-browser preview (industry-first feature)',
            'Download limits & subscription-based access control',
            'Email verification auth on private server deployment',
        ],
    },
];

function ProjectCard({ project, index }) {
    const rgb = hexToRgb(project.color);

    return (
        <ScrollReveal delay={index * 150}>
            <div
                style={{
                    position: 'relative', overflow: 'hidden',
                    background: 'var(--bg-card)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    border: '1px solid rgba(99,102,241,0.18)',
                    borderRadius: 20,
                    padding: '32px 28px',
                    height: '100%',
                    display: 'flex', flexDirection: 'column',
                    cursor: 'default',
                    transition: 'all 0.35s ease',
                }}
                onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translateY(-8px)';
                    e.currentTarget.style.borderColor = project.color;
                    e.currentTarget.style.boxShadow = `0 20px 60px rgba(${rgb}, 0.2), 0 0 30px rgba(${rgb}, 0.15)`;
                }}
                onMouseLeave={e => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.borderColor = 'rgba(99,102,241,0.18)';
                    e.currentTarget.style.boxShadow = 'none';
                }}>

                {/* Top gradient line */}
                <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                    background: `linear-gradient(90deg, ${project.color}, transparent)`,
                }} />

                {/* Corner glow */}
                <div style={{
                    position: 'absolute', top: -40, right: -40,
                    width: 120, height: 120, borderRadius: '50%',
                    background: `radial-gradient(circle, rgba(${rgb}, 0.15), transparent)`,
                    pointerEvents: 'none',
                }} />

                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 18 }}>
                    <div style={{
                        width: 52, height: 52, borderRadius: 14,
                        background: `rgba(${rgb}, 0.12)`,
                        border: `1px solid rgba(${rgb}, 0.3)`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '1.5rem', flexShrink: 0,
                    }}>
                        {project.emoji}
                    </div>
                    <div>
                        <h3 style={{
                            fontSize: '1.05rem', fontWeight: 800,
                            color: 'var(--text-primary)',
                            fontFamily: 'var(--font-display)',
                            lineHeight: 1.3, marginBottom: 4,
                        }}>
                            {project.title}
                        </h3>
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                            <div style={{
                                display: 'inline-flex', alignItems: 'center', gap: 4,
                                background: `rgba(${rgb}, 0.1)`,
                                border: `1px solid rgba(${rgb}, 0.25)`,
                                borderRadius: 50, padding: '2px 10px',
                            }}>
                                <span style={{ fontSize: 7, color: project.color }}>●</span>
                                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: project.color }}>
                                    {project.company}
                                </span>
                            </div>
                            <div style={{
                                display: 'inline-flex', alignItems: 'center', gap: 4,
                                background: 'rgba(255,255,255,0.04)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                borderRadius: 50, padding: '2px 8px',
                            }}>
                                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                                    Production System
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Description */}
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.7, marginBottom: 20 }}>
                    {project.description}
                </p>

                {/* Key Features */}
                <div style={{ marginBottom: 20, flex: 1 }}>
                    <div style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: 10 }}>
                        KEY ARCHITECTURAL HIGHLIGHTS
                    </div>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 7 }}>
                        {project.features.map(f => (
                            <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                                <span style={{ color: project.color, marginTop: 2, flexShrink: 0 }}>▸</span>
                                {f}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Tech badges */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
                    {project.tech.map(t => (
                        <span key={t} style={{
                            padding: '3px 10px',
                            background: `rgba(${rgb}, 0.1)`,
                            border: `1px solid rgba(${rgb}, 0.25)`,
                            borderRadius: 20, fontSize: '0.73rem',
                            color: project.color, fontFamily: 'var(--font-mono)',
                            fontWeight: 500,
                        }}>{t}</span>
                    ))}
                </div>

                {/* Status Footer */}
                <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                    padding: '10px 14px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: 10,
                    color: 'var(--text-muted)',
                    fontSize: '0.8rem',
                    fontFamily: 'var(--font-mono)',
                }}>
                    <span>🔒</span>
                    <span>Enterprise Project • Proprietary Codebase</span>
                </div>
            </div>
        </ScrollReveal>
    );
}

function hexToRgb(hex) {
    const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return r ? `${parseInt(r[1], 16)}, ${parseInt(r[2], 16)}, ${parseInt(r[3], 16)}` : '99,102,241';
}

export default function Projects() {
    return (
        <section id="projects" style={{ position: 'relative', background: 'var(--bg-primary)', overflow: 'hidden' }}>
            <div style={{
                position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
                width: '60%', height: 1,
                background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.4), transparent)',
            }} />

            <div className="section-container">
                <ScrollReveal style={{ textAlign: 'center', marginBottom: 60 }}>
                    <p className="section-label">Production Experience</p>
                    <h2 className="section-heading">
                        Enterprise <span className="gradient-text">Systems</span>
                    </h2>
                    <p style={{ color: 'var(--text-muted)', maxWidth: 540, margin: '0 auto', fontSize: '0.95rem' }}>
                        Production-grade applications, SaaS architectures, and real-time systems engineered for scale.
                    </p>
                </ScrollReveal>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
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