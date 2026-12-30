import type { ApiError } from './api_error.js';

export type PageMeta = { page: number; pageSize: number; total: number };

export type ApiSuccess<T> = { success: true; data: T; meta?: PageMeta };
export type ApiFailure = { success: false; error: ApiError };
export type ApiResponse<T> = ApiSuccess<T> | ApiFailure;

export const ApiResponse = {
	success<T>(data: T, meta?: PageMeta): ApiSuccess<T> {
		return { success: true, data, ...(meta && { meta }) };
	},
	error(error: ApiError): ApiFailure {
		return { success: false, error };
	},
};
