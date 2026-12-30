import type { Request, Response } from 'express';
import BookService from '../services/book_service.js';

class BookController {
	private bookService: BookService;

	constructor() {
		this.bookService = new BookService();
	}

	async all(_req: Request, res: Response) {
		const books = await this.bookService.getAll();
		res.send(books);
	}

	async create(req: Request, res: Response) {
		console.log(req.body);
		res.send('Created');
	}
}

const bookController = new BookController();
export default bookController;
