import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows } from '@react-three/drei';
import { useSimulatorStore } from '../store/simulatorStore';
import { useBuilderStore } from '../store/builderStore';
import { MotherboardModel, CPUModel, RAMModel, GPUModel, StorageModel, PSUModel, CaseModel, CoolerModel, FanModel, MonitorModel, KeyboardModel, MouseModel } from '../components/Models3D';
import { useNavigate } from 'react-router-dom';
import { Power, SkipForward, RotateCcw, Cpu, HardDrive, MemoryStick, Monitor } from 'lucide-react';

// Component that animates from a start position to an end position
const FlyingComponent = ({ children, startPos, endPos, delay, onComplete, isAssembling, onStart }) => {
    const group = useRef();
    const [started, setStarted] = useState(false);
    const [finished, setFinished] = useState(false);
    const startTime = useRef(0);

    useFrame((state) => {
        if (!isAssembling) {
            if (group.current) {
                group.current.position.set(...endPos);
                group.current.scale.set(1, 1, 1);
                group.current.rotation.y = 0;
            }
            return;
        }

        const time = state.clock.elapsedTime;

        if (!started) {
            if (time > delay) {
                setStarted(true);
                startTime.current = time;
                if (onStart) onStart();
            } else {
                if (group.current) group.current.scale.set(0, 0, 0);
            }
            return;
        }

        if (finished) return;

        const dur = 1.2;
        const progress = Math.min((time - startTime.current) / dur, 1);
        const ease = 1 - Math.pow(1 - progress, 3);

        if (group.current) {
            const s = 0.3 + 0.7 * ease;
            group.current.scale.set(s, s, s);
            group.current.position.x = startPos[0] + (endPos[0] - startPos[0]) * ease;
            group.current.position.y = startPos[1] + (endPos[1] - startPos[1]) * ease;
            group.current.position.z = startPos[2] + (endPos[2] - startPos[2]) * ease;
            // Gentle spin while flying
            group.current.rotation.y = (1 - ease) * Math.PI * 0.5;
        }

        if (progress >= 1) {
            setFinished(true);
            if (group.current) { group.current.rotation.y = 0; group.current.scale.set(1,1,1); }
            if (onComplete) onComplete();
        }
    });

    return <group ref={group}>{children}</group>;
};

const Cable = ({ start, end, color = "#111", thickness = 0.05 }) => {
    const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(...start),
        new THREE.Vector3(start[0], start[1] - 0.5, start[2] - 0.5),
        new THREE.Vector3(end[0], end[1] + 0.5, end[2] + 0.5),
        new THREE.Vector3(...end)
    ]);

    return (
        <mesh>
            <tubeGeometry args={[curve, 20, thickness, 8, false]} />
            <meshStandardMaterial color={color} />
        </mesh>
    );
};

