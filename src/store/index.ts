import { create } from "zustand";

// todo upgrade to userData object in state
interface AuthState {
    isAuthenticated: boolean;
    accessToken: string | null;
    refreshToken: string | null;
    setIsAuthenticated: (value: boolean) => void;
    setAccessToken: (token: string | null) => void;
    setRefreshToken: (token: string | null) => void;
    hydrate: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    isAuthenticated: false,
    accessToken: null,
    refreshToken: null,
    setIsAuthenticated: (value) => set({ isAuthenticated: value }),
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
