import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { DynastyData } from '../data';

interface TimelineProps {
  dynasties: DynastyData[];
  currentValue: number;
  activeIndex: number;
  onChange: (value: number) => void;
}

export default function Timeline({
  dynasties,
  currentValue,
  activeIndex,
  onChange,
}: TimelineProps) {
  // 计算进度条宽度
  const progressWidth = currentValue * 100;

  // 获取当前激活段的颜色
  const getProgressColor = () => {
    if (activeIndex === 0) return dynasties[0].color;
    const prev = dynasties[activeIndex - 1]?.color || dynasties[0].color;
    const curr = dynasties[activeIndex].color;
    return curr;
  };

  const handlePrev = () => {
    if (activeIndex > 0) {
      onChange((activeIndex - 1) / (dynasties.length - 1));
    }
  };

  const handleNext = () => {
    if (activeIndex < dynasties.length - 1) {
      onChange((activeIndex + 1) / (dynasties.length - 1));
    }
  };

  return (
    <div className="absolute bottom-0 left-0 right-0 z-20 pb-5 px-8">
      <div className="max-w-4xl mx-auto">
        {/* 时间轴主体 */}
        <div className="glass-panel rounded-2xl px-6 py-5">
          {/* 轨道与滑块 */}
          <div className="relative px-2">
            {/* ===== 背景轨道 ===== */}
            <div className="absolute top-1/2 -translate-y-1/2 left-3 right-3 h-[4px] rounded-full bg-white/[0.06]" />

            {/* ===== 激活进度条 ===== */}
            <motion.div
              className="absolute top-1/2 -translate-y-1/2 left-3 h-[4px] rounded-full"
              style={{
                width: `calc(${progressWidth}% - 8px)`,
                background: `linear-gradient(90deg, ${dynasties[0].color}40, ${getProgressColor()})`,
                boxShadow: `0 0 12px ${getProgressColor()}50`,
                minWidth: '4px',
              }}
            />

            {/* ===== 可拖动滑块 input ===== */}
            <input
              type="range"
              min={0}
              max={1}
              step={0.001}
              value={currentValue}
              onChange={(e) => onChange(parseFloat(e.target.value))}
              className="w-full h-8 relative z-10 appearance-none bg-transparent cursor-pointer
                [&::-webkit-slider-thumb]:appearance-none
                [&::-webkit-slider-thumb]:timeline-thumb
                [&::-moz-range-thumb]:timeline-thumb
                [&::-moz-range-thumb]:border-none"
            />

            {/* 滑块位置指示器 */}
            <motion.div
              className="absolute top-1/2 -translate-y-1/2 pointer-events-none z-0"
              style={{ left: `calc(${progressWidth}% + 3px)` }}
            >
              <motion.div
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-10 h-10 -ml-5 -mt-5 rounded-full"
                style={{
                  background: `radial-gradient(circle, ${getProgressColor()}30, transparent 70%)`,
                }}
              />
            </motion.div>

            {/* ===== 朝代节点标记 ===== */}
            <div className="flex justify-between mt-4 relative">
              {dynasties.map((d, i) => (
                <button
                  key={d.id}
                  onClick={() => onChange(i / (dynasties.length - 1))}
                  className={`flex flex-col items-center gap-1.5 group transition-all duration-300 ${
                    i === activeIndex ? 'scale-105' : 'opacity-45 hover:opacity-80'
                  }`}
                  style={{ color: i <= activeIndex ? d.color : '#555' }}
                >
                  {/* 节点圆点 */}
                  <motion.span
                    className="timeline-marker block"
                    style={{
                      borderColor: d.color,
                      backgroundColor: i === activeIndex ? d.color : '#0a0e1a',
                      boxShadow:
                        i === activeIndex ? `0 0 16px ${d.color}, 0 0 32px ${d.color}30` : 'none',
                    }}
                    animate={{ scale: i === activeIndex ? 1.35 : 1 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                  />
                  {/* 朝代名 */}
                  <span className={`text-xs font-bold tracking-wider ${i === activeIndex ? '' : ''}`}>
                    {d.name}
                  </span>
                  {/* 宫殿名 */}
                  <span className="text-[9px] opacity-50 font-light tracking-wide whitespace-nowrap">
                    {d.palaceName}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* ===== 当前朝代信息展示区 ===== */}
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between"
          >
            <div>
              <h3
                className="text-lg font-black tracking-[0.25em]"
                style={{ color: dynasties[activeIndex]?.color }}
              >
                {dynasties[activeIndex]?.palaceName}
              </h3>
              <p className="text-[11px] text-white/30 mt-0.5 tracking-[0.15em] font-light">
                {dynasties[activeIndex]?.year}
              </p>
            </div>

            {/* 左右切换按钮 */}
            <div className="flex gap-2">
              <button
                onClick={handlePrev}
                disabled={activeIndex === 0}
                className="w-8 h-8 rounded-full flex items-center justify-center
                  bg-white/[0.05] border border-white/[0.08]
                  hover:bg-white/[0.1] transition-all
                  disabled:opacity-20 disabled:cursor-not-allowed"
                style={{ color: dynasties[activeIndex]?.color }}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={handleNext}
                disabled={activeIndex >= dynasties.length - 1}
                className="w-8 h-8 rounded-full flex items-center justify-center
                  bg-white/[0.05] border border-white/[0.08]
                  hover:bg-white/[0.1] transition-all
                  disabled:opacity-20 disabled:cursor-not-allowed"
                style={{ color: dynasties[activeIndex]?.color }}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </motion.div>
        </div>

        {/* 底部装饰线 */}
        <div className="mt-3 h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      </div>
    </div>
  );
}
