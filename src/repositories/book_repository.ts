import type Book from '../models/book.js';

export default class BookRepository {
	async findAll(): Promise<Book[]> {
		return [];
	}

	findById() {}
	create() {}
	update() {}
	delete() {}
}
