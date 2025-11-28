import React, { useState, useEffect } from "react";

export default function BloodSupplyManagement() {
  const [selectedBloodType, setSelectedBloodType] = useState("all");
  const [bloodTypes, setBloodTypes] = useState([]);
  // Mock data
  // const bloodTypes = [
  //   { type: "A+", available: 45, used: 12, total: 57 },
  //   { type: "A-", available: 23, used: 8, total: 31 },
  //   { type: "B+", available: 38, used: 15, total: 53 },
  //   { type: "B-", available: 19, used: 6, total: 25 },
  //   { type: "AB+", available: 12, used: 4, total: 16 },
  //   { type: "AB-", available: 8, used: 2, total: 10 },
  //   { type: "O+", available: 67, used: 25, total: 92 },
  //   { type: "O-", available: 34, used: 12, total: 46 },
  // ];
  useEffect(() => {
    const fetchBloodReport = async () => {
      try {
        const res = await fetch("http://localhost:5000/admin/getBloodReport", {
          headers: { Accept: "application/json" },
        });

        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const data = await res.json();

        console.log("Blood report:", data);

        // Các nhóm máu chuẩn
        const allTypes = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

        // Gom dữ liệu API
        const reportMap = data.bloodInf.reduce((accumulator, item) => {
          const type = item["blood type"];
          const unit = parseInt(item.unit, 10);
          const total = parseInt(item.total, 10);

          if (!accumulator[type]) {
            accumulator[type] = { type, available: 0, used: 0, total: 0 };
          }

          if (item.status === "available") {
            accumulator[type].available += unit;
          } else if (item.status === "used") {
            accumulator[type].used += unit;
          }

          // Luôn cập nhật total (cùng giá trị trong API)
          accumulator[type].total = total;

          return accumulator;
        }, {});

        // Bổ sung những nhóm không có trong API
        const bloodReport = allTypes.map(
          (type) => reportMap[type] || { type, available: 0, used: 0, total: 0 }
        );

        setBloodTypes(bloodReport);
      } catch (err) {
        console.error("Fetch failed:", err);
      }
    };

    fetchBloodReport();
  }, []);

  const recentTransactions = [
    {
      id: 1,
      type: "In",
      bloodType: "A+",
      quantity: 10,
      date: "2024-03-15",
      source: "Donation Event",
    },
    {
      id: 2,
      type: "Out",
      bloodType: "B+",
      quantity: 5,
      date: "2024-03-14",
      destination: "Hospital ABC",
    },
    {
      id: 3,
      type: "In",
      bloodType: "O+",
      quantity: 15,
      date: "2024-03-13",
      source: "Regular Donor",
    },
    {
      id: 4,
      type: "Out",
      bloodType: "A-",
      quantity: 3,
      date: "2024-03-12",
      destination: "Emergency",
    },
  ];

  const filteredBloodTypes =
    selectedBloodType === "all"
      ? bloodTypes
      : bloodTypes.filter((blood) => blood.type === selectedBloodType);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            Blood Supply Management
          </h1>

          <div className="flex space-x-3">
            <button
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition duration-200"
              style={{
                backgroundColor: "#22c55e",
              }}>
              Add Blood Stock
            </button>
            <button
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition duration-200"
              style={{ backgroundColor: "#3b82f6" }}>
              Generate Report
            </button>
          </div>
        </div>
        {/* Low Stock Alert */}
        <div className="mt-6 bg-red-50 border border-red-200 rounded-lg p-4 mb-5">
          <div className="flex items-center">
            <svg
              className="w-5 h-5 text-red-400 mr-2"
              fill="currentColor"
              viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            <h4 className="text-red-600 font-medium">Low Stock Alert</h4>
          </div>
          <p className="text-red-700 text-sm mt-1">
            Blood types AB- and B- are running low. Consider organizing donation
            events.
          </p>
        </div>

        {/* Blood Type Filter */}
        <div className="mb-6">
          <select
            value={selectedBloodType}
            onChange={(e) => setSelectedBloodType(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
            <option value="all">All Blood Types</option>
            {bloodTypes.map((blood) => (
              <option key={blood.type} value={blood.type}>
                {blood.type}
              </option>
            ))}
          </select>
        </div>

        {/* Blood Stock Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {filteredBloodTypes.map((blood) => (
            <div key={blood.type} className="bg-gray-50 rounded-lg p-4 border">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-semibold text-gray-900">
                  {blood.type}
                </h3>
                <span className="text-sm text-gray-500">
                  Total: {blood.total}
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-green-600">Available:</span>
                  <span className="font-medium">{blood.available}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-red-600">Used:</span>
                  <span className="font-medium">{blood.used}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full"
                    style={{
                      width:
                        blood.total > 0
                          ? `${(blood.available / blood.total) * 100}%`
                          : "0%",
                    }}></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Transactions */}
        <div className="bg-gray-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Recent Transactions</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white border border-gray-200 rounded-lg">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Blood Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Quantity
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Source/Destination
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentTransactions.map((transaction) => (
                  <tr key={transaction.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          transaction.type === "In"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}>
                        {transaction.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {transaction.bloodType}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {transaction.quantity} units
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {transaction.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {transaction.source || transaction.destination}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
