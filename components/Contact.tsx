'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Github, Linkedin, Download, MapPin, Send, MessageSquare, Trash2, Clock, User, X } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import type { PortfolioData, Message } from '@/lib/store';

interface Props { data: PortfolioData; isAdmin: boolean; onUpdate: (messages: Message[]) => void; }

export default function Contact({ data, isAdmin, onUpdate }: Props) {
    const { profile, messages } = data;
    const [sent, setSent] = useState(false);
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        const newMessage: Message = {
            id: uuidv4(),
            ...form,
            date: new Date().toLocaleString()
        };

        onUpdate([newMessage, ...messages]);

        setSent(true);
        setTimeout(() => setSent(false), 4000);
        setForm({ name: '', email: '', subject: '', message: '' });
    }

    const contacts = [
        { icon: <Mail size={22} />, label: 'Email', value: profile.email, href: `mailto:${profile.email}`, color: 'var(--accent-cyan)' },
        { icon: <Github size={22} />, label: 'GitHub', value: '@saimadhu', href: profile.github, color: 'var(--text-primary)' },
        { icon: <Linkedin size={22} />, label: 'LinkedIn', value: 'Sai Madhu', href: profile.linkedin, color: 'var(--accent-blue)' },
        { icon: <MapPin size={22} />, label: 'Location', value: profile.location, href: null, color: 'var(--accent-purple)' },
    ];

    return (
        <section id="contact" style={{ padding: '100px 24px', background: 'rgba(10,22,40,0.5)', position: 'relative', overflow: 'hidden' }}>
            <div className="orb" style={{ width: 600, height: 600, background: 'rgba(0,212,255,0.05)', top: '-20%', left: '50%' }} />

            <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                    <div className="section-badge">Get In Touch</div>
                    <h2 className="section-title gradient-text" style={{ marginBottom: 16 }}>Let&apos;s Build Together</h2>
                    <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', marginBottom: 16, maxWidth: 560 }}>
                        I&apos;m always open to exciting opportunities, collaborations, and conversations about AI, engineering, or anything in between.
                    </p>
                    <div style={{ height: 3, width: 60, background: 'linear-gradient(90deg, var(--accent-cyan), transparent)', borderRadius: 100, marginBottom: 64 }} />
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 48 }}>
                    {/* Contact Info */}
                    <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 40 }}>
                            {contacts.map((c, i) => (
                                <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                                    {c.href ? (
                                        <a href={c.href} target="_blank" rel="noopener noreferrer"
                                            className="card"
                                            style={{ padding: '18px 22px', display: 'flex', alignItems: 'center', gap: 18, textDecoration: 'none', cursor: 'pointer' }}
                                        >
                                            <div style={{ width: 48, height: 48, borderRadius: 14, background: `${c.color}15`, border: `1px solid ${c.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: c.color, flexShrink: 0 }}>
                                                {c.icon}
                                            </div>
                                            <div>
                                                <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 500 }}>{c.label}</div>
                                                <div style={{ fontSize: 15, color: 'var(--text-primary)', fontWeight: 600 }}>{c.value}</div>
                                            </div>
                                        </a>
                                    ) : (
                                        <div className="card" style={{ padding: '18px 22px', display: 'flex', alignItems: 'center', gap: 18 }}>
                                            <div style={{ width: 48, height: 48, borderRadius: 14, background: `${c.color}15`, border: `1px solid ${c.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: c.color, flexShrink: 0 }}>
                                                {c.icon}
                                            </div>
                                            <div>
                                                <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 500 }}>{c.label}</div>
                                                <div style={{ fontSize: 15, color: 'var(--text-primary)', fontWeight: 600 }}>{c.value}</div>
                                            </div>
                                        </div>
                                    )}
                                </motion.div>
                            ))}
                        </div>

                        {/* Resume Download */}
                        <motion.a
                            href={profile.resumeUrl}
                            download
                            className="btn-primary"
                            style={{ display: 'inline-flex', alignItems: 'center', gap: 10, textDecoration: 'none', padding: '14px 28px' }}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                <Download size={18} /> Download Resume
                            </span>
                        </motion.a>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                        <div className="card" style={{ padding: 32 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                                <MessageSquare size={20} color="var(--accent-cyan)" />
                                <h3 className="font-grotesk" style={{ fontSize: 18, fontWeight: 700 }}>Send a Message</h3>
                            </div>

                            {sent ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    style={{ textAlign: 'center', padding: '40px 20px' }}
                                >
                                    <div style={{ fontSize: 48, marginBottom: 16 }}>🚀</div>
                                    <h4 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8, color: 'var(--accent-green)' }}>Message Sent!</h4>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>I&apos;ll get back to you soon.</p>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                                        <div>
                                            <label style={{ fontSize: 13, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Name</label>
                                            <input className="input-field" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
                                        </div>
                                        <div>
                                            <label style={{ fontSize: 13, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Email</label>
                                            <input className="input-field" type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="your@email.com" />
                                        </div>
                                    </div>
                                    <div>
                                        <label style={{ fontSize: 13, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Subject</label>
                                        <input className="input-field" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} placeholder="What's this about?" />
                                    </div>
                                    <div>
                                        <label style={{ fontSize: 13, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Message</label>
                                        <textarea className="input-field" required rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell me about your project..." style={{ resize: 'vertical' }} />
                                    </div>
                                    <motion.button
                                        type="submit"
                                        className="btn-primary"
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        style={{ width: '100%', padding: '14px', fontSize: 15 }}
                                    >
                                        <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                                            <Send size={17} /> Send Message
                                        </span>
                                    </motion.button>
                                </form>
                            )}
                        </div>
                    </motion.div>
                </div>

                {/* Admin Messages View */}
                <AnimatePresence>
                    {isAdmin && (
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 30 }}
                            style={{ marginTop: 80, padding: 32, background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 24 }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                    <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(239,68,68,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ef4444' }}>
                                        <MessageSquare size={20} />
                                    </div>
                                    <h3 className="font-grotesk" style={{ fontSize: 24, fontWeight: 700 }}>User Messages ({messages?.length || 0})</h3>
                                </div>
                                {messages.length > 0 && (
                                    <button
                                        onClick={() => onUpdate([])}
                                        style={{ background: 'none', border: 'none', color: '#ef4444', fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}
                                    >
                                        <Trash2 size={14} /> Clear All
                                    </button>
                                )}
                            </div>

                            {(!messages || messages.length === 0) ? (
                                <div style={{ textAlign: 'center', padding: '60px 0', border: '1px dashed var(--border)', borderRadius: 16 }}>
                                    <p style={{ color: 'var(--text-muted)' }}>No messages yet.</p>
                                </div>
                            ) : (
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 20 }}>
                                    {messages.map((m) => (
                                        <div key={m.id} className="card" style={{ padding: 24, position: 'relative' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                                                <div style={{ display: 'flex', gap: 12 }}>
                                                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--bg-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-cyan)' }}>
                                                        <User size={18} />
                                                    </div>
                                                    <div>
                                                        <h4 style={{ fontSize: 15, fontWeight: 700, margin: 0 }}>{m.name}</h4>
                                                        <a href={`mailto:${m.email}`} style={{ fontSize: 12, color: 'var(--accent-cyan)', textDecoration: 'none' }}>{m.email}</a>
                                                    </div>
                                                </div>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-muted)', fontSize: 11 }}>
                                                    <Clock size={10} /> {m.date}
                                                </div>
                                            </div>
                                            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 16 }}>
                                                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 8 }}>{m.subject}</div>
                                                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>{m.message}</p>
                                            </div>
                                            <button
                                                onClick={() => onUpdate(messages.filter(msg => msg.id !== m.id))}
                                                style={{ position: 'absolute', top: 20, right: 20, background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 4 }}
                                                title="Delete message"
                                            >
                                                <X size={14} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}
