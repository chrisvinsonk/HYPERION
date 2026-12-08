import { z } from 'zod';
import { Request, Response, NextFunction } from 'express';

export const uuidParamSchema = z.object({
  id: z.string().uuid('Invalid UUID format'),
});

export const workspaceIdParamSchema = z.object({
  workspaceId: z.string().uuid('Invalid workspace UUID format'),
});

export const createWorkspaceSchema = z.object({
  body: z.object({
    name: z.string().min(1).max(255),
    slug: z.string().min(1).max(255).regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric with hyphens'),
  }),
});

export const createLLMConnectionSchema = z.object({
  body: z.object({
    workspace_id: z.string().uuid(),
    display_name: z.string().min(1).max(255),
    base_url: z.string().url('Invalid base URL'),
    model_id: z.string().min(1).max(255),
    request_timeout_ms: z.number().int().positive().optional(),
    custom_headers: z.record(z.string()).optional(),
    is_default: z.boolean().optional(),
    is_enabled: z.boolean().optional(),
  }),
});

export const updateLLMConnectionSchema = z.object({
  params: z.object({ id: z.string().uuid() }),
  body: z.object({
    display_name: z.string().min(1).max(255).optional(),
    base_url: z.string().url('Invalid base URL').optional(),
    model_id: z.string().min(1).max(255).optional(),
    request_timeout_ms: z.number().int().positive().optional(),
    custom_headers: z.record(z.string()).optional(),
    is_default: z.boolean().optional(),
    is_enabled: z.boolean().optional(),
  }),
});

export const createMCPConnectionSchema = z.object({
  body: z.object({
    workspace_id: z.string().uuid(),
    display_name: z.string().min(1).max(255),
    transport: z.string().optional(),
    // URL validation is deferred to connector level; accept any non-empty string here.
    endpoint: z.string().min(1),
    config: z.record(z.unknown()).optional(),
  }),
});

export const updateMCPConnectionSchema = z.object({
  params: z.object({ id: z.string().uuid() }),
  body: z.object({
    display_name: z.string().min(1).max(255).optional(),
    endpoint: z.string().url('Invalid endpoint URL').optional(),
    config: z.record(z.unknown()).optional(),
    status: z.string().optional(),
  }),
});

export const createIncidentSchema = z.object({
  body: z.object({
    workspace_id: z.string().uuid(),
    title: z.string().min(1).max(255),
    description: z.string().min(1),
    severity: z.enum(['low', 'medium', 'high', 'critical']).optional(),
    target_connector: z.string().optional(),
  }),
});

export const updateIncidentStatusSchema = z.object({
  params: z.object({ id: z.string().uuid() }),
  body: z.object({
    status: z.enum(['open', 'investigating', 'resolved', 'closed']),
  }),
});

export function validate(schema: z.ZodTypeAny) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req);
    if (!result.success) {
      const err = new Error('Validation failed') as Error & { statusCode?: number };
      err.statusCode = 400;
      err.message = result.error.issues
        .map((i) => `${i.path.join('.')}: ${i.message}`)
        .join('; ');
      next(err);
      return;
    }
    next();
  };
}
