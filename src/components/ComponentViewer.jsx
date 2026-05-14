import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, Environment } from '@react-three/drei';
import {
    MotherboardModel, CPUModel, RAMModel, GPUModel, StorageModel,
    PSUModel, CaseModel, CoolerModel, FanModel, MonitorModel,
    KeyboardModel, MouseModel
} from './Models3D';

const ComponentViewer = ({ componentId }) => {
    const getModel = () => {
        switch (componentId) {
            case 'motherboard': return <MotherboardModel />;
            case 'cpu': return <CPUModel />;
            case 'ram': return <RAMModel />;
            case 'gpu': return <GPUModel isPowered={true} />;
            case 'storage': return <StorageModel />;
            case 'psu': return <PSUModel />;
            case 'case': return <CaseModel />;
            case 'cooler': return <CoolerModel isPowered={true} />;
            case 'fan': return <FanModel isPowered={true} />;
            case 'monitor': return <MonitorModel isPowered={true} bootStep={5} />;
            case 'keyboard': return <KeyboardModel />;
            case 'mouse': return <MouseModel />;
            default: return null;
        }
    };

    return (
        <div style={{ width: '100%', height: '100%' }}>
            <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0, 4], fov: 50 }}>
                <Suspense fallback={null}>
                    <Stage environment="city" intensity={0.6} contactShadow={false} shadowBias={-0.0015}>
                        {getModel()}
                    </Stage>
                </Suspense>
                <OrbitControls autoRotate autoRotateSpeed={4} />
            </Canvas>
        </div>
    );
};

export default ComponentViewer;
