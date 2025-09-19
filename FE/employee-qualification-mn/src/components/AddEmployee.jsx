import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { createEmployee } from '../services/apiService';

export default function AddEmployee() {
  const navigate = useNavigate();
  const [employee, setEmployee] = useState({
    FirstName: '',
    MiddleName: '',
    LastName: '',
    Gender: '',
    BirthDate: null,
    Email: '',
    Note: ''
  });
  const [errors, setErrors] = useState({});

  // Xử lý input thay đổi
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  // Xử lý chọn ngày
  const handleDateChange = (date) => {
    setEmployee((prev) => ({ ...prev, BirthDate: date }));
    if (errors.BirthDate) {
      setErrors((prev) => ({ ...prev, BirthDate: '' }));
    }
  };

  // Validate dữ liệu
  const validate = () => {
    const newErrors = {};
    if (!employee.FirstName.trim()) newErrors.FirstName = 'First Name is required';
    if (!employee.LastName.trim()) newErrors.LastName = 'Last Name is required';
    if (!employee.BirthDate) newErrors.BirthDate = 'Birth Date is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Gửi dữ liệu lên backend
  const handleSubmit = async () => {
    if (!validate()) return;
    try {
      const formatted = {
        ...employee,
        BirthDate: employee.BirthDate ? employee.BirthDate.toISOString().split('T')[0] : null
      };
      await createEmployee(formatted);
      alert('Employee created successfully');
      navigate('/');
    } catch (error) {
      alert('Error creating employee: ' + error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6">
      <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
        <h2 className="text-lg font-bold mb-4 bg-cyan-500 text-white p-3 rounded">NEW EMPLOYEE</h2>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
            <input
              name="FirstName"
              value={employee.FirstName}
              onChange={handleChange}
              className={`border ${errors.FirstName ? 'border-red-500' : 'border-gray-300'} p-2 w-full rounded`}
            />
            {errors.FirstName && <p className="text-red-500 text-xs">{errors.FirstName}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Middle Name</label>
            <input
              name="MiddleName"
              value={employee.MiddleName}
              onChange={handleChange}
              className="border border-gray-300 p-2 w-full rounded"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
            <input
              name="LastName"
              value={employee.LastName}
              onChange={handleChange}
              className={`border ${errors.LastName ? 'border-red-500' : 'border-gray-300'} p-2 w-full rounded`}
            />
            {errors.LastName && <p className="text-red-500 text-xs">{errors.LastName}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
            <select
              name="Gender"
              value={employee.Gender}
              onChange={handleChange}
              className="border border-gray-300 p-2 w-full rounded"
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Birth Date</label>
            <DatePicker
              selected={employee.BirthDate}
              onChange={handleDateChange}
              dateFormat="dd/MM/yyyy"
              placeholderText="dd/MM/yyyy"
              className={`border ${errors.BirthDate ? 'border-red-500' : 'border-gray-300'} p-2 w-full rounded`}
            />
            {errors.BirthDate && <p className="text-red-500 text-xs">{errors.BirthDate}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              name="Email"
              value={employee.Email}
              onChange={handleChange}
              className="border border-gray-300 p-2 w-full rounded"
              placeholder="Enter email..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Note</label>
            <textarea
              name="Note"
              value={employee.Note}
              onChange={handleChange}
              className="border border-gray-300 p-2 w-full rounded"
              rows={3}
              placeholder="Enter note..."
            />
          </div>

          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="bg-gray-300 px-4 py-2 rounded"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="bg-cyan-500 text-white px-4 py-2 rounded hover:bg-cyan-600"
            >
              Accept
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
