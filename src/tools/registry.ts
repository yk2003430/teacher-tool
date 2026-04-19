// ==========================================
// 工具注册表 - 所有教学工具的统一注册
// ==========================================

export interface ToolInfo {
  id: string;
  name: string;
  description: string;
  icon: string;
  path: string;
  subject: 'math' | 'chinese' | 'english' | 'science' | 'other';
  grade: string;
  unit?: string;
  status: 'available' | 'coming-soon';
  color: string;
}

export const SUBJECT_CONFIG = {
  math: { name: '数学', icon: '📐', color: '#3b82f6' },
  chinese: { name: '语文', icon: '📖', color: '#ef4444' },
  english: { name: '英语', icon: '🌍', color: '#10b981' },
  science: { name: '科学', icon: '🔬', color: '#8b5cf6' },
  other: { name: '其他', icon: '📦', color: '#f59e0b' },
} as const;

export const TOOLS: ToolInfo[] = [
  // ===== 数学工具 =====
  {
    id: 'geometry-3d',
    name: '立体图形与三视图',
    description: '自由搭建立体图形，自动生成正面、左面、右面、上面四视图。支持正方体、圆柱、球体、圆锥。',
    icon: '🧊',
    path: '/tools/geometry-3d',
    subject: 'math',
    grade: '五年级',
    unit: '观察物体',
    status: 'available',
    color: '#3b82f6',
  },
  {
    id: 'fraction-visual',
    name: '分数可视化',
    description: '直观展示分数的意义，支持分数加减法可视化演示。',
    icon: '🍕',
    path: '/tools/fraction-visual',
    subject: 'math',
    grade: '三年级',
    unit: '分数的初步认识',
    status: 'coming-soon',
    color: '#6366f1',
  },
  {
    id: 'area-perimeter',
    name: '面积与周长计算器',
    description: '交互式计算各种图形的面积和周长，支持拖拽调整尺寸。',
    icon: '📏',
    path: '/tools/area-perimeter',
    subject: 'math',
    grade: '三年级/五年级',
    unit: '面积',
    status: 'coming-soon',
    color: '#8b5cf6',
  },
  {
    id: 'multiplication-table',
    name: '乘法表互动练习',
    description: '九九乘法表互动学习，随机出题练习，支持错题回顾。',
    icon: '✖️',
    path: '/tools/multiplication-table',
    subject: 'math',
    grade: '二年级/三年级',
    unit: '表内乘法',
    status: 'coming-soon',
    color: '#ec4899',
  },
  {
    id: 'coordinate-graph',
    name: '坐标系绘图工具',
    description: '在平面直角坐标系中绘制点和图形，学习坐标概念。',
    icon: '📊',
    path: '/tools/coordinate-graph',
    subject: 'math',
    grade: '六年级',
    unit: '位置与方向',
    status: 'coming-soon',
    color: '#14b8a6',
  },

  // ===== 语文工具 =====
  {
    id: 'pinyin-practice',
    name: '拼音学习工具',
    description: '声母、韵母、整体认读音节的互动学习与练习。',
    icon: '🔤',
    path: '/tools/pinyin-practice',
    subject: 'chinese',
    grade: '一年级',
    unit: '汉语拼音',
    status: 'coming-soon',
    color: '#ef4444',
  },
  {
    id: 'stroke-order',
    name: '笔顺演示工具',
    description: '汉字笔顺动画演示，支持常用汉字查询。',
    icon: '✍️',
    path: '/tools/stroke-order',
    subject: 'chinese',
    grade: '一年级/二年级',
    unit: '识字',
    status: 'coming-soon',
    color: '#f97316',
  },

  // ===== 英语工具 =====
  {
    id: 'word-cards',
    name: '单词卡片',
    description: '可自定义的英语单词卡片，支持发音和图片。',
    icon: '🃏',
    path: '/tools/word-cards',
    subject: 'english',
    grade: '三年级起',
    unit: '词汇',
    status: 'coming-soon',
    color: '#10b981',
  },

  // ===== 科学工具 =====
  {
    id: 'solar-system',
    name: '太阳系模拟',
    description: '太阳系行星运动模拟，学习天文知识。',
    icon: '🪐',
    path: '/tools/solar-system',
    subject: 'science',
    grade: '六年级',
    unit: '宇宙',
    status: 'coming-soon',
    color: '#8b5cf6',
  },
];
