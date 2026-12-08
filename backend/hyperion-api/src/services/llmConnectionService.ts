import { LLMConnectionRepository } from '../repositories';
import {
  CreateLLMConnectionInput,
  UpdateLLMConnectionInput,
  LLMConnection,
} from '../models';

export class LLMConnectionService {
  constructor(private readonly llmConnectionRepo: LLMConnectionRepository) {}

  async create(input: CreateLLMConnectionInput): Promise<LLMConnection> {
    return this.llmConnectionRepo.create(input);
  }

  async listByWorkspace(workspaceId: string): Promise<LLMConnection[]> {
    return this.llmConnectionRepo.listByWorkspace(workspaceId);
  }

  async getById(id: string): Promise<LLMConnection> {
    const conn = await this.llmConnectionRepo.getById(id);
    if (!conn) {
      const err = new Error('LLM connection not found') as Error & { statusCode?: number };
      err.statusCode = 404;
      throw err;
    }
    return conn;
  }

  async update(id: string, input: UpdateLLMConnectionInput): Promise<LLMConnection> {
    const conn = await this.llmConnectionRepo.update(id, input);
    if (!conn) {
      const err = new Error('LLM connection not found') as Error & { statusCode?: number };
      err.statusCode = 404;
      throw err;
    }
    return conn;
  }

  async delete(id: string): Promise<void> {
    const deleted = await this.llmConnectionRepo.delete(id);
    if (!deleted) {
      const err = new Error('LLM connection not found') as Error & { statusCode?: number };
      err.statusCode = 404;
      throw err;
    }
  }
}