const SimulatorScene = ({ build, power, bootStep, isAssembling, onAssemblyComplete, setPartName }) => {
    // Faster assembly: ~1.5s between each part
    const delays = {
        case: 0.3, motherboard: 1.8, cpu: 3.3, ram: 4.8,
        storage: 6.3, cooler: 7.8, psu: 9.3, gpu: 10.8,
        fan: 12.3, monitor: 13.8, keyboard: 15.0, mouse: 16.2
    };

    const [completedCount, setCompletedCount] = useState(0);
    const totalComponents = Object.values(build).filter(Boolean).length;

    useEffect(() => {
        if (completedCount >= totalComponents && isAssembling) {
            setTimeout(() => { onAssemblyComplete(); }, 1000);
        }
    }, [completedCount, totalComponents, isAssembling, onAssemblyComplete]);

    const handleComplete = () => { setCompletedCount(prev => prev + 1); };

    return (
        <>
            {/* Front-facing camera so assembly comes toward viewer */}
            <PerspectiveCamera makeDefault position={[8, 4, 10]} />
            <OrbitControls target={[3, 2, 0]} maxPolarAngle={Math.PI / 1.5} />
            <ambientLight intensity={0.6} />
            <pointLight position={[10, 10, 10]} intensity={1.2} castShadow />
            <pointLight position={[-10, 5, 10]} intensity={0.6} color="#00f0ff" />
            <pointLight position={[5, -3, 8]} intensity={0.4} color="#7c3aed" />
            <spotLight position={[0, 12, 0]} angle={0.3} penumbra={1} intensity={0.5} color="#ff0055" />
            <Environment preset="city" />
            <ContactShadows position={[0, -0.1, 0]} opacity={0.6} scale={30} blur={2.5} far={5} />

            <group position={[0, 0, 0]}>
                {/* Components fly in from the FRONT (positive Z = toward viewer) */}
                {build.case && (
                    <FlyingComponent startPos={[6, 8, 12]} endPos={[6, 0, 0]} delay={delays.case} isAssembling={isAssembling} onComplete={handleComplete} onStart={() => setPartName("PC Case")}>
                        <CaseModel />
                    </FlyingComponent>
                )}
                {build.motherboard && (
                    <FlyingComponent startPos={[5, 6, 14]} endPos={[5.1, 3, 0]} delay={delays.motherboard} isAssembling={isAssembling} onComplete={handleComplete} onStart={() => setPartName("Motherboard")}>
                        <group rotation={[0, 0, -Math.PI / 2]}><MotherboardModel /></group>
                    </FlyingComponent>
                )}
                {build.cpu && (
                    <FlyingComponent startPos={[3, 5, 12]} endPos={[5.2, 3, 0]} delay={delays.cpu} isAssembling={isAssembling} onComplete={handleComplete} onStart={() => setPartName("CPU")}>
                        <group rotation={[0, 0, -Math.PI / 2]}><CPUModel /></group>
                    </FlyingComponent>
                )}
                {build.ram && (
                    <FlyingComponent startPos={[7, 6, 12]} endPos={[5.2, 3.8, -0.5]} delay={delays.ram} isAssembling={isAssembling} onComplete={handleComplete} onStart={() => setPartName("RAM")}>
                        <group rotation={[0, 0, -Math.PI / 2]}><RAMModel /></group>
                    </FlyingComponent>
                )}
                {build.storage && (
                    <FlyingComponent startPos={[8, 3, 12]} endPos={[5.2, 2.4, 0.8]} delay={delays.storage} isAssembling={isAssembling} onComplete={handleComplete} onStart={() => setPartName("NVMe SSD")}>
                        <group rotation={[0, 0, -Math.PI / 2]}><StorageModel /></group>
                    </FlyingComponent>
                )}
                {build.cooler && (
                    <FlyingComponent startPos={[4, 8, 10]} endPos={[5.6, 3, 0]} delay={delays.cooler} isAssembling={isAssembling} onComplete={handleComplete} onStart={() => setPartName("CPU Cooler")}>
                        <group rotation={[0, 0, -Math.PI / 2]}><CoolerModel isPowered={power} /></group>
                    </FlyingComponent>
                )}
                {build.psu && (
                    <FlyingComponent startPos={[6, -2, 14]} endPos={[6, 0.5, -1.5]} delay={delays.psu} isAssembling={isAssembling} onComplete={handleComplete} onStart={() => setPartName("Power Supply")}>
                        <PSUModel />
                    </FlyingComponent>
                )}
                {build.gpu && (
                    <FlyingComponent startPos={[2, 4, 14]} endPos={[5.6, 1.8, 0]} delay={delays.gpu} isAssembling={isAssembling} onComplete={handleComplete} onStart={() => setPartName("Graphics Card")}>
                        <group rotation={[0, 0, -Math.PI / 2]}><GPUModel isPowered={power} /></group>
                    </FlyingComponent>
                )}
                {build.fan && (
                    <FlyingComponent startPos={[9, 5, 10]} endPos={[7, 3, 2.2]} delay={delays.fan} isAssembling={isAssembling} onComplete={handleComplete} onStart={() => setPartName("Case Fans")}>
                        <group rotation={[0, Math.PI / 2, 0]}><FanModel isPowered={power} /></group>
                    </FlyingComponent>
                )}
                {build.monitor && (
                    <FlyingComponent startPos={[0, 6, 16]} endPos={[0, 0, 0]} delay={delays.monitor} isAssembling={isAssembling} onComplete={handleComplete} onStart={() => setPartName("Monitor")}>
                        <MonitorModel isPowered={power} bootStep={bootStep} />
                    </FlyingComponent>
                )}
                {build.keyboard && (
                    <FlyingComponent startPos={[-2, 3, 14]} endPos={[0, 0, 3.5]} delay={delays.keyboard} isAssembling={isAssembling} onComplete={handleComplete} onStart={() => setPartName("Keyboard")}>
                        <group rotation={[-0.1, 0, 0]}><KeyboardModel /></group>
                    </FlyingComponent>
                )}
                {build.mouse && (
                    <FlyingComponent startPos={[4, 3, 14]} endPos={[2.5, 0, 3.5]} delay={delays.mouse} isAssembling={isAssembling} onComplete={handleComplete} onStart={() => setPartName("Mouse")}>
                        <MouseModel />
                    </FlyingComponent>
                )}

                {/* Cables - Only show when assembled */}
                {!isAssembling && (
                    <group>
                        <Cable start={[0, 1, -0.2]} end={[0, 0, -2]} />
                        <Cable start={[0, 0, 2.8]} end={[0, 0, 0]} thickness={0.02} />
                        <Cable start={[2.5, 0, 2.8]} end={[2.5, 0, 0]} thickness={0.02} />
                        <Cable start={[6, 0.8, -1]} end={[5.2, 3, 0.5]} color="#222" thickness={0.08} />
                        <Cable start={[6, 0.8, -1]} end={[5.6, 1.8, 0.5]} color="#222" thickness={0.06} />
                    </group>
                )}
            </group>
        </>
    );
};

