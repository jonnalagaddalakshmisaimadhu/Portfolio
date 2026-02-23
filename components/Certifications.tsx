'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, ExternalLink, Award, Edit2, Trash2, Check } from 'lucide-react';
import type { PortfolioData, Certification } from '@/lib/store';

interface Props { data: PortfolioData; isAdmin: boolean; onUpdate: (certs: Certification[]) => void; }

const EMPTY: Omit<Certification, 'id'> = { title: '', issuer: '', date: '', credentialUrl: '' };

export default function Certifications({ data, isAdmin, onUpdate }: Props) {
    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing] = useState<Certification | null>(null);
    const [form, setForm] = useState<Omit<Certification, 'id'>>(EMPTY);

    function openAdd() { setForm(EMPTY); setEditing(null); setShowModal(true); }
    function openEdit(c: Certification) { setForm({ title: c.title, issuer: c.issuer, date: c.date, credentialUrl: c.credentialUrl }); setEditing(c); setShowModal(true); }
    function handleDelete(id: string) { onUpdate(data.certifications.filter(c => c.id !== id)); }
    function handleSave() {
        if (!form.title.trim()) return;
        if (editing) {
            onUpdate(data.certifications.map(c => c.id === editing.id ? { id: editing.id, ...form } : c));
        } else {
            onUpdate([...data.certifications, { id: Date.now().toString(), ...form }]);
        }
        setShowModal(false);
    }

    return (
        <section id="certifications" style={{ padding: '100px 24px', position: 'relative' }}>
            <div className="orb" style={{ width: 400, height: 400, background: 'rgba(124,58,237,0.05)', bottom: 0, right: 0 }} />
            <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                    <div className="section-badge">Certifications</div>
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, marginBottom: 12 }}>
                        <h2 className="section-title gradient-text">Credentials & Achievements</h2>
                        {isAdmin && (
                            <button className="btn-primary" onClick={openAdd} style={{ padding: '10px 20px', fontSize: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                                <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Plus size={16} /> Add Certification</span>
                            </button>
                        )}
                    </div>
                    <div style={{ height: 3, width: 60, background: 'linear-gradient(90deg, var(--accent-cyan), transparent)', borderRadius: 100, marginBottom: 56 }} />
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 24 }}>
                    {data.certifications.map((cert, i) => (
                        <motion.div
                            key={cert.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="card"
                            style={{ padding: 28, position: 'relative', overflow: 'hidden' }}
                        >
                            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, var(--accent-purple), var(--accent-blue))' }} />

                            {isAdmin && (
                                <div style={{ position: 'absolute', top: 14, right: 12, display: 'flex', gap: 6 }}>
                                    <button onClick={() => openEdit(cert)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 4 }}><Edit2 size={14} /></button>
                                    <button onClick={() => handleDelete(cert.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444', padding: 4 }}><Trash2 size={14} /></button>
                                </div>
                            )}

                            <div style={{ width: 48, height: 48, borderRadius: 14, background: 'rgba(124,58,237,0.15)', border: '1px solid rgba(124,58,237,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
                                <Award size={22} color="var(--accent-purple)" />
                            </div>

                            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8, lineHeight: 1.4, paddingRight: isAdmin ? 50 : 0 }}>{cert.title}</h3>
                            <p style={{ fontSize: 13, color: 'var(--accent-cyan)', fontWeight: 600, marginBottom: 4 }}>{cert.issuer}</p>
                            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 18 }}>{cert.date}</p>

                            {cert.credentialUrl && (
                                <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer"
                                    style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--accent-blue)', textDecoration: 'none', fontWeight: 500 }}
                                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent-cyan)')}
                                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--accent-blue)')}
                                >
                                    <ExternalLink size={13} /> View Credential
                                </a>
                            )}
                        </motion.div>
                    ))}
                </div>

                <AnimatePresence>
                    {showModal && (
                        <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={e => { if (e.target === e.currentTarget) setShowModal(false); }}>
                            <motion.div className="modal-box" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                                    <h3 className="font-grotesk" style={{ fontSize: 20, fontWeight: 700 }}>{editing ? 'Edit Certification' : 'Add Certification'}</h3>
                                    <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={20} /></button>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                                    {(['title', 'issuer', 'date', 'credentialUrl'] as const).map(field => (
                                        <div key={field}>
                                            <label style={{ fontSize: 13, color: 'var(--text-muted)', display: 'block', marginBottom: 6, textTransform: 'capitalize' }}>{field === 'credentialUrl' ? 'Credential URL' : field}</label>
                                            <input className="input-field" value={(form as any)[field] || ''} onChange={e => setForm({ ...form, [field]: e.target.value })} placeholder={field === 'credentialUrl' ? 'https://...' : `Enter ${field}...`} />
                                        </div>
                                    ))}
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
