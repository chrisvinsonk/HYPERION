import { Request, Response, NextFunction } from 'express';
import { MCPConnectionService } from '../services/mcpConnectionService';
import {
  CreateMCPConnectionInput,
  UpdateMCPConnectionInput,
} from '../models';

export class MCPConnectionController {
  constructor(private readonly mcpConnectionService: MCPConnectionService) {}

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const input = req.body as CreateMCPConnectionInput;
      const conn = await this.mcpConnectionService.create(input);
      res.status(201).json(conn);
    } catch (err) {
      next(err);
    }
  };

  listByWorkspace = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const conns = await this.mcpConnectionService.listByWorkspace(req.params.workspaceId);
      res.json(conns);
    } catch (err) {
      next(err);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const conn = await this.mcpConnectionService.getById(req.params.id);
      res.json(conn);
    } catch (err) {
      next(err);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const input = req.body as UpdateMCPConnectionInput;
      const conn = await this.mcpConnectionService.update(req.params.id, input);
      res.json(conn);
    } catch (err) {
      next(err);
    }
  };

  delete = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.mcpConnectionService.delete(req.params.id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  };
}
