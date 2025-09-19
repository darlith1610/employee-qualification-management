import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getEmployees, deleteEmployee } from "../services/apiService";

const EmployeeList = () => {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 5;

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    const data = await getEmployees();
    setEmployees(data);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      await deleteEmployee(id);
      loadEmployees();
    }
  };

  const filtered = employees.filter((e) =>
    `${e.firstName} ${e.middleName || ""} ${e.lastName}`
  .toLowerCase()
  .includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / pageSize);
  const displayed = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="max-w-6xl mx-auto mt-8 border-2 border-cyan-500 bg-white p-6 text-[15px] font-sans">
      {/* Search bar */}
      <div className="flex w-full mb-4">
        <input
          type="text"
          placeholder="Search for first name, last name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 h-[42px] border border-gray-300 rounded px-3 italic text-gray-700 text-[15px]"
        />
        <button className="ml-2 w-[90px] h-[42px] bg-cyan-500 text-white font-bold text-[15px] rounded cursor-pointer">
          Go!
        </button>
      </div>

      {/* Employees container */}
      <div className="border border-cyan-100">
        {/* Header */}
        <div className="flex justify-between items-center bg-cyan-500 text-white px-4 h-[50px] text-lg font-bold">
          <span>Employees</span>
          <button
            onClick={() => navigate("/add")}
            className="w-[80px] h-[35px] bg-gray-500 text-white rounded font-bold"
          >
            ADD
          </button>
        </div>

        {/* Table */}
        <table className="w-full border-collapse text-[15px]">
          <thead>
            <tr className="h-[45px] bg-gray-100">
              <th className="w-[5%] text-left px-2">#</th>
              <th className="w-[15%] text-left px-2">First Name</th>
              <th className="w-[15%] text-left px-2">Last Name</th>
              <th className="w-[10%] text-left px-2">Gender</th>
              <th className="w-[20%] text-left px-2">Birth Date</th>
              <th className="w-[25%] text-left px-2">Email Address</th>
              <th className="w-[10%] text-right px-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {displayed.map((emp, idx) => (
              <tr
                key={emp.id}
                className="h-[45px] border-t border-gray-200 hover:bg-gray-50"
              >
                <td className="px-2">{(page - 1) * pageSize + idx + 1}</td>
                <td
                  className="px-2 text-blue-600 cursor-pointer hover:underline"
                  onClick={() => navigate(`/edit/${emp.id}`)}
                >
                  {emp.firstName}
                </td>
                <td className="px-2">{emp.lastName}</td>
                <td className="px-2">{emp.gender}</td>
                <td className="px-2">{emp.birthDate?.substring(0, 10)}</td>
                <td className="px-2">{emp.email}</td>
                <td className="text-right pr-2">
                  <button
                    onClick={() => handleDelete(emp.id)}
                    className="w-[90px] h-[35px] border border-red-500 text-red-500 bg-white rounded font-bold text-[14px] hover:bg-red-50"
                  >
                    ✖ DELETE
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex justify-center gap-2 py-4">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              onClick={() => setPage(n)}
              className={`w-[35px] h-[35px] rounded border text-[15px] ${
                page === n
                  ? "bg-cyan-500 text-white font-bold"
                  : "bg-white text-blue-600 border-gray-300 hover:bg-gray-100"
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EmployeeList;
