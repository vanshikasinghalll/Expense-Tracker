import React, { useMemo } from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

/**
 * ChartComponent renders a doughnut chart of totals by category.
 * @param {{ totals: Record<string, number> }} props
 */
const ChartComponent = ({ totals }) => {
  const entries = useMemo(() => Object.entries(totals || {}), [totals]);

  const labels = entries.map(([k]) => k);
  const values = entries.map(([, v]) => Number(v || 0));

  const colors = [
    '#4e79a7', '#f28e2b', '#e15759', '#76b7b2', '#59a14f',
    '#edc949', '#af7aa1', '#ff9da7', '#9c755f', '#bab0ab'
  ];

  const data = {
    labels,
    datasets: [
      {
        label: 'Total by Category',
        data: values,
        backgroundColor: labels.map((_, i) => colors[i % colors.length]),
        borderWidth: 1
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' }
    }
  };

  return (
    <div className="card p-3 mb-4">
      <h5 className="mb-3">Spending Breakdown</h5>
      {!entries.length ? (
        <div className="text-center text-muted py-5">No data yet</div>
      ) : (
        <div style={{ maxWidth: 500, height: 320, margin: '0 auto' }}>
          <Doughnut data={data} options={options} />
        </div>
      )}
    </div>
  );
};

export default ChartComponent;


