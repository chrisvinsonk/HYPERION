import { Router } from 'express';
import { WorkspaceController } from '../controllers/workspaceController';
import { WorkspaceService } from '../services/workspaceService';
import { WorkspaceRepository } from '../repositories';
import { validate } from '../validation/schemas';
import { createWorkspaceSchema } from '../validation/schemas';

export function createWorkspacesRouter(
  workspaceRepo: WorkspaceRepository
): Router {
  const router = Router();
  const service = new WorkspaceService(workspaceRepo);
  const controller = new WorkspaceController(service);

  router.get('/workspaces', controller.list);
  router.post(
    '/workspaces',
    validate(createWorkspaceSchema),
    controller.create
  );
  router.get('/workspaces/:id', controller.getById);
  router.delete('/workspaces/:id', controller.delete);

  return router;
}
