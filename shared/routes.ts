import { z } from 'zod';
import { radar } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  radar: {
    list: {
      method: 'GET' as const,
      path: '/api/radar',
      input: z.object({
        month: z.string().optional(), // YYYY-MM
        nation: z.enum(['domestic', 'export']).optional(),
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof radar.$inferSelect>()),
      },
    },
    triggerEtl: {
      method: 'POST' as const,
      path: '/api/etl/trigger',
      responses: {
        200: z.object({ 
          message: z.string(),
          stats: z.object({
            processed: z.number(),
            errors: z.number().optional()
          }).optional()
        }),
      },
    }
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
