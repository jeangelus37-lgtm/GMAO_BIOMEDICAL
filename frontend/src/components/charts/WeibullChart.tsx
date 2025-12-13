import { Scatter } from 'react-chartjs-2';
import { Chart as ChartJS, Tooltip, Legend, LinearScale, PointElement } from 'chart.js';
ChartJS.register(Tooltip, Legend, LinearScale, PointElement);

export default function WeibullChart({ points = [] as Array<{x:number,y:number}> }) {
  const data = {
    datasets: [{
      label: 'Weibull',
      data: points.length ? points : [{ x: 1, y: 0 }, { x: 2, y: 0 }],
      backgroundColor: '#10b981'
    }]
  };
  const options = { scales: { x: { type: 'linear' }, y: { type: 'linear' } } };
  return <Scatter data={data} options={options} />;
}
