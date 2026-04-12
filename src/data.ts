export interface DynastyData {
  id: string;
  name: string;
  palaceName: string;
  year: string;
  description: string;
  features: string[];
  color: string;
  modelUrl: string;
  cameraPosition: [number, number, number];
}

export const dynasties: DynastyData[] = [
  {
    id: 'qin',
    name: '秦朝',
    palaceName: '咸阳宫',
    year: '公元前221年 — 公元前207年',
    description:
      '咸阳宫是秦帝国象征，依山就势、高台林立。建筑群沿渭水北岸展开，以「信宫」「阿房」等高台殿宇为核心，形成前所未有的恢宏气势。',
    features: ['高台夯土建筑', '中轴对称布局', '复道连廊体系', '青铜构件装饰'],
    color: '#C0392B',
    modelUrl: '/models/qin.gltf',
    cameraPosition: [6, 4, 8],
  },
  {
    id: 'tang',
    name: '唐朝',
    palaceName: '大明宫',
    year: '公元634年 — 公元904年',
    description:
      '大明宫为唐代长安城三大宫殿群中规模最大者，占地约3.2平方公里。「含元殿」踞高台之上，气势磅礴，斗拱雄大，彩画绚丽，尽显盛唐气象。',
    features: ['宏大斗拱结构', '三层台基殿堂', '左右翔鸾栖凤阁', '庭院式布局'],
    color: '#D4AF37',
    modelUrl: '/models/tang.gltf',
    cameraPosition: [8, 5, 10],
  },
  {
    id: 'ming',
    name: '明清',
    palaceName: '紫禁城',
    year: '公元1420年 — 公元1912年',
    description:
      '紫禁城是世界上现存规模最大、保存最为完整的木质结构古建筑群。南北长961米，东西宽753米，四周由城墙与护城河环绕。中轴线贯穿太和殿、中和殿、保和殿，严谨对称，等级森严。',
    features: ['黄琉璃瓦庑殿顶', '和玺彩画', '汉白玉台基', '严整中轴对称'],
    color: '#E6C35C',
    modelUrl: '/models/ming.gltf',
    cameraPosition: [7, 4, 9],
  },
];

/** 朝代在时间轴上的位置（0~1） */
export const dynastyPositions: Record<string, number> = {
  qin: 0,
  tang: 0.5,
  ming: 1,
};

/** 根据滑块值获取最近的朝代索引 */
export function getDynastyIndexFromSlider(value: number): number {
  const positions = Object.values(dynastyPositions);
  let closest = 0;
  let minDiff = Math.abs(value - positions[0]);
  positions.forEach((pos, i) => {
    const diff = Math.abs(value - pos);
    if (diff < minDiff) {
      minDiff = diff;
      closest = i;
    }
  });
  return closest;
}
