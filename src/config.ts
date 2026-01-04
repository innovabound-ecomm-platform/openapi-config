import type { Options } from 'swagger-jsdoc';

export interface ServiceOpenAPIConfig {
  title: string;
  description: string;
  version: string;
  port: number;
  basePath?: string;
  tags?: Array<{ name: string; description: string }>;
  routesPath?: string | string[];
}

/**
 * Create OpenAPI/Swagger configuration for a service
 */
export function createOpenAPIConfig(config: ServiceOpenAPIConfig): Options {
  const {
    title,
    description,
    version,
    port,
    basePath = '/api',
    tags = [],
    routesPath = ['./src/routes/*.ts', './src/routes/*.js'],
  } = config;

  return {
    definition: {
      openapi: '3.0.3',
      info: {
        title,
        description,
        version,
        contact: {
          name: 'InnovaBound E-Commerce Platform',
          url: 'https://github.com/innovabound/ecomm-platform',
        },
        license: {
          name: 'MIT',
          url: 'https://opensource.org/licenses/MIT',
        },
      },
      servers: [
        {
          url: `http://localhost:${port}`,
          description: 'Local development server',
        },
        {
          url: `http://localhost:${port}${basePath}`,
          description: 'Local development server (with base path)',
        },
      ],
      tags,
      components: {
        securitySchemes: {
          bearerAuth: {
            type: 'http',
            scheme: 'bearer',
            bearerFormat: 'JWT',
            description: 'JWT token in Authorization header',
          },
          cookieAuth: {
            type: 'apiKey',
            in: 'cookie',
            name: 'access_token',
            description: 'JWT token in HTTP-only cookie',
          },
          headerAuth: {
            type: 'apiKey',
            in: 'header',
            name: 'x-user-id',
            description: 'User ID passed from API gateway',
          },
        },
        schemas: {
          // Common error response
          ErrorResponse: {
            type: 'object',
            properties: {
              success: { type: 'boolean', example: false },
              error: {
                type: 'object',
                properties: {
                  code: { type: 'string', example: 'VALIDATION_ERROR' },
                  message: { type: 'string', example: 'Invalid input data' },
                  details: { type: 'object', nullable: true },
                },
              },
            },
          },
          // Pagination meta
          PaginationMeta: {
            type: 'object',
            properties: {
              page: { type: 'integer', example: 1 },
              limit: { type: 'integer', example: 20 },
              total: { type: 'integer', example: 100 },
              totalPages: { type: 'integer', example: 5 },
            },
          },
          // Success response wrapper
          SuccessResponse: {
            type: 'object',
            properties: {
              success: { type: 'boolean', example: true },
              message: { type: 'string' },
            },
          },
        },
        responses: {
          BadRequest: {
            description: 'Bad Request - Invalid input data',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
          Unauthorized: {
            description: 'Unauthorized - Authentication required',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
          Forbidden: {
            description: 'Forbidden - Insufficient permissions',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
          NotFound: {
            description: 'Not Found - Resource does not exist',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
          InternalError: {
            description: 'Internal Server Error',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
        },
      },
      security: [
        { bearerAuth: [] },
        { cookieAuth: [] },
      ],
    },
    apis: Array.isArray(routesPath) ? routesPath : [routesPath],
  };
}
