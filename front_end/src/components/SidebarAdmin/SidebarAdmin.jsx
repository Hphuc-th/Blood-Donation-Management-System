import React from "react";
import blood from "../../assets/img/medical.png";
import dashboard from "../../assets/img/dashboard.png";
import user from "../../assets/img/user.png";
import event from "../../assets/img/event.png";
import request from "../../assets/img/request.png";
import BloodLogo from "../../assets/img/blood.svg";

export default function SidebarAdmin({ activeTab, setActiveTab }) {
  return (
    <div
      className="font-poppins antialiased rounded-2xl pointer-events-none"
      style={{ position: "fixed", top: 0, left: 0 }}>
      <div
        id="view"
        className="h-full flex flex-row"
        x-data="{ sidenav: true }">
        <button
          //@click="sidenav = true"
          className="p-2 border-2 bg-white rounded-md border-gray-200 shadow-lg text-gray-500 focus:bg-teal-500 focus:outline-none focus:text-white absolute top-0 left-0 sm:hidden">
          <svg
            className="w-5 h-5 fill-current"
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg">
            <path
              fill-rule="evenodd"
              d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
              clip-rule="evenodd"></path>
          </svg>
        </button>
        <div
          id="sidebar"
          className="bg-white h-screen md:block shadow-xl w-30 md:w-65 lg:w-65 overflow-x-hidden transition-transform duration-300 ease-in-out px-8 pointer-events-auto"
          x-show="sidenav"
          // @click.away="sidenav = false"
        >
          <div className="space-y-6 md:space-y-10 mt-10">
            <div class="h-6">
              <i
                className="absolute top-0 right-0 p-4 opacity-50 cursor-pointer fas fa-times dark:text-white text-slate-400 xl:hidden"
                sidenav-close></i>
              <a
                className="block px-8 py-3 m-0 text-sm whitespace-nowrap dark:text-white text-slate-700"
                href="https://demos.creative-tim.com/argon-dashboard-tailwind/pages/dashboard.html"
                target="_blank">
                <img
                  src={BloodLogo}
                  className="inline h-full max-w-full transition-all duration-200 dark:hidden ease-nav-brand max-h-8"
                  alt="main_logo"
                />

                <span className="ml-1 font-semibold transition-all duration-200 ease-nav-brand">
                  Blood Donor
                </span>
              </a>
            </div>

            <hr className="h-px mt-0 bg-transparent bg-gradient-to-r from-transparent via-black/40 to-transparent dark:bg-gradient-to-r dark:from-transparent dark:via-white dark:to-transparent" />
            <div id="profile" className="space-y-3">
              <img
                src="https://images.unsplash.com/photo-1628157588553-5eeea00af15c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=880&q=80"
                alt="Avatar user"
                className="w-10 md:w-16 rounded-full mx-auto"
              />
              <div>
                <h2 className="font-medium text-xs md:text-sm text-center text-teal-500">
                  Eduard Pantazi
                </h2>
                <p className="text-xs text-gray-500 text-center">
                  Administrator
                </p>
              </div>
            </div>
            <div className="flex border-2 border-gray-200 rounded-md focus-within:ring-2 ring-teal-500">
              <input
                type="text"
                className="w-full rounded-tl-md rounded-bl-md px-2 py-3 text-sm text-gray-600 focus:outline-none"
                placeholder="Search"
              />
              <button className="rounded-tr-md rounded-br-md px-2 py-3 hidden md:block">
                <svg
                  className="w-4 h-4 fill-current"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg">
                  <path
                    fill-rule="evenodd"
                    d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                    clip-rule="evenodd"></path>
                </svg>
              </button>
            </div>
            <div id="menu" className="flex flex-col space-y-2">
              <button
                onClick={() => setActiveTab("dashboard")}
                className={`text-sm font-medium py-2 px-2 hover:bg-teal-500 hover:text-white hover:text-base rounded-md transition duration-150 ease-in-out flex items-center ${
                  activeTab === "dashboard"
                    ? "bg-teal-500 text-white"
                    : "text-gray-700"
                }`}>
                <img
                  src={dashboard}
                  alt="dashboard"
                  className="inline-block w-6 h-6 mr-3"
                />
                <span>Dashboard</span>
              </button>
              <button
                onClick={() => setActiveTab("users")}
                className={`text-sm font-medium py-2 px-2 hover:bg-teal-500 hover:text-white hover:scale-105 rounded-md transition duration-150 ease-in-out flex items-center ${
                  activeTab === "users"
                    ? "bg-teal-500 text-white"
                    : "text-gray-700"
                }`}>
                <img
                  src={user}
                  alt="users"
                  className="inline-block w-6 h-6 mr-3"
                />
                <span>Users</span>
              </button>
              <button
                onClick={() => setActiveTab("blood-supply")}
                className={`text-sm font-medium py-2 px-2 hover:bg-teal-500 hover:text-white hover:scale-105 rounded-md transition duration-150 ease-in-out flex items-center ${
                  activeTab === "blood-supply"
                    ? "bg-teal-500 text-white"
                    : "text-gray-700"
                }`}>
                <img
                  src={blood}
                  alt="blood supply"
                  className="inline-block w-6 h-6 mr-3"
                />
                <span>Blood Supply</span>
              </button>
              <button
                onClick={() => setActiveTab("blood-request")}
                className={`text-sm font-medium py-2 px-2 hover:bg-teal-500 hover:text-white hover:scale-105 rounded-md transition duration-150 ease-in-out flex items-center ${
                  activeTab === "blood-request"
                    ? "bg-teal-500 text-white"
                    : "text-gray-700"
                }`}>
                <img
                  src={request}
                  alt="blood request"
                  className="inline-block w-6 h-6 mr-3"
                />
                <span>Blood Request</span>
              </button>
              <button
                onClick={() => setActiveTab("events")}
                className={`text-sm font-medium py-2 px-2 hover:bg-teal-500 hover:text-white hover:scale-105 rounded-md transition duration-150 ease-in-out flex items-center ${
                  activeTab === "events"
                    ? "bg-teal-500 text-white"
                    : "text-gray-700"
                }`}>
                <img
                  src={event}
                  alt="events"
                  className="inline-block w-6 h-6 mr-3"
                />
                <span>Events</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
