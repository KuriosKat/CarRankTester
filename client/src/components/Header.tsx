import { Gauge, RefreshCw } from "lucide-react";
import { useTriggerEtl } from "@/hooks/use-radar";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export function Header() {
  const { mutate: triggerEtl, isPending } = useTriggerEtl();
  const { toast } = useToast();
  const [isRotating, setIsRotating] = useState(false);

  const handleUpdate = () => {
    setIsRotating(true);
    triggerEtl(undefined, {
      onSuccess: (data) => {
        toast({
          title: "Update Successful",
          description: `Processed ${data.stats?.processed || 0} records.`,
        });
        setTimeout(() => setIsRotating(false), 1000); // Keep rotating a bit longer for visual satisfaction
      },
      onError: (err) => {
        toast({
          title: "Update Failed",
          description: err.message,
          variant: "destructive",
        });
        setIsRotating(false);
      }
    });
  };

  return (
    <header className="py-6 mb-2">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-gradient-to-br from-primary to-blue-700 shadow-lg shadow-primary/20">
            <Gauge className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
              Danawa Sales Radar
            </h1>
            <p className="text-sm text-muted-foreground font-medium">
              Market Intelligence Dashboard
            </p>
          </div>
        </div>

        <button
          onClick={handleUpdate}
          disabled={isPending}
          className="group relative overflow-hidden px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-300
            bg-secondary border border-border hover:border-primary/50 hover:bg-secondary/80 text-foreground"
        >
          <span className="relative z-10 flex items-center gap-2">
            <RefreshCw className={`w-4 h-4 ${isRotating || isPending ? "animate-spin" : "group-hover:rotate-180 transition-transform duration-500"}`} />
            {isPending ? "Updating..." : "Trigger Update"}
          </span>
          <div className="absolute inset-0 bg-primary/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
        </button>
      </div>
    </header>
  );
}
