import React from "react";
import { Line } from "react-chartjs-2";
import { Chart, LineElement, PointElement, CategoryScale, LinearScale } from "chart.js";

Chart.register(LineElement, PointElement, CategoryScale, LinearScale);

export default function TrendChart() {
  const labels = ["0", "10", "20", "30"];
  const values = [58, 55, 57, 56];

  return (
    <Line
      data={{
        labels,
        datasets: [
          {
            label: "Price Trend (10-min)",
            data: values,
            borderColor: "#58a6ff",
            tension: 0.3
          }
        ]
      }}
    />
  );
}
