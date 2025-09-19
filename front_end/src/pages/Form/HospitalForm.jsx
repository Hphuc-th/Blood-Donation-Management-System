import React, { useState, useEffect } from "react";

const OrganizationForm = ({ setDetails }) => {
  const [form, setForm] = useState({
    name: "",
    address: "",
    contactPerson: "",
    phone: "",
  });

  useEffect(() => setDetails(form), [form]);

  return (
    <div>
      <div class="py-1">
        <span class="px-1 text-sm text-gray-600">Tên tổ chức</span>
        <input
          placeholder=""
          type="text"
          class="text-md block px-3 py-2 rounded-lg w-full
                bg-white border-2 border-gray-300 placeholder-gray-600 shadow-md focus:placeholder-gray-500 focus:bg-white focus:border-gray-600 focus:outline-none"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
      </div>
      <div class="py-1">
        <span class="px-1 text-sm text-gray-600">Địa chỉ</span>
        <input
          placeholder=""
          type="text"
          class="text-md block px-3 py-2 rounded-lg w-full
                bg-white border-2 border-gray-300 placeholder-gray-600 shadow-md focus:placeholder-gray-500 focus:bg-white focus:border-gray-600 focus:outline-none"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          required
        />
      </div>
      <div class="py-1">
        <span class="px-1 text-sm text-gray-600">Người liên hệ </span>
        <input
          placeholder=""
          type="text"
          class="text-md block px-3 py-2 rounded-lg w-full
                bg-white border-2 border-gray-300 placeholder-gray-600 shadow-md focus:placeholder-gray-500 focus:bg-white focus:border-gray-600 focus:outline-none"
          value={form.contactPerson}
          onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
          required
        />
      </div>
      <div class="py-1">
        <span class="px-1 text-sm text-gray-600">Số điện thoại </span>
        <input
          placeholder=""
          type="text"
          class="text-md block px-3 py-2 rounded-lg w-full
                bg-white border-2 border-gray-300 placeholder-gray-600 shadow-md focus:placeholder-gray-500 focus:bg-white focus:border-gray-600 focus:outline-none"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          required
        />
      </div>
    </div>
  );
};

export default OrganizationForm;
