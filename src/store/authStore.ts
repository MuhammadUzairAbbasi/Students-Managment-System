import { create } from "zustand";
import { toast } from "sonner";

interface User {
  id: string;
  name: string;
  role: string;
}

interface AuthState {
  isLoggedIn: boolean;
  isLoggingUp: boolean;
  user: User | null;
  setUser: (user: User | null) => void;
  login: (email: string, password: string) => Promise<void>;
  checkAuth: () => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthStore = create<AuthState>()((set) => ({
  isLoggedIn: false,
  isLoggingUp: false,
  user: null,
  setUser: (user) => set({ user }),

  login: async (email, password) => {
    try {
      set({ isLoggingUp: true });
      if (!email || !password) {
        toast.error("Both Fields are required");
      }

      const res = await fetch("/api/auth/login", {
        method: "Post",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        credentials: "include",
      });

      if (!res.ok) {
        const error = await res.json();
        toast.error(error.message || "Login Failed");
      }

      const data = await res.json();
      set({ user: data.user });
      toast.success(data.message || "Login Successfully");
      set({ isLoggedIn: true });
    } catch (error) {
      console.log("Login Error", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      set({ isLoggingUp: false });
    }
  },
  checkAuth: async () => {
    try {
      const res = await fetch("/api/auth/checkAuth", {
        credentials: "include",
      });
      if (!res.ok) {
        return;
      }
      const data = await res.json();
      set({ user: data.user });
    } catch (error) {
      console.error("Failed to fetch user", error);
    }
  },
  logout: async () => {
    try {
      set({ user: null });
      toast.success("Logged out successfully");
      set({ isLoggedIn: false });
    } catch (error) {
      console.error("Failed to Logout user", error);
    }
  },
}));

export default AuthStore;
