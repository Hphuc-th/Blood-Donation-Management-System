// src/router/router.js
import { createBrowserRouter } from "react-router-dom";

// Layouts
import PublicLayout from "./pages/Layout/PublicLayout";
import AuthLayout from "./pages/Layout/AuthLayout";
//import DashboardLayout from "./pages/Layout/DashboardLayout";

// Pages - Public
import HomePage from "./pages/home/HomePage";
import EventListPage from "./pages/eventListPage";
import NewsPage from "./pages/NewsPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";

// Pages - Auth
import LoginPage from "./pages/Auth/Login";
import RegisterPage from "./pages/Auth/Register";

// Pages - Dashboard
import DonorDashboard from "./pages/Dashboard/DonorDashboard";
import HospitalDashboard from "./pages/Dashboard/HospitalDashboard";
import OrganizationDashboard from "./pages/Dashboard/OrganizationDashboard";

// Misc
import RoleRedirect from "./pages/RoleRedirect";
import LoginTemplate from "./pages/LoginTemplate";
//import AdminDashboard from "./pages/Dashboard/AdminDashboard";
import AdminDashboardLayout from "./pages/Layout/AdminDashboardLayout";
const router = createBrowserRouter([
  {
    path: "/",
    element: <PublicLayout />,
    children: [
      { index: true, element: <AdminDashboardLayout /> },
      { path: "events", element: <EventListPage /> },
      { path: "news", element: <NewsPage /> },
      { path: "about", element: <AboutPage /> },
      { path: "contact", element: <ContactPage /> },
      { path: "redirect", element: <RoleRedirect /> },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: "/login", element: <LoginTemplate /> },
      { path: "/register", element: <RegisterPage /> },
      //      {
      //   path: "/register",
      //   element: <RegisterPage />,
      //   children: [
      //     { path: "step1", element: <Step1 /> },
      //     { path: "step2", element: <Step2 /> },
      //     { path: "confirm", element: <Step3 /> },
      //   ],
      // },
    ],
  },
  // {
  //   path: "/dashboard",
  //   element: <DashboardLayout />,
  //   children: [
  //     { path: "donor", element: <DonorDashboard /> },
  //     { path: "hospital", element: <HospitalDashboard /> },
  //     { path: "organization", element: <OrganizationDashboard /> },
  //   ],
  // },
]);

export default router;
