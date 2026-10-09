'use client';
import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
    const canvasRef = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        // Disable on touch devices
        if (window.matchMedia('(hover: none)').matches) return;

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);

        const onResize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };
        window.addEventListener('resize', onResize);

        // Snake ribbon trail points history
        const points = [];
        const maxPoints = 26; // Length of the fluid snake tail
        let mouseX = -100;
        let mouseY = -100;
        let currentX = -100;
        let currentY = -100;
        let isHovered = false;

        const onMove = (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            if (!visible) setVisible(true);
        };

        const onLeave = () => setVisible(false);

        const onEnterInteractive = () => (isHovered = true);
        const onLeaveInteractive = () => (isHovered = false);

        const addListeners = () => {
            document.querySelectorAll('a, button, input, textarea, [role="button"], .tilt-card').forEach((el) => {
                el.addEventListener('mouseenter', onEnterInteractive);
                el.addEventListener('mouseleave', onLeaveInteractive);
            });
        };

        window.addEventListener('mousemove', onMove);
        document.addEventListener('mouseleave', onLeave);
        addListeners();

        const observer = new MutationObserver(addListeners);
        observer.observe(document.body, { childList: true, subtree: true });

        let animationFrameId;

        const render = () => {
            ctx.clearRect(0, 0, width, height);

            // Smooth interpolation towards mouse
            currentX += (mouseX - currentX) * 0.35;
            currentY += (mouseY - currentY) * 0.35;

            // Push current position to trail
            points.unshift({ x: currentX, y: currentY });
            if (points.length > maxPoints) {
                points.pop();
            }

            if (points.length > 2) {
                // Draw smooth neon fluid snake ribbon
                ctx.save();
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';

                // Segmented gradient stroke from head to tail
                for (let i = 0; i < points.length - 1; i++) {
                    const p1 = points[i];
                    const p2 = points[i + 1];

                    const ratio = 1 - i / points.length; // 1 at head, 0 at tail
                    const lineWidth = isHovered ? (ratio * 12 + 2) : (ratio * 7 + 1.5);

                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);

                    // Vibrant Electric Cyan to Royal Blue gradient matching website theme
                    // Head: Electric Cyan (#00F0FF) -> Tail: Royal Blue (#0EA5E9)
                    const r = Math.floor(0 + (1 - ratio) * 14);
                    const g = Math.floor(240 * ratio + (1 - ratio) * 165);
                    const b = 255;
                    ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${ratio * 0.95})`;
                    ctx.lineWidth = lineWidth;
                    ctx.shadowColor = '#00F0FF';
                    ctx.shadowBlur = isHovered ? 20 : 10;
                    ctx.stroke();
                }

                // Electric Cyan Glowing Head Core
                const head = points[0];
                ctx.beginPath();
                ctx.arc(head.x, head.y, isHovered ? 5.5 : 3.5, 0, Math.PI * 2);
                ctx.fillStyle = '#00F0FF';
                ctx.shadowColor = '#00F0FF';
                ctx.shadowBlur = 22;
                ctx.fill();

                ctx.restore();
            }

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            window.removeEventListener('resize', onResize);
            window.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseleave', onLeave);
            cancelAnimationFrame(animationFrameId);
            observer.disconnect();
        };
    }, [visible]);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'fixed',
                inset: 0,
                pointerEvents: 'none',
                zIndex: 99999,
                opacity: visible ? 1 : 0,
                transition: 'opacity 0.25s ease',
            }}
        />
    );
}
