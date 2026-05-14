import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { components } from '../data/components';
import { useBuilderStore } from '../store/builderStore';
import { Trash2, RotateCcw, Zap, Cpu, MemoryStick, CircuitBoard, HardDrive, Wind, Box, Fan, Monitor, Keyboard, Mouse } from 'lucide-react';

const Builder = () => {
    const { build, addComponent, removeComponent, resetBuild, isComplete } = useBuilderStore();
    const [draggedItem, setDraggedItem] = useState(null);
    const [lastInstalled, setLastInstalled] = useState(null);

    // Auto-install Case on mount (case is the chassis, always present)
    useEffect(() => {
        if (!build.case) {
            const caseComp = components.find(c => c.id === 'case');
            if (caseComp) addComponent('case', caseComp);
        }
    }, []);

    const componentsByCategory = components.reduce((acc, comp) => {
        if (comp.id === 'case') return acc; // Skip case from sidebar (pre-installed)
        const cat = comp.category;
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(comp);
        return acc;
    }, {});

    const handleDragStart = (e, component) => {
        setDraggedItem(component);
        e.dataTransfer.setData('componentId', component.id);
    };

    const handleDragOver = (e) => { e.preventDefault(); };

    const handleDrop = (e, slotType) => {
        e.preventDefault();
        const componentId = e.dataTransfer.getData('componentId');
        const component = components.find(c => c.id === componentId);
        installComponent(slotType, component);
    };

    const installComponent = (slotType, component) => {
        if (!component) return;
        const requiresMotherboard = ['cpu', 'ram', 'cooler', 'gpu', 'storage'];
        if (requiresMotherboard.includes(slotType) && !build.motherboard) return;
        // Cooler requires CPU
        if (slotType === 'cooler' && !build.cpu) return;
        if (component.id === slotType && !build[slotType]) {
            addComponent(slotType, component);
            setDraggedItem(null);
            setLastInstalled(slotType);
            setTimeout(() => setLastInstalled(null), 1200);
        }
    };

    const handleQuickInstall = (comp) => {
        if (build[comp.id]) return;
        installComponent(comp.id, comp);
    };

    const iconMap = { Cpu, MemoryStick, CircuitBoard, HardDrive, Wind, Box, Fan, Monitor, Keyboard, Mouse, Zap };

    const getIcon = (type) => {
        const comp = components.find(c => c.id === type);
        if (!comp) return Box;
        return iconMap[comp.icon] || Box;
    };

    // Progress (case is auto-installed so don't count it)
    const required = ['cpu', 'gpu', 'ram', 'motherboard', 'storage', 'psu', 'cooler', 'case', 'monitor', 'keyboard', 'mouse'];
    const installed = required.filter(id => !!build[id]).length;
    const progress = Math.round((installed / required.length) * 100);

    // Slot component — renders a droppable build slot
    const Slot = ({ type, label, style, iconSize = 24 }) => {
        const isOccupied = build[type];
        const isCompatible = draggedItem && draggedItem.id === type;
        const isTarget = isCompatible && !isOccupied;
        const justInstalled = lastInstalled === type;
        const IconComponent = getIcon(type);

        return (
            <div
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, type)}
                style={{
                    border: isOccupied
                        ? `2px solid ${isOccupied.visuals.color}`
                        : isTarget
                            ? '2px solid var(--primary)'
                            : '2px dashed rgba(255,255,255,0.15)',
                    background: isOccupied
                        ? `linear-gradient(135deg, ${isOccupied.visuals.color}22, ${isOccupied.visuals.color}08)`
                        : isTarget
                            ? 'rgba(0, 240, 255, 0.08)'
                            : 'rgba(255,255,255,0.02)',
                    borderRadius: '10px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: isOccupied ? '#fff' : 'rgba(255,255,255,0.35)',
                    transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
                    position: 'relative',
                    overflow: 'hidden',
                    boxShadow: isOccupied
                        ? `0 0 20px ${isOccupied.visuals.color}30, inset 0 0 15px ${isOccupied.visuals.color}08`
                        : isTarget ? '0 0 25px rgba(0, 240, 255, 0.2)' : 'none',
                    animation: justInstalled ? 'fadeIn 0.4s ease' : undefined,
                    ...style
                }}
            >
                {isTarget && (
                    <div style={{
                        position: 'absolute', top: 0, left: '-100%', width: '50%', height: '100%',
                        background: 'linear-gradient(90deg, transparent, rgba(0,240,255,0.1), transparent)',
                        animation: 'sweep 2s infinite linear', pointerEvents: 'none',
                    }} />
                )}

                {isOccupied ? (
                    <div style={{
                        textAlign: 'center', width: '100%', height: '100%',
                        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                        gap: '4px', padding: '6px',
                    }}>
                        {isOccupied.image && (
                            <img src={isOccupied.image} alt={isOccupied.shortName} style={{
                                width: 28, height: 28, objectFit: 'contain', borderRadius: 5, opacity: 0.85,
                                filter: 'drop-shadow(0 0 4px rgba(255,255,255,0.1))',
                            }} />
                        )}
                        <div style={{
                            fontWeight: 700, textShadow: `0 0 10px ${isOccupied.visuals.color}60`,
                            fontSize: '0.85rem', letterSpacing: '0.3px',
                        }}>
                            {isOccupied.shortName}
                        </div>
                        <div className="installed-badge">✓ Installed</div>
                        <button
                            onClick={(e) => { e.stopPropagation(); removeComponent(type); }}
                            style={{
                                position: 'absolute', top: 4, right: 4,
                                background: 'rgba(0,0,0,0.6)', borderRadius: '50%',
                                border: '1px solid rgba(255,51,102,0.4)', color: 'var(--error)',
                                padding: '2px', cursor: 'pointer', transition: 'all 0.2s',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                opacity: 0.5, width: 20, height: 20,
                            }}
                            onMouseEnter={(e) => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'scale(1.15)'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.opacity = '0.5'; e.currentTarget.style.transform = 'scale(1)'; }}
                            title="Remove"
                        >
                            <Trash2 size={10} />
                        </button>
                    </div>
                ) : (
                    <>
                        <span style={{ opacity: 0.2, marginBottom: '3px' }}><IconComponent size={iconSize} /></span>
                        <span style={{ fontSize: '0.8rem', textAlign: 'center', fontWeight: 500 }}>{label}</span>
                        {isTarget && (
                            <span style={{
                                fontSize: '0.6rem', color: 'var(--primary)', marginTop: '2px',
                                fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase',
                            }}>Drop Here</span>
                        )}
                    </>
                )}
            </div>
        );
    };

    return (
        <div style={{ paddingTop: '68px', height: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-dark)' }}>
            {/* Header */}
            <div style={{
                padding: '14px 28px',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                borderBottom: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.3)',
            }}>
                <div>
                    <h1 style={{ fontSize: '1.6rem', margin: 0 }}>
                        <span style={{ color: '#fff' }}>PC </span>
                        <span className="neon-text" style={{ fontSize: '1.6rem' }}>Builder</span>
                    </h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: '2px 0 0' }}>
                        Drag or click components to install them
                    </p>
                </div>
                <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{ width: 140 }}>
                            <div className="progress-bar">
                                <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
                            </div>
                        </div>
                        <span style={{
                            fontSize: '0.82rem', color: progress === 100 ? 'var(--success)' : 'var(--text-muted)',
                            fontWeight: 700, fontFamily: 'var(--font-mono)', whiteSpace: 'nowrap',
                        }}>{installed}/{required.length}</span>
                    </div>
                    <button onClick={() => { resetBuild(); }} className="btn-secondary" style={{
                        padding: '8px 16px', fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: 6,
                    }}>
                        <RotateCcw size={14} /> Reset
                    </button>
                    {isComplete() && (
                        <Link to="/simulate" className="btn-primary" style={{
                            padding: '10px 24px', fontSize: '0.85rem', textDecoration: 'none',
                            display: 'flex', alignItems: 'center', gap: 8,
                            background: 'linear-gradient(135deg, var(--success), #00cc7a)',
                            animation: 'pulseGlow 2s infinite',
                        }}>
                            <Zap size={16} /> Boot System
                        </Link>
                    )}
                </div>
            </div>

            {/* Main Content */}
            <div style={{ display: 'flex', flex: 1, minHeight: 0, overflow: 'hidden' }}>
                {/* Sidebar */}
                <div style={{
                    width: 280, overflowY: 'auto', padding: '16px',
                    display: 'flex', flexDirection: 'column', gap: 14,
                    borderRight: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.15)',
                }}>
                    <div style={{ fontSize: '0.65rem', color: 'var(--text-dim)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 2, padding: '0 4px' }}>
                        Components
                    </div>
                    {Object.entries(componentsByCategory).map(([category, items]) => (
                        <div key={category}>
                            <div style={{
                                fontSize: '0.68rem', textTransform: 'uppercase', color: 'var(--text-dim)',
                                marginBottom: 8, fontWeight: 700, letterSpacing: '1.5px', padding: '0 4px',
                            }}>{category}</div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                                {items.map(comp => {
                                    const isInstalled = !!build[comp.id];
                                    const CompIcon = iconMap[comp.icon] || Box;
                                    // Show dependency hint
                                    const needsMotherboard = ['cpu', 'ram', 'cooler', 'gpu', 'storage'].includes(comp.id) && !build.motherboard;
                                    const needsCpu = comp.id === 'cooler' && !build.cpu;
                                    const isLocked = needsMotherboard || needsCpu;
                                    return (
                                        <div
                                            key={comp.id}
                                            draggable={!isInstalled && !isLocked}
                                            onDragStart={(e) => !isInstalled && !isLocked && handleDragStart(e, comp)}
                                            onClick={() => !isInstalled && !isLocked && handleQuickInstall(comp)}
                                            style={{
                                                padding: '10px 12px',
                                                background: isInstalled ? 'rgba(0,255,157,0.04)' : isLocked ? 'rgba(255,255,255,0.01)' : 'rgba(255,255,255,0.03)',
                                                borderRadius: '10px',
                                                cursor: isInstalled || isLocked ? 'default' : 'grab',
                                                border: isInstalled ? '1px solid rgba(0,255,157,0.15)' : '1px solid transparent',
                                                transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                                                display: 'flex', alignItems: 'center', gap: '10px',
                                                opacity: isInstalled ? 0.45 : isLocked ? 0.3 : 1,
                                            }}
                                            onMouseEnter={(e) => {
                                                if (!isInstalled && !isLocked) {
                                                    e.currentTarget.style.background = 'rgba(255,255,255,0.07)';
                                                    e.currentTarget.style.borderColor = 'var(--border-glow)';
                                                    e.currentTarget.style.transform = 'translateX(4px)';
                                                }
                                            }}
                                            onMouseLeave={(e) => {
                                                if (!isInstalled && !isLocked) {
                                                    e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                                                    e.currentTarget.style.borderColor = 'transparent';
                                                    e.currentTarget.style.transform = 'translateX(0)';
                                                }
                                            }}
                                        >
                                            {comp.image ? (
                                                <img src={comp.image} alt={comp.shortName} style={{
                                                    width: 34, height: 34, borderRadius: 7, objectFit: 'cover',
                                                    border: '1px solid rgba(255,255,255,0.06)', flexShrink: 0,
                                                }} />
                                            ) : (
                                                <div style={{
                                                    width: 34, height: 34, borderRadius: 7,
                                                    background: `${comp.visuals.color}20`,
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                                                }}>
                                                    <CompIcon size={16} color={comp.visuals.color} />
                                                </div>
                                            )}
                                            <div style={{ minWidth: 0, flex: 1 }}>
                                                <div style={{
                                                    fontWeight: 600, fontSize: '0.85rem', color: '#fff',
                                                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                                                }}>{comp.shortName}</div>
                                                <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>
                                                    {isInstalled ? '✓ Installed' : isLocked
                                                        ? (needsCpu ? '🔒 Install CPU first' : '🔒 Install Motherboard first')
                                                        : comp.category}
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Main Build Area */}
                <div style={{
                    flex: 1, position: 'relative', overflow: 'hidden',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'radial-gradient(ellipse at center, rgba(12,12,24,1) 0%, var(--bg-dark) 100%)',
                }}>
                    {/* Subtle grid */}
                    <div style={{
                        position: 'absolute', inset: 0,
                        backgroundImage: 'linear-gradient(rgba(255,255,255,0.012) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.012) 1px, transparent 1px)',
                        backgroundSize: '40px 40px', pointerEvents: 'none',
                    }} />

                    <div style={{
                        width: '92%', height: '92%',
                        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gridTemplateRows: 'repeat(4, 1fr)',
                        gap: '10px', padding: '20px', position: 'relative', zIndex: 1,
                    }}>
                        {/* PC Chassis (pre-installed case, shown as border) */}
                        <div style={{
                            gridColumn: '1 / 4', gridRow: '1 / 4',
                            border: `2px solid ${build.case ? (build.case.visuals?.color || '#333') + '40' : '#222'}`,
                            borderRadius: '14px',
                            position: 'relative',
                            background: 'linear-gradient(145deg, rgba(15,15,30,0.8), rgba(8,8,16,0.95))',
                            boxShadow: `inset 0 0 30px rgba(0,0,0,0.4)${build.case ? `, 0 0 15px ${build.case.visuals?.color || '#333'}15` : ''}`,
                            display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gridTemplateRows: 'repeat(3, 1fr)',
                            gap: '10px', padding: '15px',
                        }}>
                            <span style={{
                                position: 'absolute', top: -22, left: 0,
                                color: 'var(--text-dim)', fontWeight: 700, fontSize: '0.68rem',
                                textTransform: 'uppercase', letterSpacing: '2px',
                                display: 'flex', alignItems: 'center', gap: 8,
                            }}>
                                PC Chassis
                                {build.case && (
                                    <span style={{
                                        fontSize: '0.6rem', color: 'var(--success)',
                                        background: 'rgba(0,255,157,0.08)', padding: '2px 8px',
                                        borderRadius: 10, border: '1px solid rgba(0,255,157,0.15)',
                                    }}>Case Ready</span>
                                )}
                            </span>

                            {/* Motherboard (big area) */}
                            <Slot type="motherboard" label="Motherboard" style={{
                                gridColumn: '2 / 4', gridRow: '1 / 4',
                                border: '2px solid rgba(255,255,255,0.06)', background: 'rgba(50,50,50,0.15)',
                            }} />

                            {/* CPU — only show when mobo installed */}
                            <Slot type="cpu" label="CPU" style={{ gridColumn: '2 / 3', gridRow: '2 / 3', zIndex: 2 }} />

                            {/* Cooler — shown on top of CPU only when CPU is installed */}
                            {build.cpu && (
                                <Slot type="cooler" label="Cooler" style={{
                                    gridColumn: '2 / 3', gridRow: '2 / 3', zIndex: 3,
                                    transform: 'scale(0.75)',
                                    background: build.cooler ? undefined : 'rgba(0,0,0,0.5)',
                                }} />
                            )}

                            {/* RAM */}
                            <Slot type="ram" label="RAM" style={{ gridColumn: '3 / 4', gridRow: '2 / 3', zIndex: 2 }} />

                            {/* GPU — wide slot */}
                            <Slot type="gpu" label="GPU" style={{ gridColumn: '2 / 4', gridRow: '3 / 4', zIndex: 2 }} />

                            {/* Storage */}
                            <Slot type="storage" label="Storage" style={{ gridColumn: '4 / 5', gridRow: '2 / 3' }} />

                            {/* PSU */}
                            <Slot type="psu" label="PSU" style={{ gridColumn: '1 / 2', gridRow: '3 / 4' }} />

                            {/* Fan */}
                            <Slot type="fan" label="Fan" style={{ gridColumn: '4 / 5', gridRow: '1 / 2' }} />
                        </div>

                        {/* Peripherals (Desk) */}
                        <div style={{
                            gridColumn: '4 / 5', gridRow: '1 / 4',
                            display: 'flex', flexDirection: 'column', gap: '10px',
                            borderLeft: '1px solid rgba(255,255,255,0.05)', paddingLeft: '16px',
                            background: 'linear-gradient(to bottom, rgba(60, 40, 20, 0.06), rgba(60, 40, 20, 0.1))',
                            borderRadius: '0 14px 14px 0',
                        }}>
                            <span style={{
                                color: 'var(--text-dim)', fontWeight: 700, fontSize: '0.68rem',
                                textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '4px',
                            }}>Desk Setup</span>
                            <Slot type="monitor" label="Monitor" style={{ flex: 2, background: 'rgba(0,0,0,0.3)', border: '3px solid rgba(255,255,255,0.06)', borderRadius: '6px' }} iconSize={40} />
                            <Slot type="keyboard" label="Keyboard" style={{ flex: 1, background: 'rgba(255,255,255,0.02)', borderRadius: '6px' }} iconSize={28} />
                            <Slot type="mouse" label="Mouse" style={{ flex: 1, borderRadius: '20px', width: '65%', alignSelf: 'center' }} iconSize={22} />
                        </div>
                    </div>

                    {/* Completion Overlay */}
                    {isComplete() && (
                        <div style={{
                            position: 'absolute', inset: 0,
                            background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(10px)',
                            display: 'flex', flexDirection: 'column',
                            alignItems: 'center', justifyContent: 'center',
                            zIndex: 20, animation: 'fadeIn 0.5s ease',
                        }}>
                            <div style={{
                                width: 80, height: 80, borderRadius: '50%',
                                background: 'linear-gradient(135deg, var(--success), #00cc7a)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                marginBottom: 24, boxShadow: '0 0 50px rgba(0,255,157,0.3)',
                                animation: 'pulseGlow 2s infinite', fontSize: '2rem',
                            }}>✓</div>
                            <h2 style={{ color: '#fff', marginBottom: 8, fontSize: '1.8rem' }}>Build Complete!</h2>
                            <p style={{ color: 'var(--text-muted)', marginBottom: 32, fontSize: '1rem' }}>
                                All components installed. Ready to boot!
                            </p>
                            <div style={{ display: 'flex', gap: 16 }}>
                                <button onClick={resetBuild} className="btn-secondary" style={{ padding: '12px 24px' }}>
                                    <RotateCcw size={16} /> Rebuild
                                </button>
                                <Link to="/simulate" className="btn-primary" style={{
                                    padding: '12px 32px', textDecoration: 'none',
                                    display: 'flex', alignItems: 'center', gap: 8,
                                    background: 'linear-gradient(135deg, var(--success), #00cc7a)',
                                }}>
                                    <Zap size={18} /> Boot System
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Builder;
