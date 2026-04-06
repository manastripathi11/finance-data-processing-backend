const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Finance Data Processing API',
      version: '1.0.0',
      description: 'Backend APIs for finance data processing and access control dashboard',
    },
    servers: [
      {
        url: 'http://localhost:5000/api/v1',
      },
    ],
    components: {
      schemas: {
        ApiResponse: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: true },
            message: { type: 'string', example: 'Operation successful' },
            data: { type: 'object' },
          },
        },
        LoginRequest: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: { type: 'string', example: 'admin@example.com' },
            password: { type: 'string', example: 'Admin@123' },
          },
        },
        RegisterRequest: {
          type: 'object',
          required: ['name', 'email', 'password'],
          properties: {
            name: { type: 'string', example: 'Jane Analyst' },
            email: { type: 'string', example: 'jane@example.com' },
            password: { type: 'string', example: 'StrongPass@123' },
            role: { type: 'string', example: 'ANALYST' },
          },
        },
        FinancialRecordRequest: {
          type: 'object',
          required: ['amount', 'type', 'category', 'date'],
          properties: {
            amount: { type: 'number', example: 2500 },
            type: { type: 'string', enum: ['income', 'expense'] },
            category: { type: 'string', example: 'Consulting' },
            date: { type: 'string', format: 'date-time' },
            notes: { type: 'string', example: 'April client retainer' },
          },
        },
      },
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
    paths: {
      '/auth/login': {
        post: {
          tags: ['Auth'],
          security: [],
          summary: 'Login user',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/LoginRequest' },
              },
            },
          },
          responses: {
            200: {
              description: 'Login successful',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/ApiResponse' },
                },
              },
            },
          },
        },
      },
      '/auth/register': {
        post: {
          tags: ['Auth'],
          summary: 'Register a new user',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/RegisterRequest' },
              },
            },
          },
          responses: {
            201: {
              description: 'User registered successfully',
            },
          },
        },
      },
      '/users': {
        get: {
          tags: ['Users'],
          summary: 'List all users',
          responses: {
            200: {
              description: 'Users fetched successfully',
            },
          },
        },
      },
      '/users/{userId}/role': {
        patch: {
          tags: ['Users'],
          summary: 'Assign role to a user',
          parameters: [
            {
              in: 'path',
              name: 'userId',
              required: true,
              schema: { type: 'string' },
            },
          ],
          responses: {
            200: {
              description: 'User role updated successfully',
            },
          },
        },
      },
      '/users/{userId}/status': {
        patch: {
          tags: ['Users'],
          summary: 'Activate or deactivate a user',
          parameters: [
            {
              in: 'path',
              name: 'userId',
              required: true,
              schema: { type: 'string' },
            },
          ],
          responses: {
            200: {
              description: 'User status updated successfully',
            },
          },
        },
      },
      '/records': {
        get: {
          tags: ['Records'],
          summary: 'Get financial records with filters, search, and pagination',
          responses: {
            200: {
              description: 'Financial records fetched successfully',
            },
          },
        },
        post: {
          tags: ['Records'],
          summary: 'Create a financial record',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/FinancialRecordRequest' },
              },
            },
          },
          responses: {
            201: {
              description: 'Financial record created successfully',
            },
          },
        },
      },
      '/records/{recordId}': {
        get: {
          tags: ['Records'],
          summary: 'Get a financial record by id',
          parameters: [
            {
              in: 'path',
              name: 'recordId',
              required: true,
              schema: { type: 'string' },
            },
          ],
          responses: {
            200: {
              description: 'Financial record fetched successfully',
            },
          },
        },
        put: {
          tags: ['Records'],
          summary: 'Update a financial record',
          parameters: [
            {
              in: 'path',
              name: 'recordId',
              required: true,
              schema: { type: 'string' },
            },
          ],
          responses: {
            200: {
              description: 'Financial record updated successfully',
            },
          },
        },
        delete: {
          tags: ['Records'],
          summary: 'Soft delete a financial record',
          parameters: [
            {
              in: 'path',
              name: 'recordId',
              required: true,
              schema: { type: 'string' },
            },
          ],
          responses: {
            200: {
              description: 'Financial record deleted successfully',
            },
          },
        },
      },
      '/dashboard/summary': {
        get: {
          tags: ['Dashboard'],
          summary: 'Get totals, balances, trends, and recent transactions',
          responses: {
            200: {
              description: 'Dashboard summary fetched successfully',
            },
          },
        },
      },
    },
  },
  apis: [],
};

module.exports = swaggerJsdoc(options);
