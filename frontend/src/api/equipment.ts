import { apiGet, apiPost } from './client';
import { EquipmentPayload } from '../validators/equipmentSchema';

export type Equipment = {
  id: string; name: string; category: string; serialNumber: string;
  criticality: 'A'|'B'|'C'|'D'|'E'; status: 'active'|'down'|'maintenance';
};

export async function listEquipment(): Promise<Equipment[]> {
  return apiGet<Equipment[]>('/equipment');
}

export async function createEquipment(payload: EquipmentPayload): Promise<Equipment> {
  const mock: Equipment = {
    id: crypto.randomUUID(),
    status: 'active',
    ...payload
  } as Equipment;
  return apiPost<Equipment>('/equipment', mock);
}
