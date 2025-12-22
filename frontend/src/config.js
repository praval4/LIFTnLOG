export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  import.meta.env.VITE_BACKEND_URL ||
  "http://localhost:3001";

console.log("API_BASE_URL Configured:", API_BASE_URL);
