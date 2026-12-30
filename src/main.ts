import 'dotenv/config';
import express from 'express';
import { apiErrorHandlerMiddleware } from './middlewares/api_error_handler_middleware.js';
import { pinoLoggerHandlerMiddleware } from './middlewares/pino_logger_handler_middleware.js';
import booksRouter from './routes/book_router.js';
// import { AppError } from './types/api_error.js';
import { logger } from './utils/logger.js';

const server = express();

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';

server.use(express.json());

server.use(pinoLoggerHandlerMiddleware(logger));

// server.get('/', (_req, _res) => {
// 	// throw new AppError("INTERNAL_ERROR", "Un erreur de test");
// 	// res.send(ApiResponse.success({}));
// });

server.use('/books', booksRouter);

server.use(apiErrorHandlerMiddleware);

server.listen(PORT, HOST, () => {
	logger.info(`Serveur démarré sur http://${HOST}:${PORT}`);
	//logger.error('');
	//logger.warn('');
});
