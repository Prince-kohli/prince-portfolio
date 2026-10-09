'use client';
import { useRef, useCallback } from 'react';

/**
 * TiltCard — 3D perspective tilt wrapper on mouse hover.
 * Drop it around any element for an instant premium 3D effect.
 *
 * Props:
 *   children   — content inside
 *   intensity  — tilt degrees (default 10)
 *   scale      — hover scale (default 1.02)
 *   glare      — show light-glare overlay (default true)
 *   style      — extra styles on wrapper
 *   className  — extra classNames
 */
export default function TiltCard({
    children,
    intensity = 10,
    scale = 1.02,
    glare = true,
    style = {},
    className = '',
}) {
    const ref = useRef(null);
    const glareRef = useRef(null);

    const onMouseMove = useCallback((e) => {
        const card = ref.current;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cx = rect.width  / 2;
        const cy = rect.height / 2;

        const rotX = ((y - cy) / cy) * -intensity;
        const rotY = ((x - cx) / cx) *  intensity;

        card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${scale})`;

        if (glare && glareRef.current) {
            const angle = Math.atan2(y - cy, x - cx) * (180 / Math.PI);
            const dist  = Math.sqrt(((x - cx) ** 2) + ((y - cy) ** 2));
            const maxDist = Math.sqrt(cx ** 2 + cy ** 2);
            const opacity = (dist / maxDist) * 0.18;
            glareRef.current.style.background = `
                radial-gradient(circle at ${(x / rect.width) * 100}% ${(y / rect.height) * 100}%,
                  rgba(255,255,255,${opacity}),
                  transparent 60%)
            `;
            glareRef.current.style.opacity = '1';
        }
    }, [intensity, scale, glare]);

    const onMouseLeave = useCallback(() => {
        const card = ref.current;
        if (!card) return;
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
        if (glare && glareRef.current) {
            glareRef.current.style.opacity = '0';
        }
    }, [glare]);

    return (
        <div
            ref={ref}
            className={className}
            style={{
                transition: 'transform 0.12s ease',
                transformStyle: 'preserve-3d',
                willChange: 'transform',
                position: 'relative',
                ...style,
            }}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
        >
            {children}
            {/* Glare overlay */}
            {glare && (
                <div
                    ref={glareRef}
                    style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: 'inherit',
                        opacity: 0,
                        transition: 'opacity 0.3s ease',
                        pointerEvents: 'none',
                        zIndex: 2,
                    }}
                />
            )}
        </div>
    );
}

