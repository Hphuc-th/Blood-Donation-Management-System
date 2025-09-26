import React, { useState, useEffect } from "react";
import ReactApexChart from "react-apexcharts";

const SplineChart = ({ width = "100%" }) => {
  const [chartData, setChartData] = useState({
    series: [{ name: "Events", data: [] }],
    options: {
      chart: { height: 350, type: "area" },
      dataLabels: { enabled: false },
      stroke: { curve: "smooth" },
      xaxis: {
        categories: [], // tháng sẽ load từ API
      },
      yaxis: {
        min: 0, 
      },
      tooltip: {
        x: { format: "MM/yyyy" },
      },
    },
  });

  // Gọi API khi component mount
  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(
          "http://localhost:5000/admin/getNumberOfEventByMonth"
        );
        const json = await res.json();

        // Giả sử dữ liệu nằm trong json.data
        const input = json.data;

        // Xử lý dữ liệu cho chart
        const categories = input.map((item) => item.month);
        const data = input.map((item) => item.total_events);

        setChartData((prev) => ({
          ...prev,
          series: [{ name: "Events", data }],
          options: {
            ...prev.options,
            xaxis: { ...prev.options.xaxis, categories },
          },
        }));
      } catch (error) {
        console.error("Error loading chart data:", error);
      }
    }

    fetchData();
  }, []);

  return (
    <div>
      <ReactApexChart
        options={chartData.options}
        series={chartData.series}
        type="area"
        height={410}
        width={width}
      />
    </div>
  );
};

export default SplineChart;
