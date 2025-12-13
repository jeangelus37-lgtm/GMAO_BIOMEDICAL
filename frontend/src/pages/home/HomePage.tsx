import DashboardCards from '../../components/dashboards/DashboardCards';
import ReliabilityOverview from '../../components/dashboards/ReliabilityOverview';
import FailureCurveChart from '../../components/charts/FailureCurveChart';

export default function HomePage() {
  return (
    <section className="p-4 space-y-4">
      <DashboardCards />
      <div className="grid grid-cols-2 gap-4">
        <ReliabilityOverview />
        <div className="card">
          <FailureCurveChart />
        </div>
      </div>
    </section>
  );
}
