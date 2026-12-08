import { Request, Response, NextFunction } from 'express';
import { WorkspaceService } from '../services/workspaceService';
import { CreateWorkspaceInput } from '../models';

export class WorkspaceController {
  constructor(private readonly workspaceService: WorkspaceService) {}

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const input = req.body as CreateWorkspaceInput;
      const workspace = await this.workspaceService.create(input);
      res.status(201).json(workspace);
    } catch (err) {
      next(err);
    }
  };

  list = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const workspaces = await this.workspaceService.list();
      res.json(workspaces);
    } catch (err) {
      next(err);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const workspace = await this.workspaceService.getById(req.params.id);
      res.json(workspace);
    } catch (err) {
      next(err);
    }
  };

  delete = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.workspaceService.delete(req.params.id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  };
}
