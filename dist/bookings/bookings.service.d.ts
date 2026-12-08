import { Booking, BookingRoom } from './bookings.data.js';
export declare class BookingsService {
    private items;
    private nextId;
    findAll(room: BookingRoom | undefined, date: string | undefined, page: number, limit: number): import("../common/pagination.js").PaginatedResult<Booking>;
    search(keyword: string): Booking[];
    findOne(id: number): Booking;
    create(input: Omit<Booking, 'id'>): Booking;
    update(id: number, changes: Partial<Omit<Booking, 'id'>>): Booking;
    remove(id: number): void;
}
