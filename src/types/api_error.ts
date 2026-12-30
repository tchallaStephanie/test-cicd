import type { ErrorCode } from '../constants/error_code.js';

export type ApiError = {
	code: ErrorCode;
	message: string;
	fields?: Record<string, string>;
};

export class AppError extends Error {
	constructor(
		readonly code: ErrorCode,
		message: string,
		readonly fields?: Record<string, string>,
	) {
		super(message);
	}
}
