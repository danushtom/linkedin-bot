import app from './app';
import { config } from './config';
import { connectDatabase } from './config/database';
import { logger } from './utils/logger';

// Import workers to initialize them
import './workers/queue.worker';

async function startServer() {
    try {
        // Connect to database
        await connectDatabase();

        // Start Express server
        const server = app.listen(config.port, () => {
            logger.info(`🚀 Server running on port ${config.port}`);
            logger.info(`📝 Environment: ${config.env}`);
            logger.info(`🔗 API: http://localhost:${config.port}/api`);
        });

        // Graceful shutdown
        const gracefulShutdown = async () => {
            logger.info('Shutting down gracefully...');
            server.close(() => {
                logger.info('Server closed');
                process.exit(0);
            });
        };

        process.on('SIGINT', gracefulShutdown);
        process.on('SIGTERM', gracefulShutdown);
    } catch (error) {
        logger.error('Failed to start server:', error);
        process.exit(1);
    }
}

startServer();
