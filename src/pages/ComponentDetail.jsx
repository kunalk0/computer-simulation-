import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Cpu, Layers, Factory, Activity } from 'lucide-react';
import { getComponents } from '../data/components';
import { useLanguage } from '../context/languageContext';
import { getTranslation } from '../data/translations';
import ComponentViewer from '../components/ComponentViewer';

const ComponentDetail = () => {
    const { id } = useParams();
    const { language } = useLanguage();
    const t = getTranslation(language);
    const components = getComponents(language);
    const component = components.find(c => c.id === id);
    const [activeTab, setActiveTab] = useState('overview');

    if (!component) {
        return <Navigate to="/learn" />;
    }

    const tabs = [
        { id: 'overview', label: language === 'en' ? 'Overview' : 'विहंगावलोकन', icon: Activity },
        { id: 'internals', label: language === 'en' ? 'Internals' : 'आंतरिक', icon: Layers },
        { id: 'manufacturing', label: language === 'en' ? 'Manufacturing' : 'निर्मिती', icon: Factory },
    ];

    return (
        <div className="container" style={{ paddingTop: '100px', paddingBottom: '60px' }}>
            <Link to="/learn" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', marginBottom: '20px' }}>
                <ArrowLeft size={18} /> {language === 'en' ? 'Back to Library' : 'लायब्ररीवर परत'}
            </Link>

            <div className="glass-panel" style={{ padding: '40px', position: 'relative', overflow: 'hidden' }}>
                {/* Background Glow */}
                <div style={{
                    position: 'absolute',
                    top: '-50%',
                    right: '-20%',
                    width: '600px',
                    height: '600px',
                    background: `radial-gradient(circle, ${component.visuals.color}20 0%, transparent 70%)`,
                    pointerEvents: 'none',
                    zIndex: 0
                }} />

                <div style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '30px' }}>
                        <h1 style={{ margin: 0, fontSize: '3rem' }}>{component.name}</h1>
                        <span style={{
                            background: component.visuals.color,
                            color: '#000',
                            padding: '4px 12px',
                            borderRadius: '20px',
                            fontWeight: 'bold',
                            fontSize: '0.9rem'
                        }}>
                            {component.category}
                        </span>
                    </div>

                    {/* Component Image */}
                    {component.image && (
                        <div style={{
                            marginBottom: '30px',
                            background: 'rgba(0, 0, 0, 0.3)',
                            borderRadius: '16px',
                            padding: '20px',
                            border: '1px solid rgba(255, 255, 255, 0.1)'
                        }}>
                            <img
                                src={component.image}
                                alt={component.name}
                                style={{
                                    width: '100%',
                                    maxWidth: '600px',
                                    height: 'auto',
                                    borderRadius: '12px',
                                    display: 'block',
                                    margin: '0 auto'
                                }}
                            />
                        </div>
                    )}

                    <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
                        {/* Left Column: Navigation & Key Specs */}
                        <div style={{ flex: '0 0 250px' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '30px' }}>
                                {tabs.map(tab => {
                                    const Icon = tab.icon;
                                    const isActive = activeTab === tab.id;
                                    return (
                                        <button
                                            key={tab.id}
                                            onClick={() => setActiveTab(tab.id)}
                                            style={{
                                                background: isActive ? 'rgba(255,255,255,0.1)' : 'transparent',
                                                border: 'none',
                                                color: isActive ? '#fff' : 'var(--text-muted)',
                                                padding: '12px 20px',
                                                borderRadius: '8px',
                                                textAlign: 'left',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '12px',
                                                fontSize: '1rem',
                                                transition: 'all 0.2s',
                                                borderLeft: isActive ? `3px solid ${component.visuals.color}` : '3px solid transparent'
                                            }}
                                        >
                                            <Icon size={18} /> {tab.label}
                                        </button>
                                    );
                                })}
                            </div>

                            <div className="glass-panel" style={{ padding: '20px', background: 'rgba(0,0,0,0.3)' }}>
                                <h3 style={{ fontSize: '1.1rem', marginBottom: '15px', color: 'var(--text-muted)' }}>{t.componentDetail.specs}</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    {Object.entries(component.specs).map(([key, value]) => (
                                        <div key={key}>
                                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{key}</div>
                                            <div style={{ fontSize: '1rem' }}>{value}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Content */}
                        <div style={{ flex: 1, minWidth: '300px' }}>
                            {activeTab === 'overview' && (
                                <div className="animate-fade-in">
                                    <h2 style={{ color: component.visuals.color }}>{language === 'en' ? 'What does it do?' : 'हे काय करते?'}</h2>
                                    <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '30px' }}>
                                        {component.description}
                                    </p>

                                    <div className="glass-panel" style={{ padding: '25px', borderLeft: `4px solid ${component.visuals.color}` }}>
                                        <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>{language === 'en' ? 'Core Function' : 'मुख्य कार्य'}</h3>
                                        <p>{component.details.function}</p>
                                    </div>

                                    <div style={{ marginTop: '30px' }}>
                                        <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>{language === 'en' ? 'Interactions' : 'परस्परसंवाद'}</h3>
                                        <p>{component.details.interaction}</p>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'internals' && (
                                <div className="animate-fade-in">
                                    <h2 style={{ color: component.visuals.color }}>{language === 'en' ? 'Under the Hood' : 'आतील संरचना'}</h2>
                                    <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '30px' }}>
                                        {component.details.internals}
                                    </p>

                                    {/* Interactive 3D Model */}
                                    <div style={{
                                        height: '400px',
                                        background: 'radial-gradient(circle at center, #2a2a35 0%, #1a1a20 100%)',
                                        borderRadius: '12px',
                                        overflow: 'hidden',
                                        border: '1px solid rgba(255,255,255,0.1)',
                                        boxShadow: 'inset 0 0 20px rgba(0,0,0,0.5)'
                                    }}>
                                        <ComponentViewer componentId={component.id} />
                                    </div>
                                    <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '10px', fontSize: '0.9rem' }}>
                                        {language === 'en' ? 'Drag to rotate • Scroll to zoom' : 'फिरवण्यासाठी ओढा • झूम करण्यासाठी स्क्रोल करा'}
                                    </p>
                                </div>
                            )}

                            {activeTab === 'manufacturing' && (
                                <div className="animate-fade-in">
                                    <h2 style={{ color: component.visuals.color }}>{language === 'en' ? 'How it\'s Made' : 'कसे बनवले जाते'}</h2>
                                    <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '30px' }}>
                                        {component.details.manufacturing}
                                    </p>
                                    <div className="glass-panel" style={{ padding: '20px' }}>
                                        <h4 style={{ marginBottom: '10px' }}>{language === 'en' ? 'Process Highlight' : 'प्रक्रिया विशेष'}</h4>
                                        <ul style={{ paddingLeft: '20px', color: 'var(--text-muted)' }}>
                                            <li style={{ marginBottom: '8px' }}>{language === 'en' ? 'Raw Material Extraction' : 'कच्च्या साहित्याचे काढणे'}</li>
                                            <li style={{ marginBottom: '8px' }}>{language === 'en' ? 'Purification & Processing' : 'शुद्धीकरण आणि प्रक्रिया'}</li>
                                            <li style={{ marginBottom: '8px' }}>{language === 'en' ? 'Fabrication / Assembly' : 'निर्मिती / असेंब्ली'}</li>
                                            <li style={{ marginBottom: '8px' }}>{language === 'en' ? 'Testing & Packaging' : 'चाचणी आणि पॅकेजिंग'}</li>
                                        </ul>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ComponentDetail;
