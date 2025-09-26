import React, { useState, useEffect } from "react";
import ReactApexChart from "react-apexcharts";

async function fetchChartData() {
  const res = await fetch("http://localhost:5000/admin/getBloodByMonth");
  const json = await res.json();

  const input = json.data;

  // Gom nhóm máu (A+/A- → A, B+/B- → B)
  function normalizeType(type) {
    if (type.startsWith("A") && !type.startsWith("AB")) return "A";
    if (type.startsWith("B") && !type.startsWith("AB")) return "B";
    if (type.startsWith("O")) return "O";
    if (type.startsWith("AB")) return "AB";
    return type;
  }

  // Danh sách tháng từ API
  const months = input.map((item) => item.month);

  const mainTypes = ["A", "B", "O", "AB"];

  const series = mainTypes.map((type) => ({
    name: `BLOOD ${type}`,
    data: months.map((m) => {
      const monthData = input.find((item) => item.month === m);
      if (!monthData) return 0;
      return monthData.blood_types
        .filter((bt) => normalizeType(bt.blood_type) === type)
        .reduce((sum, bt) => sum + bt.volume, 0);
    }),
  }));

  return { series, months };
}

function getLast6Months() {
  const months = [];
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const label = `${String(d.getMonth() + 1).padStart(
      2,
      "0"
    )}/${d.getFullYear()}`;
    months.push(label);
  }
  return months;
}

const StackedChart = ({ width = "100%" }) => {
  const [series, setSeries] = useState([]);
  const [categories, setCategories] = useState(getLast6Months());

  useEffect(() => {
    fetchChartData().then((data) => {
      setSeries(data.series);
      setCategories(data.months); // 👈 nếu muốn lấy tháng từ API
    });
  }, []);

  const options = {
    chart: {
      type: "bar",
      height: 350,
      stacked: true,
      toolbar: { show: true },
      zoom: { enabled: true },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        borderRadius: 10,
        borderRadiusApplication: "end",
        borderRadiusWhenStacked: "last",
        dataLabels: {
          total: {
            enabled: true,
            style: { fontSize: "13px", fontWeight: 900 },
          },
        },
      },
    },
    xaxis: { categories },
    legend: { position: "right", offsetY: 40 },
    fill: { opacity: 1 },
  };

  return (
    <div>
      <ReactApexChart
        options={options}
        series={series}
        type="bar"
        height={410}
        width={width}
      />
    </div>
  );
};

export default StackedChart;
