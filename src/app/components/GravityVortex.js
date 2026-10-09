'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useMemo, useState, useEffect } from 'react';
import * as THREE from 'three';

/* ── Custom GLSL Shader Material for Krea AI Style Gravity Vortex ── */
const VortexShaderMaterial = {
    uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
    },
    vertexShader: `
        uniform float uTime;
        uniform vec2 uMouse;

        attribute float aScale;
        attribute float aAngle;
        attribute float aRadius;
        attribute float aSpeed;
        attribute vec3 aColor;

        varying vec3 vColor;
        varying float vAlpha;

        void main() {
            vColor = aColor;

            // Spiral vortex rotation based on time and distance
            float angle = aAngle + uTime * aSpeed * 0.4;
            float r = aRadius;

            // Base position in spiral galaxy disk
            vec3 pos = vec3(
                cos(angle) * r,
                sin(angle * 1.5 + uTime * 0.25) * 0.3,
                sin(angle) * r
            );

            // Gravitational distortion towards mouse cursor in 3D projection
            vec3 mouseWorld = vec3(uMouse.x * 5.2, uMouse.y * 3.2, 0.0);
            vec3 toMouse = mouseWorld - pos;
            float dist = length(toMouse);

            // Gravity pull + swirl warp near cursor
            float pullFactor = smoothstep(3.5, 0.2, dist) * 1.8;
            vec3 swirl = vec3(-toMouse.z, 0.0, toMouse.x) * 0.45;
            pos += normalize(toMouse + swirl) * pullFactor;

            // Surface ripple undulation
            pos.y += sin(length(pos.xz) * 2.2 - uTime * 1.4) * 0.18;

            vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
            gl_Position = projectionMatrix * mvPosition;

            // Size attenuation with rich glowing depth
            gl_PointSize = (aScale * 52.0) / -mvPosition.z;

            // Maximum luminous alpha for vivid additive glow
            vAlpha = smoothstep(0.08, 0.9, r) * (0.85 + 0.65 * pullFactor);
        }
    `,
    fragmentShader: `
        varying vec3 vColor;
        varying float vAlpha;

        void main() {
            // Draw soft-glowing spherical particle with exponential falloff
            float dist = length(gl_PointCoord - vec2(0.5));
            if (dist > 0.5) discard;

            // High-luminance soft neon core falloff
            float glow = pow(1.0 - (dist * 2.0), 1.8);

            gl_FragColor = vec4(vColor, glow * vAlpha);
        }
    `,
};

