import { z } from 'zod';
export const PageSchema = z.coerce
    .number()
    .int('page ต้องเป็นจำนวนเต็ม')
    .min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .default(1);
export const LimitSchema = z.coerce
    .number()
    .int('limit ต้องเป็นจำนวนเต็ม')
    .min(1, 'limit ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .max(50, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .default(10);
export const SearchQuerySchema = z.object({
    q: z
        .string({ error: 'ต้องระบุคำค้น q ใน Query String' })
        .trim()
        .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});
export const DateStringSchema = z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'วันที่ต้องอยู่ในรูปแบบ YYYY-MM-DD')
    .refine((value) => {
    const [y, m, d] = value.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    return (dt.getUTCFullYear() === y &&
        dt.getUTCMonth() === m - 1 &&
        dt.getUTCDate() === d);
}, 'ไม่มีวันที่นี้อยู่จริงในปฏิทิน');
//# sourceMappingURL=common.schema.js.map