import type { Express, Request, Response } from 'express';
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import type { Options } from 'swagger-jsdoc';

export interface SwaggerSetupOptions {
  /** OpenAPI config from createOpenAPIConfig */
  config: Options;
  /** Path for Swagger UI (default: /api-docs) */
  swaggerUiPath?: string;
  /** Path for raw OpenAPI JSON spec (default: /api-docs.json) */
  specPath?: string;
  /** Path for ReDoc UI (default: /redoc) */
  redocPath?: string;
  /** Enable ReDoc (default: true) */
  enableRedoc?: boolean;
}

/**
 * Setup Swagger UI, ReDoc, and OpenAPI spec endpoints for an Express app
 */
export function setupSwagger(app: Express, options: SwaggerSetupOptions): void {
  const {
    config,
    swaggerUiPath = '/api-docs',
    specPath = '/api-docs.json',
    redocPath = '/redoc',
    enableRedoc = true,
  } = options;

  // Generate OpenAPI spec from JSDoc comments
  const swaggerSpec = swaggerJsdoc(config);

  // Serve raw OpenAPI JSON spec (for downloading/importing)
  app.get(specPath, (_req: Request, res: Response) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(swaggerSpec);
  });

  // Serve Swagger UI
  app.use(
    swaggerUiPath,
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec, {
      explorer: true,
      customCss: '.swagger-ui .topbar { display: none }',
      customSiteTitle: `${(config.definition as any)?.info?.title || 'API'} Documentation`,
      swaggerOptions: {
        persistAuthorization: true,
        displayRequestDuration: true,
        filter: true,
        showExtensions: true,
        showCommonExtensions: true,
      },
    })
  );

  // Serve ReDoc (alternative documentation UI)
  if (enableRedoc) {
    app.get(redocPath, (_req: Request, res: Response) => {
      const title = (config.definition as any)?.info?.title || 'API Documentation';
      res.send(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>${title} - ReDoc</title>
            <meta charset="utf-8"/>
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <link href="https://fonts.googleapis.com/css?family=Montserrat:300,400,700|Roboto:300,400,700" rel="stylesheet">
            <style>
              body { margin: 0; padding: 0; }
            </style>
          </head>
          <body>
            <redoc spec-url='${specPath}'></redoc>
            <script src="https://cdn.redoc.ly/redoc/latest/bundles/redoc.standalone.js"></script>
          </body>
        </html>
      `);
    });
  }

  // Log documentation URLs
  const port = (config.definition as any)?.servers?.[0]?.url?.match(/:(\d+)/)?.[1] || '8000';
  console.log(`📚 API Documentation available at:`);
  console.log(`   Swagger UI: http://localhost:${port}${swaggerUiPath}`);
  console.log(`   OpenAPI JSON: http://localhost:${port}${specPath}`);
  if (enableRedoc) {
    console.log(`   ReDoc: http://localhost:${port}${redocPath}`);
  }
}
