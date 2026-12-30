import type { RequestHandler } from 'express';
import type Joi from 'joi';
import { AppError } from '../types/api_error.js';

export const joiSchemaValidatorMiddleware =
	(schema: Joi.ObjectSchema): RequestHandler =>
	(req, _res, next) => {
		const { error, value } = schema
			.required()
			.validate(req.body, { abortEarly: false });

		if (error) {
			const fields = Object.fromEntries(
				error.details.map((d) => [d.path.join('.'), d.message]),
			);
			return next(
				new AppError('VALIDATION_ERROR', 'Données invalides', fields),
			);
		}

		req.body = value;
		next();
	};
