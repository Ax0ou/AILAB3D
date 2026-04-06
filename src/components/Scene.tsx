import { Canvas } from '@react-three/fiber';
import { ScrollControls, Environment, ContactShadows } from '@react-three/drei';
import { RealisticModel } from './RealisticModel';

export default function Scene() {
    return (
        <div style={{ width: '100%', height: '100vh', background: '#111' }}>
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />

                <ScrollControls pages={4} damping={0.1}>
                    <RealisticModel />
                </ScrollControls>

                <ContactShadows resolution={1024} scale={10} blur={1} opacity={0.5} far={10} color="#000000" />
                <Environment preset="city" />
            </Canvas>
        </div>
    );
}
