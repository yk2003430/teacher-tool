// ==========================================
// 三视图组件 - 四视图（正面、左面、右面、上面）
// ==========================================

import { useRef, useEffect, useMemo } from 'react';
import { useAppState } from '../../stores/AppStore';
import { generateThreeViews, getViewBounds, type ViewElement } from '../../utils/viewProjection';
import { GRID_SIZE } from '../../types';

const CELL_PX = 28;
const PADDING = 12;
const LABEL_HEIGHT = 24;
const GAP = 16;

export default function ThreeViewPanel() {
  const { objects } = useAppState();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const views = useMemo(() => {
    if (objects.length === 0) return null;
    return generateThreeViews(objects, GRID_SIZE);
  }, [objects]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !views) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const viewConfigs = [
      { label: '正面视图', elements: views.front },
      { label: '左视图', elements: views.left },
      { label: '右视图', elements: views.right },
      { label: '上面视图', elements: views.top },
    ];

    const boundsList = viewConfigs.map((v) => getViewBounds(v.elements));
    const maxW = Math.max(...boundsList.map((b) => b.maxCol - b.minCol), 1);
    const maxH = Math.max(...boundsList.map((b) => b.maxRow - b.minRow), 1);

    const viewPixelW = maxW * CELL_PX;
    const viewPixelH = maxH * CELL_PX;
    const totalWidth = viewPixelW + PADDING * 2;
    const totalHeight = (viewPixelH + LABEL_HEIGHT + GAP) * 4 + PADDING * 2;

    canvas.width = Math.max(totalWidth, 260);
    canvas.height = Math.max(totalHeight, 350);

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    viewConfigs.forEach((config, index) => {
      const bounds = boundsList[index];
      const offsetY = PADDING + index * (viewPixelH + LABEL_HEIGHT + GAP);
      const offsetX = PADDING;
      const offsetCol = bounds.minCol;
      const offsetRow = bounds.minRow;

      // 标签
      ctx.fillStyle = '#334155';
      ctx.font = 'bold 12px "Microsoft YaHei", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(config.label, canvas.width / 2, offsetY + 14);

      const gridStartY = offsetY + LABEL_HEIGHT;
      const gridW = (bounds.maxCol - bounds.minCol) * CELL_PX;
      const gridH = (bounds.maxRow - bounds.minRow) * CELL_PX;

      // 背景
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(offsetX, gridStartY, gridW, gridH);

      // 网格线
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 0.5;
      const cols = bounds.maxCol - bounds.minCol;
      const rows = bounds.maxRow - bounds.minRow;
      for (let c = 0; c <= cols; c++) {
        ctx.beginPath();
        ctx.moveTo(offsetX + c * CELL_PX, gridStartY);
        ctx.lineTo(offsetX + c * CELL_PX, gridStartY + gridH);
        ctx.stroke();
      }
      for (let r = 0; r <= rows; r++) {
        ctx.beginPath();
        ctx.moveTo(offsetX, gridStartY + r * CELL_PX);
        ctx.lineTo(offsetX + gridW, gridStartY + r * CELL_PX);
        ctx.stroke();
      }

      // 投影元素
      config.elements.forEach((el) => {
        const cx = offsetX + (el.col - offsetCol) * CELL_PX;
        const cy = gridStartY + (el.row - offsetRow) * CELL_PX;
        drawElement(ctx, el, cx, cy);
      });

      // 外边框
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(offsetX, gridStartY, gridW, gridH);
    });
  }, [views]);

  return (
    <div className="three-view-panel">
      <h3 className="panel-title">📐 四视图</h3>
      {objects.length === 0 ? (
        <div className="empty-hint">
          <p>👆 进入放置模式后点击网格</p>
          <p>四视图将自动生成</p>
        </div>
      ) : (
        <canvas ref={canvasRef} className="view-canvas" />
      )}
    </div>
  );
}

function drawElement(
  ctx: CanvasRenderingContext2D,
  el: ViewElement,
  cx: number,
  cy: number
) {
  const px = el.w * CELL_PX;
  const py = el.h * CELL_PX;

  ctx.fillStyle = el.color + 'cc';
  ctx.strokeStyle = el.color;
  ctx.lineWidth = 1.5;

  switch (el.type) {
    case 'rect':
      ctx.fillRect(cx + 1, cy + 1, px - 2, py - 2);
      ctx.strokeRect(cx + 1, cy + 1, px - 2, py - 2);
      break;

    case 'circle': {
      const rx = (px - 2) / 2;
      const ry = (py - 2) / 2;
      ctx.beginPath();
      ctx.ellipse(cx + px / 2, cy + py / 2, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'triangle': {
      ctx.beginPath();
      ctx.moveTo(cx + px / 2, cy + 1);
      ctx.lineTo(cx + px - 1, cy + py - 1);
      ctx.lineTo(cx + 1, cy + py - 1);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }
  }
}
