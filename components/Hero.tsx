'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react';
import type { PortfolioData } from '@/lib/store';

interface Props { data: PortfolioData; isAdmin: boolean; }

export default function Hero({ data, isAdmin }: Props) {
    const { profile } = data;

    return (
        <section id="hero" className="grid-bg" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', paddingTop: 70 }}>
            {/* Background orbs */}
            <div className="orb" style={{ width: 600, height: 600, background: 'rgba(0,212,255,0.06)', top: -100, left: -200 }} />
            <div className="orb" style={{ width: 500, height: 500, background: 'rgba(124,58,237,0.06)', bottom: -100, right: -100 }} />
            <div className="orb" style={{ width: 300, height: 300, background: 'rgba(79,142,247,0.08)', top: '40%', left: '50%' }} />

            <div style={{ maxWidth: 1200, margin: '0 auto', padding: '80px 24px', width: '100%', position: 'relative', zIndex: 1 }}>
                <div style={{ display: 'flex', gap: 80, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'space-between' }}>

                    {/* Left: Text */}
                    <div style={{ flex: '1 1 500px', maxWidth: 620 }}>
                        {/* Badge */}
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                            <div className="section-badge" style={{ marginBottom: 28 }}>
                                <Sparkles size={12} />
                                {profile.available ? 'Available for opportunities' : 'Currently unavailable'}
                                <span style={{ width: 8, height: 8, borderRadius: '50%', background: profile.available ? 'var(--accent-green)' : 'var(--text-muted)', boxShadow: profile.available ? '0 0 8px var(--accent-green)' : 'none' }} />
                            </div>
                        </motion.div>

                        {/* Name */}
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
                            <h1 className="font-grotesk" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: 12 }}>
                                Hi, I&apos;m{' '}
                                <span className="gradient-text">{profile.name}</span>
                            </h1>
                        </motion.div>

                        {/* Title */}
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
                            <p className="font-mono" style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', color: 'var(--accent-cyan)', marginBottom: 24, opacity: 0.9 }}>
                                &gt; {profile.title}
                            </p>
                        </motion.div>

                        {/* Bio */}
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
                            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 32, maxWidth: 560 }}>
                                {profile.bio}
                            </p>
                        </motion.div>

                        {/* Location */}
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.4 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-muted)', fontSize: 14, marginBottom: 36 }}>
                                <MapPin size={14} />
                                <span>{profile.location}</span>
                            </div>
                        </motion.div>

                        {/* CTAs */}
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }}>
                            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
                                <a href="#projects" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                        View My Work <ArrowRight size={16} />
                                    </span>
                                </a>
                                <a href={profile.resumeUrl} className="btn-outline" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                                    <Download size={16} /> Download CV
                                </a>
                            </div>
                        </motion.div>

                        {/* Social links */}
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.6 }}>
                            <div style={{ display: 'flex', gap: 16, marginTop: 32 }}>
                                {[
                                    { href: profile.github, icon: <Github size={20} />, label: 'GitHub' },
                                    { href: profile.linkedin, icon: <Linkedin size={20} />, label: 'LinkedIn' },
                                    { href: `mailto:${profile.email}`, icon: <Mail size={20} />, label: 'Email' },
                                ].map(s => (
                                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                                        style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--bg-card)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', textDecoration: 'none', transition: 'all 0.2s' }}
                                        onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = 'var(--accent-cyan)'; el.style.color = 'var(--accent-cyan)'; el.style.transform = 'translateY(-3px)'; }}
                                        onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = 'var(--border)'; el.style.color = 'var(--text-secondary)'; el.style.transform = 'none'; }}
                                        title={s.label}
                                    >
                                        {s.icon}
                                    </a>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Right: Profile Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, x: 40 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        style={{ flex: '0 0 auto', display: 'flex', justifyContent: 'center' }}
                    >
                        <div style={{ position: 'relative' }}>
                            {/* Outer glow ring */}
                            <div style={{
                                position: 'absolute', inset: -3,
                                borderRadius: '50%',
                                background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-blue), var(--accent-purple))',
                                filter: 'blur(1px)',
                            }} />
                            {/* Animated ring */}
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                                style={{
                                    position: 'absolute', inset: -8, borderRadius: '50%',
                                    border: '2px dashed rgba(0,212,255,0.3)',
                                }}
                            />
                            {/* Photo */}
                            <div style={{ position: 'relative', width: 'clamp(280px, 35vw, 400px)', height: 'clamp(280px, 35vw, 400px)', borderRadius: '50%', overflow: 'hidden', border: '3px solid var(--bg-primary)' }}>
                                <Image
                                    src={profile.profileImage}
                                    alt={profile.name}
                                    fill
                                    style={{ objectFit: 'cover', objectPosition: 'center 15%' }}
                                    priority
                                />
                            </div>
                            {/* Floating badge */}
                            <motion.div
                                animate={{ y: [-5, 5, -5] }}
                                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                                style={{
                                    position: 'absolute', bottom: 10, right: -20,
                                    background: 'var(--bg-card)', border: '1px solid var(--border-accent)',
                                    borderRadius: 12, padding: '8px 14px',
                                    display: 'flex', alignItems: 'center', gap: 8,
                                    boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                                    whiteSpace: 'nowrap',
                                }}
                            >
                                <span style={{ fontSize: 18 }}>🤖</span>
                                <div>
                                    <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-primary)' }}>ML Engineer</div>
                                    <div style={{ fontSize: 10, color: 'var(--accent-green)' }}>AI Powered</div>
                                </div>
                            </motion.div>
                            <motion.div
                                animate={{ y: [5, -5, 5] }}
                                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                                style={{
                                    position: 'absolute', top: 20, left: -30,
                                    background: 'var(--bg-card)', border: '1px solid var(--border-accent)',
                                    borderRadius: 12, padding: '8px 14px',
                                    display: 'flex', alignItems: 'center', gap: 8,
                                    boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                                    whiteSpace: 'nowrap',
                                }}
                            >
                                <span style={{ fontSize: 18 }}>⚡</span>
                                <div>
                                    <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-primary)' }}>Web Engineer</div>
                                    <div style={{ fontSize: 10, color: 'var(--accent-cyan)' }}>Full Stack</div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>

                {/* Scroll indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}
                >
                    <span style={{ fontSize: 12, color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Scroll</span>
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, var(--accent-cyan), transparent)' }}
                    />
                </motion.div>
            </div>
        </section>
    );
}
