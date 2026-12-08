import { Express } from 'express';
import swaggerUi from 'swagger-ui-express';

const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'HYPERION API',
    description: 'API for HYPERION AI IT Operations Investigation Platform',
    version: '0.1.0',
  },
  servers: [
    {
      url: 'http://localhost:31000',
      description: 'Development server',
    },
  ],
  tags: [
    { name: 'health', description: 'Health checks' },
    { name: 'workspaces', description: 'Workspace management' },
    { name: 'llmConnections', description: 'LLM connection management' },
    { name: 'mcpConnections', description: 'MCP connection management' },
    { name: 'incidents', description: 'Incident management' },
  ],
  paths: {
    '/health/live': {
      get: {
        tags: ['health'],
        summary: 'Liveness check',
        description: 'Returns 200 if the service process is running.',
        responses: {
          200: {
            description: 'Service is live',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'string', example: 'ok' },
                    service: { type: 'string', example: 'hyperion-api' },
                  },
                },
              },
            },
          },
        },
      },
    },
    '/health/ready': {
      get: {
        tags: ['health'],
        summary: 'Readiness check',
        description: 'Returns 200 if the service and its dependencies (PostgreSQL) are ready.',
        responses: {
          200: {
            description: 'Service is ready',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'string', example: 'ok' },
                    service: { type: 'string', example: 'hyperion-api' },
                    database: {
                      type: 'object',
                      properties: { ok: { type: 'integer', example: 1 } },
                    },
                  },
                },
              },
            },
          },
          503: {
            description: 'Service is not ready',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'string', example: 'unready' },
                    service: { type: 'string', example: 'hyperion-api' },
                    error: { type: 'string' },
                  },
                },
              },
            },
          },
        },
      },
    },
    '/api/v1/workspaces': {
      get: {
        tags: ['workspaces'],
        summary: 'List all workspaces',
        responses: {
          200: {
            description: 'List of workspaces',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      id: { type: 'string', format: 'uuid' },
                      name: { type: 'string' },
                      slug: { type: 'string' },
                      created_at: { type: 'string', format: 'date-time' },
                      updated_at: { type: 'string', format: 'date-time' },
                    },
                  },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ['workspaces'],
        summary: 'Create a workspace',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['name', 'slug'],
                properties: {
                  name: { type: 'string', example: 'Acme Corp' },
                  slug: { type: 'string', example: 'acme-corp' },
                },
              },
            },
          },
        },
        responses: {
          201: {
            description: 'Workspace created',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    id: { type: 'string', format: 'uuid' },
                    name: { type: 'string' },
                    slug: { type: 'string' },
                    created_at: { type: 'string', format: 'date-time' },
                    updated_at: { type: 'string', format: 'date-time' },
                  },
                },
              },
            },
          },
          409: { description: 'Workspace slug already exists' },
        },
      },
    },
    '/api/v1/workspaces/{id}': {
      get: {
        tags: ['workspaces'],
        summary: 'Get a workspace by ID',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          200: { description: 'Workspace found' },
          404: { description: 'Workspace not found' },
        },
      },
      delete: {
        tags: ['workspaces'],
        summary: 'Delete a workspace',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          204: { description: 'Workspace deleted' },
          404: { description: 'Workspace not found' },
        },
      },
    },
    '/api/v1/workspaces/{workspaceId}/llm-connections': {
      get: {
        tags: ['llmConnections'],
        summary: 'List LLM connections for a workspace',
        parameters: [
          {
            name: 'workspaceId',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          200: {
            description: 'List of LLM connections',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      id: { type: 'string', format: 'uuid' },
                      workspace_id: { type: 'string', format: 'uuid' },
                      display_name: { type: 'string' },
                      base_url: { type: 'string' },
                      model_id: { type: 'string' },
                      request_timeout_ms: { type: 'integer' },
                      custom_headers: { type: 'object' },
                      is_default: { type: 'boolean' },
                      is_enabled: { type: 'boolean' },
                      last_test_status: { type: 'string', nullable: true },
                      last_test_at: { type: 'string', format: 'date-time', nullable: true },
                      created_at: { type: 'string', format: 'date-time' },
                      updated_at: { type: 'string', format: 'date-time' },
                    },
                  },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ['llmConnections'],
        summary: 'Create an LLM connection',
        parameters: [
          {
            name: 'workspaceId',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['workspace_id', 'display_name', 'base_url', 'model_id'],
                properties: {
                  workspace_id: { type: 'string', format: 'uuid' },
                  display_name: { type: 'string', example: 'Primary OpenAI-compatible' },
                  base_url: { type: 'string', example: 'https://api.example.com/v1' },
                  model_id: { type: 'string', example: 'gpt-4' },
                  request_timeout_ms: { type: 'integer', example: 30000 },
                  custom_headers: { type: 'object', example: { 'X-Custom': 'value' } },
                  is_default: { type: 'boolean', example: true },
                  is_enabled: { type: 'boolean', example: true },
                },
              },
            },
          },
        },
        responses: {
          201: {
            description: 'LLM connection created',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    id: { type: 'string', format: 'uuid' },
                    workspace_id: { type: 'string', format: 'uuid' },
                    display_name: { type: 'string' },
                    base_url: { type: 'string' },
                    model_id: { type: 'string' },
                    request_timeout_ms: { type: 'integer' },
                    custom_headers: { type: 'object' },
                    is_default: { type: 'boolean' },
                    is_enabled: { type: 'boolean' },
                    last_test_status: { type: 'string', nullable: true },
                    last_test_at: { type: 'string', format: 'date-time', nullable: true },
                    created_at: { type: 'string', format: 'date-time' },
                    updated_at: { type: 'string', format: 'date-time' },
                  },
                },
              },
            },
          },
          400: { description: 'Validation error' },
        },
      },
    },
    '/api/v1/llm-connections/{id}': {
      get: {
        tags: ['llmConnections'],
        summary: 'Get an LLM connection by ID',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          200: { description: 'LLM connection found' },
          404: { description: 'LLM connection not found' },
        },
      },
      put: {
        tags: ['llmConnections'],
        summary: 'Update an LLM connection',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  display_name: { type: 'string' },
                  base_url: { type: 'string' },
                  model_id: { type: 'string' },
                  request_timeout_ms: { type: 'integer' },
                  custom_headers: { type: 'object' },
                  is_default: { type: 'boolean' },
                  is_enabled: { type: 'boolean' },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'LLM connection updated' },
          404: { description: 'LLM connection not found' },
        },
      },
      delete: {
        tags: ['llmConnections'],
        summary: 'Delete an LLM connection',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          204: { description: 'LLM connection deleted' },
          404: { description: 'LLM connection not found' },
        },
      },
    },
    '/api/v1/workspaces/{workspaceId}/mcp-connections': {
      get: {
        tags: ['mcpConnections'],
        summary: 'List MCP connections for a workspace',
        parameters: [
          {
            name: 'workspaceId',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          200: {
            description: 'List of MCP connections',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      id: { type: 'string', format: 'uuid' },
                      workspace_id: { type: 'string', format: 'uuid' },
                      display_name: { type: 'string' },
                      transport: { type: 'string' },
                      endpoint: { type: 'string' },
                      config: { type: 'object' },
                      status: { type: 'string' },
                      last_health_check_at: { type: 'string', format: 'date-time', nullable: true },
                      created_at: { type: 'string', format: 'date-time' },
                      updated_at: { type: 'string', format: 'date-time' },
                    },
                  },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ['mcpConnections'],
        summary: 'Create an MCP connection',
        parameters: [
          {
            name: 'workspaceId',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['workspace_id', 'display_name', 'endpoint'],
                properties: {
                  workspace_id: { type: 'string', format: 'uuid' },
                  display_name: { type: 'string', example: 'Linux Simulator' },
                  transport: { type: 'string', example: 'streamable_http' },
                  endpoint: { type: 'string', example: 'http://hyperion-engine:8100/mcp' },
                  config: { type: 'object' },
                },
              },
            },
          },
        },
        responses: {
          201: { description: 'MCP connection created' },
          400: { description: 'Validation error' },
        },
      },
    },
    '/api/v1/mcp-connections/{id}': {
      get: {
        tags: ['mcpConnections'],
        summary: 'Get an MCP connection by ID',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          200: { description: 'MCP connection found' },
          404: { description: 'MCP connection not found' },
        },
      },
      put: {
        tags: ['mcpConnections'],
        summary: 'Update an MCP connection',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          200: { description: 'MCP connection updated' },
          404: { description: 'MCP connection not found' },
        },
      },
      delete: {
        tags: ['mcpConnections'],
        summary: 'Delete an MCP connection',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          204: { description: 'MCP connection deleted' },
          404: { description: 'MCP connection not found' },
        },
      },
    },
    '/api/v1/workspaces/{workspaceId}/incidents': {
      get: {
        tags: ['incidents'],
        summary: 'List incidents for a workspace (paginated)',
        parameters: [
          {
            name: 'workspaceId',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
          {
            name: 'page',
            in: 'query',
            schema: { type: 'integer', default: 1 },
          },
          {
            name: 'limit',
            in: 'query',
            schema: { type: 'integer', default: 20 },
          },
        ],
        responses: {
          200: {
            description: 'Paginated list of incidents',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    data: { type: 'array', items: { type: 'object' } },
                    total: { type: 'integer' },
                    page: { type: 'integer' },
                    limit: { type: 'integer' },
                    totalPages: { type: 'integer' },
                  },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ['incidents'],
        summary: 'Create an incident',
        parameters: [
          {
            name: 'workspaceId',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['workspace_id', 'title', 'description'],
                properties: {
                  workspace_id: { type: 'string', format: 'uuid' },
                  title: { type: 'string', example: 'API returning HTTP 502' },
                  description: {
                    type: 'string',
                    example: 'Backend service is returning 502 Bad Gateway',
                  },
                  severity: {
                    type: 'string',
                    enum: ['low', 'medium', 'high', 'critical'],
                    example: 'high',
                  },
                  target_connector: { type: 'string', example: 'sim-api-01' },
                },
              },
            },
          },
        },
        responses: {
          201: { description: 'Incident created' },
          400: { description: 'Validation error' },
        },
      },
    },
    '/api/v1/incidents/{id}': {
      get: {
        tags: ['incidents'],
        summary: 'Get an incident by ID',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          200: { description: 'Incident found' },
          404: { description: 'Incident not found' },
        },
      },
      delete: {
        tags: ['incidents'],
        summary: 'Delete an incident',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          204: { description: 'Incident deleted' },
          404: { description: 'Incident not found' },
        },
      },
    },
    '/api/v1/incidents/{id}/status': {
      put: {
        tags: ['incidents'],
        summary: 'Update incident status',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['status'],
                properties: {
                  status: {
                    type: 'string',
                    enum: ['open', 'investigating', 'resolved', 'closed'],
                  },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Incident status updated' },
          404: { description: 'Incident not found' },
        },
      },
    },
  },
  components: {
    schemas: {
      ApiError: {
        type: 'object',
        properties: {
          error: {
            type: 'object',
            properties: {
              code: { type: 'string' },
              message: { type: 'string' },
              requestId: { type: 'string' },
            },
          },
        },
      },
    },
  },
};

export function setupSwagger(app: Express) {
  // Serve raw OpenAPI spec BEFORE swagger-ui middleware so /api-docs/swagger.json
  // is not captured by the UI's catch-all route.
  app.get('/api-docs/swagger.json', (_req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(swaggerDocument);
  });

  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(undefined, {
    swaggerUrl: '/api-docs/swagger.json',
    explorer: true,
  }));
}
