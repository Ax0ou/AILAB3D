import { useRef } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { useScroll } from '@react-three/drei';
import { TextureLoader, Group, Mesh } from 'three';

export function Goat() {
    const groupRef = useRef<Group>(null);
    const headRef = useRef<Mesh>(null);
    const scroll = useScroll();

    // Load texture
    const colorMap = useLoader(TextureLoader, '/assets/goat_face.png');

    useFrame(() => {
        if (headRef.current && scroll) {
            // Rotate head based on scroll offset
            // scroll.offset is between 0 and 1
            // We want the head to turn from -45deg to +45deg (approx)
            const targetRotation = (scroll.offset - 0.5) * Math.PI;
            headRef.current.rotation.y = targetRotation;
        }
    });

    return (
        <group ref={groupRef} position={[0, -1, 0]}>
            {/* Body (Wooly) */}
            <mesh position={[0, 0.5, 0]} scale={[1.2, 1, 2]}>
                <boxGeometry />
                <meshStandardMaterial color="#f0f0f0" />
            </mesh>

            {/* Neck */}
            <mesh position={[0, 1.2, 0.8]} rotation={[0.5, 0, 0]}>
                <cylinderGeometry args={[0.3, 0.4, 1, 32]} />
                <meshStandardMaterial color="#f0f0f0" />
            </mesh>

            {/* Head Group - Rotates */}
            <group position={[0, 1.8, 1.1]}>
                <mesh ref={headRef}>
                    <boxGeometry args={[0.6, 0.8, 0.7]} />
                    <meshStandardMaterial map={colorMap} color="#fff" />
                </mesh>

                {/* Horns (Static relative to head) */}
                <mesh position={[-0.3, 2.2, 1.1]} rotation={[0, 0, 0.5]}>
                    <coneGeometry args={[0.1, 0.6, 32]} />
                    <meshStandardMaterial color="#333" />
                </mesh>
                <mesh position={[0.3, 2.2, 1.1]} rotation={[0, 0, -0.5]}>
                    <coneGeometry args={[0.1, 0.6, 32]} />
                    <meshStandardMaterial color="#333" />
                </mesh>
            </group>

            {/* Legs */}
            <mesh position={[-0.4, 0, 0.8]}>
                <cylinderGeometry args={[0.1, 0.1, 1]} />
                <meshStandardMaterial color="#333" />
            </mesh>
            <mesh position={[0.4, 0, 0.8]}>
                <cylinderGeometry args={[0.1, 0.1, 1]} />
                <meshStandardMaterial color="#333" />
            </mesh>
            <mesh position={[-0.4, 0, -0.8]}>
                <cylinderGeometry args={[0.1, 0.1, 1]} />
                <meshStandardMaterial color="#333" />
            </mesh>
            <mesh position={[0.4, 0, -0.8]}>
                <cylinderGeometry args={[0.1, 0.1, 1]} />
                <meshStandardMaterial color="#333" />
            </mesh>
        </group>
    );
}
