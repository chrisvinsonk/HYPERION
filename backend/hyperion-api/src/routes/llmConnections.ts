import { Router } from 'express';
import { LLMConnectionController } from '../controllers/llmConnectionController';
import { LLMConnectionService } from '../services/llmConnectionService';
import { LLMConnectionRepository } from '../repositories';
import { validate } from '../validation/schemas';
import { createLLMConnectionSchema, updateLLMConnectionSchema } from '../validation/schemas';

export function createLLMConnectionsRouter(
  llmConnectionRepo: LLMConnectionRepository
): Router {
  const router = Router();
  const service = new LLMConnectionService(llmConnectionRepo);
  const controller = new LLMConnectionController(service);

  router.get(
    '/workspaces/:workspaceId/llm-connections',
    controller.listByWorkspace
  );
  router.post(
    '/workspaces/:workspaceId/llm-connections',
    validate(createLLMConnectionSchema),
    controller.create
  );
  router.get('/llm-connections/:id', controller.getById);
  router.put(
    '/llm-connections/:id',
    validate(updateLLMConnectionSchema),
    controller.update
  );
  router.delete('/llm-connections/:id', controller.delete);

  return router;
}
