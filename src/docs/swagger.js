import swaggerJsdoc from 'swagger-jsdoc';
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Docker Node.js API Service',
      version: '1.0.0',
      description: 'Production-ready Node.js API documented with Swagger, featuring MongoDB storage and Redis caching.',
      contact: {
        name: 'API Support'
      }
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Development Server'
      }
    ]
  },
  // Load JSDoc route annotations and external yaml schemas
  apis: [
    path.join(__dirname, '../routes/api/v1/*.js'),
    path.join(__dirname, '../routes/api/*.js'),
    path.join(__dirname, './components/*.yaml')
  ]
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
