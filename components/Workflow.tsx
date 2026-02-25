'use client';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { Plus, X, Cpu, Code, Database, Search, Rocket, Edit2, Trash2, Check, RotateCcw } from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, PerspectiveCamera, Text } from '@react-three/drei';
import type { PortfolioData, WorkflowStep } from '@/lib/store';
import * as THREE from 'three';

// --- PLACEHOLDER ROBOT COMPONENT ---
function PlaceholderRobot({ scrollProgress }: { scrollProgress: any }) {
    const robotRef = useRef<THREE.Group>(null);
    const nervesRef = useRef<THREE.MeshStandardMaterial>(null);

    const aiTextProps: any = {
        fontSize: 0.5,
        color: "#ffffff",
        anchorX: "center",
        anchorY: "middle",
        outlineWidth: 0.02,
        outlineColor: "#00d4ff"
    };

    const mlTextProps: any = {
        fontSize: 0.5,
        color: "#ffffff",
        anchorX: "center",
        anchorY: "middle",
        outlineWidth: 0.02,
        outlineColor: "#e02aff" // Purple for ML
    };

    useFrame((state) => {
        if (!robotRef.current) return;
        const currentScroll = scrollProgress.get();

        // Appearance logic: scale up as user enters, scale down as user leaves
        const appear = THREE.MathUtils.smoothstep(currentScroll, 0, 0.12);
        const disappear = 1 - THREE.MathUtils.smoothstep(currentScroll, 0.88, 1);
        const visibility = appear * disappear;

        robotRef.current.scale.setScalar(visibility);

        // Adjusted range to move smoothly alongside the cards
        robotRef.current.position.y = THREE.MathUtils.lerp(5, -5, currentScroll);

        // Tumbling rotation
        robotRef.current.rotation.y = state.clock.elapsedTime * 0.4;
        robotRef.current.rotation.x = state.clock.elapsedTime * 0.2;

        // Pulsating logic for "nerves" (blinking slowly and brightening)
        const pulse = Math.sin(state.clock.elapsedTime * 2.5) * 0.5 + 0.5; // 0 to 1
        if (nervesRef.current) {
            nervesRef.current.emissiveIntensity = (0.5 + pulse * 2.5) * visibility;
            nervesRef.current.opacity = (0.2 + pulse * 0.8) * visibility;
        }
    });

    return (
        <group ref={robotRef} position={[0, 7, -2]}>
            <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
                {/* Main Cube Body (Glass-like professional look) */}
                <mesh castShadow>
                    <boxGeometry args={[1, 1, 1]} />
                    <meshPhysicalMaterial
                        color="#060b19"
                        metalness={1}
                        roughness={0.1}
                        transparent={true}
                        opacity={0.85}
                        clearcoat={1}
                        clearcoatRoughness={0.1}
                    />
                </mesh>

                {/* "Nerves" - Wireframe mesh encapsulating the cube */}
                <mesh>
                    <boxGeometry args={[1.05, 1.05, 1.05, 4, 4, 4]} />
                    <meshStandardMaterial
                        ref={nervesRef}
                        color="#00d4ff"
                        emissive="#00d4ff"
                        wireframe={true}
                        transparent={true}
                        blending={THREE.AdditiveBlending}
                    />
                </mesh>

                {/* Text "AI" on all 4 sides */}
                <Text position={[0, 0, 0.51]} rotation={[0, 0, 0]} {...aiTextProps}>
                    AI
                    <meshBasicMaterial toneMapped={false} />
                </Text>
                <Text position={[0, 0, -0.51]} rotation={[0, Math.PI, 0]} {...aiTextProps}>
                    AI
                    <meshBasicMaterial toneMapped={false} />
                </Text>
                <Text position={[0.51, 0, 0]} rotation={[0, Math.PI / 2, 0]} {...aiTextProps}>
                    AI
                    <meshBasicMaterial toneMapped={false} />
                </Text>
                <Text position={[-0.51, 0, 0]} rotation={[0, -Math.PI / 2, 0]} {...aiTextProps}>
                    AI
                    <meshBasicMaterial toneMapped={false} />
                </Text>

                {/* Text "ML" on Top and Bottom */}
                <Text position={[0, 0.51, 0]} rotation={[-Math.PI / 2, 0, 0]} {...mlTextProps}>
                    ML
                    <meshBasicMaterial toneMapped={false} />
                </Text>
                <Text position={[0, -0.51, 0]} rotation={[Math.PI / 2, 0, 0]} {...mlTextProps}>
                    ML
                    <meshBasicMaterial toneMapped={false} />
                </Text>

                {/* Inner glowing lights */}
                <pointLight color="#00d4ff" intensity={2} distance={5} />
                <pointLight color="#e02aff" intensity={2} distance={5} />
            </Float>
        </group>
    );
}

