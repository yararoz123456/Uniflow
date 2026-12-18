import { useMutation } from "@tanstack/react-query";
import { loginUser } from "../services/authService";

export const useLogin = () => {
  return useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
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
