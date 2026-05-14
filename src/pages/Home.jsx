import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Wrench, Play, Monitor, Zap, BookOpen, BrainCircuit, ArrowRight, ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/languageContext';
import { getTranslation } from '../data/translations';

// Floating particle component
const FloatingParticles = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationId;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        const particles = Array.from({ length: 60 }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4,
            size: Math.random() * 2 + 0.5,
            opacity: Math.random() * 0.5 + 0.1
        }));

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach((p, i) => {
                p.x += p.vx;
                p.y += p.vy;
                if (p.x < 0) p.x = canvas.width;
                if (p.x > canvas.width) p.x = 0;
                if (p.y < 0) p.y = canvas.height;
                if (p.y > canvas.height) p.y = 0;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(0, 240, 255, ${p.opacity})`;
                ctx.fill();

                // Connect nearby particles
                particles.slice(i + 1).forEach(p2 => {
                    const dx = p.x - p2.x;
                    const dy = p.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 120) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `rgba(0, 240, 255, ${0.08 * (1 - dist / 120)})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                });
            });

            animationId = requestAnimationFrame(draw);
        };

        draw();
        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener('resize', resize);
        };
    }, []);

    return <canvas ref={canvasRef} style={{
        position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
        pointerEvents: 'none', zIndex: 0
    }} />;
};

const FeatureCard = ({ icon: Icon, title, description, color, delay, link }) => (
    <Link to={link} style={{
        textDecoration: 'none',
        animation: `fadeInUp 0.6s ${delay}s both`,
    }}>
        <div className="glass-panel" style={{
            padding: '32px',
            height: '100%',
            position: 'relative',
            overflow: 'hidden',
            cursor: 'pointer',
        }}>
            {/* Top gradient line */}
            <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: '3px',
                background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
            }} />

            <div style={{
                width: 56, height: 56, borderRadius: 14,
                background: `${color}18`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 20, border: `1px solid ${color}30`,
            }}>
                <Icon size={26} color={color} />
            </div>

            <h3 style={{ fontSize: '1.25rem', marginBottom: 10, color: '#fff' }}>{title}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                {description}
            </p>

            <div style={{
                display: 'flex', alignItems: 'center', gap: 6,
                marginTop: 20, color: color, fontSize: '0.85rem', fontWeight: 600,
                transition: 'gap 0.3s',
            }}>
                Explore <ArrowRight size={14} />
            </div>
        </div>
    </Link>
);

const StatCard = ({ number, label, delay }) => (
    <div style={{
        textAlign: 'center',
        animation: `fadeInUp 0.5s ${delay}s both`,
    }}>
        <div style={{
            fontSize: '2.5rem', fontWeight: 900, letterSpacing: '-0.03em',
            background: 'linear-gradient(135deg, #fff, var(--primary))',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
        }}>{number}</div>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: 4, fontWeight: 500 }}>
            {label}
        </div>
    </div>
);

