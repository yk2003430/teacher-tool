// ==========================================
// 三视图生成算法 - 修正左右视图方向
// ==========================================

import type { SceneObject, GeometryType } from '../types';

/** 三视图中的单个绘制元素 */
export interface ViewElement {
  type: 'rect' | 'circle' | 'triangle';
  col: number;
  row: number;
  w: number;
  h: number;
  color: string;
}

/** 四视图数据 */
export interface ViewProjection {
  front: ViewElement[];
  left: ViewElement[];
  right: ViewElement[];
  top: ViewElement[];
}

/**
 * 从3D场景物体生成四视图投影数据
 *
 * 坐标系（Three.js 右手坐标系）：
 *   X → 右,  Y → 上,  Z → 前（朝向观察者）
 *
 * 正面视图：相机在 Z=+12 看向 -Z（从前往后）
 *   → 水平 = X（左→右）, 垂直 = Y（下→上，需翻转）
 *
 * 左视图：相机在 X=-12 看向 +X（从左往右看）
 *   → 观察者面对 +X 方向，Z+ 在观察者右边
 *   → 水平 = Z（左→右）, 垂直 = Y（需翻转）
 *   → col = z
 *
 * 右视图：相机在 X=+12 看向 -X（从右往左看）
 *   → 观察者面对 -X 方向，Z+ 在观察者左边
 *   → 水平 = Z（右→左，即镜像）, 垂直 = Y（需翻转）
 *   → col = -z
 *
 * 上面视图：相机在 Y=+15 看向 -Y（从上往下）
 *   → 水平 = X（左→右）, 深度 = Z（上→下）
 *   → col = x, row = z
 */
export function generateThreeViews(objects: SceneObject[], _gridSize: number): ViewProjection {
  const front: ViewElement[] = [];
  const left: ViewElement[] = [];
  const right: ViewElement[] = [];
  const top: ViewElement[] = [];

  for (const obj of objects) {
    const { position, type, color } = obj;
    const els = getProjectionElements(type, position.x, position.y, position.z, color);
    front.push(...els.front);
    left.push(...els.left);
    right.push(...els.right);
    top.push(...els.top);
  }

  return { front, left, right, top };
}

function getProjectionElements(
  type: GeometryType,
  x: number, y: number, z: number,
  color: string
): { front: ViewElement[]; left: ViewElement[]; right: ViewElement[]; top: ViewElement[] } {
  const front: ViewElement[] = [];
  const left: ViewElement[] = [];
  const right: ViewElement[] = [];
  const top: ViewElement[] = [];

  // Y翻转：row = -(y + h)，使3D中Y高的在Canvas上方
  switch (type) {
    case 'cube':
      front.push({ type: 'rect', col: x, row: -(y + 1), w: 1, h: 1, color });
      left.push({ type: 'rect', col: z, row: -(y + 1), w: 1, h: 1, color });
      right.push({ type: 'rect', col: -z - 1, row: -(y + 1), w: 1, h: 1, color });
      top.push({ type: 'rect', col: x, row: z, w: 1, h: 1, color });
      break;

    case 'cylinder':
      front.push({ type: 'rect', col: x - 0.4, row: -(y + 1), w: 0.8, h: 1, color });
      left.push({ type: 'rect', col: z - 0.4, row: -(y + 1), w: 0.8, h: 1, color });
      right.push({ type: 'rect', col: -z - 0.4 - 0.4, row: -(y + 1), w: 0.8, h: 1, color });
      top.push({ type: 'circle', col: x, row: z, w: 0.8, h: 0.8, color });
      break;

    case 'sphere':
      front.push({ type: 'circle', col: x, row: -(y + 1) - 0.05, w: 0.9, h: 0.9, color });
      left.push({ type: 'circle', col: z - 0.45, row: -(y + 1) - 0.05, w: 0.9, h: 0.9, color });
      right.push({ type: 'circle', col: -z - 0.45 - 0.45, row: -(y + 1) - 0.05, w: 0.9, h: 0.9, color });
      top.push({ type: 'circle', col: x, row: z, w: 0.9, h: 0.9, color });
      break;

    case 'cone':
      front.push({ type: 'triangle', col: x, row: -(y + 1), w: 0.8, h: 1, color });
      left.push({ type: 'triangle', col: z - 0.4, row: -(y + 1), w: 0.8, h: 1, color });
      right.push({ type: 'triangle', col: -z - 0.4 - 0.4, row: -(y + 1), w: 0.8, h: 1, color });
      top.push({ type: 'circle', col: x, row: z, w: 0.8, h: 0.8, color });
      break;
  }

  return { front, left, right, top };
}

/**
 * 计算视图的边界范围
 */
export function getViewBounds(elements: ViewElement[]): {
  minCol: number; maxCol: number; minRow: number; maxRow: number;
} {
  if (elements.length === 0) return { minCol: 0, maxCol: 0, minRow: 0, maxRow: 0 };

  let minCol = Infinity, maxCol = -Infinity, minRow = Infinity, maxRow = -Infinity;

  for (const el of elements) {
    minCol = Math.min(minCol, el.col);
    maxCol = Math.max(maxCol, el.col + el.w);
    minRow = Math.min(minRow, el.row);
    maxRow = Math.max(maxRow, el.row + el.h);
  }

  return { minCol, maxCol, minRow, maxRow };
}
