'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useMemo, useState, useEffect } from 'react';
import * as THREE from 'three';

/* ── Central Futuristic Quantum Core ────────────────────────────── */
function QuantumCore({ mouse }) {
    const meshRef = useRef();
    const wireRef = useRef();
    const innerRef = useRef();

    useFrame((state) => {
        const t = state.clock.elapsedTime;
        
        // Dynamic dual rotations
        if (meshRef.current) {
            meshRef.current.rotation.x = t * 0.25;
            meshRef.current.rotation.y = t * 0.35;
            
            // Interactive mouse tilt
            meshRef.current.rotation.x = THREE.MathUtils.lerp(
                meshRef.current.rotation.x,
                t * 0.25 + mouse.current[1] * 0.6,
                0.05
            );
            meshRef.current.rotation.y = THREE.MathUtils.lerp(
                meshRef.current.rotation.y,
                t * 0.35 + mouse.current[0] * 0.6,
                0.05
            );
        }

        if (wireRef.current) {
            wireRef.current.rotation.x = -t * 0.3;
            wireRef.current.rotation.y = -t * 0.4;
            wireRef.current.rotation.z = t * 0.15;
            // Pulse scale
            const scale = 1.05 + Math.sin(t * 2) * 0.04;
            wireRef.current.scale.set(scale, scale, scale);
        }

        if (innerRef.current) {
            innerRef.current.rotation.y = t * 0.8;
            innerRef.current.rotation.z = -t * 0.5;
            const innerScale = 0.6 + Math.sin(t * 3) * 0.08;
            innerRef.current.scale.set(innerScale, innerScale, innerScale);
        }
    });

    return (
        <group>
            {/* Outer Cyber Polyhedron Shell */}
            <mesh ref={meshRef}>
                <icosahedronGeometry args={[1.5, 0]} />
                <meshStandardMaterial
                    color="#031525"
                    roughness={0.1}
                    metalness={0.9}
                    transparent
                    opacity={0.7}
                    wireframe={false}
                />
            </mesh>

            {/* Glowing Holographic Wireframe Cage */}
            <mesh ref={wireRef}>
                <icosahedronGeometry args={[1.7, 1]} />
                <meshStandardMaterial
                    color="#00F0FF"
                    wireframe
                    emissive="#00E5FF"
                    emissiveIntensity={1.2}
                    transparent
                    opacity={0.85}
                />
            </mesh>

            {/* Pulsing Core Energy Orb */}
            <mesh ref={innerRef}>
                <octahedronGeometry args={[0.9, 0]} />
                <meshStandardMaterial
                    color="#38BDF8"
                    emissive="#0EA5E9"
                    emissiveIntensity={2.5}
                    roughness={0.2}
                    wireframe
                />
            </mesh>
        </group>
    );
}

/* ── Orbiting Cyber Tech Shards (Floating Data Nodes) ─────────────── */
function OrbitingNodes({ count = 12 }) {
    const groupRef = useRef();

    const nodes = useMemo(() => {
        return Array.from({ length: count }, (_, i) => {
            const angle = (i / count) * Math.PI * 2;
            const dist = 2.2 + (i % 3) * 0.35;
            const yOffset = ((i % 4) - 1.5) * 0.45;
            return {
                baseAngle: angle,
                dist,
                yOffset,
                speed: 0.4 + (i % 2) * 0.3,
                size: 0.08 + (i % 3) * 0.04,
                color: i % 2 === 0 ? '#00F0FF' : '#38BDF8'
            };
        });
    }, [count]);

    useFrame((state) => {
        if (!groupRef.current) return;
        const t = state.clock.elapsedTime;
        groupRef.current.children.forEach((child, i) => {
            const n = nodes[i];
            const currentAngle = n.baseAngle + t * n.speed * 0.5;
            child.position.x = Math.cos(currentAngle) * n.dist;
            child.position.z = Math.sin(currentAngle) * n.dist;
            child.position.y = n.yOffset + Math.sin(t * 1.5 + i) * 0.25;
            child.rotation.x = t * 1.5;
            child.rotation.y = t * 2;
        });
    });

    return (
        <group ref={groupRef}>
            {nodes.map((n, i) => (
                <mesh key={i}>
                    <octahedronGeometry args={[n.size, 0]} />
                    <meshStandardMaterial
                        color={n.color}
                        emissive={n.color}
                        emissiveIntensity={1.8}
                    />
                </mesh>
            ))}
        </group>
    );
}

