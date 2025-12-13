import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { equipmentSchema, EquipmentPayload } from '../../validators/equipmentSchema';

export default function EquipmentForm({ onSubmit }: { onSubmit: (data: EquipmentPayload)=>void }) {
  const { register, handleSubmit, formState: { errors } } = useForm<EquipmentPayload>({
    resolver: zodResolver(equipmentSchema),
    defaultValues: { criticality: 'C' }
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card grid grid-cols-2 gap-3">
      <div>
        <label>Nom</label>
        <input className="w-full px-2 py-1 bg-transparent border" {...register('name')} />
        {errors.name && <span className="text-red-400 text-sm">{errors.name.message}</span>}
      </div>
      <div>
        <label>Catégorie</label>
        <input className="w-full px-2 py-1 bg-transparent border" {...register('category')} />
      </div>
      <div>
        <label>N° série</label>
        <input className="w-full px-2 py-1 bg-transparent border" {...register('serialNumber')} />
      </div>
      <div>
        <label>Criticité</label>
        <select className="w-full px-2 py-1 bg-transparent border" {...register('criticality')}>
          {['A','B','C','D','E'].map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="col-span-2 flex justify-end gap-2">
        <button type="submit" className="px-3 py-1 border rounded">Enregistrer</button>
      </div>
    </form>
  );
}
