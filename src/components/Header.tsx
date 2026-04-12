import { motion } from 'framer-motion';
import { Crown, Eye } from 'lucide-react';

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="absolute top-0 left-0 right-0 z-30"
    >
      <div className="flex items-center justify-between px-8 pt-5 pb-3">
        {/* 左侧：标题 */}
        <div>
          <h1 className="title-gradient text-xl font-black tracking-[0.25em] font-display flex items-center gap-2.5">
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Crown size={22} className="text-gold" />
            </motion.div>
            紫禁之巅
          </h1>
          <p className="text-white/30 text-[11px] tracking-[0.35em] mt-1 ml-8 font-light">
            中国历代皇宫演变图谱
          </p>
        </div>

        {/* 右侧：装饰信息 */}
        <div className="hidden md:flex items-center gap-4">
          {/* 朝代指示器 */}
          <div className="glass-panel rounded-lg px-3 py-1.5 flex items-center gap-2">
            {['秦', '唐', '明'].map((name, i) => (
              <span
                key={name}
                className={`text-xs font-bold transition-colors ${
                  i === 0 ? 'text-red-400/80' : i === 1 ? 'text-yellow-400/70' : 'text-gold'
                }`}
              >
                {name}
                {i < 2 && <span className="text-white/20 ml-2">·</span>}
              </span>
            ))}
          </div>

          {/* 分隔线 */}
          <div className="w-[1px] h-5 bg-white/[0.08]" />

          {/* 操作提示 */}
          <motion.div
            className="flex items-center gap-1.5 text-white/20 text-[10px] tracking-widest"
            animate={{ opacity: [0.15, 0.35, 0.15] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Eye size={11} />
            <span>拖动滑块 / 滚轮缩放</span>
          </motion.div>
        </div>
      </div>

      {/* 底部装饰线 — 渐变光效 */}
      <motion.div
        className="mx-8 h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.6, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      />
    </motion.header>
  );
}
