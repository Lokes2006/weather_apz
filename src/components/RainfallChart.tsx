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

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Legend,
  Tooltip
);

interface RainfallChartProps {
  data: RainfallPoint[];
}

export default function RainfallChart({ data }: RainfallChartProps) {
  const chartData = {
    labels: data.map((p) => p.label),
    datasets: [
      {
        type: 'bar' as const,
        label: 'Historical (mm)',
        data: data.map((p) => p.historical),
        backgroundColor: 'rgba(34, 211, 238, 0.6)',
        borderColor: 'rgba(34, 211, 238, 0.9)',
        borderWidth: 1,
      },
      {
        type: 'line' as const,
        label: 'Predicted (mm)',
        data: data.map((p) => p.predicted),
        borderColor: 'rgba(99, 102, 241, 0.9)',
        borderDash: [5, 5],
        tension: 0.4,
        pointRadius: 4,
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
        labels: {
          color: 'rgba(148, 163, 184, 0.9)',
          font: { size: 12 },
        },
      },
      tooltip: {
        callbacks: {
          label: (context: { dataset: { label?: string }; parsed: { y: number | null } }) => {
            const label = context.dataset.label ?? '';
            const value = context.parsed.y;
            return value !== null ? `${label}: ${value} mm` : `${label}: —`;
          },
        },
      },
    },
    scales: {
      x: {
        ticks: { color: 'rgba(148, 163, 184, 0.8)', maxRotation: 45, font: { size: 11 } },
        grid: { color: 'rgba(148, 163, 184, 0.1)' },
      },
      y: {
        title: {
          display: true,
          text: 'Rainfall (mm)',
          color: 'rgba(148, 163, 184, 0.9)',
          font: { size: 12 },
        },
        ticks: { color: 'rgba(148, 163, 184, 0.8)', font: { size: 11 } },
        grid: { color: 'rgba(148, 163, 184, 0.1)' },
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="glass-card">
      <h2 className="text-lg font-semibold text-slate-200 mb-4">Rainfall Overview</h2>
      <div style={{ height: '280px' }}>
        <Chart type="bar" data={chartData} options={options} />
      </div>
    </div>
  );
}
