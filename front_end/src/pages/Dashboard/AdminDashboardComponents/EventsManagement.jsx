import React, { useState } from "react";
export default function EventsManagement() {
  const [filterStatus, setFilterStatus] = useState("all");
  const [viewMode, setViewMode] = useState("list"); // list or calendar
  
  // Mock data
  const events = [
    {
      id: 1,
      title: "Hiến máu nhân đạo - Quận 1",
      location: "Trung tâm Văn hóa Quận 1, TP.HCM",
      date: "2024-03-20",
      time: "08:00 - 17:00",
      status: "Upcoming",
      organizer: "Hội Chữ thập đỏ TP.HCM",
      targetDonors: 100,
      registeredDonors: 45,
      description: "Sự kiện hiến máu nhân đạo tại Quận 1",
    },
    {
      id: 2,
      title: "Ngày hội hiến máu - Đại học Bách Khoa",
      location: "Sân trường Đại học Bách Khoa TP.HCM",
      date: "2024-03-18",
      time: "09:00 - 16:00",
      status: "Ongoing",
      organizer: "Đoàn thanh niên Đại học Bách Khoa",
      targetDonors: 150,
      registeredDonors: 120,
      description: "Sự kiện hiến máu dành cho sinh viên và cán bộ",
    },
    {
      id: 3,
      title: "Hiến máu tại Bệnh viện Chợ Rẫy",
      location: "Bệnh viện Chợ Rẫy, TP.HCM",
      date: "2024-03-15",
      time: "07:00 - 18:00",
      status: "Completed",
      organizer: "Bệnh viện Chợ Rẫy",
      targetDonors: 80,
      registeredDonors: 95,
      description: "Sự kiện hiến máu thường kỳ tại bệnh viện",
    },
    {
      id: 4,
      title: "Hiến máu cộng đồng - Quận 7",
      location: "Trung tâm Thương mại SC VivoCity",
      date: "2024-03-25",
      time: "10:00 - 19:00",
      status: "Upcoming",
      organizer: "UBND Quận 7",
      targetDonors: 120,
      registeredDonors: 30,
      description: "Sự kiện hiến máu cộng đồng tại Quận 7",
    },
  ];

  const filteredEvents =
    filterStatus === "all"
      ? events
      : events.filter((event) => event.status === filterStatus);

  const getStatusColor = (status) => {
    switch (status) {
      case "Upcoming":
        return "bg-blue-100 text-blue-800";
      case "Ongoing":
        return "bg-green-100 text-green-800";
      case "Completed":
        return "bg-gray-100 text-gray-800";
      case "Cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getProgressPercentage = (registered, target) => {
    return Math.min((registered / target) * 100, 100);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            Events Management
          </h1>
          <div className="flex space-x-3">
            <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition duration-200">
              Create Event
            </button>
            <button
              onClick={() =>
                setViewMode(viewMode === "list" ? "calendar" : "list")
              }
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition duration-200">
              {viewMode === "list" ? "Calendar View" : "List View"}
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option value="all">All Status</option>
              <option value="Upcoming">Upcoming</option>
              <option value="Ongoing">Ongoing</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {viewMode === "list" ? (
          /* List View */
          <div className="space-y-4">
            {filteredEvents.map((event) => (
              <div
                key={event.id}
                className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition duration-200">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {event.title}
                    </h3>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-gray-600">
                      <div className="flex items-center">
                        <svg
                          className="w-4 h-4 mr-1"
                          fill="currentColor"
                          viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {event.location}
                      </div>
                      <div className="flex items-center">
                        <svg
                          className="w-4 h-4 mr-1"
                          fill="currentColor"
                          viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {event.date} - {event.time}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(
                      event.status
                    )}`}>
                    {event.status}
                  </span>
                </div>

                <p className="text-gray-600 mb-4">{event.description}</p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-gray-500">Organizer</p>
                    <p className="font-medium">{event.organizer}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Target Donors</p>
                    <p className="font-medium">{event.targetDonors}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Registered Donors</p>
                    <p className="font-medium">{event.registeredDonors}</p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Registration Progress</span>
                    <span>
                      {event.registeredDonors}/{event.targetDonors}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                      style={{
                        width: `${getProgressPercentage(
                          event.registeredDonors,
                          event.targetDonors
                        )}%`,
                      }}></div>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    View Details
                  </button>
                  <button className="text-green-600 hover:text-green-800 text-sm font-medium">
                    Edit
                  </button>
                  <button className="text-red-600 hover:text-red-800 text-sm font-medium">
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Calendar View */
          <div className="bg-gray-50 rounded-lg p-6">
            <div className="text-center text-gray-500">
              <svg
                className="w-16 h-16 mx-auto mb-4"
                fill="currentColor"
                viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                  clipRule="evenodd"
                />
              </svg>
              <div class="relative z-0 flex flex-col min-w-0 p-3 break-words bg-white border-0 shadow-xl rounded-2xl bg-clip-border">
                <div data-toggle="calendar" id="calendar"></div>
              </div>
              <p className="text-sm">
                This would show events in a calendar format
              </p>
            </div>
          </div>
        )}

        {/* Event Statistics */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <div className="flex items-center">
              <div className="bg-blue-100 rounded-full p-2 mr-3">
                <svg
                  className="w-5 h-5 text-blue-600"
                  fill="currentColor"
                  viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div>
                <p className="text-blue-800 font-medium">Upcoming</p>
                <p className="text-2xl font-bold text-blue-900">2</p>
              </div>
            </div>
          </div>

          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <div className="flex items-center">
              <div className="bg-green-100 rounded-full p-2 mr-3">
                <svg
                  className="w-5 h-5 text-green-600"
                  fill="currentColor"
                  viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div>
                <p className="text-green-800 font-medium">Ongoing</p>
                <p className="text-2xl font-bold text-green-900">1</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="flex items-center">
              <div className="bg-gray-100 rounded-full p-2 mr-3">
                <svg
                  className="w-5 h-5 text-gray-600"
                  fill="currentColor"
                  viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div>
                <p className="text-gray-800 font-medium">Completed</p>
                <p className="text-2xl font-bold text-gray-900">1</p>
              </div>
            </div>
          </div>

          <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
            <div className="flex items-center">
              <div className="bg-purple-100 rounded-full p-2 mr-3">
                <svg
                  className="w-5 h-5 text-purple-600"
                  fill="currentColor"
                  viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-purple-800 font-medium">Total Events</p>
                <p className="text-2xl font-bold text-purple-900">4</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
