import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "motion/react";

interface StatItem {
  label: string;
  value: number;
  target: number;
  suffix: string;
}

interface StatsSectionProps {
  stats: StatItem[];
}

function StatCounter({ label, target, suffix }: StatItem) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 1200; // ms
    const increment = target / (duration / 16); // ~60fps
    let currentId: number;

    const updateCount = () => {
      start += increment;
      if (start >= target) {
        setCount(target);
      } else {
        setCount(Math.floor(start));
        currentId = requestAnimationFrame(updateCount);
      }
    };

    currentId = requestAnimationFrame(updateCount);
    return () => cancelAnimationFrame(currentId);
  }, [isInView, target]);

  return (
    <div
      ref={ref}
      className="glass-card relative overflow-hidden group p-6 md:p-8 rounded-2xl flex flex-col justify-between transition-all duration-500 hover:-translate-y-1.5 hover:border-sky-500/30 hover:glow-cyan"
    >
      {/* Background glow orb */}
      <div className="absolute -right-12 -bottom-12 w-32 h-32 rounded-full bg-sky-500/5 blur-2xl group-hover:bg-sky-500/10 transition-colors duration-500" />
      
      <div>
        <span className="text-4xl md:text-5xl font-display font-extrabold bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent tracking-tight">
          {count}
          {suffix}
        </span>
      </div>
      
      <div className="mt-4">
        <h3 className="text-slate-400 text-sm md:text-base font-medium tracking-wide group-hover:text-white transition-colors duration-300">
          {label}
        </h3>
        <p className="text-xs text-slate-500 mt-1 font-mono">
          Verified Accomplishment
        </p>
      </div>
    </div>
  );
}

export default function StatsSection({ stats }: StatsSectionProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {stats.map((stat, idx) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: idx * 0.1 }}
        >
          <StatCounter {...stat} />
        </motion.div>
      ))}
    </div>
  );
}
