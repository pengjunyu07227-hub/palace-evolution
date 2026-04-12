import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// 3D 场景
import Scene from './components/Scene';
// UI 组件
import Header from './components/Header';
import Timeline from './components/Timeline';
import Sidebar from './components/Sidebar';
// 数据
import { dynasties, dynastyPositions, getDynastyIndexFromSlider } from './data';

function App() {
  const [sliderValue, setSliderValue] = useState(0); // 初始在秦朝（位置0）
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevDynasty, setPrevDynasty] = useState<typeof dynasties[0] | null>(null);

  // 滑块值改变时更新朝代
  const handleSliderChange = useCallback(
    (value: number) => {
      setSliderValue(value);
      const newIndex = getDynastyIndexFromSlider(value);
      if (newIndex !== activeIndex) {
        setPrevDynasty(dynasties[activeIndex]);
        setActiveIndex(newIndex);
      }
    },
    [activeIndex]
  );

  // 模型切换过渡完成回调
  const handleTransitionComplete = useCallback(() => {
    setPrevDynasty(null);
  }, []);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080c18]">
      {/* ===== 全屏 3D Canvas —— 绝对定位撑满整个屏幕 ===== */}
      <Scene
        activeDynasty={dynasties[activeIndex]}
        prevDynasty={prevDynasty}
        onTransitionComplete={handleTransitionComplete}
      />

      {/* ===== UI 覆盖层 ===== */}
      {/* 标题栏 */}
      <Header />

      {/* 侧边信息卡片 */}
      <Sidebar dynasty={dynasties[activeIndex]} isOpen={true} />

      {/* 底部时间轴 */}
      <Timeline
        dynasties={dynasties}
        currentValue={sliderValue}
        activeIndex={activeIndex}
        onChange={handleSliderChange}
      />

      {/* 角落装饰 */}
      <div className="absolute bottom-6 left-6 z-10 text-white/10 text-[9px] tracking-[0.4em] font-light select-none">
        PALACE EVOLUTION · CHINESE ARCHITECTURE
      </div>

      {/* 当前朝代颜色指示器（左上角小圆点） */}
      <AnimatePresence>
        <motion.div
          key={`indicator-${activeIndex}`}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="absolute top-8 left-8 z-40"
        >
          <motion.div
            animate={{
              boxShadow: `0 0 20px ${dynasties[activeIndex].color}`,
            }}
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: dynasties[activeIndex].color }}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default App;
