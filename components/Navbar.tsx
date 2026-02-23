'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Code2, Cpu } from 'lucide-react';

const navLinks = [
    { href: '#hero', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#experience', label: 'Work' },
    { href: '#skills', label: 'Skills' },
    { href: '#certifications', label: 'Certs' },
    { href: '#workflow', label: 'Workflow' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [active, setActive] = useState('');

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <>
            <nav className="navbar" style={{ boxShadow: scrolled ? '0 4px 24px rgba(0,0,0,0.4)' : 'none' }}>
                {/* Logo */}
                <a href="#hero" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-blue))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Cpu size={18} color="#fff" />
                    </div>
                    <span className="font-grotesk" style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)' }}>
                        Sai<span className="gradient-text">Madhu</span>
                    </span>
                </a>

                {/* Desktop links */}
                <div style={{ display: 'flex', gap: 32, alignItems: 'center' }} className="desktop-nav">
                    {navLinks.map(l => (
                        <a key={l.href} href={l.href} className="nav-link">{l.label}</a>
                    ))}
                </div>

                {/* CTA */}
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <a href="#contact" className="btn-primary" style={{ padding: '8px 20px', fontSize: 14, textDecoration: 'none' }}>
                        <span>Hire Me</span>
                    </a>
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-primary)', display: 'none' }}
                        className="mobile-menu-btn"
                        aria-label="Toggle menu"
                    >
                        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </nav>

            {/* Mobile menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        style={{
                            position: 'fixed', top: 70, left: 0, right: 0, zIndex: 99,
                            background: 'rgba(10,22,40,0.97)', backdropFilter: 'blur(16px)',
                            borderBottom: '1px solid var(--border)', padding: '20px 24px',
                            display: 'flex', flexDirection: 'column', gap: 16,
                        }}
                    >
                        {navLinks.map(l => (
                            <a
                                key={l.href} href={l.href} className="nav-link"
                                style={{ fontSize: 16 }}
                                onClick={() => setMobileOpen(false)}
                            >
                                {l.label}
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
        </>
    );
}
