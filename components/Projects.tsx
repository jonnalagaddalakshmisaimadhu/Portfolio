'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Github, ExternalLink, Edit2, Trash2, Check, Users, User } from 'lucide-react';
import Image from 'next/image';
import type { PortfolioData, Project } from '@/lib/store';

interface Props { data: PortfolioData; isAdmin: boolean; onUpdate: (projects: Project[]) => void; }

const TAG_COLORS: Record<string, string> = {
    ML: 'var(--accent-purple)', AI: 'var(--accent-purple)', 'Full Stack': 'var(--accent-blue)',
    Web: 'var(--accent-cyan)', MLOps: '#f59e0b', Cloud: 'var(--accent-green)',
    Team: '#f59e0b', Agents: 'var(--accent-green)', FinTech: 'var(--accent-blue)',
    Tool: 'var(--text-secondary)',
};

const EMPTY_PROJECT: Omit<Project, 'id'> = {
    title: '', description: '', techStack: [], githubUrl: '', liveUrl: '', image: '', tags: [], type: 'personal', featured: false,
};

export default function Projects({ data, isAdmin, onUpdate }: Props) {
    const [activeTab, setActiveTab] = useState<'personal' | 'team'>('personal');
    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing] = useState<Project | null>(null);
    const [form, setForm] = useState<Omit<Project, 'id'>>(EMPTY_PROJECT);
    const [techInput, setTechInput] = useState('');
    const [tagInput, setTagInput] = useState('');

    const filtered = data.projects.filter(p => p.type === activeTab);

    function openAdd() { setForm({ ...EMPTY_PROJECT, type: activeTab }); setEditing(null); setTechInput(''); setTagInput(''); setShowModal(true); }
    function openEdit(p: Project) { setForm({ title: p.title, description: p.description, techStack: p.techStack, githubUrl: p.githubUrl || '', liveUrl: p.liveUrl || '', image: p.image || '', tags: p.tags, type: p.type, featured: p.featured || false }); setEditing(p); setTechInput(''); setTagInput(''); setShowModal(true); }
    function handleDelete(id: string) { onUpdate(data.projects.filter(p => p.id !== id)); }
    function handleSave() {
        if (!form.title.trim()) return;
        if (editing) {
            onUpdate(data.projects.map(p => p.id === editing.id ? { id: editing.id, ...form } : p));
        } else {
            onUpdate([...data.projects, { id: Date.now().toString(), ...form }]);
        }
        setShowModal(false);
    }
    function addTech() { if (techInput.trim()) { setForm({ ...form, techStack: [...form.techStack, techInput.trim()] }); setTechInput(''); } }
    function addTag() { if (tagInput.trim()) { setForm({ ...form, tags: [...form.tags, tagInput.trim()] }); setTagInput(''); } }

    return (
        <section id="projects" style={{ padding: '100px 24px', position: 'relative' }}>
            <div className="orb" style={{ width: 500, height: 500, background: 'rgba(0,212,255,0.05)', top: '20%', right: '-10%' }} />
            <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                    <div className="section-badge">Portfolio</div>
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, marginBottom: 12 }}>
                        <h2 className="section-title gradient-text">Featured Projects</h2>
                        {isAdmin && (
                            <button className="btn-primary" onClick={openAdd} style={{ padding: '10px 20px', fontSize: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                                <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Plus size={16} /> Add Project</span>
                            </button>
                        )}
                    </div>
                    <div style={{ height: 3, width: 60, background: 'linear-gradient(90deg, var(--accent-cyan), transparent)', borderRadius: 100, marginBottom: 40 }} />
                </motion.div>

                {/* Tabs */}
                <div style={{ display: 'flex', gap: 4, marginBottom: 48, background: 'var(--bg-card)', borderRadius: 14, padding: 4, width: 'fit-content', border: '1px solid var(--border)' }}>
                    {(['personal', 'team'] as const).map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            style={{
                                padding: '10px 24px', borderRadius: 10, border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: 600,
                                background: activeTab === tab ? 'linear-gradient(135deg, var(--accent-cyan), var(--accent-blue))' : 'transparent',
                                color: activeTab === tab ? '#fff' : 'var(--text-secondary)',
                                transition: 'all 0.3s', display: 'flex', alignItems: 'center', gap: 8,
                            }}
                        >
                            {tab === 'personal' ? <User size={15} /> : <Users size={15} />}
                            {tab === 'personal' ? 'Personal' : 'Team'}
                        </button>
                    ))}
                </div>

                {/* Project cards */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 28 }}>
                    <AnimatePresence mode="popLayout">
                        {filtered.map((project, i) => (
                            <motion.div
                                key={project.id}
                                layout
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.4, delay: i * 0.08 }}
                                className="card"
                                style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
                            >
                                {/* Image area */}
                                <div style={{ height: 180, background: 'linear-gradient(135deg, rgba(0,212,255,0.08), rgba(124,58,237,0.08))', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    {project.image ? (
                                        <Image src={project.image} alt={project.title} fill style={{ objectFit: 'cover' }} />
                                    ) : (
                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
                                            <div style={{ fontSize: 40 }}>
                                                {project.tags.includes('ML') || project.tags.includes('AI') ? '🤖' : '🌐'}
                                            </div>
                                            <div className="font-mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>// {project.type} project</div>
                                        </div>
                                    )}
                                    {project.featured && (
                                        <div style={{ position: 'absolute', top: 12, left: 12, background: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-blue))', borderRadius: 6, padding: '3px 10px', fontSize: 11, fontWeight: 700, color: '#fff' }}>
                                            ⭐ Featured
                                        </div>
                                    )}
                                    {isAdmin && (
                                        <div style={{ position: 'absolute', top: 10, right: 10, display: 'flex', gap: 8 }}>
                                            <button onClick={() => openEdit(project)} style={{ background: 'rgba(13,31,60,0.9)', border: '1px solid var(--border)', borderRadius: 8, cursor: 'pointer', color: 'var(--text-secondary)', padding: '4px 8px', display: 'flex', alignItems: 'center' }}><Edit2 size={13} /></button>
                                            <button onClick={() => handleDelete(project.id)} style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 8, cursor: 'pointer', color: '#ef4444', padding: '4px 8px', display: 'flex', alignItems: 'center' }}><Trash2 size={13} /></button>
                                        </div>
                                    )}
                                </div>

                                {/* Content */}
                                <div style={{ padding: 24, flex: 1, display: 'flex', flexDirection: 'column' }}>
                                    <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 10, lineHeight: 1.3 }}>{project.title}</h3>
                                    <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 16, flex: 1 }}>{project.description}</p>

                                    {/* Tech stack */}
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
                                        {project.techStack.map(tech => (
                                            <span key={tech} className="tag" style={{ fontSize: 11 }}>{tech}</span>
                                        ))}
                                    </div>

                                    {/* Tags */}
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
                                        {project.tags.map(tag => (
                                            <span key={tag} style={{ fontSize: 11, padding: '2px 8px', borderRadius: 4, background: `${TAG_COLORS[tag] || 'var(--text-muted)'}20`, color: TAG_COLORS[tag] || 'var(--text-muted)', fontWeight: 600 }}>{tag}</span>
                                        ))}
                                    </div>

                                    {/* Links */}
                                    <div style={{ display: 'flex', gap: 12 }}>
                                        {project.githubUrl && (
                                            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                                                style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500, padding: '7px 14px', background: 'var(--bg-secondary)', borderRadius: 8, border: '1px solid var(--border)', transition: 'all 0.2s' }}
                                                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = 'var(--accent-cyan)'; el.style.color = 'var(--accent-cyan)'; }}
                                                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = 'var(--border)'; el.style.color = 'var(--text-secondary)'; }}
                                            >
                                                <Github size={14} /> Code
                                            </a>
                                        )}
                                        {project.liveUrl && (
                                            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                                                style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--accent-cyan)', textDecoration: 'none', fontWeight: 500, padding: '7px 14px', background: 'rgba(0,212,255,0.08)', borderRadius: 8, border: '1px solid rgba(0,212,255,0.2)', transition: 'all 0.2s' }}
                                                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(0,212,255,0.15)'; }}
                                                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(0,212,255,0.08)'; }}
                                            >
                                                <ExternalLink size={14} /> Live Demo
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* Add/Edit Project Modal */}
                <AnimatePresence>
                    {showModal && (
                        <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={e => { if (e.target === e.currentTarget) setShowModal(false); }}>
                            <motion.div className="modal-box" style={{ maxWidth: 620 }} initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                                    <h3 className="font-grotesk" style={{ fontSize: 20, fontWeight: 700 }}>{editing ? 'Edit Project' : 'Add Project'}</h3>
                                    <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={20} /></button>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                                    <div>
                                        <label style={{ fontSize: 13, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Title</label>
                                        <input className="input-field" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Project name..." />
                                    </div>
                                    <div>
                                        <label style={{ fontSize: 13, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Description</label>
                                        <textarea className="input-field" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="What does it do?" rows={3} style={{ resize: 'vertical' }} />
                                    </div>
                                    <div>
                                        <label style={{ fontSize: 13, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Tech Stack</label>
                                        <div style={{ display: 'flex', gap: 8 }}>
                                            <input className="input-field" value={techInput} onChange={e => setTechInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && addTech()} placeholder="React, PyTorch... (Enter to add)" />
                                            <button onClick={addTech} className="btn-primary" style={{ padding: '10px 14px', whiteSpace: 'nowrap' }}><span><Plus size={14} /></span></button>
                                        </div>
                                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 8 }}>
                                            {form.techStack.map((t, i) => (
                                                <span key={i} className="tag" style={{ cursor: 'pointer' }} onClick={() => setForm({ ...form, techStack: form.techStack.filter((_, idx) => idx !== i) })}>{t} <X size={10} /></span>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <label style={{ fontSize: 13, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Tags</label>
                                        <div style={{ display: 'flex', gap: 8 }}>
                                            <input className="input-field" value={tagInput} onChange={e => setTagInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && addTag()} placeholder="ML, Web, AI... (Enter to add)" />
                                            <button onClick={addTag} className="btn-primary" style={{ padding: '10px 14px' }}><span><Plus size={14} /></span></button>
                                        </div>
                                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 8 }}>
                                            {form.tags.map((t, i) => (
                                                <span key={i} style={{ fontSize: 11, padding: '2px 8px', borderRadius: 4, background: 'rgba(124,58,237,0.15)', color: 'var(--accent-purple)', cursor: 'pointer' }} onClick={() => setForm({ ...form, tags: form.tags.filter((_, idx) => idx !== i) })}>{t} <X size={10} /></span>
                                            ))}
                                        </div>
                                    </div>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                                        <div>
                                            <label style={{ fontSize: 13, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>GitHub URL</label>
                                            <input className="input-field" value={form.githubUrl} onChange={e => setForm({ ...form, githubUrl: e.target.value })} placeholder="https://github.com/..." />
                                        </div>
                                        <div>
                                            <label style={{ fontSize: 13, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Live Demo URL</label>
                                            <input className="input-field" value={form.liveUrl} onChange={e => setForm({ ...form, liveUrl: e.target.value })} placeholder="https://..." />
                                        </div>
                                    </div>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                                        <div>
                                            <label style={{ fontSize: 13, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Type</label>
                                            <select className="input-field" value={form.type} onChange={e => setForm({ ...form, type: e.target.value as 'personal' | 'team' })}>
                                                <option value="personal">Personal</option>
                                                <option value="team">Team</option>
                                            </select>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'flex-end', paddingBottom: 2 }}>
                                            <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
                                                <input type="checkbox" checked={form.featured || false} onChange={e => setForm({ ...form, featured: e.target.checked })} style={{ width: 16, height: 16, accentColor: 'var(--accent-cyan)' }} />
                                                <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Featured Project</span>
                                            </label>
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                                        <button className="btn-outline" onClick={() => setShowModal(false)} style={{ flex: 1 }}>Cancel</button>
                                        <button className="btn-primary" onClick={handleSave} style={{ flex: 1 }}><span style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}><Check size={16} /> Save Project</span></button>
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
