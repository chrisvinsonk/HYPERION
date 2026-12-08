import { Router } from 'express';
import { MCPConnectionController } from '../controllers/mcpConnectionController';
import { MCPConnectionService } from '../services/mcpConnectionService';
import { MCPConnectionRepository } from '../repositories';
import { validate } from '../validation/schemas';
import { createMCPConnectionSchema } from '../validation/schemas';

export function createMCPConnectionsRouter(
  mcpConnectionRepo: MCPConnectionRepository
): Router {
  const router = Router();
  const service = new MCPConnectionService(mcpConnectionRepo);
  const controller = new MCPConnectionController(service);

  router.get(
    '/workspaces/:workspaceId/mcp-connections',
    controller.listByWorkspace
  );
  router.post(
    '/workspaces/:workspaceId/mcp-connections',
    validate(createMCPConnectionSchema),
    controller.create
  );
  router.get('/mcp-connections/:id', controller.getById);
  router.put(
    '/mcp-connections/:id',
    validate(createMCPConnectionSchema),
    controller.update
  );
  router.delete('/mcp-connections/:id', controller.delete);

  return router;
}
