import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';

// Materials
const goldMaterial = <meshStandardMaterial color="#ffd700" roughness={0.3} metalness={0.8} />;
const pcbMaterial = <meshStandardMaterial color="#050505" roughness={0.8} />;
const silverMaterial = <meshStandardMaterial color="#c0c0c0" metalness={0.9} roughness={0.2} />;
const darkMetalMaterial = <meshStandardMaterial color="#222" metalness={0.6} roughness={0.4} />;

// Scale: 1 unit approx 10cm
// ATX Mobo: ~30x24cm -> 3x2.4 units
// Case: ~50x50x20cm -> 5x5x2.5 units

export const MotherboardModel = (props) => (
    <group {...props}>
        {/* PCB Board (3 x 2.4) */}
        <mesh position={[0, -0.05, 0]}>
            <boxGeometry args={[2.4, 0.1, 3]} />
            {pcbMaterial}
        </mesh>
        {/* VRM Heatsinks Top */}
        <mesh position={[0, 0.1, -1.2]}>
            <boxGeometry args={[1.5, 0.3, 0.4]} />
            {darkMetalMaterial}
        </mesh>
        {/* VRM Heatsinks Left */}
        <mesh position={[-0.8, 0.1, -0.5]}>
            <boxGeometry args={[0.4, 0.3, 1.5]} />
            {darkMetalMaterial}
        </mesh>
        {/* Capacitors */}
        {[-0.5, 0, 0.5].map((x, i) => (
            <mesh key={i} position={[x, 0.05, -0.8]}>
                <cylinderGeometry args={[0.05, 0.05, 0.15]} />
                <meshStandardMaterial color="#444" />
            </mesh>
        ))}
        {/* Rear I/O Block */}
        <mesh position={[-1, 0.15, -1.2]}>
            <boxGeometry args={[0.4, 0.4, 0.6]} />
            <meshStandardMaterial color="#333" />
        </mesh>
        {/* PCIe Slots */}
        <group position={[0, 0.05, 0.8]}>
            <mesh position={[0, 0, 0]}>
                <boxGeometry args={[2, 0.1, 0.1]} />
                <meshStandardMaterial color="#333" />
            </mesh>
            <mesh position={[0, 0, 0.4]}>
                <boxGeometry args={[2, 0.1, 0.1]} />
                <meshStandardMaterial color="#333" />
            </mesh>
        </group>
        {/* RAM Slots */}
        <group position={[0.8, 0.05, -0.5]}>
            {[0, 0.15, 0.3, 0.45].map((x, i) => (
                <mesh key={i} position={[x - 0.2, 0, 0]}>
                    <boxGeometry args={[0.05, 0.1, 1.2]} />
                    <meshStandardMaterial color={i % 2 === 0 ? "#111" : "#222"} />
                </mesh>
            ))}
        </group>
        {/* Chipset Heatsink */}
        <mesh position={[0.6, 0.05, 1]}>
            <boxGeometry args={[0.8, 0.05, 0.8]} />
            {darkMetalMaterial}
        </mesh>
    </group>
);

export const CPUModel = (props) => (
    <group {...props}>
        {/* IHS */}
        <mesh position={[0, 0.02, 0]}>
            <boxGeometry args={[0.4, 0.05, 0.4]} />
            {silverMaterial}
        </mesh>
        {/* PCB */}
        <mesh position={[0, -0.01, 0]}>
            <boxGeometry args={[0.45, 0.02, 0.45]} />
            <meshStandardMaterial color="#004400" />
        </mesh>
    </group>
);

export const RAMModel = (props) => (
    <group {...props}>
        {/* Heat Spreader */}
        <mesh>
            <boxGeometry args={[1.3, 0.4, 0.05]} />
            <meshStandardMaterial color="#111" metalness={0.5} roughness={0.5} />
        </mesh>
        {/* Memory Chips (Visible on side) */}
        {[-0.4, -0.15, 0.15, 0.4].map((x, i) => (
            <mesh key={i} position={[x, 0, 0.03]}>
                <boxGeometry args={[0.2, 0.2, 0.02]} />
                <meshStandardMaterial color="#222" />
            </mesh>
        ))}
        {/* Contacts */}
        <mesh position={[0, -0.22, 0]}>
            <boxGeometry args={[1.25, 0.05, 0.02]} />
            {goldMaterial}
        </mesh>
        {/* RGB Strip */}
        <mesh position={[0, 0.2, 0]}>
            <boxGeometry args={[1.3, 0.05, 0.05]} />
            <meshStandardMaterial color="#fff" emissive="#00ff9d" emissiveIntensity={1} />
        </mesh>
    </group>
);

