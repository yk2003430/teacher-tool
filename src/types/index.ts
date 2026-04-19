// ==========================================
// 数学教学工具 - 类型定义
// ==========================================

/** 支持的几何体类型 */
export type GeometryType = 'cube' | 'cylinder' | 'sphere' | 'cone';

/** 网格位置 */
export interface GridPosition {
  x: number;
  y: number;
  z: number;
}

/** 场景中的物体 */
export interface SceneObject {
  id: string;
  type: GeometryType;
  position: GridPosition;
  color: string;
  rotation?: { x: number; y: number; z: number };
}

/** 工具栏状态 */
export interface ToolbarState {
  selectedTool: GeometryType;
  selectedColor: string;
  isDeleteMode: boolean;
}

/** 预设颜色 */
export const PRESET_COLORS = [
  '#FF6B6B', // 红
  '#4ECDC4', // 青
  '#45B7D1', // 蓝
  '#96CEB4', // 绿
  '#FFEAA7', // 黄
  '#DDA0DD', // 紫
  '#F39C12', // 橙
  '#E8E8E8', // 灰
];

/** 几何体中文名称 */
export const GEOMETRY_NAMES: Record<GeometryType, string> = {
  cube: '正方体',
  cylinder: '圆柱',
  sphere: '球体',
  cone: '圆锥',
};

/** 网格大小 */
export const GRID_SIZE = 10;
export const CELL_SIZE = 1;
