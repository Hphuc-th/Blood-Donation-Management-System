import React, { useState, useEffect } from "react";

const DonorForm = ({ setDetails, accountID }) => {
  // React state khớp DB hiện tại
  const [form, setForm] = useState({
    name: "",
    cccd: "", // thay passport -> cccd
    dateOfBirth: "", // yyyy-MM-dd cho <input type="date">
    address: "",
    height: "", // giữ string trong state cho controlled input
    weight: "",
    bloodType: "O",
    rhFactor: "+",
    lastDonationDate: "", // nếu cần hiển thị
    eligibility: "", // nếu cần
    accountID: "", // nếu cần
  });

  // 🔹 Khi form thay đổi thì báo ngược lên cha
  useEffect(() => {
    setDetails(form);
  }, [form, setDetails]);
  const toDateInput = (v) => {
    if (!v) return "";
    // server đã trả "YYYY-MM-DD", vẫn giữ fallback ISO
    if (/^\d{4}-\d{2}-\d{2}$/.test(String(v))) return String(v);
    const d = new Date(v);
    return isNaN(d) ? "" : d.toISOString().slice(0, 10);
  };

  // 🔹 Khi nhận được accountID thì gọi API để load dữ liệu
  useEffect(() => {
    const fetchDonor = async () => {
      if (!accountID) return;

      try {
        const res = await fetch(
          `http://localhost:5000/admin/getDonorByAccountID?accountID=${accountID}`
        );
        const data = await res.json();

        if (res.ok && data.result) {
          setForm({
            name: data.result.name || "",
            dateOfBirth: data.result.dateOfBirth
              ? data.result.dateOfBirth.slice(0, 10) // format yyyy-MM-dd cho input date
              : "",
            height: data.height ?? "", // DB: varchar(10)
            weight:
              data.weight != null && data.weight !== ""
                ? String(data.weight)
                : "",
            bloodType: data.result.bloodType || "O",
            rhFactor: data.result.rhFactor || "+",
            phone: data.result.phone || "",
            address: data.address ?? "",
            lastDonationDate: toDateInput(data.lastDonationDate),
            eligibility: data.eligibility ?? "",
          });
        }
      } catch (err) {
        console.error("Error fetching donor:", err);
      }
    };

    fetchDonor();
  }, [accountID]);

  return (
    <div className="bg-white rounded-2xl p-6 md:p-3  ">
      {/* Input class dùng chung */}
      {(() => {
        const inputClass =
          "block w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 " +
          "shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 " +
          "focus:border-indigo-500 transition";
        const labelClass = "block mb-1.5 text-sm font-medium text-gray-700";

        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Cột trái */}
            <div className="space-y-4">
              <div>
                <label className={labelClass}>Full name</label>
                <input
                  type="text"
                  className={inputClass}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div>
                <label className={labelClass}>Date of birth</label>
                <input
                  type="date"
                  className={inputClass}
                  value={form.dateOfBirth}
                  onChange={(e) =>
                    setForm({ ...form, dateOfBirth: e.target.value })
                  }
                />
              </div>

              <div>
                <label className={labelClass}>Passport</label>
                <input
                  type="tel"
                  className={inputClass}
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>

              <div>
                <label className={labelClass}>Address</label>
                <input
                  type="text"
                  className={inputClass}
                  value={form.address}
                  onChange={(e) =>
                    setForm({ ...form, address: e.target.value })
                  }
                />
              </div>
            </div>

            {/* Cột phải */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1.5 text-sm font-medium text-gray-700">
                    Height
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      className="block w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 pr-10 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                      value={form.height}
                      onChange={(e) =>
                        setForm({ ...form, height: e.target.value })
                      }
                      placeholder="170"
                    />
                    <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-gray-500">
                      cm
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block mb-1.5 text-sm font-medium text-gray-700">
                    Weight
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.01"
                      className="block w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 pr-10 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                      value={form.weight}
                      onChange={(e) =>
                        setForm({ ...form, weight: e.target.value })
                      }
                      placeholder="60"
                    />
                    <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-gray-500">
                      kg
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <label className={labelClass}>Last donation date</label>
                <input
                  type="date"
                  className={inputClass}
                  value={form.lastDonationDate}
                  onChange={(e) =>
                    setForm({ ...form, lastDonationDate: e.target.value })
                  }
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Eligibility</label>
                  <select
                    className={inputClass}
                    value={form.eligibility}
                    onChange={(e) =>
                      setForm({ ...form, eligibility: e.target.value })
                    }>
                    <option>pending</option>
                    <option>eligible</option>
                    <option>ineligible</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Blood Type</label>
                  <select
                    className={inputClass}
                    value={form.bloodType}
                    onChange={(e) =>
                      setForm({ ...form, bloodType: e.target.value })
                    }>
                    <option>O</option>
                    <option>A</option>
                    <option>B</option>
                    <option>AB</option>
                  </select>
                </div>
              </div>
              <div>
                <label className={labelClass}>Rh Factor</label>
                <select
                  className={inputClass}
                  value={form.rhFactor}
                  onChange={(e) =>
                    setForm({ ...form, rhFactor: e.target.value })
                  }>
                  <option>+</option>
                  <option>-</option>
                </select>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};

export default DonorForm;
