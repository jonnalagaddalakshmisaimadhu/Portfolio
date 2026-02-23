'use client';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Edit2, Trash2, Check } from 'lucide-react';
import type { PortfolioData, Skill } from '@/lib/store';

const CATEGORIES = ['Frontend', 'Backend', 'ML/AI', 'Tools', 'Cloud'] as const;
const CATEGORY_COLORS: Record<string, string> = {
    Frontend: 'var(--accent-cyan)',
    Backend: 'var(--accent-blue)',
    'ML/AI': 'var(--accent-purple)',
    Tools: '#f59e0b',
    Cloud: 'var(--accent-green)',
};

interface Props { data: PortfolioData; isAdmin: boolean; onUpdate: (skills: Skill[]) => void; }

export default function Skills({ data, isAdmin, onUpdate }: Props) {
    const [activeCategory, setActiveCategory] = useState<string>('All');
    const [showModal, setShowModal] = useState(false);
    const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
    const [form, setForm] = useState({ name: '', level: 80, category: 'Frontend' as Skill['category'] });

    const cats = ['All', ...CATEGORIES];
    const filtered = activeCategory === 'All' ? data.skills : data.skills.filter(s => s.category === activeCategory);

    function openAdd() { setForm({ name: '', level: 80, category: 'Frontend' }); setEditingSkill(null); setShowModal(true); }
    function openEdit(s: Skill) { setForm({ name: s.name, level: s.level, category: s.category }); setEditingSkill(s); setShowModal(true); }
    function handleDelete(id: string) { onUpdate(data.skills.filter(s => s.id !== id)); }
    function handleSave() {
        if (!form.name.trim()) return;
        if (editingSkill) {
            onUpdate(data.skills.map(s => s.id === editingSkill.id ? { ...s, ...form } : s));
        } else {
            onUpdate([...data.skills, { id: Date.now().toString(), ...form }]);
        }
        setShowModal(false);
    }

    return (
        <section id="skills" style={{ padding: '100px 24px', background: 'rgba(10,22,40,0.5)', position: 'relative' }}>
            <div className="orb" style={{ width: 500, height: 500, background: 'rgba(0,212,255,0.04)', top: '50%', left: '-10%' }} />

            <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
                {/* Header */}
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                    <div className="section-badge">Technical Skills</div>
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, marginBottom: 12 }}>
                        <h2 className="section-title gradient-text">My Tech Arsenal</h2>
                        {isAdmin && (
                            <button className="btn-primary" onClick={openAdd} style={{ padding: '10px 20px', fontSize: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                                <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Plus size={16} /> Add Skill</span>
                            </button>
                        )}
                    </div>
                    <div style={{ height: 3, width: 60, background: 'linear-gradient(90deg, var(--accent-cyan), transparent)', borderRadius: 100, marginBottom: 40 }} />
                </motion.div>

                {/* Category filter */}
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 48 }}>
                    {cats.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            style={{
                                padding: '8px 18px', borderRadius: 100, border: '1px solid',
                                borderColor: activeCategory === cat ? 'var(--accent-cyan)' : 'var(--border)',
                                background: activeCategory === cat ? 'rgba(0,212,255,0.1)' : 'transparent',
                                color: activeCategory === cat ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                                cursor: 'pointer', fontSize: 13, fontWeight: 600, transition: 'all 0.2s',
                            }}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Skill cards */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
                    <AnimatePresence mode="popLayout">
                        {filtered.map((skill, i) => (
                            <motion.div
                                key={skill.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3, delay: i * 0.04 }}
                                className="card"
                                style={{ padding: 22, position: 'relative', cursor: 'default' }}
                            >
                                {isAdmin && (
                                    <div style={{ position: 'absolute', top: 12, right: 12, display: 'flex', gap: 6 }}>
                                        <button onClick={() => openEdit(skill)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 4 }}><Edit2 size={14} /></button>
                                        <button onClick={() => handleDelete(skill.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444', padding: 4 }}><Trash2 size={14} /></button>
                                    </div>
                                )}
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                                    <span style={{ fontWeight: 600, fontSize: 15 }}>{skill.name}</span>
                                    <span className="font-mono" style={{ fontSize: 13, color: CATEGORY_COLORS[skill.category] || 'var(--accent-cyan)', fontWeight: 700 }}>{skill.level}%</span>
                                </div>
                                <div className="skill-bar">
                                    <motion.div
                                        className="skill-bar-fill"
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${skill.level}%` }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1.2, delay: i * 0.05, ease: 'easeOut' }}
                                        style={{ background: `linear-gradient(90deg, ${CATEGORY_COLORS[skill.category] || 'var(--accent-cyan)'}, var(--accent-blue))` }}
                                    />
                                </div>
                                <div style={{ marginTop: 10 }}>
                                    <span className="tag" style={{ fontSize: 11, borderColor: CATEGORY_COLORS[skill.category] + '40', color: CATEGORY_COLORS[skill.category] }}>{skill.category}</span>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* Add Skill Modal */}
                <AnimatePresence>
                    {showModal && (
                        <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={e => { if (e.target === e.currentTarget) setShowModal(false); }}>
                            <motion.div className="modal-box" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                                    <h3 className="font-grotesk" style={{ fontSize: 20, fontWeight: 700 }}>{editingSkill ? 'Edit Skill' : 'Add Skill'}</h3>
                                    <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={20} /></button>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                                    <div>
                                        <label style={{ fontSize: 13, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Skill Name</label>
                                        <input className="input-field" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. React, PyTorch..." />
                                    </div>
                                    <div>
                                        <label style={{ fontSize: 13, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Proficiency: {form.level}%</label>
                                        <input type="range" min={10} max={100} value={form.level} onChange={e => setForm({ ...form, level: +e.target.value })} style={{ width: '100%', accentColor: 'var(--accent-cyan)' }} />
                                    </div>
                                    <div>
                                        <label style={{ fontSize: 13, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Category</label>
                                        <select className="input-field" value={form.category} onChange={e => setForm({ ...form, category: e.target.value as Skill['category'] })}>
                                            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                                        </select>
                                    </div>
                                    <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                                        <button className="btn-outline" onClick={() => setShowModal(false)} style={{ flex: 1 }}>Cancel</button>
                                        <button className="btn-primary" onClick={handleSave} style={{ flex: 1 }}><span style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}><Check size={16} /> Save</span></button>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}
