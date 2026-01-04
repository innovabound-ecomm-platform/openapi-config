/**
 * Authentication-related OpenAPI schemas and security definitions
 */

export const securitySchemes = {
  bearerAuth: {
    type: 'http',
    scheme: 'bearer',
    bearerFormat: 'JWT',
    description: 'JWT token in Authorization header. Format: `Bearer {token}`',
  },
  cookieAuth: {
    type: 'apiKey',
    in: 'cookie',
    name: 'access_token',
    description: 'JWT token stored in HTTP-only cookie (set by auth-service)',
  },
  headerAuth: {
    type: 'apiKey',
    in: 'header',
    name: 'x-user-id',
    description: 'User ID header passed from API gateway (internal use)',
  },
} as const;

export const authResponses = {
  UnauthorizedError: {
    description: 'Authentication required',
    content: {
      'application/json': {
        schema: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            error: {
              type: 'object',
              properties: {
                code: { type: 'string', example: 'UNAUTHORIZED' },
                message: { type: 'string', example: 'Authentication required' },
              },
            },
          },
        },
        example: {
          success: false,
          error: {
            code: 'UNAUTHORIZED',
            message: 'Authentication required',
          },
        },
      },
    },
  },

  ForbiddenError: {
    description: 'Insufficient permissions',
    content: {
      'application/json': {
        schema: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            error: {
              type: 'object',
              properties: {
                code: { type: 'string', example: 'FORBIDDEN' },
                message: { type: 'string', example: 'Insufficient permissions' },
              },
            },
          },
        },
        example: {
          success: false,
          error: {
            code: 'FORBIDDEN',
            message: 'You do not have permission to perform this action',
          },
        },
      },
    },
  },

  AccountLockedError: {
    description: 'Account is locked due to too many failed attempts',
    content: {
      'application/json': {
        schema: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            error: {
              type: 'object',
              properties: {
                code: { type: 'string', example: 'ACCOUNT_LOCKED' },
                message: { type: 'string' },
                lockedUntil: { type: 'string', format: 'date-time' },
              },
            },
          },
        },
      },
    },
  },
} as const;

/**
 * User-related schemas
 */
export const userSchemas = {
  UserStatus: {
    type: 'string',
    enum: ['ACTIVE', 'PENDING_VERIFICATION', 'SUSPENDED', 'DISABLED'],
    description: 'User account status',
  },

  RoleName: {
    type: 'string',
    enum: ['SUPER_ADMIN', 'ADMIN', 'STAFF', 'CUSTOMER', 'VENDOR', 'SUPPORT'],
    description: 'User role',
  },

  UserBasic: {
    type: 'object',
    properties: {
      id: { type: 'string', format: 'uuid' },
      email: { type: 'string', format: 'email' },
      firstName: { type: 'string' },
      lastName: { type: 'string' },
      status: { $ref: '#/components/schemas/UserStatus' },
      emailVerified: { type: 'boolean' },
      roles: {
        type: 'array',
        items: { type: 'string' },
      },
    },
  },

  UserFull: {
    type: 'object',
    properties: {
      id: { type: 'string', format: 'uuid' },
      email: { type: 'string', format: 'email' },
      firstName: { type: 'string' },
      lastName: { type: 'string' },
      phone: { type: 'string', nullable: true },
      avatar: { type: 'string', nullable: true },
      status: { $ref: '#/components/schemas/UserStatus' },
      emailVerified: { type: 'boolean' },
      mfaEnabled: { type: 'boolean' },
      lastLoginAt: { type: 'string', format: 'date-time', nullable: true },
      createdAt: { type: 'string', format: 'date-time' },
      updatedAt: { type: 'string', format: 'date-time' },
      roles: {
        type: 'array',
        items: { type: 'string' },
      },
      permissions: {
        type: 'array',
        items: { type: 'string' },
      },
    },
  },
} as const;
