import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: false,
            setUser: (user) => set({ user, isAuthenticated: !!user }),
            clearAuth: () => set({ user: null, isAuthenticated: false }),
        }),
        { name: 'appointy-user-auth' }
    )
);
