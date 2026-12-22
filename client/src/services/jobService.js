
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/jobs",
  headers: {
    "Content-Type": "application/json"
  }
});

// Fetch all applications
export const getJobs = async () => {
  const response = await API.get("/");
  return response.data;
};

// Add an application
export const createJob = async (jobData) => {
  const response = await API.post("/", jobData);
  return response.data;
};

// Update an application
export const updateJob = async (id, jobData) => {
  const response = await API.put(`/${id}`, jobData);
  return response.data;
};

// Delete an application
export const deleteJob = async (id) => {
  const response = await API.delete(`/${id}`);
  return response.data;
};
