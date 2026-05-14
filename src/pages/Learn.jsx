import React from 'react';
import { getComponents } from '../data/components';
import ComponentCard from '../components/ComponentCard';
import { useLanguage } from '../context/languageContext';
import { getTranslation } from '../data/translations';
import { Link } from 'react-router-dom';
import { BrainCircuit, Search } from 'lucide-react';

const Learn = () => {
    const { language } = useLanguage();
    const t = getTranslation(language);
    const components = getComponents(language);

    return (
        <div style={{ position: 'relative', minHeight: '100vh' }}>
            {/* Grid background */}
            <div className="grid-bg" />

            <div className="container" style={{ paddingTop: '110px', paddingBottom: '80px', position: 'relative', zIndex: 1 }}>
                {/* Header */}
                <div style={{
                    marginBottom: 48,
                    display: 'flex', justifyContent: 'space-between',
                    alignItems: 'flex-end', flexWrap: 'wrap', gap: 20,
                    animation: 'fadeInUp 0.5s both',
                }}>
                    <div>
                        <h1 className="neon-text" style={{ marginBottom: 8 }}>{t.learn.title}</h1>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: 500 }}>
                            {t.learn.subtitle}
                        </p>
                    </div>
                    <Link to="/quiz" className="btn-primary" style={{
                        display: 'flex', alignItems: 'center', gap: 10,
                    }}>
                        <BrainCircuit size={18} />
                        {language === 'en' ? 'Test Your Knowledge' : 'तुमच्या ज्ञानाची चाचणी घ्या'}
                    </Link>
                </div>

                {/* Component Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                    gap: 20,
                }}>
                    {components.map((comp, i) => (
                        <ComponentCard key={comp.id} component={comp} index={i} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Learn;