// System Specs Mini Panel
const SystemSpecs = ({ build }) => {
    const specs = [
        { icon: Cpu, label: 'CPU', value: build.cpu?.shortName || '-', color: build.cpu?.visuals?.color },
        { icon: Monitor, label: 'GPU', value: build.gpu?.shortName || '-', color: build.gpu?.visuals?.color },
        { icon: MemoryStick, label: 'RAM', value: build.ram?.shortName || '-', color: build.ram?.visuals?.color },
        { icon: HardDrive, label: 'Storage', value: build.storage?.shortName || '-', color: build.storage?.visuals?.color },
    ];

    return (
        <div style={{
            position: 'absolute', top: 100, left: 20,
            display: 'flex', flexDirection: 'column', gap: 6,
            zIndex: 10, pointerEvents: 'none',
        }}>
            {specs.map(({ icon: Icon, label, value, color }) => (
                <div key={label} style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    background: 'rgba(5,5,10,0.7)', backdropFilter: 'blur(8px)',
                    padding: '6px 14px', borderRadius: 8,
                    border: '1px solid rgba(255,255,255,0.05)',
                    fontSize: '0.75rem',
                }}>
                    <Icon size={13} style={{ color: color || 'var(--text-dim)', flexShrink: 0 }} />
                    <span style={{ color: 'var(--text-dim)', width: 48 }}>{label}</span>
                    <span style={{ color: '#fff', fontWeight: 600, fontFamily: 'var(--font-mono)', fontSize: '0.72rem' }}>{value}</span>
                </div>
            ))}
        </div>
    );
};

