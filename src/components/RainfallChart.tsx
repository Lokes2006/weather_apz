import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Legend,
  Tooltip,
} from 'chart.js';
import { Chart } from 'react-chartjs-2';
import type { RainfallPoint } from '../types/weather';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Legend, Tooltip);

export default function RainfallChart({ data }: { data: RainfallPoint[] }) {
  const chartData = {
    labels: data.map((p) => p.label),
    datasets: [
      {
        type: 'bar' as const,
        label: 'Historical (mm)',
        data: data.map((p) => p.historical),
        backgroundColor: 'rgba(34, 211, 238, 0.55)',
        borderColor: 'rgba(34, 211, 238, 0.9)',
        borderWidth: 1,
        borderRadius: 3,
      },
      {
        type: 'line' as const,
        label: 'Predicted (mm)',
        data: data.map((p) => p.predicted),
        borderColor: 'rgba(99, 102, 241, 0.9)',
        borderDash: [4, 4],
        tension: 0.4,
        pointRadius: 3,
        pointBackgroundColor: 'rgba(99, 102, 241, 0.9)',
        fill: false,
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        spanGaps: false,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        labels: { color: 'rgba(148,163,184,0.9)', font: { size: 11 }, boxWidth: 12 },
      },
      tooltip: {
        callbacks: {
          label: (ctx: { dataset: { label?: string }; parsed: { y: number | null } }) => {
            const v = ctx.parsed.y;
            return v !== null ? `${ctx.dataset.label ?? ''}: ${v} mm` : `${ctx.dataset.label ?? ''}: —`;
          },
        },
      },
    },
    scales: {
      x: {
        ticks: { color: 'rgba(148,163,184,0.7)', maxRotation: 45, font: { size: 9 } },
        grid: { color: 'rgba(148,163,184,0.08)' },
      },
      y: {
        title: { display: true, text: 'mm', color: 'rgba(148,163,184,0.8)', font: { size: 10 } },
        ticks: { color: 'rgba(148,163,184,0.7)', font: { size: 9 } },
        grid: { color: 'rgba(148,163,184,0.08)' },
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="glass-card">
      <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Rainfall Overview</h2>
      <div style={{ height: '220px' }}>
        <Chart type="bar" data={chartData} options={options} />
      </div>
    </div>
  );
}
