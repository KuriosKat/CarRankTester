import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight, Minus, ExternalLink, Trophy } from "lucide-react";
import type { RadarData } from "@/hooks/use-radar";
import { clsx } from "clsx";

interface RadarCardProps {
  data: RadarData;
  index: number;
}

export function RadarCard({ data, index }: RadarCardProps) {
  const isPositive = data.momAbs > 0;
  const isNegative = data.momAbs < 0;
  
  // Rank change logic
  const rankChangeColor = data.rankChange > 0 
    ? "text-red-400" // Rank went UP (numerically smaller, but visually 'up' usually implies improvement, but in rank logic: -1 is better. Wait, usually +3 means climbed 3 spots. Let's assume + means improved for visual clarity, or check backend logic. Usually rank_change in DB: prev - current. So + is good.)
    : data.rankChange < 0 ? "text-blue-400" : "text-muted-foreground";

  // Actually, usually in leaderboards:
  // Green/Up Arrow = Rank Improved (Rank number got smaller)
  // Red/Down Arrow = Rank Dropped (Rank number got bigger)
  // Let's assume the DB `rankChange` is (PrevRank - CurrentRank), so positive is GOOD.
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="group relative bg-card hover:bg-card/80 border border-border/50 rounded-xl p-5 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1 overflow-hidden"
    >
      {/* Background visual score indicator */}
      <div 
        className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500"
        style={{ width: `${Math.min(data.score, 100)}%` }} 
      />

      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-secondary/50 border border-border text-sm font-mono font-bold text-foreground">
            {index + 1}
          </div>
          {data.rankChange !== 0 && (
            <div className={clsx("flex items-center text-xs font-medium", 
              data.rankChange > 0 ? "text-[hsl(var(--positive))]" : "text-[hsl(var(--negative))]"
            )}>
              {data.rankChange > 0 ? <ArrowUpRight className="w-3 h-3 mr-0.5" /> : <ArrowDownRight className="w-3 h-3 mr-0.5" />}
              {Math.abs(data.rankChange)}
            </div>
          )}
        </div>
        
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20">
          <Trophy className="w-3 h-3 text-primary" />
          <span className="text-xs font-bold text-primary font-mono">{data.score.toFixed(1)}</span>
        </div>
      </div>

      <div className="mb-4">
        <h3 className="text-lg font-bold text-foreground leading-tight group-hover:text-primary transition-colors line-clamp-1">
          {data.model}
        </h3>
        <p className="text-xs text-muted-foreground mt-1 font-mono uppercase tracking-wider">
          {data.nation === 'domestic' ? 'Domestic' : 'Import'} • {data.month}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 py-3 border-t border-border/50">
        <div>
          <p className="text-[10px] uppercase text-muted-foreground font-semibold tracking-wider mb-0.5">판매량 (Sales)</p>
          <p className="text-lg font-mono font-bold text-foreground">
            {data.sales.toLocaleString()}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[10px] uppercase text-muted-foreground font-semibold tracking-wider mb-0.5">전월 대비 (MoM)</p>
          <div className={clsx("flex items-center justify-end font-mono font-bold", 
            isPositive ? "text-[hsl(var(--positive))]" : isNegative ? "text-[hsl(var(--negative))]" : "text-muted-foreground"
          )}>
            {isPositive ? "+" : ""}{data.momPct.toFixed(1)}%
          </div>
          <p className="text-[10px] text-muted-foreground font-mono">
            {isPositive ? "+" : ""}{data.momAbs.toLocaleString()} 대
          </p>
        </div>
      </div>

      <a 
        href={data.url} 
        target="_blank" 
        rel="noopener noreferrer"
        className="mt-2 flex items-center justify-center w-full py-2.5 rounded-lg bg-secondary hover:bg-primary hover:text-primary-foreground text-sm font-medium transition-all duration-200 group-hover:shadow-md"
      >
        <span>View Details</span>
        <ExternalLink className="w-3.5 h-3.5 ml-2 opacity-70" />
      </a>
    </motion.div>
  );
}
