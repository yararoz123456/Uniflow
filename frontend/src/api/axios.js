import axios from "axios";
import { getAuthToken } from "../services/apiHooks/authHook";
const BASE_URL=import.meta.env.VITE_API_BASE_URL
const api = axios.create({
  baseURL:BASE_URL,
  timeout:10000,
  headers: {
    "Content-Type": "application/json",
    Accept:"application/json"
  },
});
api.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
},(error) => {
    return Promise.reject(error);
  }
);
export default api;
