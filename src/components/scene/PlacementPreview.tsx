// ==========================================
// 放置预览组件 - 半透明预览 + 网格高亮
// ==========================================

import type { GeometryType, GridPosition } from '../../types';

interface PlacementPreviewProps {
  position: GridPosition;
  type: GeometryType;
  color: string;
  isValid: boolean;
}

export default function PlacementPreview({ position, type, color, isValid }: PlacementPreviewProps) {
  const worldPos: [number, number, number] = [position.x, position.y + 0.5, position.z];

  const displayColor = isValid ? color : '#ff4444';
  const opacity = 0.4;

  return (
    <group position={worldPos}>
      {/* 半透明预览物体 */}
      <mesh>
        {renderGeometry(type)}
        <meshStandardMaterial
          color={displayColor}
          transparent
          opacity={opacity}
          roughness={0.5}
          depthWrite={false}
        />
      </mesh>

      {/* 网格高亮指示器 */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.49, 0]}>
        <planeGeometry args={[0.98, 0.98]} />
        <meshBasicMaterial
          color={isValid ? '#22c55e' : '#ef4444'}
          transparent
          opacity={0.3}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function renderGeometry(type: GeometryType) {
  switch (type) {
    case 'cube':
      return <boxGeometry args={[0.95, 0.95, 0.95]} />;
    case 'cylinder':
      return <cylinderGeometry args={[0.4, 0.4, 0.95, 16]} />;
    case 'sphere':
      return <sphereGeometry args={[0.45, 16, 16]} />;
    case 'cone':
      return <coneGeometry args={[0.45, 0.95, 16]} />;
    default:
      return <boxGeometry args={[0.95, 0.95, 0.95]} />;
  }
}
