import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { listEquipment, createEquipment } from '../../api/equipment';
import EquipmentTable from '../../components/tables/EquipmentTable';
import EquipmentForm from '../../components/forms/EquipmentForm';

export default function EquipmentPage() {
  const qc = useQueryClient();
  const { data = [] } = useQuery({ queryKey: ['equipment'], queryFn: listEquipment });
  const { mutateAsync, isPending } = useMutation({
    mutationFn: createEquipment,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['equipment'] })
  });

  return (
    <section className="p-4 space-y-4">
      <div className="card">
        <h3 className="text-lg mb-2">Équipements</h3>
        <EquipmentTable data={data} />
      </div>
      <EquipmentForm onSubmit={mutateAsync} />
      {isPending && <div className="opacity-70">Enregistrement…</div>}
    </section>
  );
}
