import { useRef, useLayoutEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useScroll, useGLTF } from '@react-three/drei';
import { Group } from 'three';

export function RealisticModel() {
    const groupRef = useRef<Group>(null);
    const scroll = useScroll();

    // Load the downloaded GLB model
    const { scene } = useGLTF('/assets/model.glb');

    useLayoutEffect(() => {
        // Center the model and scale it appropriately
        if (groupRef.current) {
            groupRef.current.rotation.y = Math.PI; // Face front initially
        }
    }, []);

    useFrame(() => {
        if (groupRef.current && scroll) {
            // Rotate based on scroll
            // Full 360 rotation over the scroll distance
            const targetRotation = scroll.offset * Math.PI * 2;
            groupRef.current.rotation.y = targetRotation;
        }
    });

    return (
        <group ref={groupRef} position={[0, 0, 0]}>
            <primitive object={scene} scale={2} />
        </group>
    );
}

// Preload the model
useGLTF.preload('/assets/model.glb');
