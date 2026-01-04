# OpenAPI Config

Shared OpenAPI/Swagger configuration for all microservices in the InnovaBound E-Commerce Platform.

## Features

- 📚 **Swagger UI** - Interactive API documentation at `/api-docs`
- 📄 **OpenAPI JSON** - Downloadable spec at `/api-docs.json`
- 📖 **ReDoc** - Beautiful API documentation at `/redoc`
- 🔐 **Auth Schemas** - Pre-configured security schemes (JWT, Cookie, Header)
- 📦 **Common Schemas** - Reusable types (pagination, errors, addresses)

## Installation

```bash
pnpm add @innovabound-ecomm-platform/openapi-config
```

## Usage

### Basic Setup (Express)

```typescript
import express from 'express';
import { createOpenAPIConfig, setupSwagger } from '@innovabound-ecomm-platform/openapi-config';

const app = express();

// Create OpenAPI configuration
const openAPIConfig = createOpenAPIConfig({
  title: 'My Service API',
  description: 'API documentation for My Service',
  version: '1.0.0',
  port: 3000,
  tags: [
    { name: 'Users', description: 'User management endpoints' },
    { name: 'Products', description: 'Product catalog endpoints' },
  ],
  routesPath: ['./src/routes/*.ts'],
});

// Setup Swagger UI, ReDoc, and JSON spec endpoints
setupSwagger(app, { config: openAPIConfig });

app.listen(3000);
```

### Adding JSDoc Annotations to Routes

```typescript
/**
 * @openapi
 * /api/users:
 *   get:
 *     summary: List all users
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *     responses:
 *       200:
 *         description: List of users
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 users:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/User'
 *                 pagination:
 *                   $ref: '#/components/schemas/PaginationMeta'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 */
router.get('/users', getUsers);
```

## Documentation URLs

After setup, documentation is available at:

- **Swagger UI**: `http://localhost:{port}/api-docs`
- **OpenAPI JSON**: `http://localhost:{port}/api-docs.json`
- **ReDoc**: `http://localhost:{port}/redoc`

## Importing into Other Tools

Download the OpenAPI spec from `/api-docs.json` and import into:

- **Postman** - Import as OpenAPI 3.0
- **Insomnia** - Import from URL or file
- **VS Code REST Client** - Reference the spec
- **Code generators** - Generate SDKs in any language

## Available Components

### Security Schemes

- `bearerAuth` - JWT in Authorization header
- `cookieAuth` - JWT in HTTP-only cookie
- `headerAuth` - User ID from API gateway

### Common Schemas

- `ErrorResponse` - Standard error format
- `PaginationMeta` - Pagination metadata
- `SuccessResponse` - Success message wrapper
- `Address` - Postal address
- `MoneyAmount` - Currency amount in cents
- `DateTime` - ISO 8601 date-time

### Common Responses

- `BadRequest` - 400 error
- `Unauthorized` - 401 error
- `Forbidden` - 403 error
- `NotFound` - 404 error
- `InternalError` - 500 error

## Configuration Options

```typescript
interface ServiceOpenAPIConfig {
  title: string;           // API title
  description: string;     // API description
  version: string;         // API version (semver)
  port: number;            // Service port
  basePath?: string;       // Base API path (default: '/api')
  tags?: Array<{           // API tags for grouping
    name: string;
    description: string;
  }>;
  routesPath?: string | string[];  // Glob patterns for route files
}
```

## Best Practices

1. **Group endpoints with tags** - Organize related endpoints together
2. **Use $ref for schemas** - Reference common schemas instead of duplicating
3. **Document all responses** - Include success and error responses
4. **Add examples** - Provide realistic example values
5. **Keep descriptions concise** - Clear, actionable descriptions
6. **Version your API** - Use semantic versioning

## Troubleshooting

### Spec not updating?

Make sure route files match the glob pattern in `routesPath` and restart the server.

### Missing endpoints?

Check that JSDoc `@openapi` comments are properly formatted YAML with correct indentation.

### Authentication not working in Swagger UI?

Click "Authorize" button and enter your JWT token. Enable "Persist authorization" for convenience.
