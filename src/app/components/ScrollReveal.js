'use client';
import { useEffect, useRef } from 'react';

export default function ScrollReveal({ children, delay = 0, direction = 'up', className = '', style = {} }) {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const dirClass = direction === 'left' ? 'reveal-left'
            : direction === 'right' ? 'reveal-right'
                : 'reveal';

        el.classList.add(dirClass);
        if (delay) el.style.transitionDelay = `${delay}ms`;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    el.classList.add('visible');
                    observer.disconnect();
                }
            },
            { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [delay, direction]);

    return (
        <div ref={ref} className={className} style={style}>
            {children}
        </div>
    );
}