interface Props { data: PortfolioData; isAdmin: boolean; onUpdate: (workflow: WorkflowStep[]) => void; }
const EMPTY: Omit<WorkflowStep, 'id'> = { title: '', description: '' };

const workflowIcons = [
    <Search key="1" size={24} color="var(--accent-cyan)" />,
    <RotateCcw key="2" size={24} color="var(--accent-blue)" />,
    <Cpu key="3" size={24} color="var(--accent-purple)" />,
    <Database key="4" size={24} color="var(--accent-green)" />,
    <Check key="5" size={24} color="var(--accent-cyan)" />,
    <Rocket key="6" size={24} color="var(--accent-blue)" />,
];

export default function Workflow({ data, isAdmin, onUpdate }: Props) {
    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing] = useState<WorkflowStep | null>(null);
    const [form, setForm] = useState<Omit<WorkflowStep, 'id'>>(EMPTY);
    const [mounted, setMounted] = useState(false);
    useEffect(() => { setMounted(true); }, []);

    const sectionRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start center", "end center"]
    });

    function openAdd() { setForm(EMPTY); setEditing(null); setShowModal(true); }
    function openEdit(w: WorkflowStep) { setForm({ title: w.title, description: w.description }); setEditing(w); setShowModal(true); }
    function handleDelete(id: string) { onUpdate(data.workflow.filter(w => w.id !== id)); }
    function handleSave() {
        if (!form.title.trim()) return;
        if (editing) {
            onUpdate(data.workflow.map(w => w.id === editing.id ? { id: editing.id, ...form } : w));
        } else {
            onUpdate([...data.workflow, { id: Date.now().toString(), ...form }]);
        }
        setShowModal(false);
    }

    return (
        <section ref={sectionRef} id="workflow" style={{ padding: '120px 24px', position: 'relative', overflow: 'hidden' }}>
            {/* 3D CANVAS OVERLAY ALONG THE BACK OF THE CONTENT */}
            {mounted && (
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 1 }}>
                    <Canvas shadows dpr={[1, 2]}>
                        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
                        <ambientLight intensity={0.5} />
                        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#00d4ff" />
                        <directionalLight position={[-10, 10, -5]} intensity={1} color="#e02aff" />
                        <Environment preset="city" />

                        <PlaceholderRobot scrollProgress={scrollYProgress} />
                    </Canvas>
                </div>
            )}

            {/* Decorative background elements */}
            <div className="orb" style={{ width: 600, height: 600, background: 'rgba(0,212,255,0.03)', top: '10%', right: '-10%', zIndex: -1 }} />
            <div className="orb" style={{ width: 400, height: 400, background: 'rgba(79,142,247,0.03)', bottom: '10%', left: '-5%', zIndex: -1 }} />

            <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 10 }}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    style={{ textAlign: 'center', marginBottom: 100 }}
                >
                    <div className="section-badge" style={{ margin: '0 auto 20px' }}>Operational Tree</div>
                    <h2 className="section-title gradient-text" style={{ marginBottom: 16 }}>AI-Accelerated Workflow</h2>
                    <p style={{ color: 'var(--text-secondary)', maxWidth: 600, margin: '0 auto', fontSize: 16, lineHeight: 1.6 }}>
                        A systematic approach integrating cutting-edge AI tools with robust engineering principles to deliver excellence at speed.
                    </p>
                    <div style={{ height: 3, width: 80, background: 'linear-gradient(90deg, transparent, var(--accent-cyan), transparent)', borderRadius: 100, margin: '24px auto 0' }} />
                </motion.div>

                {isAdmin && (
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 60 }}>
                        <button className="btn-primary" onClick={openAdd} style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: 10 }}>
                            <Plus size={18} /> Add Logic Branch
                        </button>
                    </div>
                )}

                {/* The Tree Structure */}
                <div style={{ position: 'relative' }}>

                    {/* Main Trunk (Center Line) */}
                    <div style={{
                        position: 'absolute',
                        left: '50%',
                        top: 0,
                        bottom: 0,
                        width: 2,
                        background: 'linear-gradient(to bottom, var(--accent-cyan), var(--accent-blue), var(--accent-purple), transparent)',
                        transform: 'translateX(-50%)',
                        opacity: 0.4
                    }} />

                    {/* Workflow Nodes */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                        {data.workflow.map((step, i) => {
                            const isLeft = i % 2 === 0;
                            return (
                                <div key={step.id} style={{
                                    display: 'flex',
                                    justifyContent: isLeft ? 'flex-start' : 'flex-end',
                                    position: 'relative',
                                    padding: '40px 0',
                                    width: '100%'
                                }}>
                                    {/* Branch Link */}
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: '40px' }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.8, delay: i * 0.2 }}
                                        style={{
                                            position: 'absolute',
                                            top: '50%',
                                            left: isLeft ? 'auto' : 'calc(50% - 40px)',
                                            right: isLeft ? 'calc(50% - 40px)' : 'auto',
                                            height: 2,
                                            background: isLeft ? 'linear-gradient(to left, var(--accent-cyan), transparent)' : 'linear-gradient(to right, var(--accent-cyan), transparent)',
                                            transform: 'translateY(-50%)',
                                            zIndex: 1
                                        }}
                                    />

                                    {/* Center Dot */}
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        whileInView={{ scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ type: 'spring', stiffness: 200, delay: i * 0.2 }}
                                        style={{
                                            position: 'absolute',
                                            left: '50%',
                                            top: '50%',
                                            width: 12,
                                            height: 12,
                                            background: 'var(--bg-primary)',
                                            border: '3px solid var(--accent-cyan)',
                                            borderRadius: '50%',
                                            transform: 'translate(-50%, -50%)',
                                            zIndex: 5,
                                            boxShadow: '0 0 15px var(--accent-cyan)'
                                        }}
                                    />

                                    {/* Card */}
                                    <motion.div
                                        initial={{ opacity: 0, x: isLeft ? -50 : 50, scale: 0.95 }}
                                        whileInView={{ opacity: 1, x: 0, scale: 1 }}
                                        viewport={{ once: true, margin: '-10% 0px' }}
                                        transition={{ duration: 0.6, delay: i * 0.2 }}
                                        style={{ width: 'calc(50% - 60px)', position: 'relative', zIndex: 10 }}
                                    >
                                        <div className="card" style={{
                                            padding: 24,
                                            background: 'rgba(13, 31, 60, 0.4)',
                                            backdropFilter: 'blur(12px)',
                                            border: '1px solid rgba(0, 212, 255, 0.3)',
                                            borderRadius: 24,
                                            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4), 0 0 10px rgba(0, 212, 255, 0.1)',
                                            transition: 'all 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
                                            position: 'relative',
                                            overflow: 'hidden'
                                        }}>
                                            {isAdmin && (
                                                <div style={{ position: 'absolute', top: 16, right: 16, display: 'flex', gap: 8 }}>
                                                    <button onClick={() => openEdit(step)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 4 }}><Edit2 size={14} /></button>
                                                    <button onClick={() => handleDelete(step.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444', padding: 4 }}><Trash2 size={14} /></button>
                                                </div>
                                            )}

                                            <div style={{ display: 'flex', gap: 18, alignItems: 'flex-start' }}>
                                                <div style={{
                                                    width: 52,
                                                    height: 52,
                                                    borderRadius: 16,
                                                    background: 'rgba(0, 212, 255, 0.1)',
                                                    border: '1px solid rgba(0, 212, 255, 0.2)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    flexShrink: 0,
                                                    boxShadow: 'inset 0 0 12px rgba(0, 212, 255, 0.1)'
                                                }}>
                                                    {workflowIcons[i % workflowIcons.length]}
                                                </div>
                                                <div>
                                                    <h3 className="font-grotesk" style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8, letterSpacing: '-0.01em' }}>
                                                        {step.title}
                                                    </h3>
                                                    <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6, opacity: 0.9 }}>
                                                        {step.description}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Modals */}
                <AnimatePresence>
                    {showModal && (
                        <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={e => { if (e.target === e.currentTarget) setShowModal(false); }}>
                            <motion.div className="modal-box" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                                    <h3 className="font-grotesk" style={{ fontSize: 20, fontWeight: 700 }}>{editing ? 'Modify Branch' : 'New Logic Branch'}</h3>
                                    <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={20} /></button>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                                    <div>
                                        <label style={{ fontSize: 13, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Process Title</label>
                                        <input className="input-field" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="E.g. Neural Integration" />
                                    </div>
                                    <div>
                                        <label style={{ fontSize: 13, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Logic Description</label>
                                        <textarea className="input-field" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Describe the workflow step..." rows={4} style={{ resize: 'vertical' }} />
                                    </div>
                                    <div style={{ display: 'flex', gap: 12, marginTop: 10 }}>
                                        <button className="btn-outline" onClick={() => setShowModal(false)} style={{ flex: 1 }}>Cancel</button>
                                        <button className="btn-primary" onClick={handleSave} style={{ flex: 1 }}><span style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}><Check size={16} /> Update Tree</span></button>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <style>{`
                #workflow .card {
                    position: relative;
                }
                #workflow .card::before {
                    content: '';
                    position: absolute;
                    inset: 0;
                    border-radius: 24px;
                    padding: 1.5px;
                    background: linear-gradient(45deg, transparent, rgba(0, 212, 255, 0.5), transparent);
                    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                    mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                    -webkit-mask-composite: xor;
                    mask-composite: exclude;
                    transition: all 0.5s ease;
                    opacity: 0.5;
                }
                #workflow .card:hover {
                    box-shadow: 0 0 30px rgba(0, 212, 255, 0.3), inset 0 0 20px rgba(0, 212, 255, 0.1);
                    border-color: rgba(0, 212, 255, 0.8);
                    transform: translateY(-8px) scale(1.02);
                    background: rgba(13, 31, 60, 0.6) !important;
                }
                #workflow .card:hover::before {
                    background: linear-gradient(45deg, var(--accent-cyan), var(--accent-blue), var(--accent-purple));
                    opacity: 1;
                }
                @media (max-width: 768px) {
                    #workflow .section-title { font-size: 2rem; }
                    #workflow > div > div > div > div {
                        width: calc(100% - 40px) !important;
                        margin-left: 40px !important;
                        justify-content: flex-start !important;
                    }
                    #workflow > div > div > div > div:nth-child(even) {
                        flex-direction: row !important;
                    }
                    #workflow div[style*="left: 50%"] {
                        left: 20px !important;
                    }
                    #workflow div[style*="calc(50% - 40px)"] {
                        left: 20px !important;
                        width: 20px !important;
                    }
                }
            `}</style>
        </section>
    );
}
