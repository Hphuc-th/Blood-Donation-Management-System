// src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// Nếu bạn đã cấu hình proxy trong Vite, chỉ cần dùng "/api/login".
// Nếu chưa, đổi thành URL đầy đủ: "http://127.0.0.1:5000/api/login"
const API_LOGIN = "/api/login";

export default function Login() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errMsg, setErrMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrMsg("");

    if (!userName.trim() || !password.trim()) {
      setErrMsg("Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu.");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(API_LOGIN, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userName, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrMsg(data?.message || "Đăng nhập thất bại.");
        return;
      }

      // Lưu token + role để điều hướng
      localStorage.setItem("token", data.token);
      if (data.role) localStorage.setItem("role", data.role);
      if (data.accountID) localStorage.setItem("accountID", data.accountID);

      // Điều hướng thông minh
      navigate("/redirect"); // trang này sẽ tự đẩy tới dashboard theo role
    } catch (err) {
      setErrMsg("❌ Không thể kết nối server.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto my-10 bg-white shadow border rounded-lg">
      <div className="px-6 py-6">
        <h1 className="text-2xl font-semibold mb-1 text-center">🔐 Đăng nhập</h1>
        <p className="text-sm text-gray-500 text-center mb-6">
          Truy cập hệ thống hiến máu
        </p>

        {errMsg && (
          <div className="mb-4 rounded border border-red-300 bg-red-50 px-3 py-2 text-red-700 text-sm">
            {errMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Tên đăng nhập</label>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Nhập tên đăng nhập"
              className="w-full rounded border px-3 py-2 outline-none focus:ring-2 focus:ring-red-400"
              autoComplete="username"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Mật khẩu</label>
            <div className="relative">
              <input
                type={showPwd ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Nhập mật khẩu"
                className="w-full rounded border px-3 py-2 pr-10 outline-none focus:ring-2 focus:ring-red-400"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPwd((s) => !s)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-sm text-gray-500 hover:text-gray-700"
                aria-label={showPwd ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
              >
                {showPwd ? "Ẩn" : "Hiện"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full rounded bg-red-600 py-2 font-medium text-white hover:bg-red-700 transition ${
              loading ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {loading ? "Đang xử lý..." : "Đăng nhập"}
          </button>
        </form>

        <div className="mt-4 text-center text-sm">
          Chưa có tài khoản?{" "}
          <button
            onClick={() => navigate("/register")}
            className="text-red-600 hover:underline"
          >
            Đăng ký
          </button>
        </div>
      </div>
    </div>
  );
}
