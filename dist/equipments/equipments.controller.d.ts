import { EquipmentsService } from './equipments.service.js';
import { type CreateEquipmentDto, type QueryEquipmentsDto, type SearchEquipmentsDto, type UpdateEquipmentDto } from './schemas/equipment.schema.js';
export declare class EquipmentsController {
    private readonly equipmentsService;
    constructor(equipmentsService: EquipmentsService);
    findAll(query: QueryEquipmentsDto): import("../common/pagination.js").PaginatedResult<import("./equipments.data.js").Equipment>;
    search(query: SearchEquipmentsDto): {
        data: import("./equipments.data.js").Equipment[];
    };
    findOne(id: number): import("./equipments.data.js").Equipment;
    create(dto: CreateEquipmentDto): import("./equipments.data.js").Equipment;
    update(id: number, dto: UpdateEquipmentDto): import("./equipments.data.js").Equipment;
    remove(id: number): void;
}
