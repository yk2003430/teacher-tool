// ==========================================
// 主应用 - 路由配置
// 工具页面独立全屏，不套平台Layout
// ==========================================

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Geometry3DPage from './pages/Geometry3DPage';
import './components/layout/Layout.css';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 首页 - 带平台侧边栏和顶栏 */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
        </Route>

        {/* 工具页面 - 独立全屏，不带平台壳子 */}
        <Route path="/tools/geometry-3d" element={<Geometry3DPage />} />

        {/* 后续工具页面同样独立全屏：
            <Route path="/tools/fraction-visual" element={<FractionVisualPage />} />
            <Route path="/tools/area-perimeter" element={<AreaPerimeterPage />} />
            ...
        */}
      </Routes>
    </BrowserRouter>
  );
}
