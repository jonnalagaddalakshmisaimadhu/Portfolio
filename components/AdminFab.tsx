'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, X, Eye, EyeOff, LogOut, Lock } from 'lucide-react';
import type { PortfolioData } from '@/lib/store';

const ADMIN_PASSWORD = '2006';

interface Props {
    isAdmin: boolean;
    onToggle: (v: boolean) => void;
}

export default function AdminFab({ isAdmin, onToggle }: Props) {
    const [showLogin, setShowLogin] = useState(false);
    const [pwd, setPwd] = useState('');
    const [error, setError] = useState('');
    const [hint, setHint] = useState(false);

    function handleLogin() {
        if (pwd === ADMIN_PASSWORD) {
            onToggle(true);
            setShowLogin(false);
            setPwd('');
            setError('');
        } else {
            setError('Incorrect password');
            setTimeout(() => setError(''), 2000);
        }
    }

    function handleLogout() {
        onToggle(false);
    }

    return (
        <>
            {/* FAB button */}
            <motion.button
                className="admin-fab"
                onClick={isAdmin ? handleLogout : () => setShowLogin(true)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                title={isAdmin ? 'Exit Admin Mode' : 'Admin Login'}
                style={{
                    background: isAdmin
                        ? 'linear-gradient(135deg, #ef4444, #dc2626)'
                        : 'linear-gradient(135deg, var(--accent-cyan), var(--accent-blue))',
                }}
            >
                {isAdmin ? <LogOut size={20} color="#fff" /> : <Settings size={20} color="#fff" />}
            </motion.button>

            {/* Admin mode indicator */}
            <AnimatePresence>
                {isAdmin && (
                    <motion.div
                        initial={{ opacity: 0, x: 60 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 60 }}
                        style={{
                            position: 'fixed', bottom: 28, right: 90, zIndex: 998,
                            background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
                            borderRadius: 100, padding: '8px 16px',
                            display: 'flex', alignItems: 'center', gap: 8,
                            backdropFilter: 'blur(8px)',
                        }}
                    >
                        <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#ef4444', boxShadow: '0 0 8px #ef4444' }} />
                        <span style={{ fontSize: 12, fontWeight: 700, color: '#ef4444' }}>ADMIN MODE</span>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Login modal */}
            <AnimatePresence>
                {showLogin && (
                    <motion.div
                        className="modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={e => { if (e.target === e.currentTarget) setShowLogin(false); }}
                    >
                        <motion.div
                            className="modal-box"
                            style={{ maxWidth: 400 }}
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                        >
                            <div style={{ textAlign: 'center', marginBottom: 28 }}>
                                <div style={{ width: 56, height: 56, borderRadius: 16, background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-blue))', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                                    <Lock size={24} color="#fff" />
                                </div>
                                <h3 className="font-grotesk" style={{ fontSize: 22, fontWeight: 700 }}>Admin Access</h3>
                                <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 6 }}>Enter password to manage your portfolio</p>
                            </div>

                            <div style={{ position: 'relative', marginBottom: 12 }}>
                                <input
                                    className="input-field"
                                    type={hint ? 'text' : 'password'}
                                    value={pwd}
                                    onChange={e => setPwd(e.target.value)}
                                    onKeyDown={e => e.key === 'Enter' && handleLogin()}
                                    placeholder="Admin password"
                                    autoFocus
                                />
                                <button
                                    onClick={() => setHint(!hint)}
                                    style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
                                >
                                    {hint ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>

                            {error && (
                                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ fontSize: 13, color: '#ef4444', marginBottom: 12, textAlign: 'center' }}>{error}</motion.p>
                            )}

                            <div style={{ display: 'flex', gap: 10 }}>
                                <button className="btn-outline" onClick={() => setShowLogin(false)} style={{ flex: 1 }}>Cancel</button>
                                <button className="btn-primary" onClick={handleLogin} style={{ flex: 1 }}><span>Login</span></button>
                            </div>

                            <p style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'center', marginTop: 16 }}>
                                Default: <span className="font-mono" style={{ color: 'var(--accent-cyan)' }}>admin123</span>
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
