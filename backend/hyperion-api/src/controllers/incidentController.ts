import { Request, Response, NextFunction } from 'express';
import { IncidentService } from '../services/incidentService';
import { CreateIncidentInput } from '../models';

export class IncidentController {
  constructor(private readonly incidentService: IncidentService) {}

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const input = req.body as CreateIncidentInput;
      const incident = await this.incidentService.create(input);
      res.status(201).json(incident);
    } catch (err) {
      next(err);
    }
  };

  listByWorkspace = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const page = req.query.page ? parseInt(req.query.page as string, 10) : undefined;
      const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : undefined;
      const result = await this.incidentService.listByWorkspace(req.params.workspaceId, page, limit);
      res.json(result);
    } catch (err) {
      next(err);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const incident = await this.incidentService.getById(req.params.id);
      res.json(incident);
    } catch (err) {
      next(err);
    }
  };

  updateStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { status } = req.body as { status: string };
      const incident = await this.incidentService.updateStatus(req.params.id, status);
      res.json(incident);
    } catch (err) {
      next(err);
    }
  };

  delete = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.incidentService.delete(req.params.id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  };
}
