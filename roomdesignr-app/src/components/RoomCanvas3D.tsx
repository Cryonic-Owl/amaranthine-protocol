import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function RoomCanvas3D() {
  const floorRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (floorRef.current) {
      floorRef.current.rotation.x = -Math.PI / 2;
    }
  });

  return (
    <group>
      {/* Floor */}
      <mesh ref={floorRef} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#f5f5f5" />
      </mesh>

      {/* Walls */}
      <mesh position={[0, 1.5, -5]} castShadow receiveShadow>
        <boxGeometry args={[10, 3, 0.2]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[-5, 1.5, 0]} rotation={[0, Math.PI / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[10, 3, 0.2]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[5, 1.5, 0]} rotation={[0, Math.PI / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[10, 3, 0.2]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* Sample Furniture - Sofa */}
      <mesh position={[0, 0.4, -3]} castShadow>
        <boxGeometry args={[2.4, 0.8, 0.9]} />
        <meshStandardMaterial color="#4a90a4" />
      </mesh>

      {/* Sample Furniture - Coffee Table */}
      <mesh position={[0, 0.3, -1.5]} castShadow>
        <boxGeometry args={[1.2, 0.4, 0.6]} />
        <meshStandardMaterial color="#8b7355" />
      </mesh>

      {/* Sample Furniture - Chair */}
      <mesh position={[2, 0.4, -2]} castShadow>
        <boxGeometry args={[0.7, 0.8, 0.7]} />
        <meshStandardMaterial color="#d4c5b9" />
      </mesh>

      {/* Sample Furniture - Lamp */}
      <mesh position={[-3, 0.75, -3]} castShadow>
        <cylinderGeometry args={[0.15, 0.15, 1.5, 16]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
    </group>
  );
}
