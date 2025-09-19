import React, { useState, useEffect } from "react";

const DonorForm = ({ setDetails }) => {
  const [form, setForm] = useState({
    name: "",
    dateOfBirth: "",
    bloodType: "O",
    rhFactor: "+",
    phone: "",
  });

  useEffect(() => setDetails(form), [form]);

  return (
    <div>
      <div class="py-1">
        <span class="px-1 text-sm text-gray-600">Họ tên</span>
        <input
          placeholder=""
          type="text"
          class="text-md block px-3 py-2 rounded-lg w-full
                bg-white border-2 border-gray-300 placeholder-gray-600 shadow-md focus:placeholder-gray-500 focus:bg-white focus:border-gray-600 focus:outline-none"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      </div>
      <div class="py-1">
        <span class="px-1 text-sm text-gray-600">Ngày sinh</span>
        <input
          placeholder=""
          type="date"
          class="text-md block px-3 py-2 rounded-lg w-full
                bg-white border-2 border-gray-300 placeholder-gray-600 shadow-md focus:placeholder-gray-500 focus:bg-white focus:border-gray-600 focus:outline-none"
          value={form.dateOfBirth}
          onChange={(e) => setForm({ ...form, dateOfBirth: e.target.value })}
        />
      </div>
      <div class="py-1">
        <span class="px-1 text-sm text-gray-600">Số điện thoại</span>
        <input
          placeholder=""
          type="phone"
          class="text-md block px-3 py-2 rounded-lg w-full
                bg-white border-2 border-gray-300 placeholder-gray-600 shadow-md focus:placeholder-gray-500 focus:bg-white focus:border-gray-600 focus:outline-none"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
      </div>
      <label className="px-1 text-sm text-gray-600">Nhóm máu</label>
      <select
        className="text-md block px-3 py-2 rounded-lg w-full
                bg-white border-2 border-gray-300 placeholder-gray-600 shadow-md focus:placeholder-gray-500 focus:bg-white focus:border-gray-600 focus:outline-none"
        value={form.bloodType}
        onChange={(e) => setForm({ ...form, bloodType: e.target.value })}>
        <option>O</option>
        <option>A</option>
        <option>B</option>
        <option>AB</option>
      </select>
      <label className="px-1 text-sm text-gray-600">Yếu tố Rh</label>
      <select
        className="text-md block px-3 py-2 rounded-lg w-full
                bg-white border-2 border-gray-300 placeholder-gray-600 shadow-md focus:placeholder-gray-500 focus:bg-white focus:border-gray-600 focus:outline-none"
        value={form.rhFactor}
        onChange={(e) => setForm({ ...form, rhFactor: e.target.value })}>
        <option>+</option>
        <option>-</option>
      </select>
    </div>
  );
};

export default DonorForm;
