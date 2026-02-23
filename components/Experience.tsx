'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Briefcase, Calendar, MapPin, Edit2, Trash2, Check, ExternalLink } from 'lucide-react';
import type { PortfolioData, Experience } from '@/lib/store';

interface Props { data: PortfolioData; isAdmin: boolean; onUpdate: (exp: Experience[]) => void; }

const EMPTY: Omit<Experience, 'id'> = { company: '', role: '', duration: '', description: '', skills: [] };

export default function ExperienceSection({ data, isAdmin, onUpdate }: Props) {
    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing] = useState<Experience | null>(null);
    const [form, setForm] = useState<Omit<Experience, 'id'>>(EMPTY);
    const [skillInput, setSkillInput] = useState('');

    function openAdd() { setForm(EMPTY); setEditing(null); setShowModal(true); }
    function openEdit(e: Experience) { setForm({ company: e.company, role: e.role, duration: e.duration, description: e.description, skills: e.skills }); setEditing(e); setShowModal(true); }
    function handleDelete(id: string) { onUpdate(data.experience.filter(e => e.id !== id)); }
    function handleSave() {
        if (!form.company.trim()) return;
        if (editing) {
            onUpdate(data.experience.map(e => e.id === editing.id ? { id: editing.id, ...form } : e));
        } else {
            onUpdate([...data.experience, { id: Date.now().toString(), ...form }]);
        }
        setShowModal(false);
    }

    return (
        <section id="experience" style={{ padding: '100px 24px', position: 'relative' }}>
            <div className="orb" style={{ width: 400, height: 400, background: 'rgba(79,142,247,0.05)', top: '20%', left: '-10%' }} />
            <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                    <div className="section-badge">Professional Journey</div>
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, marginBottom: 12 }}>
                        <h2 className="section-title gradient-text">Experience</h2>
                        {isAdmin && (
                            <button className="btn-primary" onClick={openAdd} style={{ padding: '10px 20px', fontSize: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                                <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Plus size={16} /> Add Experience</span>
                            </button>
                        )}
                    </div>
                    <div style={{ height: 3, width: 60, background: 'linear-gradient(90deg, var(--accent-cyan), transparent)', borderRadius: 100, marginBottom: 56 }} />
                </motion.div>

                <div style={{ position: 'relative' }}>
                    {/* Vertical Line */}
                    <div style={{ position: 'absolute', left: 24, top: 0, bottom: 0, width: 2, background: 'linear-gradient(to bottom, var(--accent-cyan), var(--accent-blue), transparent)', opacity: 0.3 }} />

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 48 }}>
                        {data.experience.map((exp, i) => (
                            <motion.div
                                key={exp.id}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                style={{ position: 'relative', paddingLeft: 64 }}
                            >
                                {/* Dot */}
                                <div style={{ position: 'absolute', left: 19, top: 0, width: 12, height: 12, borderRadius: '50%', background: 'var(--accent-cyan)', border: '4px solid var(--bg-primary)', zIndex: 2, boxShadow: '0 0 10px var(--accent-cyan)' }} />

                                <div className="card" style={{ padding: 32, position: 'relative' }}>
                                    {isAdmin && (
                                        <div style={{ position: 'absolute', top: 14, right: 12, display: 'flex', gap: 6 }}>
                                            <button onClick={() => openEdit(exp)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 4 }}><Edit2 size={14} /></button>
                                            <button onClick={() => handleDelete(exp.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444', padding: 4 }}><Trash2 size={14} /></button>
                                        </div>
                                    )}

                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16, marginBottom: 16 }}>
                                        <div>
                                            <h3 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>{exp.role}</h3>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--accent-cyan)', fontWeight: 600, fontSize: 15 }}>
                                                <Briefcase size={16} />
                                                {exp.company}
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-muted)', fontSize: 13, background: 'rgba(13,31,60,0.5)', padding: '6px 14px', borderRadius: 8, border: '1px solid var(--border)' }}>
                                            <Calendar size={14} />
                                            {exp.duration}
                                        </div>
                                    </div>

                                    <p style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.8, marginBottom: 20 }}>
                                        {exp.description}
                                    </p>

                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                                        {exp.skills.map(skill => (
                                            <span key={skill} className="tag" style={{ background: 'rgba(0,212,255,0.06)', color: 'var(--accent-cyan)', borderColor: 'rgba(0,212,255,0.2)' }}>
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <AnimatePresence>
                    {showModal && (
                        <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={e => { if (e.target === e.currentTarget) setShowModal(false); }}>
                            <motion.div className="modal-box" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                                    <h3 className="font-grotesk" style={{ fontSize: 20, fontWeight: 700 }}>{editing ? 'Edit Experience' : 'Add Experience'}</h3>
                                    <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={20} /></button>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                                    <div>
                                        <label style={{ fontSize: 13, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Company</label>
                                        <input className="input-field" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} placeholder="Company name" />
                                    </div>
                                    <div>
                                        <label style={{ fontSize: 13, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Role</label>
                                        <input className="input-field" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} placeholder="Your role" />
                                    </div>
                                    <div>
                                        <label style={{ fontSize: 13, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Duration</label>
                                        <input className="input-field" value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })} placeholder="Jan 2026 - Feb 2026" />
                                    </div>
                                    <div>
                                        <label style={{ fontSize: 13, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Description</label>
                                        <textarea className="input-field" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="What did you do?" rows={3} style={{ resize: 'vertical' }} />
                                    </div>
                                    <div>
                                        <label style={{ fontSize: 13, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Skills (Press Enter)</label>
                                        <input className="input-field" value={skillInput} onChange={e => setSkillInput(e.target.value)} onKeyDown={e => {
                                            if (e.key === 'Enter' && skillInput.trim()) {
                                                setForm({ ...form, skills: [...form.skills, skillInput.trim()] });
                                                setSkillInput('');
                                            }
                                        }} placeholder="Add skill..." />
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
                                            {form.skills.map((s, i) => (
                                                <span key={i} className="tag" onClick={() => setForm({ ...form, skills: form.skills.filter((_, idx) => idx !== i) })} style={{ cursor: 'pointer' }}>
                                                    {s} <X size={10} />
                                                </span>
                                            ))}
                                        </div>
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
