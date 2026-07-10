import express from 'express';
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';
import { engine } from 'express-handlebars';
import swaggerUi from 'swagger-ui-express';

import config from './src/config/app.config.js';
import connectDB from './src/config/db.js';
import { connectRedis } from './src/config/redis.js';
import swaggerSpec from './src/docs/swagger.js';

// Middlewares
import * as requestLogger from './src/middlewares/requestLogger.middleware.js';
import notFound from './src/middlewares/notFound.middleware.js';
import errorHandler from './src/middlewares/errorHandler.middleware.js';

// Routes
import webRoutes from './src/routes/web.routes.js';
import v1Routes from './src/routes/v1/index.js';
import healthRoutes from './src/routes/health.routes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Initialize MongoDB & Redis Connections
connectDB();
connectRedis();

const app = express();

// Set up Handlebars View Engine
app.engine('hbs', engine({
  extname: '.hbs',
  defaultLayout: 'main',
  layoutsDir: path.join(__dirname, 'src/views/layouts'),
  partialsDir: path.join(__dirname, 'src/views/partials')
}));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'src/views'));

// Parsing incoming JSON request bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static assets from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Integrate Morgan Request Logger using Winston streams
app.use(requestLogger.successHandler);
app.use(requestLogger.errorHandler);

// Swagger Documentation Route
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Mount Web/HTML Views
app.use('/', webRoutes);

// Mount Health Check endpoint
app.use('/health', healthRoutes);

// Mount API v1 namespaces
app.use('/api/v1', v1Routes);

// Handle 404 Route Not Found
app.use(notFound);

// Global Error Handler Middleware
app.use(errorHandler);

// Start Server
app.listen(config.port, () => {
  console.log(`Server running in ${config.env} mode on port ${config.port}`);
  console.log(`Swagger docs available at http://localhost:${config.port}/api-docs`);
});
