// src/components/EditEmployee.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import apiService from "../services/apiService";
import QualificationDialog from "./QualificationDialog";

const EditEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    gender: "Male",
    birthDate: "",
    note: "",
    employeeQualifications: [],
  });

  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false); // dialog state
  const isEdit = !!id;

  // Fetch employee data in edit mode
  useEffect(() => {
    if (isEdit) {
      apiService.get(`/Employees/${id}`).then((res) => {
        setEmployee(res.data);
        setLoading(false);
      });
    } else {
      setLoading(false);
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!employee.firstName || !employee.lastName || !employee.birthDate) {
      alert("First Name, Last Name and Birth Date are required.");
      return;
    }

    if (isEdit) {
      await apiService.put(`/Employees/${id}`, employee);
      alert("Employee updated successfully");
    } else {
      await apiService.post("/Employees", employee);
      alert("Employee created successfully");
    }

    navigate("/");
  };

  // Save qualification from dialog
  const handleSaveQualification = (newQual) => {
    setEmployee((prev) => ({
      ...prev,
      employeeQualifications: [
        ...prev.employeeQualifications,
        {
          id: newQual.id,
          qualification: {
            name: newQual.name,
            institution: newQual.institution,
            city: newQual.city,
          },
          validFrom: newQual.validFrom,
          validTo: newQual.validTo,
          isValid: true,
        },
      ],
    }));
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto mt-8 text-[15px] font-sans">
      {/* Title */}
      <div className="bg-cyan-500 px-4 py-2">
        <h4 className="text-white font-bold text-lg">
          {isEdit
            ? `${employee.firstName} ${employee.middleName} ${employee.lastName}`
            : "NEW EMPLOYEE"}
        </h4>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="border border-cyan-200 p-6 space-y-4 bg-white"
      >
        <div>
          <label className="block font-medium">First Name *</label>
          <input
            type="text"
            name="firstName"
            value={employee.firstName}
            onChange={handleChange}
            required
            className="w-full h-[40px] border border-gray-300 rounded px-2"
          />
        </div>

        <div>
          <label className="block font-medium">Middle Name</label>
          <input
            type="text"
            name="middleName"
            value={employee.middleName}
            onChange={handleChange}
            className="w-full h-[40px] border border-gray-300 rounded px-2"
          />
        </div>

        <div>
          <label className="block font-medium">Last Name *</label>
          <input
            type="text"
            name="lastName"
            value={employee.lastName}
            onChange={handleChange}
            required
            className="w-full h-[40px] border border-gray-300 rounded px-2"
          />
        </div>

        <div>
          <label className="block font-medium">Gender</label>
          <select
            name="gender"
            value={employee.gender}
            onChange={handleChange}
            className="w-full h-[40px] border border-gray-300 rounded px-2"
          >
            <option>Male</option>
            <option>Female</option>
          </select>
        </div>

        <div>
          <label className="block font-medium">Birth Date *</label>
          <input
            type="date"
            name="birthDate"
            value={employee.birthDate?.substring(0, 10)}
            onChange={handleChange}
            required
            className="w-full h-[40px] border border-gray-300 rounded px-2"
          />
        </div>

        <div>
          <label className="block font-medium">Note</label>
          <textarea
            name="note"
            value={employee.note}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-2 py-1"
            rows="4"
          />
        </div>

        <div className="flex justify-end gap-4">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="w-[90px] h-[40px] border border-gray-400 rounded font-bold text-gray-600 bg-white hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="w-[90px] h-[40px] bg-cyan-500 text-white rounded font-bold hover:bg-cyan-600"
          >
            Accept
          </button>
        </div>
      </form>

      {/* Qualifications */}
      {isEdit && (
        <div className="mt-6 border border-cyan-200">
          <div className="flex justify-between items-center bg-cyan-500 px-4 py-2">
            <h4 className="text-white font-bold text-lg">Qualifications</h4>
            <button
              onClick={() => setIsDialogOpen(true)}
              className="w-[80px] h-[35px] bg-gray-500 text-white rounded font-bold hover:bg-gray-600"
            >
              ADD
            </button>
          </div>
          <table className="w-full border-collapse text-[15px]">
            <thead>
              <tr className="h-[45px] bg-gray-100">
                <th className="px-2 text-left">#</th>
                <th className="px-2 text-left">Name</th>
                <th className="px-2 text-left">Institution</th>
                <th className="px-2 text-left">City</th>
                <th className="px-2 text-left">Valid From</th>
                <th className="px-2 text-left">Valid To</th>
                <th className="px-2 text-left">Is Valid?</th>
              </tr>
            </thead>
            <tbody>
              {employee.employeeQualifications?.map((q, i) => {
                const today = new Date().toISOString().split("T")[0];
                const expired = q.validTo && q.validTo < today;
                return (
                  <tr
                    key={q.id}
                    className="h-[45px] border-t border-gray-200 hover:bg-gray-50"
                  >
                    <td className="px-2">{i + 1}</td>
                    <td className="px-2">{q.qualification?.name}</td>
                    <td className="px-2">{q.qualification?.institution}</td>
                    <td className="px-2">{q.qualification?.city}</td>
                    <td className="px-2">{q.validFrom?.substring(0, 10)}</td>
                    <td className="px-2">{q.validTo?.substring(0, 10)}</td>
                    <td className="px-2">{expired ? "❌" : q.isValid ? "✔️" : "❌"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Qualification Dialog */}
      <QualificationDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onSave={handleSaveQualification}
      />
    </div>
  );
};

export default EditEmployee;
