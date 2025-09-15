import { create } from "zustand";
import api from "../../../api/axios";

interface User {
  email: string;
  fullName: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (
    email: string,
    password: string,
    fullName: string
  ) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: JSON.parse(localStorage.getItem("user") || "null"),
  isAuthenticated: !!localStorage.getItem("token"),
  isLoading: false,
  error: null,
  clearError: () => set({ error: null }),
  register: async (email: string, password: string, fullName: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.post("/auth/register", {
        email,
        password,
        fullName,
      });
      console.log("response", response);
      set({ isLoading: false });
    } catch (error: any) {
      console.log("error register", error);
      const message = error.message || "Error en el registro";
      set({ isLoading: false, error: message });
      throw error;
    }
  },
  login: async (email: string, password: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.post("/auth/login", { email, password });
      console.log("Login response:", response.data);
      const { fullName, token } = response.data;

      const userData = { email, fullName };
      console.log("Storing user data:", userData);

      // Guardar el token y la información del usuario en localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(userData));

      set({
        isAuthenticated: true,
        user: { email, fullName },
        isLoading: false,
      });
    } catch (error: any) {
      const message =
        error.response?.data?.message || "Error al iniciar sesión";
      set({
        isLoading: false,
        error: message,
        isAuthenticated: false,
        user: null,
      });
      throw new Error(message);
    }
  },
  logout: async () => {
    set({ isLoading: true });

    // Limpiar el token y la información del usuario del localStorage
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // Limpiar el estado
    set({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
    });

    // No es necesario esperar por una respuesta del backend
    return Promise.resolve();
  },
}));
