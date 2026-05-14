import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Monitor, Database, Zap, Grid, Map, Wind, Box, Fan, MemoryStick, CircuitBoard, HardDrive, Keyboard, Mouse, ArrowUpRight } from 'lucide-react';

const iconMap = {
    Cpu, Monitor, Database, Zap, Grid, Map, Wind, Box, Fan,
    MemoryStick, CircuitBoard, HardDrive, Keyboard, Mouse
};

const ComponentCard = ({ component, index = 0 }) => {
    const Icon = iconMap[component.icon] || Cpu;

    return (
        <Link to={`/learn/${component.id}`} className="component-card glass-panel" style={{
            display: 'flex',
            flexDirection: 'column',
            padding: '24px',
            textDecoration: 'none',
            height: '100%',
            animation: `fadeInUp 0.5s ${index * 0.06}s both`,
            position: 'relative',
        }}>
            {/* Header: Image/Icon + Title */}
            <div style={{
                display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16,
            }}>
                <div style={{
                    width: 56, height: 56, borderRadius: 14, flexShrink: 0,
                    background: component.image
                        ? 'rgba(255,255,255,0.04)'
                        : `${component.visuals.color}15`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: component.visuals.color,
                    overflow: 'hidden',
                    border: `1px solid ${component.image ? 'rgba(255,255,255,0.08)' : component.visuals.color + '20'}`,
                    transition: 'transform 0.3s, box-shadow 0.3s',
                }}>
                    {component.image ? (
                        <img src={component.image} alt={component.shortName}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                        <Icon size={24} />
                    )}
                </div>
                <div style={{ minWidth: 0 }}>
                    <h3 style={{ margin: 0, fontSize: '1.1rem', color: '#fff', lineHeight: 1.3, fontWeight: 700 }}>
                        {component.name}
                    </h3>
                    <span style={{
                        fontSize: '0.72rem', color: component.visuals.color,
                        textTransform: 'uppercase', letterSpacing: '1.5px', fontWeight: 600,
                    }}>
                        {component.category}
                    </span>
                </div>
            </div>

            {/* Summary */}
            <p style={{
                color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6,
                flex: 1, marginBottom: 16,
            }}>
                {component.summary}
            </p>

            {/* Specs */}
            <div style={{
                display: 'flex', gap: 8, flexWrap: 'wrap',
                borderTop: '1px solid var(--border-color)', paddingTop: 14,
            }}>
                {Object.entries(component.specs).slice(0, 2).map(([key, value]) => (
                    <span key={key} className="spec-badge">{value}</span>
                ))}
                <span style={{
                    marginLeft: 'auto', display: 'flex', alignItems: 'center',
                    color: 'var(--text-dim)', fontSize: '0.75rem', gap: 4,
                }}>
                    <ArrowUpRight size={12} />
                </span>
            </div>
        </Link>
    );
};

export default ComponentCard;
