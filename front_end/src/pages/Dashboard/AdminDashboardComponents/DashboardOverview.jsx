import React from "react";
import ApexCharts from "apexcharts";
import StackedChart from "../../../components/stackedChart";
import SplineChart from "../../../components/splineChart";
import { useState, useEffect } from "react";
export default function DashboardOverview() {
  const [donor, setDonor] = useState(0);
  const [bloodUnit, setBloodUnit] = useState(0);
  const [requests, setRequests] = useState(0);
  const [event, setEvent] = useState(0);
  const fetchDashboardData = async () => {
    try {
      const baseUrl = "http://localhost:5000/admin";

      const [donorRes, bloodUnitRes, countRequestsRes, countEventsRes] =
        await Promise.all([
          fetch(`${baseUrl}/countDonors`).then((res) => res.json()),
          fetch(`${baseUrl}/countBloodUnits`).then((res) => res.json()),
          fetch(`${baseUrl}/countRequestsPending`).then((res) => res.json()),
          fetch(`${baseUrl}/countEventByStatus?status=active`).then((res) =>
            res.json()
          ),
        ]);

      // tuỳ backend trả về key gì thì map cho đúng
      setDonor(donorRes.count || 0);
      setBloodUnit(bloodUnitRes.count || 0);
      setRequests(countRequestsRes.count || 0);
      setEvent(countEventsRes.count || 0);
    } catch (error) {
      console.error("Lỗi khi load dữ liệu dashboard:", error);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-6">
          Dashboard Overview
        </h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-r from-blue-500 to-blue-700 rounded-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100">Total Donors</p>
                <p className="text-3xl font-bold">{donor}</p>
              </div>
              <div className="bg-blue-400 rounded-full p-3">
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-500 to-green-700 rounded-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100">Blood Units Available</p>
                <p className="text-3xl font-bold">{bloodUnit}</p>
              </div>
              <div className="bg-green-400 rounded-full p-3">
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-yellow-500 to-yellow-700 rounded-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-100">Pending Requests</p>
                <p className="text-3xl font-bold">{requests}</p>
              </div>
              <div className="bg-yellow-400 rounded-full p-3">
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-red-500 to-red-700 rounded-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-100">Active Events</p>
                <p className="text-3xl font-bold">{event}</p>
              </div>
              <div className="bg-red-400 rounded-full p-3">
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4">
              Monthly Blood Donation Volume by Blood Type
            </h3>
            <div className="h-85 bg-white rounded border flex items-center justify-center">
              <StackedChart width="640" />
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4">
              Events Held per Month 
            </h3>
            <div className="h-85 bg-white rounded border flex items-center justify-center">
              <SplineChart width="640" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
