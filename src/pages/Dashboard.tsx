// ==========================================
// 首页仪表盘
// ==========================================

import { Link } from 'react-router-dom';
import { TOOLS, SUBJECT_CONFIG } from '../tools/registry';

export default function Dashboard() {
  const subjects = Object.keys(SUBJECT_CONFIG) as Array<keyof typeof SUBJECT_CONFIG>;

  return (
    <div className="dashboard">
      <div className="dashboard-hero">
        <h1>📚 小学教学工具箱</h1>
        <p>
          面向广大教师尤其是乡村教师的免费教学辅助平台。
          涵盖数学、语文、英语、科学等科目，提供可视化、交互式的教学工具。
        </p>
      </div>

      {subjects.map((subjectKey) => {
        const subject = SUBJECT_CONFIG[subjectKey];
        const tools = TOOLS.filter((t: typeof TOOLS[number]) => t.subject === subjectKey);
        if (tools.length === 0) return null;

        return (
          <div key={subjectKey} className="subject-section">
            <div className="subject-section-header">
              <h2>{subject.icon} {subject.name}工具</h2>
              <span className="subject-badge" style={{ background: subject.color }}>
                {tools.filter((t: typeof TOOLS[number]) => t.status === 'available').length} / {tools.length}
              </span>
            </div>
            <div className="tools-grid">
              {tools.map((tool: typeof TOOLS[number]) => (
                <Link
                  key={tool.id}
                  to={tool.status === 'available' ? tool.path : '#'}
                  className={`tool-card ${tool.status === 'coming-soon' ? 'coming-soon' : ''}`}
                  onClick={(e) => tool.status === 'coming-soon' && e.preventDefault()}
                >
                  <span className={`tool-card-status ${tool.status}`}>
                    {tool.status === 'available' ? '已上线' : '即将推出'}
                  </span>
                  <div className="tool-card-header">
                    <div className="tool-card-icon" style={{ background: tool.color + '15' }}>
                      {tool.icon}
                    </div>
                    <div>
                      <div className="tool-card-title">{tool.name}</div>
                      <div className="tool-card-meta">{tool.grade} · {tool.unit}</div>
                    </div>
                  </div>
                  <div className="tool-card-desc">{tool.description}</div>
                </Link>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
