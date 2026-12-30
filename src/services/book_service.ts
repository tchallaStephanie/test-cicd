import type Book from '../models/book.js';
import BookRepository from '../repositories/book_repository.js';

export default class BookService {
	// private bookRepository: BookRepository | undefined;
	private bookRepository: BookRepository;

	constructor() {
		this.bookRepository = new BookRepository();
	}

	async getAll(): Promise<Book[]> {
		return await this.bookRepository.findAll();
	}
}
