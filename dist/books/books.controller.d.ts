import { BooksService } from './books.service.js';
import { type CreateBookDto, type QueryBooksDto, type SearchBooksDto, type UpdateBookDto } from './schemas/book.schema.js';
export declare class BooksController {
    private readonly booksService;
    constructor(booksService: BooksService);
    findAll(query: QueryBooksDto): import("../common/pagination.js").PaginatedResult<import("./books.data.js").Book>;
    search(query: SearchBooksDto): {
        data: import("./books.data.js").Book[];
    };
    findOne(id: number): import("./books.data.js").Book;
    create(dto: CreateBookDto): import("./books.data.js").Book;
    update(id: number, dto: UpdateBookDto): import("./books.data.js").Book;
    remove(id: number): void;
}
