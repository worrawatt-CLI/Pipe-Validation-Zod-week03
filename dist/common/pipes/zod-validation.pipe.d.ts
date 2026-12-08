import { PipeTransform } from '@nestjs/common';
import { ZodType } from 'zod';
export declare function parseWithZodSchema<T>(schema: ZodType<T>, value: unknown): T;
export declare class ZodValidationPipe implements PipeTransform {
    private readonly schema;
    constructor(schema: ZodType);
    transform(value: unknown): unknown;
}
