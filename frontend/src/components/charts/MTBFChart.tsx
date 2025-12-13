import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';
ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend);

type Props = { data?: number[]; labels?: string[] };

export default function MTBFChart({ data = [], labels = [] }: Props) {
  const safe = data.length === labels.length ? data : [];
  const cfg = {
    labels: labels.length ? labels : ['S1', 'S2', 'S3', 'S4'],
    datasets: [{
      label: 'MTBF (heures)',
      data: safe.length ? safe : [0, 0, 0, 0],
      borderColor: '#22d3ee',
      backgroundColor: 'rgba(34,211,238,0.2)',
      tension: 0.3
    }]
  };
  return <Line data={cfg} />;
}
