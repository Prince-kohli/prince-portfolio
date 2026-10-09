'use client';
import { useState, useRef, useEffect } from 'react';

export default function TechDashboard3D() {
    const cardRef = useRef(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);
    const [metrics, setMetrics] = useState({
        requests: '1.4M',
        latency: '24ms',
        uptime: '99.98%',
        activeSockets: 842,
    });

    // Subtle dynamic metrics fluctuation for realistic live feel
    useEffect(() => {
        const interval = setInterval(() => {
            setMetrics((prev) => ({
                ...prev,
                activeSockets: 820 + Math.floor(Math.random() * 45),
                latency: `${22 + Math.floor(Math.random() * 5)}ms`,
            }));
        }, 3200);
        return () => clearInterval(interval);
    }, []);

    const onMouseMove = (e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        setMousePos({ x, y });
    };

    const rotX = isHovered ? mousePos.y * -20 : 0;
    const rotY = isHovered ? mousePos.x * 20 : 0;

    return (
        <div
            ref={cardRef}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => {
                setIsHovered(false);
                setMousePos({ x: 0, y: 0 });
            }}
            onMouseMove={onMouseMove}
            style={{
                width: '100%',
                maxWidth: '490px',
                perspective: '1200px',
                userSelect: 'none',
            }}
        >
            {/* Main Interactive 3D Perspective Container */}
            <div
                style={{
                    position: 'relative',
                    transformStyle: 'preserve-3d',
                    transform: `rotateX(${rotX}deg) rotateY(${rotY}deg) ${isHovered ? 'scale(1.02)' : 'scale(1)'}`,
                    transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.5s ease',
                    borderRadius: '24px',
                    padding: '28px',
                    background: 'rgba(8, 20, 48, 0.75)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    border: '1px solid rgba(0, 240, 255, 0.28)',
                    boxShadow: isHovered
                        ? '0 30px 60px rgba(0, 0, 0, 0.6), 0 0 50px rgba(0, 240, 255, 0.25), inset 0 0 20px rgba(0, 240, 255, 0.08)'
                        : '0 20px 40px rgba(0, 0, 0, 0.5), 0 0 30px rgba(0, 240, 255, 0.12)',
                }}
            >
                {/* Ambient Radial Glare inside card */}
                <div
                    style={{
                        position: 'absolute',
                        top: '-30%',
                        right: '-20%',
                        width: '320px',
                        height: '320px',
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(0, 240, 255, 0.14) 0%, rgba(99, 102, 241, 0.08) 50%, transparent 70%)',
                        filter: 'blur(40px)',
                        pointerEvents: 'none',
                    }}
                />

                {/* ── Header: System Terminal Titlebar ── */}
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        paddingBottom: '18px',
                        marginBottom: '20px',
                        borderBottom: '1px solid rgba(0, 240, 255, 0.15)',
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#EF4444', display: 'inline-block' }} />
                        <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#F59E0B', display: 'inline-block' }} />
                        <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#10B981', display: 'inline-block' }} />
                        <span
                            style={{
                                marginLeft: '8px',
                                fontFamily: 'var(--font-mono, monospace)',
                                fontSize: '0.78rem',
                                color: 'var(--text-secondary)',
                                letterSpacing: '0.06em',
                            }}
                        >
                            production-cluster-01.sys
                        </span>
                    </div>

                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            background: 'rgba(16, 185, 129, 0.1)',
                            border: '1px solid rgba(16, 185, 129, 0.3)',
                            borderRadius: '20px',
                            padding: '3px 10px',
                        }}
                    >
                        <span
                            style={{
                                width: 6,
                                height: 6,
                                borderRadius: '50%',
                                background: '#10B981',
                                boxShadow: '0 0 8px #10B981',
                                animation: 'pulseGlow 2s infinite',
                            }}
                        />
                        <span style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: '0.68rem', color: '#10B981', fontWeight: 600 }}>
                            HEALTHY
                        </span>
                    </div>
                </div>

                {/* ── Layer 1: Core Tech Stack Interactive Pills (3D Elevation) ── */}
                <div
                    style={{
                        transform: 'translateZ(25px)',
                        marginBottom: '22px',
                    }}
                >
                    <div
                        style={{
                            fontFamily: 'var(--font-mono, monospace)',
                            fontSize: '0.72rem',
                            color: 'var(--text-muted)',
                            letterSpacing: '0.12em',
                            textTransform: 'uppercase',
                            marginBottom: '10px',
                        }}
                    >
                        Active Production Architecture
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                        {[
                            { name: 'Next.js 16', icon: '▲', color: '#00F0FF', tag: 'Full-Stack' },
                            { name: 'TypeScript', icon: 'TS', color: '#38BDF8', tag: 'Type-Safe' },
                            { name: 'Node.js', icon: '🟢', color: '#10B981', tag: 'Backend' },
                            { name: 'PostgreSQL', icon: '🐘', color: '#60A5FA', tag: 'Prisma ORM' },
                            { name: 'Socket.io', icon: '🔴', color: '#F43F5E', tag: 'Real-Time' },
                            { name: 'Redis / BullMQ', icon: '⚡', color: '#A855F7', tag: 'Job Queue' },
                        ].map((item) => (
                            <div
                                key={item.name}
                                style={{
                                    background: 'rgba(5, 15, 35, 0.75)',
                                    border: `1px solid ${item.color}33`,
                                    borderRadius: '12px',
                                    padding: '10px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '3px',
                                    transition: 'all 0.25s ease',
                                    boxShadow: `0 4px 12px rgba(0, 0, 0, 0.25)`,
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.borderColor = item.color;
                                    e.currentTarget.style.boxShadow = `0 0 16px ${item.color}44`;
                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.borderColor = `${item.color}33`;
                                    e.currentTarget.style.boxShadow = `0 4px 12px rgba(0, 0, 0, 0.25)`;
                                    e.currentTarget.style.transform = 'translateY(0)';
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                    <span style={{ fontSize: '14px' }}>{item.icon}</span>
                                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: item.color, fontWeight: 600 }}>
                                        {item.tag}
                                    </span>
                                </div>
                                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#F0F9FF' }}>{item.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ── Layer 2: Live Cluster Telemetry Metrics (3D High Elevation) ── */}
                <div
                    style={{
                        transform: 'translateZ(35px)',
                        background: 'rgba(0, 12, 30, 0.65)',
                        border: '1px solid rgba(0, 240, 255, 0.16)',
                        borderRadius: '14px',
                        padding: '14px 18px',
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, 1fr)',
                        gap: '12px',
                    }}
                >
                    {[
                        { label: 'THROUGHPUT', val: metrics.requests, color: '#00F0FF' },
                        { label: 'LATENCY', val: metrics.latency, color: '#38BDF8' },
                        { label: 'UPTIME', val: metrics.uptime, color: '#10B981' },
                        { label: 'SOCKETS', val: metrics.activeSockets, color: '#A855F7' },
                    ].map((m) => (
                        <div key={m.label} style={{ textAlign: 'center' }}>
                            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.64rem', color: 'var(--text-muted)', letterSpacing: '0.08em', marginBottom: '2px' }}>
                                {m.label}
                            </div>
                            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 800, color: m.color }}>
                                {m.val}
                            </div>
                        </div>
                    ))}
                </div>

                {/* ── Layer 3: Code Execution Snippet (Bottom Accent) ── */}
                <div
                    style={{
                        transform: 'translateZ(20px)',
                        marginTop: '16px',
                        padding: '12px 16px',
                        background: 'rgba(2, 8, 20, 0.85)',
                        border: '1px solid rgba(99, 102, 241, 0.25)',
                        borderRadius: '12px',
                        fontFamily: 'var(--font-mono, monospace)',
                        fontSize: '0.74rem',
                        lineHeight: 1.5,
                        color: '#94A3B8',
                    }}
                >
                    <div>
                        <span style={{ color: '#F43F5E' }}>const</span> <span style={{ color: '#00F0FF' }}>developer</span> = &#123;
                    </div>
                    <div style={{ paddingLeft: '16px' }}>
                        name: <span style={{ color: '#38BDF8' }}>&apos;Prince Kohli&apos;</span>,
                        role: <span style={{ color: '#10B981' }}>&apos;Full Stack MERN&apos;</span>,
                        readyForDeploy: <span style={{ color: '#F59E0B' }}>true</span>
                    </div>
                    <div>&#125;;</div>
                </div>

                {/* Corner Glow Accent */}
                <div
                    style={{
                        position: 'absolute',
                        bottom: 12,
                        right: 18,
                        fontFamily: 'var(--font-mono, monospace)',
                        fontSize: '0.62rem',
                        color: 'rgba(0, 240, 255, 0.5)',
                        letterSpacing: '0.12em',
                    }}
                >
                    INTERACTIVE 3D TILT
                </div>
            </div>
        </div>
    );
}

