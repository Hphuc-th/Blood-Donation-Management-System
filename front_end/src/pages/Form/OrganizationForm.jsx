import React, { useState, useEffect } from "react";

const OrganizationForm = ({ setDetails, accountID }) => {
  const [form, setForm] = useState({
    name: "",
    address: "",
    contactPerson: "",
    phone: "",
  });

  // 🔹 Cập nhật state details cho component cha mỗi khi form thay đổi
  useEffect(() => {
    setDetails(form);
  }, [form, setDetails]);

  // 🔹 Nếu có accountID thì fetch dữ liệu
  useEffect(() => {
    const fetchOrganization = async () => {
      if (!accountID) return;

      try {
        const res = await fetch(
          `http://localhost:5000/admin/getOrganizationByAccountID?accountID=${accountID}`
        );
        const data = await res.json();

        if (res.ok && data.result) {
          setForm({
            name: data.result.name || "",
            address: data.result.address || "",
            contactPerson: data.result.contactPerson || "",
            phone: data.result.phone || "",
          });
        }
      } catch (err) {
        console.error("Error fetching organization:", err);
      }
    };

    fetchOrganization();
  }, [accountID]);

  return (
    <div style={{ background: "white" }}>
      <div className="py-1">
        <span className="px-1 text-sm text-gray-600">Tên tổ chức</span>
        <input
          type="text"
          className="text-md block px-3 py-2 rounded-lg w-full
                bg-white border-2 border-gray-300 placeholder-gray-600 shadow-md
                focus:placeholder-gray-500 focus:bg-white focus:border-gray-600 focus:outline-none"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
      </div>

      <div className="py-1">
        <span className="px-1 text-sm text-gray-600">Địa chỉ</span>
        <input
          type="text"
          className="text-md block px-3 py-2 rounded-lg w-full
                bg-white border-2 border-gray-300 placeholder-gray-600 shadow-md
                focus:placeholder-gray-500 focus:bg-white focus:border-gray-600 focus:outline-none"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          required
        />
      </div>

      <div className="py-1">
        <span className="px-1 text-sm text-gray-600">Người liên hệ</span>
        <input
          type="text"
          className="text-md block px-3 py-2 rounded-lg w-full
                bg-white border-2 border-gray-300 placeholder-gray-600 shadow-md
                focus:placeholder-gray-500 focus:bg-white focus:border-gray-600 focus:outline-none"
          value={form.contactPerson}
          onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
          required
        />
      </div>

      <div className="py-1">
        <span className="px-1 text-sm text-gray-600">Số điện thoại</span>
        <input
          type="text"
          className="text-md block px-3 py-2 rounded-lg w-full
                bg-white border-2 border-gray-300 placeholder-gray-600 shadow-md
                focus:placeholder-gray-500 focus:bg-white focus:border-gray-600 focus:outline-none"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          required
        />
      </div>
    </div>
  );
};

export default OrganizationForm;
