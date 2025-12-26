import { useAuthStore } from "@/app/modules/auth/store/useAuth.store";
import axios from "axios";
import { refreshToken } from "@/app/modules/auth/services/auth.services";

const { VITE_HOST_URL } = import.meta.env;

const apiServices = axios.create({
  baseURL: `${VITE_HOST_URL}/api`,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor para requests
apiServices.interceptors.request.use((config) => {
  const authStore = useAuthStore.getState();
  if (authStore.access) {
    config.headers.Authorization = `Bearer ${authStore.access}`;
  }
  return config;
});

// Interceptor para manejar errores de Axios
apiServices.interceptors.response.use(
  (response) => response,
  async (error) => {
    const authStore = useAuthStore.getState();
    if (error.response.data.code.includes("token_not_valid")) {
      const newAccessToken = await refreshToken({ refresh: authStore.refresh! });
      authStore.setAccessToken(newAccessToken.access);
      apiServices.defaults.headers.common["Authorization"] = `Bearer ${newAccessToken.access}`;
    }
    return Promise.reject(error);
  },
);

export default apiServices;
