import { Link, useNavigate } from "react-router";

import { BaseButton } from "../ui/BaseButton";
import { useAuthStore } from "../../store";
import { toast } from "react-toastify";

export const Header = () => {
    const { isAuthenticated } = useAuthStore((store) => store);
    const navigate = useNavigate();

    const { setIsAuthenticated, setAccessToken, setRefreshToken } =
        useAuthStore((store) => store);

    const logout = () => {
        setIsAuthenticated(false);
        setAccessToken(null);
        setRefreshToken(null);
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        toast.success("You logged out");
    };

    return (
        <header className="w-full bg-sky-800 h-24 flex justify-between items-center text-white px-48">
            <Link to="/">Think Easy</Link>
            {isAuthenticated ? (
                <BaseButton onClick={logout}>LOGOUT</BaseButton>
            ) : (
                <div className="flex gap-4">
                    <BaseButton onClick={() => navigate("/registration")}>
                        REGISTER
                    </BaseButton>
                    <BaseButton onClick={() => navigate("/login")}>
                        LOGIN
                    </BaseButton>
                </div>
            )}
        </header>
    );
};
