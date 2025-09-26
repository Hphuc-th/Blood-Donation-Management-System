import React, { useState, useEffect } from "react";
import DonorForm from "../../Form/DonorForm";
import HospitalForm from "../../Form/HospitalForm";
import OrganizationForm from "../../Form/OrganizationForm";
export default function UsersManagement() {
  const [details, setDetails] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRole, setFilterRole] = useState("all");
  const [accounts, setAccounts] = useState([]);
  const [deletingId, setDeletingId] = useState(null);
  const [roleEditting, setRoleEditting] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isEditting, setIsEditting] = useState(false);
  const [userName, setUserName] = useState();
  const limit = 5;
  const [totalPage, setTotalPage] = useState();
  const [accountID, setAccountID] = useState();
  async function handleEdit(id, role) {
    setIsEditting(true);
    setRoleEditting(role.toLowerCase());
    setAccountID(id);
    setUserName();
  }
  async function handleSave() {
    console.log(details);
    console.log("sucess edit ");
    console.log(accountID);
    try {
      await fetch("http://localhost:5000/admin/SaveUserAfterEdit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ accountID, details }),
      });
    } catch (e) {
      console.error("Save failed:", e);
      alert("Save thất bại.");
    }
  }
  async function handleDelete(id) {
    if (
      !window.confirm(
        "Bạn chắc chắn muốn vô hiệu hoá (Inactive) tài khoản này?"
      )
    )
      return;

    setDeletingId(id);

    //  Optimistic update: đổi status sang "Inactive" để hàng biến mất nếu bạn chỉ hiển thị Active
    setAccounts((prev) =>
      prev.map((a) => (a.accountID === id ? { ...a, status: "Inactive" } : a))
    );

    try {
      const res = await fetch(
        `http://localhost:5000/admin/deleteAccounts/${encodeURIComponent(id)}`,
        {
          method: "PATCH",
          headers: { Accept: "application/json" },
        }
      );
      if (!res.ok) {
        // Revert nếu lỗi
        setAccounts((prev) =>
          prev.map((a) => (a.accountID === id ? { ...a, status: "Active" } : a))
        );
        const text = await res.text().catch(() => "");
        throw new Error(`HTTP ${res.status} ${text}`);
      }
      // (tuỳ chọn) refetch lại danh sách cho chắc: await refetchAccounts()
    } catch (e) {
      console.error("InactiveAccount failed:", e);
      alert("Vô hiệu hoá thất bại. Vui lòng thử lại.");
    } finally {
      setDeletingId(null);
    }
  }

  const lower = (v) => (v ?? "").toString().toLowerCase();
  const term = lower(searchTerm);

  const filteredUsers = accounts.filter((acc) => {
    const name = lower(acc.userName);
    const email = lower(acc.email);
    const isActive = acc.status === "active";
    const matchesSearch = !term || name.includes(term) || email.includes(term); // term rỗng -> không lọc
    const matchesRole = filterRole === "all" || acc.role === filterRole;
    return matchesSearch && matchesRole && isActive;
  });

  //load account data from backend the first time
  useEffect(() => {
    getAccounts();
  }, []);

  const getAccounts = async (page = 1) => {
    try {
      const res = await fetch(
        `http://localhost:5000/admin/getAccountPagination?page=${page}&limit=${limit}`,
        { headers: { Accept: "application/json" } }
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const body = await res.json();
      setTotalPage(body.totalPages);
      setAccounts(body.data);
    } catch (err) {
      console.error("Error fetching accounts:", err);
    }
  };

  // gọi API khi page thay đổi
  useEffect(() => {
    getAccounts(currentPage);
  }, [currentPage]);

  return (
    <div className="relative space-y-6">
      <div className="bg-white rounded-lg shadow p-6 z-0">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            Account Management
          </h1>
          <button
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition duration-200"
            style={{
              backgroundColor: "#22c55e",
            }}>
            Add New Account
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option value="all">All Roles</option>
              <option value="donor">Donor</option>
              <option value="hospital">Hospital</option>
              <option value="organization">Organization</option>
            </select>
          </div>
        </div>

        {/* Users Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200 rounded-lg">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Role
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredUsers.map((accounts) => (
                <tr key={accounts.accountID} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {accounts.userName}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        accounts.role === "Donor"
                          ? "bg-green-100 text-green-800"
                          : accounts.role === "Hospital"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-purple-100 text-purple-800"
                      }`}>
                      {accounts.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        accounts.status === "Active"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}>
                      {accounts.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {accounts.email}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      className="text-blue-600 hover:text-blue-900 mr-3"
                      onClick={() =>
                        handleEdit(accounts.accountID, accounts.role)
                      }>
                      Edit
                    </button>
                    <button
                      className="text-red-600 hover:text-red-900"
                      onClick={() => handleDelete(accounts.accountID)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-6">
          <div className="text-sm text-gray-700">
            Showing {filteredUsers.length} of {accounts.length} users
          </div>
          <div className="flex space-x-2">
            <button
              className="px-3 py-1 border border-gray-300 rounded-md text-sm hover:bg-gray-50"
              onClick={() => {
                if (currentPage > 1) setCurrentPage(currentPage - 1);
              }}>
              Previous
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded-md text-sm hover:bg-gray-50">
              {currentPage}
            </button>
            <button
              className="px-3 py-1 border border-gray-300 rounded-md text-sm hover:bg-gray-50"
              onClick={() => {
                if (currentPage < totalPage) setCurrentPage(currentPage + 1);
              }}>
              Next
            </button>
          </div>
        </div>
      </div>
      {isEditting === true && (
        <div
          className="fixed inset-0 bg-opacity-50 flex items-center justify-center z-40"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
          onClick={() => setIsEditting(false)} // bấm ra ngoài thì tắt
        >
          {/* Ngăn không cho click trong modal bị nổi bọt ra overlay */}
          <div id="formEdit" className="flex flex-row gap-0.5">
            <div
              className="relative space-y-6 z-50 px-15 py-10 rounded-lg shadow-lg "
              style={{ background: "white", width: "1200px" }}
              onClick={(e) => e.stopPropagation()}>
              <h1>Detail Infomation</h1>
              {roleEditting === "donor" && (
                <DonorForm
                  details={details}
                  setDetails={setDetails}
                  accountID={accountID}
                />
              )}

              {roleEditting === "hospital" && (
                <HospitalForm
                  details={details}
                  setDetails={setDetails}
                  accountID={accountID}
                />
              )}

              {roleEditting === "organization" && (
                <OrganizationForm
                  details={details}
                  setDetails={setDetails}
                  accountID={accountID}
                />
              )}

              <div className="flex justify-end">
                <button
                  className="btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl mt-5"
                  style={{ backgroundColor: "#356efc", color: "white" }}
                  type="submit">
                  <span
                    className="mr-[0.5px]"
                    onClick={() => handleSave(accountID)}>
                    Save
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
