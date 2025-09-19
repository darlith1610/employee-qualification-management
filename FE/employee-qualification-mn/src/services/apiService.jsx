// src/services/apiService.js
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL, // từ .env
  headers: { "Content-Type": "application/json" },
});

// Employees
export const getEmployees = () => api.get("/Employees").then(r => r.data);
export const getEmployee = (id) => api.get(`/Employees/${id}`).then(r => r.data);
export const createEmployee = (employee) => api.post("/Employees", employee).then(r => r.data);
export const updateEmployee = (id, employee) => api.put(`/Employees/${id}`, employee).then(r => r.data);
export const deleteEmployee = (id) => api.delete(`/Employees/${id}`).then(r => r.data);


// Qualifications
export const getQualifications = (employeeId) =>
  api.get(`/Employees/${employeeId}/Qualifications`).then(r => r.data);
export const createQualification = (employeeId, qual) =>
  api.post(`/Employees/${employeeId}/Qualifications`, qual).then(r => r.data);

export default api;