export const GPUModel = ({ isPowered, ...props }) => {
    const fan1 = useRef();
    const fan2 = useRef();
    const fan3 = useRef();
    const fans = [fan1, fan2, fan3];

    useFrame((state, delta) => {
        if (isPowered) {
            fans.forEach(fan => {
                if (fan.current) fan.current.rotation.y -= 15 * delta;
            });
        }
    });

    return (
        <group {...props}>
            {/* Backplate */}
            <mesh position={[0, 0.05, 0]}>
                <boxGeometry args={[2.8, 0.05, 1.2]} />
                {darkMetalMaterial}
            </mesh>
            {/* Heatsink Block */}
            <mesh position={[0, -0.2, 0]}>
                <boxGeometry args={[2.7, 0.4, 1.1]} />
                <meshStandardMaterial color="#1a1a1a" />
            </mesh>
            {/* Fans */}
            {[-0.8, 0, 0.8].map((x, i) => (
                <group key={i} position={[x, -0.41, 0]}>
                    {/* Fan Housing */}
                    <mesh>
                        <cylinderGeometry args={[0.4, 0.4, 0.05, 32]} />
                        <meshStandardMaterial color="#000" />
                    </mesh>
                    {/* Fan Blades - Very light color for visibility */}
                    <mesh ref={fans[i]} rotation={[0, 0, 0]}>
                        <cylinderGeometry args={[0.35, 0.35, 0.02, 8]} />
                        <meshStandardMaterial color="#888" roughness={0.5} />
                    </mesh>
                    {/* Fan Hub Logo */}
                    <mesh position={[0, -0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
                        <circleGeometry args={[0.1, 16]} />
                        <meshStandardMaterial color="#555" />
                    </mesh>
                </group>
            ))}
            {/* Power Connector */}
            <mesh position={[0.5, 0.1, 0.6]}>
                <boxGeometry args={[0.3, 0.15, 0.1]} />
                <meshStandardMaterial color="#111" />
            </mesh>
            {/* PCIe Connector */}
            <mesh position={[0, 0.15, 0.5]}>
                <boxGeometry args={[1, 0.15, 0.05]} />
                {goldMaterial}
            </mesh>
        </group>
    );
};

export const StorageModel = (props) => (
    <group {...props}>
        {/* M.2 PCB */}
        <mesh>
            <boxGeometry args={[0.8, 0.02, 0.22]} />
            <meshStandardMaterial color="#000" />
        </mesh>
        {/* NAND Chips */}
        {[-0.2, 0, 0.2].map((x, i) => (
            <mesh key={i} position={[x, 0.02, 0]}>
                <boxGeometry args={[0.15, 0.02, 0.15]} />
                <meshStandardMaterial color="#222" />
            </mesh>
        ))}
        {/* Controller Chip */}
        <mesh position={[-0.3, 0.02, 0]}>
            <boxGeometry args={[0.1, 0.02, 0.1]} />
            {silverMaterial}
        </mesh>
        {/* Connector */}
        <mesh position={[0.38, 0, 0]}>
            <boxGeometry args={[0.05, 0.02, 0.22]} />
            {goldMaterial}
        </mesh>
    </group>
);

export const PSUModel = (props) => (
    <group {...props}>
        {/* Main Box */}
        <mesh>
            <boxGeometry args={[1.5, 0.86, 1.4]} />
            <meshStandardMaterial color="#111" />
        </mesh>
        {/* Fan Grill Area */}
        <mesh position={[0, 0.44, 0]}>
            <cylinderGeometry args={[0.6, 0.6, 0.01, 32]} />
            <meshStandardMaterial color="#222" />
        </mesh>
        {/* Power Switch & Socket (Rear) */}
        <group position={[0.76, 0, 0]}>
            <mesh position={[0, 0.1, 0.3]}>
                <boxGeometry args={[0.02, 0.2, 0.3]} />
                <meshStandardMaterial color="#000" />
            </mesh>
            <mesh position={[0, -0.1, -0.3]}>
                <boxGeometry args={[0.02, 0.2, 0.3]} />
                <meshStandardMaterial color="#333" />
            </mesh>
        </group>
    </group>
);

export const CaseModel = (props) => {
    return (
        <group {...props}>
            {/* Main Frame Chassis (5 x 5 x 2.5) */}
            <mesh position={[0, 2.5, 0]}>
                <boxGeometry args={[2.5, 5, 5]} />
                <meshStandardMaterial color="#111" wireframe />
            </mesh>

            {/* Bottom Shroud (PSU Cover) */}
            <mesh position={[0, 0.5, 0]}>
                <boxGeometry args={[2.4, 1, 4.9]} />
                <meshStandardMaterial color="#1a1a1a" opacity={0.9} transparent />
            </mesh>

            {/* Motherboard Tray */}
            <mesh position={[-1.1, 3, 0]}>
                <boxGeometry args={[0.1, 4, 4.8]} />
                <meshStandardMaterial color="#222" />
            </mesh>

            {/* Glass Panel */}
            <mesh position={[1.25, 2.75, 0]}>
                <boxGeometry args={[0.1, 4.8, 4.8]} />
                <meshStandardMaterial color="#88ccff" transparent opacity={0.15} roughness={0} metalness={0.9} />
            </mesh>

            {/* Feet */}
            {[[-1, -0.1, -2], [1, -0.1, -2], [-1, -0.1, 2], [1, -0.1, 2]].map((pos, i) => (
                <mesh key={i} position={pos}>
                    <cylinderGeometry args={[0.1, 0.1, 0.2]} />
                    <meshStandardMaterial color="#333" />
                </mesh>
            ))}
        </group>
    );
};

export const CoolerModel = ({ isPowered, ...props }) => {
    const fan = useRef();

    useFrame((state, delta) => {
        if (isPowered && fan.current) {
            fan.current.rotation.y -= 15 * delta;
        }
    });

    return (
        <group {...props}>
            {/* Base Plate */}
            <mesh position={[0, 0.05, 0]}>
                <boxGeometry args={[0.4, 0.1, 0.4]} />
                {silverMaterial}
            </mesh>
            {/* Heatpipes - 4 pipes */}
            {[-0.15, -0.05, 0.05, 0.15].map((x, i) => (
                <mesh key={i} position={[x, 0.3, 0]}>
                    <cylinderGeometry args={[0.03, 0.03, 0.6]} />
                    <meshStandardMaterial color="#b87333" />
                </mesh>
            ))}
            {/* Fins Stack */}
            <mesh position={[0, 0.6, 0]}>
                <boxGeometry args={[1.2, 0.8, 0.4]} />
                {silverMaterial}
            </mesh>
            {/* Fan Housing */}
            <mesh position={[0, 0.6, 0.22]}>
                <boxGeometry args={[1.1, 0.9, 0.1]} />
                <meshStandardMaterial color="#111" />
            </mesh>
            {/* Fan Blades */}
            <group ref={fan} position={[0, 0.6, 0.28]} rotation={[Math.PI / 2, 0, 0]}>
                <mesh>
                    <cylinderGeometry args={[0.4, 0.4, 0.02, 32]} />
                    <meshStandardMaterial color="#333" />
                </mesh>
                {/* Logo on Hub */}
                <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                    <circleGeometry args={[0.15, 32]} />
                    <meshStandardMaterial color="#00ff9d" emissive="#00ff9d" emissiveIntensity={0.5} />
                </mesh>
            </group>
        </group>
    );
};

export const FanModel = ({ isPowered, ...props }) => {
    const blades = useRef();

    useFrame((state, delta) => {
        if (isPowered && blades.current) {
            blades.current.rotation.y -= 12 * delta;
        }
    });

    return (
        <group {...props}>
            {/* Frame */}
            <mesh>
                <boxGeometry args={[1.2, 1.2, 0.25]} />
                <meshStandardMaterial color="#111" />
            </mesh>
            {/* Blades Area */}
            <mesh ref={blades} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.55, 0.55, 0.26, 32]} />
                <meshStandardMaterial color="#fff" opacity={0.1} transparent />
            </mesh>
            {/* Hub */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.2, 0.2, 0.27, 16]} />
                <meshStandardMaterial color="#222" />
            </mesh>
            {/* RGB Ring */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.5, 0.02, 16, 32]} />
                <meshStandardMaterial color="#00ff9d" emissive="#00ff9d" emissiveIntensity={2} />
            </mesh>
        </group>
    );
};

