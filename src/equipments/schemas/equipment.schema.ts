import { z } from 'zod';

const EquipmentFields = z.object({
  name: z.string().trim().min(1).max(120),
  category: z.enum(['camera', 'laptop', 'sensor', 'projector']),
  status: z.enum(['available', 'borrowed', 'repair']),
  pricePerDay: z.number().int().min(0).max(5000),
  year: z.number().int().min(2550).max(2569),
});

export const CreateEquipmentSchema = EquipmentFields.refine(
  (equipment) =>
    equipment.status !== 'repair' || equipment.pricePerDay === 0,
  {
    path: ['pricePerDay'],
    message: 'อุปกรณ์สถานะ repair ต้องมี pricePerDay เป็น 0',
  },
);

export const UpdateEquipmentSchema = EquipmentFields.partial()
  .strict()
  .refine((equipment) => Object.keys(equipment).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  });

export const QueryEquipmentsSchema = z.object({
  category: EquipmentFields.shape.category.optional(),
  status: EquipmentFields.shape.status.optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export const SearchEquipmentsSchema = z.object({
  q: z.string().trim().min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export type CreateEquipmentInput = z.infer<typeof CreateEquipmentSchema>;
export type UpdateEquipmentInput = z.infer<typeof UpdateEquipmentSchema>;
export type QueryEquipmentsInput = z.infer<typeof QueryEquipmentsSchema>;
export type SearchEquipmentsInput = z.infer<typeof SearchEquipmentsSchema>;
