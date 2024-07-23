import React, { useEffect, useRef } from "react";
import Chart from "chart.js/auto";
import { numberToIndianFormat } from "@/src/utils/commaFormate";

export default function PieChart({ interest = 50, payable = 50 }) {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);
  const data = {
    datasets: [
      {
        label: "",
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
      options: {
        plugins: {
          tooltip: {
            callbacks: {
              label: (tooltipItem) => {
                const dataset = tooltipItem.dataset;
                const currentValue = dataset.data[tooltipItem.dataIndex];
                return `${dataset.label}: ${numberToIndianFormat(
                  currentValue
                )}`;
              },
            },
          },
        },
      },
    });
    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [data]);

  return <canvas ref={chartRef} className="h-[180px] w-[180px]" />;
}
