import { Request, Response, NextFunction } from 'express';
import { LLMConnectionService } from '../services/llmConnectionService';
import {
  CreateLLMConnectionInput,
  UpdateLLMConnectionInput,
} from '../models';

export class LLMConnectionController {
  constructor(private readonly llmConnectionService: LLMConnectionService) {}

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const input = req.body as CreateLLMConnectionInput;
      const conn = await this.llmConnectionService.create(input);
      res.status(201).json(conn);
    } catch (err) {
      next(err);
    }
  };

  listByWorkspace = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const conns = await this.llmConnectionService.listByWorkspace(req.params.workspaceId);
      res.json(conns);
    } catch (err) {
      next(err);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const conn = await this.llmConnectionService.getById(req.params.id);
      res.json(conn);
    } catch (err) {
      next(err);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const input = req.body as UpdateLLMConnectionInput;
      const conn = await this.llmConnectionService.update(req.params.id, input);
      res.json(conn);
    } catch (err) {
      next(err);
    }
  };

  delete = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.llmConnectionService.delete(req.params.id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  };
}
