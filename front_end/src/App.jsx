import "./App.css";
import Header from "./components/Header/Header.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Appointment from "./pages/appointment/appointment.js";
const router = createBrowserRouter([{ path: "/", element: <Appointment /> }]);
function App() {
  return <RouterProvider router={router} />;
}
export default App;
