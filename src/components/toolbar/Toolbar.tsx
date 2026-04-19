// ==========================================
// 工具栏组件 - 简洁版
// ==========================================

import { useAppState, useAppDispatch } from '../../stores/AppStore';
import { PRESET_COLORS, GEOMETRY_NAMES, type GeometryType } from '../../types';

const GEOMETRY_ICONS: Record<GeometryType, string> = {
  cube: '🟦',
  cylinder: '🛢️',
  sphere: '🔵',
  cone: '🔺',
};

export default function Toolbar() {
  const { toolbar, objects } = useAppState();
  const dispatch = useAppDispatch();

  const geometryTypes: GeometryType[] = ['cube', 'cylinder', 'sphere', 'cone'];

  return (
    <div className="toolbar">
      <div className="toolbar-section">
        <h3 className="toolbar-title">📐 几何体</h3>
        <div className="geometry-buttons">
          {geometryTypes.map((type) => (
            <button
              key={type}
              className={`geometry-btn ${toolbar.selectedTool === type && !toolbar.isDeleteMode ? 'active' : ''}`}
              onClick={() => dispatch({ type: 'SET_TOOL', payload: type })}
              title={GEOMETRY_NAMES[type]}
            >
              <span className="geometry-icon">{GEOMETRY_ICONS[type]}</span>
              <span className="geometry-label">{GEOMETRY_NAMES[type]}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="toolbar-section">
        <h3 className="toolbar-title">🎨 颜色</h3>
        <div className="color-palette">
          {PRESET_COLORS.map((color) => (
            <button
              key={color}
              className={`color-btn ${toolbar.selectedColor === color ? 'active' : ''}`}
              style={{ backgroundColor: color }}
              onClick={() => dispatch({ type: 'SET_COLOR', payload: color })}
              title={color}
            />
          ))}
        </div>
      </div>

      <div className="toolbar-section">
        <h3 className="toolbar-title">🔧 操作</h3>
        <div className="action-buttons">
          <button
            className={`action-btn delete-btn ${toolbar.isDeleteMode ? 'active' : ''}`}
            onClick={() => dispatch({ type: 'TOGGLE_DELETE_MODE' })}
          >
            🗑️ 删除模式
          </button>
          <button
            className="action-btn clear-btn"
            onClick={() => {
              if (objects.length === 0) return;
              if (window.confirm('确定要清空所有物体吗？')) {
                dispatch({ type: 'CLEAR_ALL' });
              }
            }}
          >
            🧹 清空场景
          </button>
        </div>
      </div>

      <div className="toolbar-section">
        <h3 className="toolbar-title">📊 场景信息</h3>
        <div className="scene-info">
          <span>物体数量: <strong>{objects.length}</strong></span>
        </div>
      </div>
    </div>
  );
}
