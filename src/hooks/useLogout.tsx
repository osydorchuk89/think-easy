import { useNavigate } from "react-router";
import { useAuthStore } from "../store";
import { toast } from "react-toastify";

export const useLogout = (showLogoutToast: boolean = false) => {
    const { setIsAuthenticated, setAccessToken, setRefreshToken } =
        useAuthStore((store) => store);
    const navigate = useNavigate();

    const logout = () => {
        setIsAuthenticated(false);
        setAccessToken(null);
        setRefreshToken(null);

        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");

        navigate("/");
        showLogoutToast && toast.success("You logged out");
    };

    return logout;
};
