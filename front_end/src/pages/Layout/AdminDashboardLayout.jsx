import React, { useState } from "react";
import SidebarAdmin from "../../components/SidebarAdmin/SidebarAdmin";
import DashboardOverview from "../Dashboard/AdminDashboardComponents/DashboardOverview";
import UsersManagement from "../Dashboard/AdminDashboardComponents/AccountManagement";
import BloodSupplyManagement from "../Dashboard/AdminDashboardComponents/BloodSupplyManagement";
import BloodRequestManagement from "../Dashboard/AdminDashboardComponents/BloodRequestManagement";
import EventsManagement from "../Dashboard/AdminDashboardComponents/EventsManagement";

export default function AdminDashboardLayout() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardOverview />;
      case "users":
        return <UsersManagement />;
      case "blood-supply":
        return <BloodSupplyManagement />;
      case "blood-request":
        return <BloodRequestManagement />;
      case "events":
        return <EventsManagement />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="fixed flex min-h-screen h-screen w-screen bg-[linear-gradient(to_bottom,#3b82f6_0%,#3b82f6_50%,white_50%,white_100%)]">
      <SidebarAdmin activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 ml-75 mr-6 py-6  h-screen overflow-y-auto">
        <div className="max-w-7xl mx-auto">{renderContent()}</div>
      </div>
    </div>
  );
}