export const MonitorModel = ({ isPowered, bootStep, ...props }) => {
    return (
        <group {...props}>
            {/* Stand Base */}
            <mesh position={[0, 0, 0]}>
                <boxGeometry args={[1.5, 0.1, 1]} />
                <meshStandardMaterial color="#222" />
            </mesh>
            {/* Stand Neck */}
            <mesh position={[0, 1, -0.3]}>
                <cylinderGeometry args={[0.2, 0.2, 2]} />
                <meshStandardMaterial color="#222" />
            </mesh>
            {/* Screen Panel */}
            <mesh position={[0, 2.5, 0]}>
                <boxGeometry args={[6, 3.5, 0.2]} />
                <meshStandardMaterial color="#111" />
            </mesh>
            {/* Screen Display Area */}
            <mesh position={[0, 2.5, 0.11]}>
                <planeGeometry args={[5.8, 3.3]} />
                <meshStandardMaterial
                    color={isPowered ? (bootStep >= 5 ? "#0066cc" : "#001133") : "#000"}
                    emissive={isPowered ? (bootStep >= 5 ? "#0066cc" : "#001133") : "#000"}
                    emissiveIntensity={isPowered ? 0.5 : 0}
                />
                {isPowered && (
                    <group position={[0, 0, 0.01]}>
                        {bootStep < 5 ? (
                            <Text
                                fontSize={0.3}
                                color="#00ff00"
                                font="https://fonts.gstatic.com/s/roboto/v18/KFOmCnqEu92Fr1Mu4mxM.woff"
                                anchorX="center"
                                anchorY="middle"
                            >
                                {`SYSTEM BOOTING...\nSTEP ${bootStep}/5`}
                            </Text>
                        ) : (
                            <group>
                                <Text
                                    position={[0, 0.5, 0]}
                                    fontSize={0.5}
                                    color="#ffffff"
                                    font="https://fonts.gstatic.com/s/roboto/v18/KFOmCnqEu92Fr1Mu4mxM.woff"
                                    anchorX="center"
                                    anchorY="middle"
                                >
                                    WELCOME
                                </Text>
                                <Text
                                    position={[0, -0.2, 0]}
                                    fontSize={0.2}
                                    color="#ffffff"
                                    anchorX="center"
                                    anchorY="middle"
                                >
                                    USER
                                </Text>
                            </group>
                        )}
                    </group>
                )}
            </mesh>
        </group>
    );
};

