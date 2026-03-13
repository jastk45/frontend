import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User, UserFormData } from "../types/user";
import { fetchUsersFromAPI } from "../services/api";

interface UserStore {
  users: User[];
  loading: boolean;
  error: string | null;
  fetchUsers: () => Promise<void>;
  addUser: (data: UserFormData) => void;
  updateUser: (id: number, data: UserFormData) => void;
  deleteUser: (id: number) => void;
  resetUsers: () => Promise<void>;
}

export const useUserStore = create<UserStore>()(
  persist(
    (set, get) => ({
      users: [],
      loading: false,
      error: null,

      fetchUsers: async () => {
        if (get().users.length > 0) return;
        set({ loading: true, error: null });
        try {
          const users = await fetchUsersFromAPI();
          set({ users, loading: false });
        } catch {
          set({ error: "Error al cargar usuarios", loading: false });
        }
      },

      addUser: (data: UserFormData) => {
        const newUser: User = {
          id: Date.now(),
          ...data,
        };
        set((state) => ({ users: [newUser, ...state.users] }));
      },

      updateUser: (id: number, data: UserFormData) => {
        set((state) => ({
          users: state.users.map((user) =>
            user.id === id ? { ...user, ...data } : user
          ),
        }));
      },

      deleteUser: (id: number) => {
        set((state) => ({
          users: state.users.filter((user) => user.id !== id),
        }));
      },

      resetUsers: async () => {
        set({ users: [], loading: true, error: null });
        try {
          const users = await fetchUsersFromAPI();
          set({ users, loading: false });
        } catch {
          set({ error: "Error al recargar usuarios", loading: false });
        }
      },
    }),
    {
      name: "user-storage",
      partialize: (state) => ({ users: state.users }),
    }
  )
);
