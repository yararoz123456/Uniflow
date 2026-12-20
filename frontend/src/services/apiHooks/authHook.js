import { useMutation,  useQuery, useQueryClient } from "@tanstack/react-query";
import { getMe, loginUser } from "../api/authService";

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
  const queryClient=useQueryClient()
  return useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      if (data?.data?.token) {
        setAuthToken(data.data.token);
      }
      queryClient.setQueryData(["authUser"],data.data.user)
    },
    onError: (error) => {
      console.log(
        "login failed",
        error.response?.data?.message || error.message,
      );
    },
  });
};
export const useAuth=()=>{
   return useQuery({
    queryKey:["authUser"],
    queryFn:getMe,
    enabled:!! getAuthToken(),
    retry:false,
    staleTime:1000 * 60 *5
   })
}
