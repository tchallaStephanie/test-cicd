import { Router } from 'express';
import bookController from '../controllers/book_controller.js';
import { joiSchemaValidatorMiddleware } from '../middlewares/joi_schema_validator_middleware.js';
import { CreateBookSchema } from '../types/schema/create_book_schema.js';

const booksRouter: Router = Router();

booksRouter.get('/', bookController.all.bind(bookController));
booksRouter.post(
	'/',
	joiSchemaValidatorMiddleware(CreateBookSchema),
	bookController.create.bind(bookController),
);

export default booksRouter;
