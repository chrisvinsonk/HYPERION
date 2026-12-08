import { WorkspaceRepository } from '../repositories';
import {
  CreateWorkspaceInput,
  Workspace,
} from '../models';

export class WorkspaceService {
  constructor(private readonly workspaceRepo: WorkspaceRepository) {}

  async create(input: CreateWorkspaceInput): Promise<Workspace> {
    const existing = await this.workspaceRepo.getBySlug(input.slug);
    if (existing) {
      const err = new Error('Workspace slug already exists') as Error & { statusCode?: number };
      err.statusCode = 409;
      throw err;
    }
    return this.workspaceRepo.create(input);
  }

  async list(): Promise<Workspace[]> {
    return this.workspaceRepo.list();
  }

  async getById(id: string): Promise<Workspace> {
    const workspace = await this.workspaceRepo.getById(id);
    if (!workspace) {
      const err = new Error('Workspace not found') as Error & { statusCode?: number };
      err.statusCode = 404;
      throw err;
    }
    return workspace;
  }

  async delete(id: string): Promise<void> {
    const workspace = await this.workspaceRepo.getById(id);
    if (!workspace) {
      const err = new Error('Workspace not found') as Error & { statusCode?: number };
      err.statusCode = 404;
      throw err;
    }
    const deleted = await this.workspaceRepo.delete(id);
    if (!deleted) {
      const err = new Error('Workspace not found') as Error & { statusCode?: number };
      err.statusCode = 404;
      throw err;
    }
  }
}
