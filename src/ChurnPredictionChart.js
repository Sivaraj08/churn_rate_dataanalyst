import React, { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import axios from 'axios';

const ChurnPredictionChart = () => {
  const [churnData, setChurnData] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/churn-predictions')
      .then(response => {
        setChurnData(response.data);
      })
      .catch(error => {
        console.error('Error fetching churn prediction data', error);
      });
  }, []);

  const churnLabels = churnData.map((item) => item.customer_id);
  const churnValues = churnData.map((item) => item.predicted_churn ? 1 : 0); // 1 for churn, 0 for no churn

  const data = {
    labels: churnLabels,
    datasets: [
      {
        label: 'Predicted Churn',
        data: churnValues,
        borderColor: 'rgba(255, 99, 132, 1)',
        fill: false,
      },
    ],
  };

  return (
    <div>
      <h2>Churn Prediction</h2>
      <Line data={data} />
    </div>
  );
};

export default ChurnPredictionChart;
