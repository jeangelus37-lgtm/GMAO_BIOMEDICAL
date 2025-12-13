import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend } from 'chart.js';
ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend);

export default function FailureCurveChart() {
  // Bathtub curve placeholder
  const labels = Array.from({length: 12}, (_,i)=>`T${i+1}`);
  const early = labels.map((_,i)=> Math.max(0, 10 - i));
  const random = labels.map(()=> 3);
  const wearout = labels.map((_,i)=> i);
  const data = {
    labels,
    datasets: [
      { label: 'Infant mortality', data: early, borderColor: '#ef4444' },
      { label: 'Random failures', data: random, borderColor: '#22d3ee' },
      { label: 'Wear-out', data: wearout, borderColor: '#f59e0b' }
    ]
  };
  return <Line data={data} />;
}
