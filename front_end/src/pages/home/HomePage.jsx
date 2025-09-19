import IntroDuce from "./images/home_introduce.png";
import "./home.css";
import SidebarAdmin from "../../components/SidebarAdmin/SidebarAdmin";
export default function Home() {
  return (
    <div>
      <div className="relative w-full-screen h-[83vh] mt-1">
        <SidebarAdmin />
        <img
          src={IntroDuce}
          alt="Logo"
          className="object-cover w-full h-full"
        />
      </div>
    </div>
  );
}
