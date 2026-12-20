import axios from "axios";
import { getAuthToken } from "../services/apiHooks/authHook";

const api = axios.create({
  baseURL: "http://localhost:3000/api",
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
