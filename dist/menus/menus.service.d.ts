import { Menu, MenuCategory } from './menus.data.js';
export declare class MenusService {
    private items;
    private nextId;
    findAll(shop: string | undefined, category: MenuCategory | undefined, maxPrice: number | undefined, page: number, limit: number): import("../common/pagination.js").PaginatedResult<Menu>;
    search(keyword: string): Menu[];
    findOne(id: number): Menu;
    create(input: Omit<Menu, 'id'>): Menu;
    update(id: number, changes: Partial<Omit<Menu, 'id'>>): Menu;
    remove(id: number): void;
}
