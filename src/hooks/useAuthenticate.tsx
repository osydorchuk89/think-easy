import { useAuthStore } from "../store";

export const useAuthenticate = () => {
    const { setIsAuthenticated, setAccessToken, setRefreshToken } =
        useAuthStore((store) => store);

    const authenticate = (accessToken: string, refreshToken: string) => {
        setIsAuthenticated(true);
        setAccessToken(accessToken);
        setRefreshToken(refreshToken);
        localStorage.setItem("accessToken", accessToken);
        localStorage.setItem("refreshToken", refreshToken);
    };

    return { authenticate };
};
