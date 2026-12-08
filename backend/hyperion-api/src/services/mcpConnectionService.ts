import { MCPConnectionRepository } from '../repositories';
import {
  CreateMCPConnectionInput,
  UpdateMCPConnectionInput,
  MCPConnection,
} from '../models';

export class MCPConnectionService {
  constructor(private readonly mcpConnectionRepo: MCPConnectionRepository) {}

  async create(input: CreateMCPConnectionInput): Promise<MCPConnection> {
    return this.mcpConnectionRepo.create(input);
  }

  async listByWorkspace(workspaceId: string): Promise<MCPConnection[]> {
    return this.mcpConnectionRepo.listByWorkspace(workspaceId);
  }

  async getById(id: string): Promise<MCPConnection> {
    const conn = await this.mcpConnectionRepo.getById(id);
    if (!conn) {
      const err = new Error('MCP connection not found') as Error & { statusCode?: number };
      err.statusCode = 404;
      throw err;
    }
    return conn;
  }

  async update(id: string, input: UpdateMCPConnectionInput): Promise<MCPConnection> {
    const conn = await this.mcpConnectionRepo.update(id, input);
    if (!conn) {
      const err = new Error('MCP connection not found') as Error & { statusCode?: number };
      err.statusCode = 404;
      throw err;
    }
    return conn;
  }

  async delete(id: string): Promise<void> {
    const deleted = await this.mcpConnectionRepo.delete(id);
    if (!deleted) {
      const err = new Error('MCP connection not found') as Error & { statusCode?: number };
      err.statusCode = 404;
      throw err;
    }
  }
}