export const KeyboardModel = (props) => {
    return (
        <group {...props}>
            {/* RGB Underglow - Moved down to avoid z-fighting */}
            <mesh position={[0, -0.05, 0]}>
                <boxGeometry args={[4.6, 0.1, 1.6]} />
                <meshStandardMaterial color="#00ff9d" emissive="#00ff9d" emissiveIntensity={0.5} transparent opacity={0.5} />
            </mesh>
            {/* Base - Centered */}
            <mesh position={[0, 0.05, 0]}>
                <boxGeometry args={[4.5, 0.2, 1.5]} />
                <meshStandardMaterial color="#222" />
            </mesh>
            {/* Feet for Tilt */}
            <mesh position={[-2, -0.15, -0.6]}>
                <boxGeometry args={[0.2, 0.2, 0.2]} />
                <meshStandardMaterial color="#111" />
            </mesh>
            <mesh position={[2, -0.15, -0.6]}>
                <boxGeometry args={[0.2, 0.2, 0.2]} />
                <meshStandardMaterial color="#111" />
            </mesh>
            {/* Keys Area - Raised clearly above base */}
            <mesh position={[0, 0.16, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[4.3, 1.3]} />
                <meshStandardMaterial color="#111" />
            </mesh>
            {/* Key Rows - Raised above Keys Area */}
            {[-0.4, -0.1, 0.2, 0.5].map((z, i) => (
                <mesh key={i} position={[0, 0.18, z]}>
                    <boxGeometry args={[4.2, 0.05, 0.2]} />
                    <meshStandardMaterial color="#222" />
                </mesh>
            ))}
        </group>
    );
};

export const MouseModel = (props) => {
    return (
        <group {...props}>
            {/* Unified Body - Flattened Capsule */}
            <mesh position={[0, 0.12, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.55, 1]}>
                <capsuleGeometry args={[0.32, 0.7, 4, 16]} />
                <meshStandardMaterial color="#222" roughness={0.4} />
            </mesh>

            {/* Scroll Wheel */}
            <mesh position={[0, 0.18, -0.25]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.08, 0.08, 0.05, 16]} />
                <meshStandardMaterial color="#00ff9d" emissive="#00ff9d" />
            </mesh>

            {/* Side Buttons */}
            <mesh position={[0.28, 0.1, 0.1]}>
                <boxGeometry args={[0.05, 0.06, 0.25]} />
                <meshStandardMaterial color="#333" />
            </mesh>

            {/* RGB Underglow */}
            <mesh position={[0, 0.02, 0.1]}>
                <boxGeometry args={[0.4, 0.02, 0.6]} />
                <meshStandardMaterial color="#00ff9d" emissive="#00ff9d" emissiveIntensity={1} />
            </mesh>
        </group>
    );
};
