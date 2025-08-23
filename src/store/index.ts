import { create } from "zustand";

// todo upgrade to userData object in state
interface AuthState {
    isAuthenticated: boolean;
    userId: string | null;
    accessToken: string | null;
    refreshToken: string | null;
    setIsAuthenticated: (value: boolean) => void;
    setUserId: (value: string) => void;
    setAccessToken: (token: string | null) => void;
    setRefreshToken: (token: string | null) => void;
    hydrate: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    isAuthenticated: false,
    userId: null,
    accessToken: null,
    refreshToken: null,
    setIsAuthenticated: (value) => set({ isAuthenticated: value }),
    setUserId: (value) => set({ userId: value }),
    setAccessToken: (token) => set({ accessToken: token }),
    setRefreshToken: (token) => set({ refreshToken: token }),
    hydrate: () => {
        const accessToken = localStorage.getItem("accessToken");
        const refreshToken = localStorage.getItem("refreshToken");
        set({
            accessToken,
            refreshToken,
            isAuthenticated: !!accessToken,
        });
    },
}));
