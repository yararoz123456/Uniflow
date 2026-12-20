import api from "../../api/axios";
import { getAuthToken } from "../apiHooks/authHook";
export const loginUser = async (userData) => {
  const response = await api.post("/auth/login", userData);
  return response.data;
};
export const getMe=async()=>{
  const token =getAuthToken();
  const response=await api.get("/auth/me",{
     headers:{
      Authorization:`Bearer ${token}`
     }
  })
 return response.data
}