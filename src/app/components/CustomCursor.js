'use client';
import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
    const dot = useRef(null);
    const ring = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        // Hide on touch devices
        if (window.matchMedia('(hover: none)').matches) return;

        let raf;
        let mx = 0, my = 0;
        let rx = 0, ry = 0;

        const onMove = (e) => {
            mx = e.clientX;
            my = e.clientY;
            setVisible(true);
        };

        const onLeave = () => setVisible(false);

        const animate = () => {
            // Dot follows instantly
            if (dot.current) {
                dot.current.style.left = mx + 'px';
                dot.current.style.top = my + 'px';
            }
            // Ring lags behind (lerp)
            rx += (mx - rx) * 0.12;
            ry += (my - ry) * 0.12;
            if (ring.current) {
                ring.current.style.left = rx + 'px';
                ring.current.style.top = ry + 'px';
            }
            raf = requestAnimationFrame(animate);
        };

        // Hover effects on interactive elements
        const onEnterInteractive = () => {
            if (ring.current) {
                ring.current.style.width = '56px';
                ring.current.style.height = '56px';
                ring.current.style.borderColor = 'var(--neon-cyan)';
                ring.current.style.background = 'rgba(6,182,212,0.08)';
            }
            if (dot.current) {
                dot.current.style.width = '6px';
                dot.current.style.height = '6px';
                dot.current.style.background = 'var(--neon-cyan)';
            }
        };

        const onLeaveInteractive = () => {
            if (ring.current) {
                ring.current.style.width = '36px';
                ring.current.style.height = '36px';
                ring.current.style.borderColor = 'var(--neon-indigo)';
                ring.current.style.background = 'transparent';
            }
            if (dot.current) {
                dot.current.style.width = '8px';
                dot.current.style.height = '8px';
                dot.current.style.background = 'var(--neon-indigo)';
            }
        };

        const addListeners = () => {
            document.querySelectorAll('a,button,[role="button"]').forEach(el => {
                el.addEventListener('mouseenter', onEnterInteractive);
                el.addEventListener('mouseleave', onLeaveInteractive);
            });
        };

        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseleave', onLeave);
        raf = requestAnimationFrame(animate);
        addListeners();

        // Re-attach for dynamically added elements
        const observer = new MutationObserver(addListeners);
        observer.observe(document.body, { childList: true, subtree: true });

        return () => {
            document.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseleave', onLeave);
            cancelAnimationFrame(raf);
            observer.disconnect();
        };
    }, []);

    return (
        <>
            {/* Outer ring */}
            <div ref={ring} style={{
                position: 'fixed',
                width: 36, height: 36,
                border: '1.5px solid var(--neon-indigo)',
                borderRadius: '50%',
                pointerEvents: 'none',
                zIndex: 9999,
                transform: 'translate(-50%, -50%)',
                transition: 'width 0.2s ease, height 0.2s ease, border-color 0.2s ease, background 0.2s ease',
                visibility: visible ? 'visible' : 'hidden',
                mixBlendMode: 'normal',
            }} />
            {/* Inner dot */}
            <div ref={dot} style={{
                position: 'fixed',
                width: 8, height: 8,
                background: 'var(--neon-indigo)',
                borderRadius: '50%',
                pointerEvents: 'none',
                zIndex: 10000,
                transform: 'translate(-50%, -50%)',
                transition: 'width 0.15s ease, height 0.15s ease, background 0.15s ease',
                visibility: visible ? 'visible' : 'hidden',
                boxShadow: '0 0 10px var(--neon-indigo)',
            }} />
        </>
    );
}
