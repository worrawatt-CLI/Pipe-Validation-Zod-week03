var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable, NotFoundException } from '@nestjs/common';
import { paginate } from '../common/pagination.js';
import { parseWithZodSchema } from '../common/pipes/zod-validation.pipe.js';
import { bookings } from './bookings.data.js';
import { CreateBookingSchema } from './schemas/booking.schema.js';
let BookingsService = class BookingsService {
    items = bookings.map((b) => ({ ...b }));
    nextId = 11;
    findAll(room, date, page, limit) {
        const filtered = this.items.filter((item) => {
            if (room !== undefined && item.room !== room)
                return false;
            if (date !== undefined && item.date !== date)
                return false;
            return true;
        });
        return paginate(filtered, page, limit);
    }
    search(keyword) {
        const k = keyword.toLowerCase();
        return this.items.filter((b) => b.bookedBy.toLowerCase().includes(k));
    }
    findOne(id) {
        const item = this.items.find((b) => b.id === id);
        if (!item) {
            throw new NotFoundException(`ไม่พบการจองรหัส ${id}`);
        }
        return item;
    }
    create(input) {
        const item = { id: this.nextId++, ...input };
        this.items.push(item);
        return item;
    }
    update(id, changes) {
        const item = this.findOne(id);
        const merged = parseWithZodSchema(CreateBookingSchema, {
            ...item,
            ...changes,
        });
        Object.assign(item, merged);
        return item;
    }
    remove(id) {
        const item = this.findOne(id);
        this.items.splice(this.items.indexOf(item), 1);
    }
};
BookingsService = __decorate([
    Injectable()
], BookingsService);
export { BookingsService };
//# sourceMappingURL=bookings.service.js.map