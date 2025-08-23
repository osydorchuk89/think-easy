import { useAuthStore } from "../store";

export const useAuthenticate = () => {
    const { setIsAuthenticated, setUserId, setAccessToken, setRefreshToken } =
        useAuthStore((store) => store);

    const authenticate = (userId: string, accessToken: string, refreshToken: string) => {
        setIsAuthenticated(true);
        setUserId(userId);
        setAccessToken(accessToken);
        setRefreshToken(refreshToken);
        localStorage.setItem("accessToken", accessToken);
        localStorage.setItem("refreshToken", refreshToken);
    };

    return { authenticate };
};
