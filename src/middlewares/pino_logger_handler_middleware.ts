import type pino from 'pino';
import { pinoHttp } from 'pino-http';
import { HTTP_STATUS } from '../constants/http_status.js';

export const pinoLoggerHandlerMiddleware = (logger: pino.Logger) => {
	return pinoHttp({
		logger,
		customLogLevel: (_req, res, err) => {
			if (err || res.statusCode >= HTTP_STATUS.HTTP_500_INTERNAL_SERVER_ERROR)
				return 'error';
			if (res.statusCode >= HTTP_STATUS.HTTP_400_BAD_REQUEST) return 'warn';
			return 'info';
		},
	});
};
