import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

import { LoginForm } from "./LoginForm";
import { LoginErrorAlert } from "./LoginErrorAlert";
import { sendLoginData } from "../../../lib/actions";
import { useAuthenticate } from "../../../hooks/useAuthenticate";

interface LoginInputs {
    email: string;
    password: string;
}

export const LoginPage = () => {
    const navigate = useNavigate();

    const [fetching, setFetching] = useState(false);
    const [invalidCredentials, setInvalidCredentials] = useState(false);

    const { authenticate } = useAuthenticate();

    const handleLogin = async (data: LoginInputs) => {
        setFetching(true);
        setInvalidCredentials(false);
        try {
            const response = await sendLoginData(data);
            authenticate(response.accessToken, response.refreshToken);
            toast.success("Login successful!");
            navigate("/");
        } catch (error: any) {
            setInvalidCredentials(true);
            console.error("Login error:", error);
        } finally {
            setFetching(false);
        }
    };

    return (
        <div className="flex flex-col items-center pt-24">
            {invalidCredentials && (
                <LoginErrorAlert
                    message="Invalid credentials"
                    onClose={() => setInvalidCredentials(false)}
                />
            )}
            <LoginForm onSubmit={handleLogin} fetching={fetching} />
        </div>
    );
};
