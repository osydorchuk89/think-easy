import { RegistrationForm } from "./RegistrationForm";

export const RegistrationPage = () => {
    return (
        <div className="flex flex-col items-center">
            <p className="text-2xl my-10 font-bold text-center">
                Register New Account
            </p>
            <RegistrationForm />
        </div>
    );
};
