import { Router } from 'express';
import { IncidentController } from '../controllers/incidentController';
import { IncidentService } from '../services/incidentService';
import { IncidentRepository } from '../repositories';
import { validate } from '../validation/schemas';
import { createIncidentSchema, updateIncidentStatusSchema } from '../validation/schemas';

export function createIncidentsRouter(
  incidentRepo: IncidentRepository
): Router {
  const router = Router();
  const service = new IncidentService(incidentRepo);
  const controller = new IncidentController(service);

  router.get(
    '/workspaces/:workspaceId/incidents',
    controller.listByWorkspace
  );
  router.post(
    '/workspaces/:workspaceId/incidents',
    validate(createIncidentSchema),
    controller.create
  );
  router.get('/incidents/:id', controller.getById);
  router.put(
    '/incidents/:id/status',
    validate(updateIncidentStatusSchema),
    controller.updateStatus
  );
  router.delete('/incidents/:id', controller.delete);

  return router;
}
