import { useMutation } from "@tanstack/react-query";
import { register } from "~/services/auth";

export const useRegister = () => {
  return useMutation({
    mutationFn: register,
    onSuccess: (data) => {
      console.log("Registered:", data);
    },
    onError: (error: any) => {
      console.error(error?.response?.data?.detail || "Registration failed");
    },
  });
};
