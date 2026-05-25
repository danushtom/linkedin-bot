import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { config } from './config';
import routes from './routes';
import { errorHandler } from './utils/errorHandler';
import { logger } from './utils/logger';

const app: Application = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging
app.use((req: Request, res: Response, next: NextFunction) => {
    logger.info(`${req.method} ${req.path}`);
    next();
});

// API Routes
app.use('/api', routes);

// Root route
app.get('/', (req: Request, res: Response) => {
    res.json({
        message: 'LinkedIn Bot API',
        version: '1.0.0',
        endpoints: {
            health: '/api/health',
            bots: '/api/bots',
            drafts: '/api/drafts',
            schedules: '/api/schedules',
        },
    });
});

// 404 handler
app.use((req: Request, res: Response) => {
    res.status(404).json({
        status: 'error',
        message: 'Route not found',
    });
});

// Global error handler
app.use(errorHandler);

export default app;
