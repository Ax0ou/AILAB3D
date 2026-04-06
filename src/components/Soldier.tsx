import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh } from 'three';

export function Soldier() {
    const groupRef = useRef<Mesh>(null);

    // Animation: Spin 180 degrees (PI radians) back and forth
    useFrame((state) => {
        if (groupRef.current) {
            // Simple rotation animation
            groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 1.5;
        }
    });

    return (
        <group ref={groupRef} position={[0, -1, 0]}>
            {/* Body */}
            <mesh position={[0, 1, 0]}>
                <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
                <meshStandardMaterial color="#4b5320" /> {/* Army Green */}
            </mesh>

            {/* Head */}
            <mesh position={[0, 2.4, 0]}>
                <sphereGeometry args={[0.4, 32, 32]} />
                <meshStandardMaterial color="#eec" /> {/* Skin tone */}
            </mesh>

            {/* Helmet */}
            <mesh position={[0, 2.6, 0]}>
                <sphereGeometry args={[0.45, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
                <meshStandardMaterial color="#3b4310" /> {/* Darker Green */}
            </mesh>

            {/* Arms */}
            <mesh position={[-0.7, 1.2, 0]} rotation={[0, 0, 0.5]}>
                <capsuleGeometry args={[0.15, 1, 4, 8]} />
                <meshStandardMaterial color="#4b5320" />
            </mesh>
            <mesh position={[0.7, 1.2, 0]} rotation={[0, 0, -0.5]}>
                <capsuleGeometry args={[0.15, 1, 4, 8]} />
                <meshStandardMaterial color="#4b5320" />
            </mesh>
        </group>
    );
}
