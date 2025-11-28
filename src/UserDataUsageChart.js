import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const UserDataUsageChart = ({ customer }) => {
  const chartData = {
    labels: customer.data_usage.map((usage) => usage.date), // Assuming `data_usage` is an array of objects with date and usage
    datasets: [
      {
        label: 'Data Usage (GB)',
        data: customer.data_usage.map((usage) => usage.value),
        fill: false,
        borderColor: 'rgb(75, 192, 192)',
        tension: 0.1,
      },
    ],
  };

  return <Line data={chartData} />;
};

export default UserDataUsageChart;
