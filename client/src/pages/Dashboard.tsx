import { useState } from "react";
import { useRadarData } from "@/hooks/use-radar";
import { Header } from "@/components/Header";
import { FilterBar } from "@/components/FilterBar";
import { RadarCard } from "@/components/RadarCard";
import { Loader2, AlertCircle, TrendingUp, TrendingDown, Package } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Dashboard() {
  const [nation, setNation] = useState<'domestic' | 'export'>('domestic');
  // Default to current month or let backend handle latest if not provided
  // For now, we fetch all for the nation and let backend sort by latest month/score
  // Ideally, filter bar would have a month selector populated by available data.
  const { data: radarItems, isLoading, isError, error } = useRadarData({ nation });

  // Compute some quick stats for the hero section
  const totalSales = radarItems?.reduce((acc, item) => acc + item.sales, 0) || 0;
  const topRiser = radarItems?.reduce((prev, current) => (prev.score > current.score) ? prev : current, radarItems[0]);
  const avgGrowth = radarItems 
    ? (radarItems.reduce((acc, item) => acc + item.momPct, 0) / radarItems.length) 
    : 0;

  return (
    <div className="min-h-screen bg-background text-foreground p-4 md:p-8 lg:px-12">
      <div className="max-w-7xl mx-auto space-y-8">
        <Header />
        
        {/* Stats Hero */}
        {!isLoading && !isError && radarItems && radarItems.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            <div className="bg-card/40 border border-border/50 rounded-2xl p-6 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500"><Package className="w-5 h-5" /></div>
                <h3 className="text-sm font-medium text-muted-foreground">Total Sales Volume</h3>
              </div>
              <p className="text-3xl font-bold font-mono">{totalSales.toLocaleString()}</p>
            </div>
            
            <div className="bg-card/40 border border-border/50 rounded-2xl p-6 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-green-500/10 text-green-500"><TrendingUp className="w-5 h-5" /></div>
                <h3 className="text-sm font-medium text-muted-foreground">Top Riser</h3>
              </div>
              <p className="text-xl font-bold truncate">{topRiser?.model || "-"}</p>
              <p className="text-xs text-muted-foreground mt-1">Score: {topRiser?.score.toFixed(1)}</p>
            </div>

            <div className="bg-card/40 border border-border/50 rounded-2xl p-6 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-2">
                <div className={avgGrowth >= 0 ? "p-2 rounded-lg bg-green-500/10 text-green-500" : "p-2 rounded-lg bg-red-500/10 text-red-500"}>
                  {avgGrowth >= 0 ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
                </div>
                <h3 className="text-sm font-medium text-muted-foreground">Avg. MoM Growth</h3>
              </div>
              <p className={avgGrowth >= 0 ? "text-3xl font-bold font-mono text-[hsl(var(--positive))]" : "text-3xl font-bold font-mono text-[hsl(var(--negative))]"}>
                {avgGrowth > 0 ? "+" : ""}{avgGrowth.toFixed(1)}%
              </p>
            </div>
          </motion.div>
        )}

        <FilterBar currentNation={nation} setNation={setNation} isLoading={isLoading} />

        {/* Content Area */}
        <div className="min-h-[400px]">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center h-64 text-muted-foreground space-y-4">
              <Loader2 className="w-10 h-10 animate-spin text-primary" />
              <p className="text-sm font-medium animate-pulse">Analyzing market data...</p>
            </div>
          ) : isError ? (
            <div className="flex flex-col items-center justify-center h-64 text-destructive space-y-4 bg-destructive/5 rounded-2xl border border-destructive/20">
              <AlertCircle className="w-12 h-12" />
              <div className="text-center">
                <h3 className="text-lg font-bold">Failed to load data</h3>
                <p className="text-sm opacity-80 mt-1">{error instanceof Error ? error.message : "Unknown error occurred"}</p>
              </div>
            </div>
          ) : radarItems?.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-muted-foreground bg-card/30 rounded-2xl border border-dashed border-border">
              <Package className="w-12 h-12 opacity-20 mb-4" />
              <p>No data found for this selection.</p>
              <p className="text-sm mt-2 opacity-60">Try triggering an update above.</p>
            </div>
          ) : (
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {radarItems?.map((item, index) => (
                  <RadarCard key={`${item.id}-${item.month}`} data={item} index={index} />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
