import { clsx } from "clsx";

interface FilterBarProps {
  currentNation: 'domestic' | 'export';
  setNation: (nation: 'domestic' | 'export') => void;
  isLoading?: boolean;
}

export function FilterBar({ currentNation, setNation, isLoading }: FilterBarProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-card/50 backdrop-blur-sm border border-border/50 p-2 rounded-2xl mb-8">
      <div className="flex p-1 bg-background/50 rounded-xl border border-border/50 w-full sm:w-auto">
        <button
          onClick={() => setNation('domestic')}
          className={clsx(
            "flex-1 sm:flex-none px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200",
            currentNation === 'domestic' 
              ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" 
              : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
          )}
        >
          국산차 (Domestic)
        </button>
        <button
          onClick={() => setNation('export')}
          className={clsx(
            "flex-1 sm:flex-none px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200",
            currentNation === 'export' 
              ? "bg-accent text-accent-foreground shadow-lg shadow-accent/25" 
              : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
          )}
        >
          수입차 (Import)
        </button>
      </div>

      {isLoading && (
        <div className="flex items-center gap-2 px-4 text-xs text-muted-foreground animate-pulse">
          <div className="w-2 h-2 rounded-full bg-primary/50 animate-ping" />
          Refreshing data...
        </div>
      )}
    </div>
  );
}
