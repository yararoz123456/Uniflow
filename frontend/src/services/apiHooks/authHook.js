import { useMutation } from "@tanstack/react-query";
import { loginUser } from "../api/authService";

const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem("token", token);
  } else {
    localStorage.removeItem("token");
  }
};
export const getAuthToken = () => {
  return localStorage.getItem("token");
};

export const useLogin = () => {
  return useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      if (data?.token) {
        setAuthToken(data.token);
      }
      console.log("login successful", data);
    },
    onError: (error) => {
      console.log(
        "login failed",
        error.response?.data?.message || error.message,
      );
    },
  });
};
