import { MenusService } from './menus.service.js';
import { type CreateMenuDto, type QueryMenusDto, type SearchMenusDto, type UpdateMenuDto } from './schemas/menu.schema.js';
export declare class MenusController {
    private readonly menusService;
    constructor(menusService: MenusService);
    findAll(query: QueryMenusDto): import("../common/pagination.js").PaginatedResult<import("./menus.data.js").Menu>;
    search(query: SearchMenusDto): {
        data: import("./menus.data.js").Menu[];
    };
    findOne(id: number): import("./menus.data.js").Menu;
    create(dto: CreateMenuDto): import("./menus.data.js").Menu;
    update(id: number, dto: UpdateMenuDto): import("./menus.data.js").Menu;
    remove(id: number): void;
}
