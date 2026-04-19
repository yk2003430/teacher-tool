// ==========================================
// 预设示例组件 - 提供一些预定义的立体图形
// ==========================================

import { useAppDispatch } from '../../stores/AppStore';
import type { SceneObject } from '../../types';

interface Preset {
  name: string;
  description: string;
  objects: Omit<SceneObject, 'id'>[];
}

const PRESETS: Preset[] = [
  {
    name: 'L 形积木',
    description: '经典的 L 形组合',
    objects: [
      { type: 'cube', position: { x: 0, y: 0, z: 0 }, color: '#FF6B6B' },
      { type: 'cube', position: { x: 1, y: 0, z: 0 }, color: '#FF6B6B' },
      { type: 'cube', position: { x: 0, y: 1, z: 0 }, color: '#FF6B6B' },
    ],
  },
  {
    name: '阶梯形',
    description: '逐级升高的阶梯',
    objects: [
      { type: 'cube', position: { x: 0, y: 0, z: 0 }, color: '#4ECDC4' },
      { type: 'cube', position: { x: 1, y: 0, z: 0 }, color: '#4ECDC4' },
      { type: 'cube', position: { x: 1, y: 1, z: 0 }, color: '#45B7D1' },
      { type: 'cube', position: { x: 2, y: 0, z: 0 }, color: '#4ECDC4' },
      { type: 'cube', position: { x: 2, y: 1, z: 0 }, color: '#45B7D1' },
      { type: 'cube', position: { x: 2, y: 2, z: 0 }, color: '#96CEB4' },
    ],
  },
  {
    name: 'T 形积木',
    description: 'T 字形组合',
    objects: [
      { type: 'cube', position: { x: -1, y: 0, z: 0 }, color: '#FFEAA7' },
      { type: 'cube', position: { x: 0, y: 0, z: 0 }, color: '#FFEAA7' },
      { type: 'cube', position: { x: 1, y: 0, z: 0 }, color: '#FFEAA7' },
      { type: 'cube', position: { x: 0, y: 1, z: 0 }, color: '#F39C12' },
    ],
  },
  {
    name: '混合几何体',
    description: '包含多种几何体的组合',
    objects: [
      { type: 'cube', position: { x: 0, y: 0, z: 0 }, color: '#FF6B6B' },
      { type: 'cylinder', position: { x: 2, y: 0, z: 0 }, color: '#4ECDC4' },
      { type: 'sphere', position: { x: -2, y: 0, z: 0 }, color: '#45B7D1' },
      { type: 'cone', position: { x: 0, y: 0, z: 2 }, color: '#DDA0DD' },
    ],
  },
  {
    name: '十字形',
    description: '十字形积木组合',
    objects: [
      { type: 'cube', position: { x: 0, y: 0, z: 0 }, color: '#96CEB4' },
      { type: 'cube', position: { x: 1, y: 0, z: 0 }, color: '#96CEB4' },
      { type: 'cube', position: { x: -1, y: 0, z: 0 }, color: '#96CEB4' },
      { type: 'cube', position: { x: 0, y: 0, z: 1 }, color: '#96CEB4' },
      { type: 'cube', position: { x: 0, y: 0, z: -1 }, color: '#96CEB4' },
    ],
  },
  {
    name: '三层塔',
    description: '三层递减的塔形结构',
    objects: [
      // 底层 3x3
      ...Array.from({ length: 9 }, (_, i) => ({
        type: 'cube' as const,
        position: { x: (i % 3) - 1, y: 0, z: Math.floor(i / 3) - 1 },
        color: '#FF6B6B',
      })),
      // 中层 3x3
      ...Array.from({ length: 9 }, (_, i) => ({
        type: 'cube' as const,
        position: { x: (i % 3) - 1, y: 1, z: Math.floor(i / 3) - 1 },
        color: '#45B7D1',
      })),
      // 顶层 1x1
      { type: 'cube', position: { x: 0, y: 2, z: 0 }, color: '#96CEB4' },
    ],
  },
];

export default function PresetExamples() {
  const dispatch = useAppDispatch();

  const loadPreset = (preset: Preset) => {
    const objects: SceneObject[] = preset.objects.map((obj, index) => ({
      ...obj,
      id: `preset_${Date.now()}_${index}`,
    }));
    dispatch({ type: 'LOAD_PRESET', payload: objects });
  };

  return (
    <div className="preset-examples">
      <h3 className="panel-title">📚 预设示例</h3>
      <div className="preset-list">
        {PRESETS.map((preset) => (
          <button
            key={preset.name}
            className="preset-btn"
            onClick={() => loadPreset(preset)}
          >
            <span className="preset-name">{preset.name}</span>
            <span className="preset-desc">{preset.description}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