/* ── Quantum Energy Particle Swarm ──────────────────────────────── */
function EnergyParticleSwarm({ count = 550 }) {
    const pointsRef = useRef();

    const [positions, initialAngles] = useMemo(() => {
        const pos = new Float32Array(count * 3);
        const angles = [];
        for (let i = 0; i < count; i++) {
            const radius = 1.2 + Math.random() * 2.8;
            const theta = Math.random() * Math.PI * 2;
            const phi = (Math.random() - 0.5) * Math.PI;

            pos[i * 3] = radius * Math.cos(phi) * Math.cos(theta);
            pos[i * 3 + 1] = radius * Math.sin(phi);
            pos[i * 3 + 2] = radius * Math.cos(phi) * Math.sin(theta);

            angles.push({
                radius,
                theta,
                phi,
                speed: 0.15 + Math.random() * 0.3,
                yDrift: (Math.random() - 0.5) * 0.02
            });
        }
        return [pos, angles];
    }, [count]);

    useFrame((state) => {
        if (!pointsRef.current) return;
        const t = state.clock.elapsedTime;
        const posArray = pointsRef.current.geometry.attributes.position.array;

        for (let i = 0; i < count; i++) {
            const data = initialAngles[i];
            const currentTheta = data.theta + t * data.speed;
            posArray[i * 3] = data.radius * Math.cos(data.phi) * Math.cos(currentTheta);
            posArray[i * 3 + 2] = data.radius * Math.cos(data.phi) * Math.sin(currentTheta);
            posArray[i * 3 + 1] += Math.sin(t * 2 + i) * 0.003;
        }
        pointsRef.current.geometry.attributes.position.needsUpdate = true;
    });

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={positions}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.038}
                color="#00F0FF"
                transparent
                opacity={0.8}
                blending={THREE.AdditiveBlending}
                sizeAttenuation
            />
        </points>
    );
}

/* ── 3D Quantum Rings (Laser Gimbal) ────────────────────────────── */
function LaserGimbal() {
    const ring1 = useRef();
    const ring2 = useRef();

    useFrame((state) => {
        const t = state.clock.elapsedTime;
        if (ring1.current) {
            ring1.current.rotation.x = t * 0.35;
            ring1.current.rotation.y = t * 0.2;
        }
        if (ring2.current) {
            ring2.current.rotation.y = -t * 0.25;
            ring2.current.rotation.z = t * 0.4;
        }
    });

    return (
        <group>
            <mesh ref={ring1}>
                <torusGeometry args={[2.5, 0.008, 16, 120]} />
                <meshBasicMaterial color="#00F0FF" transparent opacity={0.4} />
            </mesh>
            <mesh ref={ring2}>
                <torusGeometry args={[2.8, 0.008, 16, 120]} />
                <meshBasicMaterial color="#38BDF8" transparent opacity={0.25} />
            </mesh>
        </group>
    );
}

/* ── Scene Assembler ────────────────────────────────────────────── */
function CyberScene({ mouse }) {
    return (
        <>
            <ambientLight intensity={0.4} />
            <pointLight position={[5, 5, 5]} intensity={2.5} color="#00F0FF" />
            <pointLight position={[-5, -4, -3]} intensity={1.8} color="#0EA5E9" />
            <pointLight position={[0, -5, 4]} intensity={1.2} color="#38BDF8" />

            <QuantumCore mouse={mouse} />
            <OrbitingNodes count={14} />
            <EnergyParticleSwarm count={500} />
            <LaserGimbal />
        </>
    );
}

/* ── Export Component ───────────────────────────────────────────── */
export default function HeroSphere() {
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

    if (!mounted) {
        return (
            <div style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
            }}>
                <div style={{
                    width: 280,
                    height: 280,
                    borderRadius: '50%',
                    border: '1px solid rgba(0, 240, 255, 0.25)',
                    boxShadow: '0 0 60px rgba(0, 240, 255, 0.15)',
                    animation: 'pulseGlow 2s ease-in-out infinite',
                }} />
            </div>
        );
    }

    return (
        <div style={{ width: '100%', height: '100%', position: 'relative' }}>
            <Canvas
                camera={{ position: [0, 0, 5.8], fov: 48 }}
                gl={{ antialias: true, alpha: true }}
                style={{ background: 'transparent' }}
                dpr={[1, 2]}
            >
                <CyberScene mouse={mouse} />
            </Canvas>
            {/* Tech Radial Aura */}
            <div style={{
                position: 'absolute',
                inset: 0,
                pointerEvents: 'none',
                background: 'radial-gradient(circle at center, rgba(0, 240, 255, 0.12) 0%, rgba(14, 165, 233, 0.05) 50%, transparent 75%)',
            }} />
        </div>
    );
}