const Simulator = () => {
    const { build, isComplete } = useBuilderStore();
    const { power, togglePower, logs, runBootSequence, resetSimulator, bootStep } = useSimulatorStore();
    const navigate = useNavigate();
    const [isAssembling, setIsAssembling] = useState(true);
    const [currentPartName, setCurrentPartName] = useState("");
    const logsEndRef = useRef(null);

    // Auto-scroll logs
    useEffect(() => {
        if (logsEndRef.current) {
            logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [logs]);

    if (!isComplete()) {
        return (
            <div style={{
                minHeight: '100vh', display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                background: 'var(--bg-dark)', gap: 20, padding: 24,
            }}>
                <div style={{
                    width: 80, height: 80, borderRadius: '50%',
                    background: 'rgba(255,170,0,0.1)', border: '2px solid rgba(255,170,0,0.3)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '2rem', marginBottom: 8,
                }}>
                    ⚠
                </div>
                <h2 className="neon-text" style={{ fontSize: '1.6rem' }}>Build Incomplete</h2>
                <p style={{ color: 'var(--text-muted)', maxWidth: 400, textAlign: 'center', lineHeight: 1.7 }}>
                    You need to install all components before you can simulate your PC. Go back to the builder to finish.
                </p>
                <button className="btn-primary" onClick={() => navigate('/build')} style={{ padding: '12px 32px', fontSize: '0.95rem' }}>
                    Go to Builder
                </button>
            </div>
        );
    }

    const handlePower = () => {
        togglePower();
    };

    const skipAssembly = () => {
        setIsAssembling(false);
        setCurrentPartName("");
    };

    const handleReset = () => {
        resetSimulator();
        setIsAssembling(true);
        setCurrentPartName("");
    };

    return (
        <div style={{
            width: '100vw', height: '100vh',
            background: 'radial-gradient(circle at center, #1a1a2e 0%, #050510 100%)',
            position: 'relative', overflow: 'hidden',
        }}>
            {/* 3D Scene */}
            <Canvas shadows dpr={[1, 2]}>
                <SimulatorScene
                    build={build}
                    power={power}
                    bootStep={bootStep}
                    isAssembling={isAssembling}
                    onAssemblyComplete={() => { setIsAssembling(false); setCurrentPartName(""); }}
                    setPartName={setCurrentPartName}
                />
            </Canvas>

            {/* Top-left: Title + Status */}
            <div style={{
                position: 'absolute', top: 80, left: 20, zIndex: 10, pointerEvents: 'none',
            }}>
                <h1 className="neon-text" style={{ fontSize: '1.8rem', margin: 0 }}>
                    {isAssembling ? 'Assembling...' : 'System Simulator'}
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: '4px 0 0' }}>
                    {isAssembling ? 'Watch your PC come together' : power ? 'System running' : 'Press Power to boot'}
                </p>

                {/* Assembly banner */}
                {isAssembling && currentPartName && (
                    <div className="assembly-banner" style={{ marginTop: 20 }}>
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Installing: </span>
                        <span style={{
                            color: 'var(--primary)', fontSize: '1.3rem', fontWeight: 800,
                            textShadow: '0 0 15px rgba(0,240,255,0.5)',
                        }}>
                            {currentPartName}
                        </span>
                    </div>
                )}
            </div>

            {/* System specs when not assembling */}
            {!isAssembling && <SystemSpecs build={build} />}

            {/* Bottom Controls */}
            <div style={{
                position: 'absolute', bottom: 36, left: '50%', transform: 'translateX(-50%)',
                display: 'flex', gap: 16, alignItems: 'center', zIndex: 10,
            }}>
                {isAssembling ? (
                    <button className="btn-secondary" onClick={skipAssembly} style={{ padding: '12px 28px' }}>
                        <SkipForward size={18} /> Skip Assembly
                    </button>
                ) : (
                    <>
                        {/* Reset */}
                        <button
                            className="btn-secondary"
                            onClick={handleReset}
                            style={{ padding: '10px 14px', borderRadius: '50%', width: 48, height: 48 }}
                            title="Reset Simulation"
                        >
                            <RotateCcw size={18} />
                        </button>

                        {/* Power Button */}
                        <button
                            className={`power-btn ${power ? 'active' : ''}`}
                            onClick={handlePower}
                            title={power ? 'Shut Down' : 'Power On'}
                        >
                            <Power size={36} />
                        </button>

                        {/* Back to Builder */}
                        <button
                            className="btn-secondary"
                            onClick={() => navigate('/build')}
                            style={{ padding: '10px 20px', fontSize: '0.82rem' }}
                        >
                            ← Builder
                        </button>
                    </>
                )}
            </div>

            {/* Logs Panel */}
            {!isAssembling && (
                <div className="terminal-window" style={{
                    position: 'absolute', top: 80, right: 20,
                    width: 380, height: 480,
                    display: 'flex', flexDirection: 'column',
                    fontFamily: 'var(--font-mono)',
                }}>
                    <div className="terminal-scanline"></div>

                    {/* Terminal Header */}
                    <div style={{
                        background: 'rgba(0,0,0,0.5)',
                        padding: '10px 15px',
                        display: 'flex', alignItems: 'center', gap: 8,
                        borderBottom: '1px solid rgba(255,255,255,0.05)',
                    }}>
                        <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ff5f56' }}></div>
                        <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ffbd2e' }}></div>
                        <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#27c93f' }}></div>
                        <span style={{
                            marginLeft: 10, color: 'var(--text-dim)',
                            fontSize: '0.72rem', letterSpacing: '1.5px', fontWeight: 600,
                            textTransform: 'uppercase',
                        }}>
                            {power ? 'BOOT SEQUENCE' : 'SYSTEM LOGS'}
                        </span>
                        {power && (
                            <div style={{
                                marginLeft: 'auto', width: 7, height: 7, borderRadius: '50%',
                                background: 'var(--success)', boxShadow: '0 0 8px var(--success)',
                                animation: 'pulseGlow 1.5s infinite',
                            }} />
                        )}
                    </div>

                    <div style={{
                        flex: 1, overflowY: 'auto', padding: '16px',
                        fontSize: '0.82rem', position: 'relative', zIndex: 2,
                        lineHeight: 1.8,
                    }}>
                        {!power && logs.length === 0 && (
                            <div style={{ color: 'var(--text-dim)', fontStyle: 'italic', textAlign: 'center', marginTop: 60 }}>
                                Press the power button to start boot sequence
                            </div>
                        )}

                        {logs.map((log, i) => (
                            <div key={i} style={{
                                marginBottom: 4,
                                color: log.type === 'error' ? 'var(--error)' : 'var(--success)',
                                textShadow: log.type === 'error' ? '0 0 6px rgba(255,0,85,0.3)' : '0 0 6px rgba(0,255,157,0.3)',
                                display: 'flex', gap: 10,
                                animation: 'fadeIn 0.3s ease',
                            }}>
                                <span style={{ color: 'var(--text-dim)', textShadow: 'none', fontSize: '0.72rem', flexShrink: 0 }}>
                                    [{log.timestamp}]
                                </span>
                                <span style={{ whiteSpace: 'pre-wrap' }}>{log.message}</span>
                            </div>
                        ))}

                        {power && bootStep >= 5 && (
                            <div style={{
                                marginTop: 12, padding: '10px 14px',
                                background: 'rgba(0,255,157,0.06)',
                                border: '1px solid rgba(0,255,157,0.15)',
                                borderRadius: 8, color: 'var(--success)',
                                fontSize: '0.8rem', textAlign: 'center',
                                animation: 'fadeIn 0.5s ease',
                            }}>
                                ✓ System booted successfully!
                            </div>
                        )}

                        <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 5 }}>
                            <span style={{ color: 'var(--primary)', fontSize: '0.8rem' }}>root@silicon-soul:~#</span>
                            <span style={{
                                width: 7, height: 14, background: 'var(--primary)',
                                display: 'inline-block', animation: 'pulseGlow 1s infinite',
                            }}></span>
                        </div>
                        <div ref={logsEndRef} />
                    </div>
                </div>
            )}

            {/* Assembly Progress Bar */}
            {isAssembling && (
                <div style={{
                    position: 'absolute', top: 68, left: 0, right: 0,
                    height: 3, background: 'rgba(255,255,255,0.03)', zIndex: 20,
                }}>
                    <div style={{
                        height: '100%',
                        background: 'linear-gradient(90deg, var(--primary), var(--secondary))',
                        transition: 'width 1.5s ease',
                        width: currentPartName ? 'auto' : '0%',
                        animation: 'shimmer 3s linear infinite',
                        boxShadow: '0 0 10px var(--primary-glow)',
                    }} />
                </div>
            )}
        </div>
    );
};

export default Simulator;
