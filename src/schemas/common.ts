/**
 * Common OpenAPI schema definitions that can be referenced across services
 */
export const commonSchemas = {
  // UUID format
  UUID: {
    type: 'string',
    format: 'uuid',
    example: '550e8400-e29b-41d4-a716-446655440000',
  },

  // Email format
  Email: {
    type: 'string',
    format: 'email',
    example: 'user@example.com',
  },

  // Date-time format
  DateTime: {
    type: 'string',
    format: 'date-time',
    example: '2026-01-03T12:00:00Z',
  },

  // Money amount (in cents)
  MoneyAmount: {
    type: 'integer',
    description: 'Amount in cents (e.g., 1999 = $19.99)',
    example: 1999,
  },

  // Currency code
  CurrencyCode: {
    type: 'string',
    description: 'ISO 4217 currency code',
    example: 'USD',
    enum: ['USD', 'EUR', 'GBP', 'CAD', 'AUD'],
  },

  // Address object
  Address: {
    type: 'object',
    properties: {
      firstName: { type: 'string', example: 'John' },
      lastName: { type: 'string', example: 'Doe' },
      company: { type: 'string', nullable: true, example: 'Acme Inc' },
      phone: { type: 'string', nullable: true, example: '+1-555-123-4567' },
      addressLine1: { type: 'string', example: '123 Main St' },
      addressLine2: { type: 'string', nullable: true, example: 'Apt 4B' },
      city: { type: 'string', example: 'New York' },
      state: { type: 'string', nullable: true, example: 'NY' },
      postalCode: { type: 'string', example: '10001' },
      country: { type: 'string', description: 'ISO 3166-1 alpha-2', example: 'US' },
    },
    required: ['firstName', 'lastName', 'addressLine1', 'city', 'postalCode', 'country'],
  },

  // Pagination query parameters
  PaginationParams: {
    type: 'object',
    properties: {
      page: {
        type: 'integer',
        minimum: 1,
        default: 1,
        description: 'Page number',
      },
      limit: {
        type: 'integer',
        minimum: 1,
        maximum: 100,
        default: 20,
        description: 'Items per page',
      },
    },
  },

  // Sort query parameters
  SortParams: {
    type: 'object',
    properties: {
      sortBy: {
        type: 'string',
        description: 'Field to sort by',
      },
      sortOrder: {
        type: 'string',
        enum: ['asc', 'desc'],
        default: 'desc',
        description: 'Sort direction',
      },
    },
  },

  // Health check response
  HealthResponse: {
    type: 'object',
    properties: {
      status: { type: 'string', example: 'ok' },
      uptime: { type: 'number', example: 12345.67 },
      timestamp: { type: 'integer', example: 1704288000000 },
    },
  },
} as const;
