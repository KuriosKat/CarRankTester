import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type InsertRadar } from "@shared/routes"; // Assuming InsertRadar maps to the select type for list response based on schema

// Correct types based on the schema and route definition
export type RadarData = {
  id: number;
  month: string;
  nation: 'domestic' | 'export';
  model: string;
  score: number;
  momAbs: number;
  momPct: number;
  rankChange: number;
  sales: number;
  url: string;
};

export function useRadarData(filters?: { month?: string; nation?: 'domestic' | 'export' }) {
  // Construct query key based on filters to ensure caching works per filter state
  const queryKey = [api.radar.list.path, filters?.month, filters?.nation].filter(Boolean);
  
  // Construct URL with query params
  const url = new URL(api.radar.list.path, window.location.origin);
  if (filters?.month) url.searchParams.append("month", filters.month);
  if (filters?.nation) url.searchParams.append("nation", filters.nation);

  return useQuery({
    queryKey,
    queryFn: async () => {
      const res = await fetch(url.toString(), { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch radar data");
      
      const rawData = await res.json();
      // Validate with Zod schema from routes
      return api.radar.list.responses[200].parse(rawData);
    },
  });
}

export function useTriggerEtl() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async () => {
      const res = await fetch(api.radar.triggerEtl.path, {
        method: api.radar.triggerEtl.method,
        credentials: "include",
      });
      
      if (!res.ok) throw new Error("Failed to trigger ETL process");
      return api.radar.triggerEtl.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      // Invalidate all radar queries to refresh the dashboard
      queryClient.invalidateQueries({ queryKey: [api.radar.list.path] });
    },
  });
}
