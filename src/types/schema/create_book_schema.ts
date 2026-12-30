import Joi from 'joi';
import type Book from '../../models/book.js';

export const CreateBookSchema = Joi.object<Book>({
	id: Joi.number().integer().positive().required(),
	title: Joi.string().trim().min(1).required(),
	author: Joi.string().trim().min(1).required(),
	cover: Joi.string().required(),
	editionYear: Joi.number()
		.integer()
		.min(1000)
		.max(new Date().getFullYear())
		.required(),
	filePath: Joi.string().trim().min(1).required(),
});
