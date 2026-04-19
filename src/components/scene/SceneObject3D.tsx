// ==========================================
// 3D 物体组件 - 渲染单个几何体（改进材质）
// ==========================================

import { useRef, useState, useMemo } from 'react';
import { type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import type { SceneObject } from '../../types';

interface SceneObject3DProps {
  object: SceneObject;
}

export default function SceneObject3D({ object }: SceneObject3DProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  const { type, position, color } = object;
  const worldPos: [number, number, number] = [
    position.x,
    position.y + 0.5,
    position.z,
  ];

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(false);
    document.body.style.cursor = 'auto';
  };

  // 悬停时稍微放大
  const scale = hovered ? 1.05 : 1;

  // 预计算边框几何体
  const edgesGeo = useMemo(() => {
    let geo: THREE.BufferGeometry;
    switch (type) {
      case 'cube':
        geo = new THREE.BoxGeometry(0.96, 0.96, 0.96);
        break;
      case 'cylinder':
        geo = new THREE.CylinderGeometry(0.41, 0.41, 0.96, 16);
        break;
      case 'sphere':
        geo = new THREE.SphereGeometry(0.46, 16, 16);
        break;
      case 'cone':
        geo = new THREE.ConeGeometry(0.46, 0.96, 16);
        break;
      default:
        geo = new THREE.BoxGeometry(0.96, 0.96, 0.96);
    }
    return new THREE.EdgesGeometry(geo);
  }, [type]);

  return (
    <group position={worldPos} scale={scale}>
      {/* 主体网格 */}
      <mesh
        ref={meshRef}
        userData={{ isSceneObject: true, objectId: object.id }}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        castShadow
        receiveShadow
      >
        {renderGeometry(type)}
        <meshPhysicalMaterial
          color={color}
          roughness={0.35}
          metalness={0.05}
          clearcoat={0.3}
          clearcoatRoughness={0.4}
        />
      </mesh>
      {/* 边框线 */}
      <lineSegments geometry={edgesGeo}>
        <lineBasicMaterial color="#1e293b" transparent opacity={hovered ? 0.6 : 0.2} />
      </lineSegments>
    </group>
  );
}

function renderGeometry(type: SceneObject['type']) {
  switch (type) {
    case 'cube':
      return <boxGeometry args={[0.95, 0.95, 0.95]} />;
    case 'cylinder':
      return <cylinderGeometry args={[0.4, 0.4, 0.95, 24]} />;
    case 'sphere':
      return <sphereGeometry args={[0.45, 24, 24]} />;
    case 'cone':
      return <coneGeometry args={[0.45, 0.95, 24]} />;
    default:
      return <boxGeometry args={[0.95, 0.95, 0.95]} />;
  }
}
