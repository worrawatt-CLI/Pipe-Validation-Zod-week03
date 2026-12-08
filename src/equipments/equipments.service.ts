import { Injectable, NotFoundException } from '@nestjs/common';
import { paginate } from '../common/pagination.js';
import { parseWithZodSchema } from '../common/pipes/zod-validation.pipe.js';
import {
  Equipment,
  EquipmentStatus,
  EquipmentType,
  equipments,
} from './equipments.data.js';
import { CreateEquipmentSchema } from './schemas/equipment.schema.js';

@Injectable()
export class EquipmentsService {
  private items: Equipment[] = equipments.map((e) => ({ ...e }));
  private nextId = 11;

  findAll(
    type: EquipmentType | undefined,
    status: EquipmentStatus | undefined,
    page: number,
    limit: number,
  ) {
    const filtered = this.items.filter((item) => {
      if (type && item.type !== type) return false;
      if (status && item.status !== status) return false;
      return true;
    });
    return paginate(filtered, page, limit);
  }

  search(keyword: string): Equipment[] {
    const k = keyword.toLowerCase();
    return this.items.filter((e) => e.name.toLowerCase().includes(k));
  }

  findOne(id: number): Equipment {
    const item = this.items.find((e) => e.id === id);
    if (!item) {
      throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }
    return item;
  }

  create(input: Omit<Equipment, 'id'>): Equipment {
    const item: Equipment = { id: this.nextId++, ...input };
    this.items.push(item);
    return item;
  }

  update(id: number, changes: Partial<Omit<Equipment, 'id'>>): Equipment {
    const item = this.findOne(id);
    const merged = parseWithZodSchema(CreateEquipmentSchema, {
      ...item,
      ...changes,
    });
    Object.assign(item, merged);
    return item;
  }

  remove(id: number): void {
    const item = this.findOne(id);
    this.items.splice(this.items.indexOf(item), 1);
  }
}
