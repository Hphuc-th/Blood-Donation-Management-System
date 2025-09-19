import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function RoleRedirect() {
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role) {
      navigate(`/dashboard/${role}`);
    } else {
      navigate("/login");
    }
  }, [navigate]);

  return <p> Đang chuyển hướng...</p>;
}
