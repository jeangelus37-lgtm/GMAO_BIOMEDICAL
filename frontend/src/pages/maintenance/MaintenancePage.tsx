import MaintenanceTable from '../../components/tables/MaintenanceTable';
import MaintenanceForm from '../../components/forms/MaintenanceForm';

export default function MaintenancePage() {
  return (
    <section className="p-4 space-y-4">
      <div className="card">
        <h3 className="text-lg mb-2">Interventions</h3>
        <MaintenanceTable data={[]} />
      </div>
      <MaintenanceForm onSubmit={(payload)=>console.log('mock maintenance', payload)} />
    </section>
  );
}
