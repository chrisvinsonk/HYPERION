import { IncidentRepository } from '../repositories';
import {
  CreateIncidentInput,
  Incident,
} from '../models';

export class IncidentService {
  constructor(private readonly incidentRepo: IncidentRepository) {}

  async create(input: CreateIncidentInput): Promise<Incident> {
    return this.incidentRepo.create(input);
  }

  async listByWorkspace(
    workspaceId: string,
    page?: number,
    limit?: number
  ): Promise<{ data: Incident[]; total: number; page: number; limit: number; totalPages: number }> {
    return this.incidentRepo.listByWorkspace(workspaceId, page, limit);
  }

  async getById(id: string): Promise<Incident> {
    const incident = await this.incidentRepo.getById(id);
    if (!incident) {
      const err = new Error('Incident not found') as Error & { statusCode?: number };
      err.statusCode = 404;
      throw err;
    }
    return incident;
  }

  async updateStatus(id: string, status: string): Promise<Incident> {
    const incident = await this.incidentRepo.updateStatus(id, status);
    if (!incident) {
      const err = new Error('Incident not found') as Error & { statusCode?: number };
      err.statusCode = 404;
      throw err;
    }
    return incident;
  }

  async delete(id: string): Promise<void> {
    const deleted = await this.incidentRepo.delete(id);
    if (!deleted) {
      const err = new Error('Incident not found') as Error & { statusCode?: number };
      err.statusCode = 404;
      throw err;
    }
  }
}
