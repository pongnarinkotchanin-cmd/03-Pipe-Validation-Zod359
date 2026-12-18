import { z } from 'zod';

const MenuFields = z.object({
  name: z.string().trim().min(1).max(120),
  shop: z.string().trim().min(1).max(60),
  category: z.enum(['rice', 'noodle', 'drink', 'dessert']),
  price: z.number().int().min(10).max(500),
  spicyLevel: z.number().int().min(0).max(5),
});

export const CreateMenuSchema = MenuFields.refine(
  (menu) =>
    !['drink', 'dessert'].includes(menu.category) || menu.spicyLevel === 0,
  {
    path: ['spicyLevel'],
    message: 'เมนูประเภท drink หรือ dessert ต้องมี spicyLevel เป็น 0',
  },
);

export const UpdateMenuSchema = MenuFields.partial()
  .strict()
  .refine((menu) => Object.keys(menu).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  });

export const QueryMenusSchema = z.object({
  category: MenuFields.shape.category.optional(),
  shop: z.string().trim().min(1).optional(),
  maxPrice: z.preprocess(
    (value) => (value === '' ? Number.NaN : value),
    z.coerce.number().int().min(0).optional(),
  ),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export const SearchMenusSchema = z.object({
  q: z.string().trim().min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export type CreateMenuInput = z.infer<typeof CreateMenuSchema>;
export type UpdateMenuInput = z.infer<typeof UpdateMenuSchema>;
export type QueryMenusInput = z.infer<typeof QueryMenusSchema>;
export type SearchMenusInput = z.infer<typeof SearchMenusSchema>;
