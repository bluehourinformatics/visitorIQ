import api from "~/lib/axios";

export interface RegisterPayload {
  tenant: {
    name: string;
    industry: string;
    size?: string;
    address?: string;
    city?: string;
    country?: string;
  };
  user: {
    email: string;
    password: string;
    full_name: string;
  };
}

export const register = async (data: RegisterPayload) => {
  const res = await api.post("/auth/register", data);
  return res.data;
};