function VortexParticles({ mouse }) {
    const pointsRef = useRef();
    const materialRef = useRef();
    const count = 14000; // Dense 14,000 particle galaxy

    const [positions, scales, angles, radii, speeds, colors] = useMemo(() => {
        const pos = new Float32Array(count * 3);
        const sc = new Float32Array(count);
        const ang = new Float32Array(count);
        const rad = new Float32Array(count);
        const spd = new Float32Array(count);
        const col = new Float32Array(count * 3);

        // Exact requested palette: Neon Cyan (#00f2fe), Electric Purple (#9333ea), Pure White (#ffffff)
        const white = new THREE.Color('#ffffff');
        const neonCyan = new THREE.Color('#00f2fe');
        const electricPurple = new THREE.Color('#9333ea');

        for (let i = 0; i < count; i++) {
            const branch = i % 3;
            const branchAngle = (branch * 2 * Math.PI) / 3;
            const r = Math.pow(Math.random(), 0.6) * 4.8 + 0.15;
            const theta = branchAngle + r * 1.35 + (Math.random() - 0.5) * 0.45;

            pos[i * 3] = Math.cos(theta) * r;
            pos[i * 3 + 1] = (Math.random() - 0.5) * 0.4;
            pos[i * 3 + 2] = Math.sin(theta) * r;

            sc[i] = Math.random() * 0.95 + 0.35;
            ang[i] = theta;
            rad[i] = r;
            spd[i] = (0.55 / (r + 0.35)) * (0.8 + Math.random() * 0.4);

            // Radiant gradient mixture: Core White/Cyan -> Mid Cyan -> Outer Electric Purple (#9333ea)
            const mixedColor = new THREE.Color();
            const colorRatio = r / 4.8;
            if (colorRatio < 0.22) {
                // Dense luminous center: Pure White (#ffffff) blending into Neon Cyan (#00f2fe)
                mixedColor.lerpColors(white, neonCyan, colorRatio / 0.22);
            } else if (colorRatio < 0.58) {
                // Mid spiral arms: Neon Cyan (#00f2fe) transitioning into Electric Purple (#9333ea)
                mixedColor.lerpColors(neonCyan, electricPurple, (colorRatio - 0.22) / 0.36);
            } else {
                // Outer galaxy arms: Deep Electric Purple (#9333ea)
                mixedColor.copy(electricPurple);
            }

            col[i * 3] = mixedColor.r;
            col[i * 3 + 1] = mixedColor.g;
            col[i * 3 + 2] = mixedColor.b;
        }

        return [pos, sc, ang, rad, spd, col];
    }, [count]);

    const customMaterial = useMemo(() => {
        return new THREE.ShaderMaterial({
            uniforms: THREE.UniformsUtils.clone(VortexShaderMaterial.uniforms),
            vertexShader: VortexShaderMaterial.vertexShader,
            fragmentShader: VortexShaderMaterial.fragmentShader,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
        });
    }, []);

    useFrame((state) => {
        if (!materialRef.current) return;
        const mat = materialRef.current;
        mat.uniforms.uTime.value = state.clock.elapsedTime;

        mat.uniforms.uMouse.value.x = THREE.MathUtils.lerp(
            mat.uniforms.uMouse.value.x,
            mouse.current[0],
            0.06
        );
        mat.uniforms.uMouse.value.y = THREE.MathUtils.lerp(
            mat.uniforms.uMouse.value.y,
            mouse.current[1],
            0.06
        );

        if (pointsRef.current) {
            pointsRef.current.rotation.y = state.clock.elapsedTime * 0.045;
            pointsRef.current.rotation.x = 0.58 + Math.sin(state.clock.elapsedTime * 0.2) * 0.05;
        }
    });

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
                <bufferAttribute attach="attributes-aScale" count={count} array={scales} itemSize={1} />
                <bufferAttribute attach="attributes-aAngle" count={count} array={angles} itemSize={1} />
                <bufferAttribute attach="attributes-aRadius" count={count} array={radii} itemSize={1} />
                <bufferAttribute attach="attributes-aSpeed" count={count} array={speeds} itemSize={1} />
                <bufferAttribute attach="attributes-aColor" count={count} array={colors} itemSize={3} />
            </bufferGeometry>
            <primitive object={customMaterial} ref={materialRef} attach="material" />
        </points>
    );
}

export default function GravityVortex() {
    const [mounted, setMounted] = useState(false);
    const mouse = useRef([0, 0]);

    useEffect(() => {
        setMounted(true);
        const onMove = (e) => {
            mouse.current = [
                (e.clientX / window.innerWidth) * 2 - 1,
                -(e.clientY / window.innerHeight) * 2 + 1,
            ];
        };
        window.addEventListener('mousemove', onMove, { passive: true });
        return () => window.removeEventListener('mousemove', onMove);
    }, []);

    if (!mounted) return null;

    return (
        <div
            style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                zIndex: 0,
            }}
        >
            <Canvas
                camera={{ position: [0, 2.2, 5.0], fov: 50 }}
                gl={{ antialias: true, alpha: true }}
                style={{ background: 'transparent' }}
                dpr={[1, 1.5]}
            >
                <VortexParticles mouse={mouse} />
            </Canvas>
        </div>
    );
}
