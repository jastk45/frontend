import { create } from "zustand";
import type { User, UserFormData } from "@/types/user";
import { fetchUsersFromAPI } from "@/services/api";

const STORAGE_KEY = "user-storage";

function loadFromStorage(): User[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) return JSON.parse(data) as User[];
  } catch {
    /* ignore */
  }
  return [];
}

function saveToStorage(users: User[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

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

export const useUserStore = create<UserStore>((set, get) => ({
  users: loadFromStorage(),
  loading: false,
  error: null,

  fetchUsers: async () => {
    if (get().users.length > 0) return;
    set({ loading: true, error: null });
    try {
      const users = await fetchUsersFromAPI();
      saveToStorage(users);
      set({ users, loading: false });
    } catch {
      set({ error: "Error al cargar usuarios", loading: false });
    }
  },

  addUser: (data: UserFormData) => {
    const newUser: User = { id: Date.now(), ...data };
    const updated = [newUser, ...get().users];
    saveToStorage(updated);
    set({ users: updated });
  },

  updateUser: (id: number, data: UserFormData) => {
    const updated = get().users.map((user) =>
      user.id === id ? { ...user, ...data } : user
    );
    saveToStorage(updated);
    set({ users: updated });
  },

  deleteUser: (id: number) => {
    const updated = get().users.filter((user) => user.id !== id);
    saveToStorage(updated);
    set({ users: updated });
  },

  resetUsers: async () => {
    localStorage.removeItem(STORAGE_KEY);
    set({ users: [], loading: true, error: null });
    try {
      const users = await fetchUsersFromAPI();
      saveToStorage(users);
      set({ users, loading: false });
    } catch {
      set({ error: "Error al recargar usuarios", loading: false });
    }
  },
}));
