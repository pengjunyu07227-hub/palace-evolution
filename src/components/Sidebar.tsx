import { motion, AnimatePresence } from 'framer-motion';
import { Landmark, Calendar, Sparkles } from 'lucide-react';
import type { DynastyData } from '../data';

interface SidebarProps {
  dynasty: DynastyData;
  isOpen: boolean;
}

export default function Sidebar({ dynasty, isOpen }: SidebarProps) {
  const area = dynasty.id === 'qin' ? '占地约 27km²' : dynasty.id === 'tang' ? '占地约 3.2km²' : '占地约 0.72km²';
  const height = dynasty.id === 'qin' ? '主殿高约 15m' : dynasty.id === 'tang' ? '含元殿高约 25m' : '太和殿高约 35m';
  const struct = dynasty.id === 'qin' ? '高台复道体系' : dynasty.id === 'tang' ? '三重檐双阙' : '重檐庑殿';

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div
          key={dynasty.id}
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 80, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 25 }}
          className="absolute right-5 top-20 z-20 w-[340px]"
        >
          <div className="glass-gold rounded-2xl overflow-hidden">
            {/* 装饰性顶部色条 */}
            <motion.div
              className="h-[3px]"
              style={{
                backgroundColor: dynasty.color,
                boxShadow: `0 0 16px ${dynasty.color}80`,
              }}
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            />

            <div className="p-6">
              {/* 朝代序号徽章 */}
              <div className="flex items-center gap-2 mb-4">
                <span
                  className="text-[10px] font-black tracking-widest px-2 py-0.5 rounded-full border"
                  style={{
                    color: dynasty.color,
                    borderColor: `${dynasty.color}40`,
                    backgroundColor: `${dynasty.color}10`,
                  }}
                >
                  {dynasty.id.toUpperCase()} DYNASTY
                </span>
                <span className="text-[9px] text-white/20 font-mono tracking-wider">
                  {struct}
                </span>
              </div>

              {/* 朝代名称与皇宫名 */}
              <div className="flex items-start gap-3 mb-4">
                <div
                  className="w-1 h-12 rounded-full mt-0.5 flex-shrink-0"
                  style={{
                    backgroundColor: dynasty.color,
                    boxShadow: `0 0 14px ${dynasty.color}60`,
                  }}
                />
                <div>
                  <h2
                    className="text-2xl font-black tracking-wider leading-none"
                    style={{ color: dynasty.color }}
                  >
                    {dynasty.name}
                  </h2>
                  <p className="text-white/50 text-sm font-light mt-1 tracking-wide">
                    {dynasty.palaceName}
                  </p>
                </div>
              </div>

              {/* 年份 */}
              <div className="flex items-center gap-2 text-white/40 mb-4">
                <Calendar size={13} />
                <span className="text-xs tracking-wide">{dynasty.year}</span>
              </div>

              {/* 分割线 */}
              <div className="my-4 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

              {/* 描述文字 */}
              <p className="text-sm leading-relaxed text-white/70 font-light">
                {dynasty.description}
              </p>

              {/* 建筑数据卡片 */}
              <div className="mt-4 grid grid-cols-3 gap-2">
                <InfoChip label={area} />
                <InfoChip label={height} />
                <InfoChip label={struct.split(' ')[0]} />
              </div>

              {/* 建筑特点标签 */}
              <div className="mt-4 space-y-2">
                <div className="flex items-center gap-1.5 text-gold/60 text-[11px] mb-2">
                  <Sparkles size={12} />
                  <span className="tracking-wide">建筑特点</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {dynasty.features.map((feature, idx) => (
                    <motion.span
                      key={feature}
                      initial={{ opacity: 0, scale: 0.85, y: 6 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ delay: idx * 0.08, type: 'spring', stiffness: 300 }}
                      className={
                        idx === 0
                          ? 'px-3 py-1 rounded-lg text-[11px] border transition-all cursor-default backdrop-blur-sm bg-white/[0.03] hover:bg-white/[0.07]'
                          : 'px-3 py-1 rounded-lg text-[11px] border border-white/[0.08] bg-white/[0.03] text-white/65 hover:bg-white/[0.07] hover:border-white/15 transition-all cursor-default backdrop-blur-sm'
                      }
                      style={
                        idx === 0
                          ? { borderColor: `${dynasty.color}30`, color: `${dynasty.color}cc`, borderWidth: 1 }
                          : undefined
                      }
                    >
                      {feature}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* 底部装饰 */}
              <div className="mt-5 pt-3 border-t border-white/[0.05] flex justify-end opacity-[0.06]">
                <Landmark size={32} style={{ color: dynasty.color }} />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** 小型信息芯片 */
function InfoChip({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-2 px-2 rounded-xl bg-white/[0.02] border border-white/[0.04]">
      <span className="text-[9px] text-white/40 font-mono tracking-wider text-center leading-tight">
        {label}
      </span>
    </div>
  );
}
