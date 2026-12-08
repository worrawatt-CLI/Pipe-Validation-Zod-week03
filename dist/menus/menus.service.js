var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable, NotFoundException } from '@nestjs/common';
import { paginate } from '../common/pagination.js';
import { parseWithZodSchema } from '../common/pipes/zod-validation.pipe.js';
import { menus } from './menus.data.js';
import { CreateMenuSchema } from './schemas/menu.schema.js';
let MenusService = class MenusService {
    items = menus.map((m) => ({ ...m }));
    nextId = 11;
    findAll(shop, category, maxPrice, page, limit) {
        const filtered = this.items.filter((item) => {
            if (shop !== undefined && item.shop !== shop)
                return false;
            if (category !== undefined && item.category !== category)
                return false;
            if (maxPrice !== undefined && item.price > maxPrice)
                return false;
            return true;
        });
        return paginate(filtered, page, limit);
    }
    search(keyword) {
        const k = keyword.toLowerCase();
        return this.items.filter((m) => `${m.name} ${m.shop}`.toLowerCase().includes(k));
    }
    findOne(id) {
        const item = this.items.find((m) => m.id === id);
        if (!item) {
            throw new NotFoundException(`ไม่พบเมนูรหัส ${id}`);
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
        const merged = parseWithZodSchema(CreateMenuSchema, {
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
MenusService = __decorate([
    Injectable()
], MenusService);
export { MenusService };
//# sourceMappingURL=menus.service.js.map