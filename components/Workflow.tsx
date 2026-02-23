'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Cpu, Code, Database, Search, Rocket, Edit2, Trash2, Check, RotateCcw } from 'lucide-react';
import type { PortfolioData, WorkflowStep } from '@/lib/store';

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
        <section id="workflow" style={{ padding: '120px 24px', position: 'relative', overflow: 'hidden' }}>
            {/* Decorative background elements */}
            <div className="orb" style={{ width: 600, height: 600, background: 'rgba(0,212,255,0.03)', top: '10%', right: '-10%' }} />
            <div className="orb" style={{ width: 400, height: 400, background: 'rgba(79,142,247,0.03)', bottom: '10%', left: '-5%' }} />

            <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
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
                                            border: '1px solid var(--border)',
                                            borderRadius: 20,
                                            boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
                                            transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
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
                #workflow .card:hover {
                    box-shadow: 0 15px 50px -10px var(--glow-cyan);
                    border-color: var(--accent-cyan);
                    transform: translateY(-5px) scale(1.02);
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
