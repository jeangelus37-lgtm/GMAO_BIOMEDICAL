import MTBFChart from '../charts/MTBFChart';
import WeibullChart from '../charts/WeibullChart';

export default function ReliabilityOverview() {
  return (
    <div className="card">
      <h3 className="text-lg mb-2">Fiabilité</h3>
      <div className="grid grid-cols-2 gap-4">
        <MTBFChart data={[0,0,0,0]} labels={['S1','S2','S3','S4']} />
        <WeibullChart points={[{x:1,y:0},{x:2,y:0}]} />
      </div>
    </div>
  );
}
