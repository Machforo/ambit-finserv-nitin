import React, { useEffect, useRef } from "react";
import Chart from "chart.js/auto";
export default function PieChart({ interest = 50, payable = 50 }) {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);
  const data = {
    datasets: [
      {
        label: "My First Dataset",
        data: [interest, payable],
        backgroundColor: ["#9E9E9E", "black"],
        hoverOffset: 4,
      },
    ],
  };
  useEffect(() => {
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }
    const myChartRef = chartRef.current.getContext("2d");
    chartInstance.current = new Chart(myChartRef, {
      type: "pie",
      data: data,
    });
    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  });
  return <canvas ref={chartRef} className="h-[180px] w-[180px] " />;
}
