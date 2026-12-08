import { BookingsService } from './bookings.service.js';
import { type CreateBookingDto, type QueryBookingsDto, type SearchBookingsDto, type UpdateBookingDto } from './schemas/booking.schema.js';
export declare class BookingsController {
    private readonly bookingsService;
    constructor(bookingsService: BookingsService);
    findAll(query: QueryBookingsDto): import("../common/pagination.js").PaginatedResult<import("./bookings.data.js").Booking>;
    search(query: SearchBookingsDto): {
        data: import("./bookings.data.js").Booking[];
    };
    findOne(id: number): import("./bookings.data.js").Booking;
    create(dto: CreateBookingDto): import("./bookings.data.js").Booking;
    update(id: number, dto: UpdateBookingDto): import("./bookings.data.js").Booking;
    remove(id: number): void;
}
