import { Link, useNavigate } from "react-router";

import { BaseButton } from "../ui/BaseButton";
import { useAuthStore } from "../../store";
import { useLogout } from "../../hooks/useLogout";

export const Header = () => {
    const { isAuthenticated } = useAuthStore((store) => store);
    const navigate = useNavigate();

    const logout = useLogout(true);

    return (
        <header className="w-full bg-sky-800 flex flex-col md:flex-row gap-6 md:justify-between items-center text-white py-6 md:py-auto px-6 md:px-32">
            <Link to="/" className="text-xl hover:underline">
                Think Easy
            </Link>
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
