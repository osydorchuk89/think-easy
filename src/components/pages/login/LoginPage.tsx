import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

import { LoginForm } from "./LoginForm";
import { sendLoginData } from "../../../lib/actions";
import { useAuthenticate } from "../../../hooks/useAuthenticate";

interface LoginInputs {
    email: string;
    password: string;
}

export const LoginPage = () => {
    const navigate = useNavigate();

    const [fetching, setFetching] = useState(false);

    const { authenticate } = useAuthenticate();

    const handleLogin = async (data: LoginInputs) => {
        setFetching(true);
        try {
            const response = await sendLoginData(data);
            authenticate(
                response.user.id,
                response.accessToken,
                response.refreshToken
            );
            toast.success("Login successful!");
            navigate("/");
        } catch (error: any) {
            const status = error.response?.status;
            if ([400, 401, 404].includes(status)) {
                toast.error("Invalid credentials.");
            } else {
                toast.error("Failed to login user. Please try again later.");
                console.error("Login error:", error);
            }
        } finally {
            setFetching(false);
        }
    };

    return (
        <div className="flex flex-col items-center pt-24">
            <LoginForm onSubmit={handleLogin} fetching={fetching} />
        </div>
    );
};
