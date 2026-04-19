// ==========================================
// 平台布局组件 - 工具页面自动全屏
// ==========================================

import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { TOOLS, SUBJECT_CONFIG } from '../../tools/registry';
import './Layout.css';

export default function Layout() {
  const availableTools = TOOLS.filter((t: typeof TOOLS[number]) => t.status === 'available');
  const subjects = Object.keys(SUBJECT_CONFIG) as Array<keyof typeof SUBJECT_CONFIG>;
  const location = useLocation();

  // 工具页面全屏模式：隐藏侧边栏和顶栏
  const isToolPage = location.pathname.startsWith('/tools/');

  return (
    <div className="platform">
      {/* 侧边栏 - 工具页面时隐藏 */}
      {!isToolPage && (
        <aside className="sidebar">
          <div className="sidebar-header">
            <span className="sidebar-logo">📚</span>
            <span className="sidebar-title">教学工具箱</span>
          </div>

          <nav className="sidebar-nav">
            <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} end>
              <span>🏠</span> 首页
            </NavLink>

            {subjects.map((subjectKey) => {
              const subject = SUBJECT_CONFIG[subjectKey];
              const subjectTools = TOOLS.filter((t: typeof TOOLS[number]) => t.subject === subjectKey);
              if (subjectTools.length === 0) return null;

              return (
                <div key={subjectKey} className="nav-group">
                  <div className="nav-group-title">
                    <span>{subject.icon}</span> {subject.name}
                  </div>
                  {subjectTools.map((tool: typeof TOOLS[number]) => (
                    <NavLink
                      key={tool.id}
                      to={tool.status === 'available' ? tool.path : '#'}
                      className={({ isActive }) => `nav-item nav-sub ${isActive ? 'active' : ''} ${tool.status === 'coming-soon' ? 'disabled' : ''}`}
                      onClick={(e) => tool.status === 'coming-soon' && e.preventDefault()}
                    >
                      <span>{tool.icon}</span>
                      <span className="nav-item-text">{tool.name}</span>
                      {tool.status === 'coming-soon' && <span className="coming-soon-badge">即将</span>}
                    </NavLink>
                  ))}
                </div>
              );
            })}
          </nav>

          <div className="sidebar-footer">
            <p>面向乡村教师</p>
            <p>免费 · 开源 · 易用</p>
          </div>
        </aside>
      )}

      {/* 主内容区 */}
      <div className={`main-area ${isToolPage ? 'fullscreen' : ''}`}>
        {/* 顶栏 - 工具页面时隐藏 */}
        {!isToolPage && (
          <header className="top-bar">
            <div className="top-bar-left">
              <span className="breadcrumb">教学工具箱</span>
            </div>
            <div className="top-bar-right">
              <span className="tool-count">
                已上线 {availableTools.length} / {TOOLS.length} 个工具
              </span>
            </div>
          </header>
        )}

        {/* 页面内容 */}
        <div className={`page-content ${isToolPage ? 'fullscreen' : ''}`}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
