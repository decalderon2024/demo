import axios from "axios";
import apiServices from "@/services/configAxios";
const { VITE_HOST_URL } = import.meta.env;

export const login = async (credentials: { username: string; password: string }) => {
  const response = await axios.post(`${VITE_HOST_URL}/api/auth/login/`, credentials);
  const profileResponse = await axios.get(`${VITE_HOST_URL}/api/users/get-my-profile/`, {
    headers: {
      Authorization: `Bearer ${response.data.access}`,
    },
  });
  return {
    ...response.data,
    user: profileResponse.data,
  };
};

export const logout = async (refresh: { refresh: string | null }) => {
  const response = await apiServices.post(`/auth/logout/`, refresh);
  return response.data;
};

export const refreshToken = async ({ refresh }: { refresh: string }) => {
  const response = await axios.post(`${VITE_HOST_URL}/api/auth/refresh/`, { refresh });
  return response.data;
};

export const getProfile = async () => {
  const response = await apiServices.get("/users/get-my-profile/");
  return response.data;
};

export const getProfilePerms = async () => {
  const response = await apiServices.get("/users/get-my-perms/");
  return response.data;
};
