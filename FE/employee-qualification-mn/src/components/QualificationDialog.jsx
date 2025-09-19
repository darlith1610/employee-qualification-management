import React, { useState } from "react";

export default function QualificationDialog({ isOpen, onClose, onSave }) {
  const [qual, setQual] = useState({
    name: "",
    institution: "",
    city: "",
    validFrom: "",
    validTo: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setQual((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const err = {};
    if (!qual.name?.trim()) err.name = "Name is required";
    if (!qual.institution?.trim()) err.institution = "Institution is required";
    if (qual.validFrom && qual.validTo && qual.validFrom > qual.validTo) {
      err.validFrom = "Valid From must not be greater than Valid To";
    }
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    onSave({
      id: Date.now(),
      ...qual,
    });
    setQual({ name: "", institution: "", city: "", validFrom: "", validTo: "" });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-lg rounded shadow-lg">
        {/* Header */}
        <div className="bg-cyan-500 text-white px-4 py-2 rounded-t flex justify-between items-center">
          <h3 className="font-semibold">Add Qualification</h3>
          <button onClick={onClose} className="text-white text-lg">✖</button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium">Name *</label>
            <select
              name="name"
              value={qual.name}
              onChange={handleChange}
              className={`w-full mt-1 border rounded p-2 ${
                errors.name ? "border-red-500" : "border-gray-300"
              }`}
            >
              <option value="">-- Select --</option>
              <option value="Bachelors Degree">Bachelors Degree</option>
              <option value="Diploma">Diploma</option>
              <option value="Masters Degree">Masters Degree</option>
              <option value="PhD">PhD</option>
            </select>
            {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
          </div>

          {/* Institution */}
          <div>
            <label className="block text-sm font-medium">Institution *</label>
            <input
              name="institution"
              value={qual.institution}
              onChange={handleChange}
              className={`w-full mt-1 p-2 border rounded ${
                errors.institution ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.institution && (
              <p className="text-red-500 text-xs">{errors.institution}</p>
            )}
          </div>

          {/* City */}
          <div>
            <label className="block text-sm font-medium">City</label>
            <input
              name="city"
              value={qual.city}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded border-gray-300"
            />
          </div>

          {/* Dates */}
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium">Valid From</label>
              <input
                type="date"
                name="validFrom"
                value={qual.validFrom}
                onChange={handleChange}
                className={`w-full mt-1 p-2 border rounded ${
                  errors.validFrom ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.validFrom && (
                <p className="text-red-500 text-xs">{errors.validFrom}</p>
              )}
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium">Valid To</label>
              <input
                type="date"
                name="validTo"
                value={qual.validTo}
                onChange={handleChange}
                className="w-full mt-1 p-2 border rounded border-gray-300"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-2 px-6 py-3 border-t">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 rounded font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-cyan-600 text-white rounded font-medium"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
