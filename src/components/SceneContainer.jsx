import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei';

const SceneContainer = ({ children, cameraPosition = [0, 5, 10] }) => {
    return (
        <div style={{ width: '100%', height: '100%' }}>
            <Canvas>
                <PerspectiveCamera makeDefault position={cameraPosition} />
                <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />

                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <spotLight position={[-10, 10, -10]} angle={0.3} />

                <Suspense fallback={null}>
                    {/* Environment preset for nice reflections */}
                    <Environment preset="city" />
                    {children}
                </Suspense>
            </Canvas>
        </div>
    );
};

export default SceneContainer;
