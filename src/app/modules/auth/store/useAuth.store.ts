import { login, logout } from "@/app/modules/auth/services/auth.services";
import { AxiosError } from "axios";
import { toast } from "sonner";
import { create, type StateCreator } from "zustand";
import { persist } from "zustand/middleware";
import { splitName } from "@/lib/splitName";
interface AuthStoreProps {
  user: null;
  access: null | string;
  refresh: null;
  isAuthenticated: boolean;
}

interface AuthActionsProps {
  login: (credentials: { username: string; password: string }) => Promise<void>;
  logout: () => void;
  setAccessToken: (access: string) => void;
}

const AuthStoreInit: AuthStoreProps = {
  user: null,
  access: null,
  refresh: null,
  isAuthenticated: false,
};

const authStore: StateCreator<AuthStoreProps & AuthActionsProps> = (set, get) => ({
  ...AuthStoreInit,
  login: async (credentials) => {
    const loginPromise = login(credentials)
      .then((res) => {
        set({
          user: res.user,
          access: res.access,
          refresh: res.refresh,
          isAuthenticated: true,
        });
        return res.user;
      })
      .catch((error) => {
        if (error instanceof AxiosError) {
          throw error.response?.data;
        }
      });

    toast.promise(loginPromise, {
      loading: "Iniciando sesión...",
      success: (user) => {
        const { name, lastName } = splitName(user.full_name);
        return `¡Bienvenido ${name} ${lastName}!`;
      },
      error: (data) => {
        console.log(data);
        return data.error || "Error al iniciar sesión.";
      },
      position: "bottom-right",
    });
    return loginPromise;
  },

  logout: async () => {
    try {
      await logout({ refresh: get().refresh });
      set({ ...AuthStoreInit });
    } catch (error) {
      set({ ...AuthStoreInit });
      throw error;
    }
  },
  setAccessToken: (access) => set({ access }),
});

export const useAuthStore = create(
  persist(authStore, {
    name: "auth-storage",
    partialize: (state) => ({
      access: state.access,
      refresh: state.refresh,
      isAuthenticated: state.isAuthenticated,
      user: state.user,
    }),
  }),
);