const Home = () => {
    const { language } = useLanguage();
    const t = getTranslation(language);

    return (
        <div style={{ position: 'relative', overflow: 'hidden' }}>
            {/* Grid background */}
            <div className="grid-bg" />

            {/* ═══ HERO SECTION ═══ */}
            <section style={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                position: 'relative',
                padding: '120px 24px 60px',
            }}>
                <FloatingParticles />

                {/* Radial gradient orbs */}
                <div style={{
                    position: 'absolute', top: '15%', left: '20%',
                    width: 400, height: 400, borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(0,240,255,0.08) 0%, transparent 70%)',
                    filter: 'blur(60px)', pointerEvents: 'none',
                }} />
                <div style={{
                    position: 'absolute', bottom: '20%', right: '15%',
                    width: 350, height: 350, borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)',
                    filter: 'blur(60px)', pointerEvents: 'none',
                }} />

                {/* Badge */}
                <div style={{
                    animation: 'fadeInDown 0.6s both',
                    display: 'inline-flex', alignItems: 'center', gap: 8,
                    padding: '8px 20px', borderRadius: 30,
                    background: 'rgba(0,240,255,0.06)',
                    border: '1px solid rgba(0,240,255,0.15)',
                    color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 600,
                    marginBottom: 32, zIndex: 1, letterSpacing: '0.5px',
                }}>
                    <Zap size={14} /> Interactive Computer Education
                </div>

                {/* Title */}
                <h1 className="neon-text" style={{
                    animation: 'fadeInUp 0.7s 0.1s both',
                    marginBottom: 24, zIndex: 1,
                    lineHeight: 1.1,
                }}>
                    {t.home.hero.title}
                </h1>

                {/* Subtitle */}
                <p style={{
                    animation: 'fadeInUp 0.7s 0.2s both',
                    fontSize: 'clamp(1rem, 2vw, 1.25rem)',
                    maxWidth: 640, color: 'var(--text-muted)',
                    marginBottom: 48, zIndex: 1, lineHeight: 1.7,
                }}>
                    {t.home.hero.subtitle}
                </p>

                {/* CTA Buttons */}
                <div style={{
                    animation: 'fadeInUp 0.7s 0.3s both',
                    display: 'flex', gap: 16, zIndex: 1, flexWrap: 'wrap', justifyContent: 'center',
                }}>
                    <Link to="/learn" className="btn-primary" style={{ padding: '16px 36px', fontSize: '1rem' }}>
                        <Cpu size={20} /> {t.home.hero.startLearning}
                    </Link>
                    <Link to="/build" className="btn-secondary" style={{ padding: '16px 36px', fontSize: '1rem' }}>
                        <Wrench size={20} /> {t.home.hero.buildPC}
                    </Link>
                </div>

                {/* Scroll indicator */}
                <div style={{
                    position: 'absolute', bottom: 40,
                    animation: 'float 3s ease-in-out infinite',
                    color: 'var(--text-dim)', zIndex: 1,
                }}>
                    <ChevronDown size={24} />
                </div>
            </section>

            {/* ═══ STATS ROW ═══ */}
            <section style={{
                padding: '40px 24px',
                borderTop: '1px solid var(--border-color)',
                borderBottom: '1px solid var(--border-color)',
                background: 'rgba(0,0,0,0.3)',
            }}>
                <div className="container" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: 24,
                }}>
                    <StatCard number="12+" label="Components" delay={0.1} />
                    <StatCard number="3D" label="Simulation" delay={0.2} />
                    <StatCard number="2" label="Languages" delay={0.3} />
                    <StatCard number="∞" label="Builds" delay={0.4} />
                </div>
            </section>

            {/* ═══ FEATURES SECTION ═══ */}
            <section style={{ padding: '100px 24px', position: 'relative' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: 64 }}>
                        <h2 className="neon-text" style={{ animation: 'fadeInUp 0.6s both' }}>
                            {language === 'en' ? 'Everything You Need' : 'आपल्याला हवे असलेले सर्वकाही'}
                        </h2>
                        <p style={{
                            color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: 500,
                            margin: '0 auto', animation: 'fadeInUp 0.6s 0.1s both',
                        }}>
                            {language === 'en'
                                ? 'From learning to building to testing — all in one place.'
                                : 'शिकण्यापासून ते तयार करण्यापर्यंत — सर्व एकाच ठिकाणी.'}
                        </p>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: 24,
                    }}>
                        <FeatureCard
                            icon={BookOpen}
                            title={language === 'en' ? 'Component Library' : 'घटक ग्रंथालय'}
                            description={language === 'en'
                                ? 'Deep-dive into 12+ components with detailed specs, real images, and manufacturing insights.'
                                : '12+ घटकांचा सखोल अभ्यास करा, तपशील, वास्तविक प्रतिमा आणि निर्मिती अंतर्दृष्टी.'}
                            color="#00f0ff"
                            delay={0.1}
                            link="/learn"
                        />
                        <FeatureCard
                            icon={Wrench}
                            title={language === 'en' ? 'PC Builder' : 'पीसी बिल्डर'}
                            description={language === 'en'
                                ? 'Drag-and-drop components into your custom build with real-time compatibility checks.'
                                : 'ड्रॅग-अँड-ड्रॉपने तुमचा कस्टम बिल्ड तयार करा.'}
                            color="#7c3aed"
                            delay={0.2}
                            link="/build"
                        />
                        <FeatureCard
                            icon={Play}
                            title={language === 'en' ? '3D Simulator' : '3D सिम्युलेटर'}
                            description={language === 'en'
                                ? 'Watch your PC assemble in 3D, boot up, and run through POST. Experience it like real hardware.'
                                : 'तुमचा PC 3D मध्ये असेम्बल होताना पहा आणि बूट अप अनुभवा.'}
                            color="#f472b6"
                            delay={0.3}
                            link="/simulate"
                        />
                        <FeatureCard
                            icon={BrainCircuit}
                            title={language === 'en' ? 'Knowledge Quiz' : 'ज्ञान प्रश्नमंजुषा'}
                            description={language === 'en'
                                ? 'Test what you\'ve learned with interactive quizzes and track your progress.'
                                : 'परस्परसंवादी प्रश्नमंजुषेसह तुम्ही शिकलेले तपासा.'}
                            color="#ffaa00"
                            delay={0.4}
                            link="/quiz"
                        />
                    </div>
                </div>
            </section>

            {/* ═══ CTA BANNER ═══ */}
            <section style={{
                padding: '80px 24px',
                position: 'relative',
                overflow: 'hidden',
            }}>
                <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                    <div className="glass-panel" style={{
                        padding: '60px 40px',
                        textAlign: 'center',
                        background: 'linear-gradient(135deg, rgba(0,240,255,0.05), rgba(124,58,237,0.05))',
                        border: '1px solid rgba(0,240,255,0.1)',
                    }}>
                        <h2 style={{ marginBottom: 16, color: '#fff' }}>
                            {language === 'en' ? 'Ready to Build?' : 'तयार करायला तयार?'}
                        </h2>
                        <p style={{
                            color: 'var(--text-muted)', fontSize: '1.1rem',
                            maxWidth: 500, margin: '0 auto 32px',
                        }}>
                            {language === 'en'
                                ? 'Start your journey from learning about components to building your dream PC.'
                                : 'घटकांबद्दल शिकण्यापासून ते तुमचा ड्रीम PC तयार करण्यापर्यंतचा प्रवास सुरू करा.'}
                        </p>
                        <Link to="/build" className="btn-primary" style={{ padding: '16px 40px', fontSize: '1rem' }}>
                            <Wrench size={20} /> {language === 'en' ? 'Start Building' : 'तयार करणे सुरू करा'}
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer style={{
                padding: '30px 24px', borderTop: '1px solid var(--border-color)',
                textAlign: 'center', color: 'var(--text-dim)', fontSize: '0.85rem',
            }}>
                Silicon<span style={{ color: 'var(--primary)' }}>Soul</span> — {language === 'en' ? 'Built for Learning' : 'शिकण्यासाठी तयार केले'}
            </footer>
        </div>
    );
};

export default Home;
