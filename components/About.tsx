'use client';
import { motion } from 'framer-motion';
import { Brain, Code2, Zap, Globe } from 'lucide-react';
import type { PortfolioData } from '@/lib/store';

interface Props { data: PortfolioData; isAdmin: boolean; onEdit: (key: string, value: string) => void; }

const icons = [<Brain key="b" size={24} />, <Code2 key="c" size={24} />, <Zap key="z" size={24} />, <Globe key="g" size={24} />];

export default function About({ data, isAdmin, onEdit }: Props) {
    const { about } = data;

    return (
        <section id="about" style={{ padding: '100px 24px', position: 'relative', overflow: 'hidden' }}>
            <div className="orb" style={{ width: 400, height: 400, background: 'rgba(124,58,237,0.05)', top: 0, right: 0 }} />

            <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <div className="section-badge">About Me</div>
                    <h2 className="section-title gradient-text" style={{ marginBottom: 16 }}>
                        {about.headline}
                    </h2>
                    <div style={{ height: 3, width: 60, background: 'linear-gradient(90deg, var(--accent-cyan), transparent)', borderRadius: 100, marginBottom: 48 }} />
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 48, alignItems: 'center' }}>
                    {/* Description */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.9, marginBottom: 32 }}>
                            {about.description}
                        </p>

                        {/* Highlights */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                            {[
                                'Specialized in building real-world, scalable production systems',
                                'Deep expertise in ML model deployment and MLOps',
                                'Passionate about AI that solves meaningful problems',
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.3 + i * 0.1 }}
                                    style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}
                                >
                                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-cyan)', marginTop: 8, flexShrink: 0, boxShadow: '0 0 8px var(--accent-cyan)' }} />
                                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{item}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.3 }}
                    >
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                            {about.stats.map((stat, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ scale: 1.03 }}
                                    className="card"
                                    style={{ padding: 28, textAlign: 'center', position: 'relative', overflow: 'hidden' }}
                                >
                                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-blue))' }} />
                                    <div className="font-grotesk gradient-text" style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 800, lineHeight: 1 }}>{stat.value}</div>
                                    <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 8, fontWeight: 500 }}>{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Decorative icons */}
                        <div style={{ display: 'flex', gap: 16, marginTop: 24, justifyContent: 'center' }}>
                            {icons.map((icon, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ y: -4, scale: 1.1 }}
                                    style={{ width: 52, height: 52, borderRadius: 14, background: 'var(--bg-card)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-cyan)', cursor: 'default' }}
                                >
                                    {icon}
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
