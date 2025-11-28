import React from "react";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, LineElement, Title, Tooltip, Legend } from "chart.js";

// Registering necessary chart.js components
ChartJS.register(CategoryScale, LinearScale, LineElement, Title, Tooltip, Legend);

const DataUsageGraph = ({ data }) => {
  const dataUsage = data.map((customer) => customer.data_usage);
  const totalCharges = data.map((customer) => customer.total_charges);

  const chartData = {
    labels: data.map((customer) => customer.customer_id),
    datasets: [
      {
        label: "Data Usage",
        data: dataUsage,
        borderColor: "rgba(75, 192, 192, 1)",
        fill: false,
      },
      {
        label: "Total Charges",
        data: totalCharges,
        borderColor: "rgba(255, 99, 132, 1)",
        fill: false,
      },
    ],
  };

  return <Line data={chartData} />;
};

export default DataUsageGraph;
