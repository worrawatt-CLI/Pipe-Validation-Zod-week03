import { z } from 'zod';
export declare const PageSchema: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
export declare const LimitSchema: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
export declare const SearchQuerySchema: z.ZodObject<{
    q: z.ZodString;
}, z.core.$strip>;
export type SearchQueryDto = z.infer<typeof SearchQuerySchema>;
export declare const DateStringSchema: z.ZodString;
