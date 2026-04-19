// ==========================================
// 3D几何工具页面 - 独立全屏，和之前一样大
// ==========================================

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AppProvider } from '../stores/AppStore';
import Scene3D from '../components/scene/Scene3D';
import Toolbar from '../components/toolbar/Toolbar';
import ThreeViewPanel from '../components/views/ThreeViewPanel';
import PresetExamples from '../components/toolbar/PresetExamples';

export default function Geometry3DPage() {
  const [leftOpen, setLeftOpen] = useState(true);
  const [rightOpen, setRightOpen] = useState(true);

  return (
    <AppProvider>
      <div style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column' }}>
        {/* 顶部标题栏 */}
        <header style={{
          background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
          color: 'white',
          padding: '8px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}>
          <Link to="/" style={{ color: 'white', textDecoration: 'none', fontSize: 13, opacity: 0.85 }}>
            ← 📚 返回工具箱
          </Link>
          <span style={{ fontSize: 15, fontWeight: 700 }}>🧊 立体图形与三视图</span>
          <span style={{ fontSize: 12, opacity: 0.7 }}>五年级 · 观察物体</span>
        </header>

        {/* 主内容 */}
        <main style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
          {/* 左面板 */}
          <aside style={{
            width: leftOpen ? 220 : 0,
            background: '#fff',
            borderRight: leftOpen ? '1px solid #e2e8f0' : 'none',
            overflow: 'hidden',
            flexShrink: 0,
            transition: 'width 0.25s ease',
            display: 'flex',
            flexDirection: 'column',
          }}>
            {leftOpen && <><Toolbar /><PresetExamples /></>}
          </aside>

          {/* 左面板折叠按钮 */}
          <button
            onClick={() => setLeftOpen(!leftOpen)}
            style={{
              position: 'absolute',
              left: leftOpen ? 220 : 0,
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 15,
              width: 18,
              height: 44,
              border: '1px solid #e2e8f0',
              background: '#fff',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 10,
              borderRadius: '0 4px 4px 0',
              transition: 'left 0.25s ease',
              color: '#64748b',
              padding: 0,
            }}
          >
            {leftOpen ? '◀' : '▶'}
          </button>

          {/* 中间3D场景 */}
          <section style={{ flex: 1, position: 'relative', display: 'flex', flexDirection: 'column', minWidth: 0 }}>
            <Scene3D />
            <div style={{
              textAlign: 'center',
              padding: '4px',
              fontSize: 11,
              color: '#64748b',
              background: '#fff',
              borderTop: '1px solid #e2e8f0',
              flexShrink: 0,
            }}>
              💡 左键拖动旋转视角 · 右键点击放置图形 · 中键平移 · 滚轮缩放
            </div>
          </section>

          {/* 右面板折叠按钮 */}
          <button
            onClick={() => setRightOpen(!rightOpen)}
            style={{
              position: 'absolute',
              right: rightOpen ? 280 : 0,
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 15,
              width: 18,
              height: 44,
              border: '1px solid #e2e8f0',
              background: '#fff',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 10,
              borderRadius: '4px 0 0 4px',
              transition: 'right 0.25s ease',
              color: '#64748b',
              padding: 0,
            }}
          >
            {rightOpen ? '▶' : '◀'}
          </button>

          {/* 右面板 */}
          <aside style={{
            width: rightOpen ? 280 : 0,
            background: '#fff',
            borderLeft: rightOpen ? '1px solid #e2e8f0' : 'none',
            overflow: 'hidden',
            flexShrink: 0,
            transition: 'width 0.25s ease',
          }}>
            {rightOpen && <ThreeViewPanel />}
          </aside>
        </main>
      </div>
    </AppProvider>
  );
}
