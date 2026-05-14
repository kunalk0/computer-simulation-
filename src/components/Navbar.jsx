import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Cpu, Monitor, PenTool, Activity, HelpCircle, Globe, BookOpen, Wrench, Play, BrainCircuit } from 'lucide-react';
import { useLanguage } from '../context/languageContext';
import { getTranslation } from '../data/translations';

const Navbar = () => {
    const location = useLocation();
    const { language, toggleLanguage } = useLanguage();
    const t = getTranslation(language);

    const isActive = (path) => location.pathname === path || (path !== '/' && location.pathname.startsWith(path));

    const navLinks = [
        { path: '/learn', icon: BookOpen, label: t.nav.learn },
        { path: '/build', icon: Wrench, label: t.nav.build },
        { path: '/simulate', icon: Play, label: t.nav.simulate },
        { path: '/quiz', icon: BrainCircuit, label: t.nav.quiz },
    ];

    return (
        <nav style={{
            position: 'fixed',
            top: 0, left: 0, right: 0,
            height: '68px',
            background: 'rgba(5, 5, 8, 0.75)',
            backdropFilter: 'blur(20px) saturate(180%)',
            borderBottom: '1px solid var(--border-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 32px',
            zIndex: 1000,
        }}>
            {/* Logo */}
            <Link to="/" style={{
                fontSize: '1.35rem', fontWeight: 800, color: '#fff',
                display: 'flex', alignItems: 'center', gap: 10,
                textDecoration: 'none', letterSpacing: '-0.02em',
                fontFamily: "'Outfit', sans-serif",
            }}>
                <div style={{
                    width: 28, height: 28,
                    background: 'linear-gradient(135deg, var(--primary), #00a8b5)',
                    borderRadius: '50%',
                    boxShadow: '0 0 15px rgba(0,240,255,0.3)',
                    position: 'relative',
                }}>
                    <div style={{
                        position: 'absolute', inset: 3,
                        borderRadius: '50%',
                        border: '2px solid rgba(0,0,0,0.3)',
                    }} />
                </div>
                Silicon<span style={{ color: 'var(--primary)' }}>{language === 'en' ? 'Soul' : 'सोल'}</span>
            </Link>

            {/* Nav Links */}
            <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                {navLinks.map(({ path, icon: Icon, label }) => (
                    <Link
                        key={path}
                        to={path}
                        className="nav-link"
                        style={{
                            color: isActive(path) ? 'var(--primary)' : 'var(--text-muted)',
                            display: 'flex', alignItems: 'center', gap: 7,
                            fontWeight: isActive(path) ? 700 : 500,
                            padding: '8px 16px',
                            borderRadius: 'var(--radius-sm)',
                            background: isActive(path) ? 'rgba(0, 240, 255, 0.08)' : 'transparent',
                            transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                            fontSize: '0.9rem',
                            textDecoration: 'none',
                        }}
                    >
                        <Icon size={16} /> {label}
                    </Link>
                ))}

                {/* Divider */}
                <div style={{ width: 1, height: 24, background: 'var(--border-color)', margin: '0 8px' }} />

                {/* Language Toggle */}
                <button
                    onClick={toggleLanguage}
                    className="nav-link"
                    title={language === 'en' ? 'Switch to Marathi' : 'इंग्रजीमध्ये बदला'}
                    style={{
                        display: 'flex', alignItems: 'center', gap: 6,
                        padding: '7px 14px',
                        background: 'rgba(0, 240, 255, 0.06)',
                        border: '1px solid rgba(0,240,255,0.15)',
                        borderRadius: 20,
                        color: 'var(--primary)',
                        cursor: 'pointer',
                        fontWeight: 600,
                        fontSize: '0.82rem',
                        transition: 'all 0.25s',
                        fontFamily: "'Outfit', sans-serif",
                    }}
                >
                    <Globe size={14} />
                    {language === 'en' ? 'मर' : 'EN'}
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
