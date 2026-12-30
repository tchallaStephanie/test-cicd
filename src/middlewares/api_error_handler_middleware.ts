import type { ErrorRequestHandler } from 'express';
import { ERROR_STATUS } from '../constants/error_code.js';
import { AppError } from '../types/api_error.js';
import { ApiResponse } from '../types/api_response.js';
import { logger } from '../utils/logger.js';

export const apiErrorHandlerMiddleware: ErrorRequestHandler = (
	err,
	_req,
	res,
	next,
) => {
	if (res.headersSent) return next(err);

	if (err instanceof AppError) {
		const { code, message, fields } = err;
		res
			.status(ERROR_STATUS[code])
			.json(ApiResponse.error({ code, message, ...(fields && { fields }) }));
		return;
	}

	logger.error(err);

	res
		.status(500)
		.json(
			ApiResponse.error({ code: 'INTERNAL_ERROR', message: 'Erreur interne' }),
		);
};
