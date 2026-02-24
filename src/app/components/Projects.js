'use client';
import ScrollReveal from './ScrollReveal';

const projects = [
    {
        title: 'Real Estate Management Web App',
        emoji: '🏠',
        color: '#3b82f6',
        description:
            'A full-stack real estate platform with advanced property search, role-based panels, click-count tracking for user engagement, and a complete email & newsletter notification system.',
        tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST APIs'],
        features: [
            'Advanced property search & filtering with click tracking',
            'Role-based panels with protected routes & secure access',
            'Email notification system for inquiries & user actions',
            'Newsletter subscription with full backend integration',
        ],
        demo: null,
        github: 'https://github.com/Prince-kohli',
    },
    {
        title: 'PhD Journal Submission & Review Portal',
        emoji: '📚',
        color: '#8b5cf6',
        description:
            'A role-based academic platform for PhD journal submission workflows — with Author, Reviewer, and Editor roles, automated notifications, cron-based reminders, and PDF management.',
        tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'TypeScript', 'Zustand', 'Cron Jobs'],
        features: [
            'Author / Reviewer / Editor permission-based roles',
            'PDF upload, storage & submission management',
            'Automated email notifications on every action',
            'Cron Jobs for reminders & scheduled status updates',
        ],
        demo: null,
        github: 'https://github.com/Prince-kohli',
    },
    {
        title: 'Subscription-Based Well Data System',
        emoji: '🔐',
        color: '#06b6d4',
        description:
            'A SaaS platform for secure well data management — with admin-controlled membership plans, LAS file in-browser preview, download limits, and email-verified authentication. Deployed on a private server.',
        tech: ['React.js', 'Node.js', 'Express.js', 'MSSQL', 'JWT', 'File Storage'],
        features: [
            'Admin panel to create & manage membership plans dynamically',
            'LAS file in-browser preview (industry-first feature)',
            'Download limits & preview-only access per plan',
            'Email verification auth & secure private server deployment',
        ],
        demo: null,
        github: 'https://github.com/Prince-kohli',
    },
    {
        title: 'E-Commerce React App',
        emoji: '🛒',
        color: '#f59e0b',
        description:
            'A fully functional e-commerce web application built with React.js — featuring product browsing, cart management, and a clean responsive UI.',
        tech: ['React.js', 'Firebase', 'React Router', 'CSS'],
        features: [
            'Product listing with category filter',
            'Shopping cart with quantity management',
            'Firebase backend for real-time data',
            'Fully responsive mobile-first design',
        ],
        demo: 'https://ecommerce-react-7ef0f.web.app/',
        github: 'https://github.com/Prince-kohli',
    },
    {
        title: 'Movix — Movie Discovery App',
        emoji: '🎬',
        color: '#ec4899',
        description:
            'A sleek movie & TV show discovery web app powered by the TMDB API — browse trending films, search by genre, and explore cast/crew details.',
        tech: ['React.js', 'Redux', 'TMDB API', 'SCSS', 'Vercel'],
        features: [
            'Browse trending, popular & top-rated movies',
            'Search movies & TV shows with filters',
            'Detailed pages with trailers & cast info',
            'Infinite scroll with smooth transitions',
        ],
        demo: 'https://movix-peach-ten.vercel.app/',
        github: 'https://github.com/Prince-kohli',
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

                {/* Top gradient accent line */}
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
                        <div style={{
                            display: 'inline-flex', alignItems: 'center', gap: 4,
                            background: `rgba(${rgb}, 0.1)`,
                            border: `1px solid rgba(${rgb}, 0.25)`,
                            borderRadius: 50, padding: '2px 10px',
                        }}>
                            <span style={{ fontSize: 7, color: project.color }}>●</span>
                            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: project.color }}>
                                Production Ready
                            </span>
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
                        KEY FEATURES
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
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 24 }}>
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

                {/* CTA Buttons */}
                <div style={{ display: 'flex', gap: 10 }}>
                    {project.demo ? (
                        <a href={project.demo} target="_blank" rel="noopener noreferrer" style={{
                            flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                            padding: '10px 0',
                            background: `linear-gradient(135deg, ${project.color}, ${project.color}cc)`,
                            border: 'none', borderRadius: 10,
                            color: 'white', fontSize: '0.85rem', fontWeight: 600,
                            cursor: 'pointer', textDecoration: 'none',
                            transition: 'all 0.2s ease',
                        }}
                            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 6px 20px rgba(${rgb},0.4)`; }}
                            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
                            </svg>
                            Live Demo
                        </a>
                    ) : (
                        <div style={{
                            flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                            padding: '10px 0',
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid rgba(255,255,255,0.08)',
                            borderRadius: 10,
                            color: 'var(--text-muted)', fontSize: '0.82rem', fontWeight: 500,
                        }}>
                            🔒 Private Project
                        </div>
                    )}
                    <a href={project.github} target="_blank" rel="noopener noreferrer" style={{
                        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                        padding: '10px 0',
                        background: 'rgba(255,255,255,0.04)',
                        border: `1px solid rgba(${rgb}, 0.3)`,
                        borderRadius: 10,
                        color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 600,
                        cursor: 'pointer', textDecoration: 'none',
                        transition: 'all 0.2s ease',
                    }}
                        onMouseEnter={e => {
                            e.currentTarget.style.background = `rgba(${rgb}, 0.1)`;
                            e.currentTarget.style.borderColor = project.color;
                            e.currentTarget.style.color = project.color;
                            e.currentTarget.style.transform = 'translateY(-2px)';
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                            e.currentTarget.style.borderColor = `rgba(${rgb}, 0.3)`;
                            e.currentTarget.style.color = 'var(--text-secondary)';
                            e.currentTarget.style.transform = 'none';
                        }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0C5.373 0 0 5.373 0 12c0 5.303 3.438 9.8 8.207 11.385.6.11.793-.26.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.51 11.51 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                        </svg>
                        GitHub
                    </a>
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
            {/* Top divider */}
            <div style={{
                position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
                width: '60%', height: 1,
                background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.4), transparent)',
            }} />

            <div className="section-container">
                <ScrollReveal style={{ textAlign: 'center', marginBottom: 60 }}>
                    <p className="section-label">Featured Work</p>
                    <h2 className="section-heading">
                        Projects That <span className="gradient-text">Ship</span>
                    </h2>
                    <p style={{ color: 'var(--text-muted)', maxWidth: 520, margin: '0 auto', fontSize: '0.95rem' }}>
                        Real-world applications built with production-grade architecture, security, and scalability.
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
