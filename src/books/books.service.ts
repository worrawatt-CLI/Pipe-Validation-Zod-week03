import { Injectable, NotFoundException } from '@nestjs/common';
import { paginate } from '../common/pagination.js';
import { Book, books } from './books.data.js';

@Injectable()
export class BooksService {
  private items: Book[] = books.map((b) => ({ ...b }));
  private nextId = 11;

  findAll(category: string | undefined, page: number, limit: number) {
    const filtered = category
      ? this.items.filter((b) => b.category === category)
      : this.items;
    return paginate(filtered, page, limit);
  }

  search(keyword: string): Book[] {
    const k = keyword.toLowerCase();
    return this.items.filter((b) => {
      const text = `${b.title} ${b.author}`.toLowerCase();
      return text.includes(k);
    });
  }

  findOne(id: number): Book {
    const book = this.items.find((b) => b.id === id);
    if (!book) {
      throw new NotFoundException(`ไม่พบหนังสือรหัส ${id}`);
    }
    return book;
  }

  create(input: Omit<Book, 'id'>): Book {
    const book: Book = { id: this.nextId++, ...input };
    this.items.push(book);
    return book;
  }

  update(id: number, changes: Partial<Omit<Book, 'id'>>): Book {
    const book = this.findOne(id);
    Object.assign(book, changes);
    return book;
  }

  remove(id: number): void {
    const book = this.findOne(id);
    this.items.splice(this.items.indexOf(book), 1);
  }
}
