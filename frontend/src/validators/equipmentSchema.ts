import { z } from 'zod';

export const equipmentSchema = z.object({
  name: z.string().min(2),
  category: z.string().min(2),
  serialNumber: z.string().min(1),
  criticality: z.enum(['A','B','C','D','E']),
  installDate: z.string().optional()
});

export type EquipmentPayload = z.infer<typeof equipmentSchema>;
