import { useState } from "react";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { zodResolver } from "@hookform/resolvers/zod";

import { BaseButton } from "../../ui/BaseButton";
import { type RegistrationInputs } from "../../../lib/types";
import { RegistrationSchema } from "../../../lib/schemas";
import { sendRegistrationData } from "../../../lib/actions";
import { useAuthenticate } from "../../../hooks/useAuthenticate";

export const RegistrationForm = () => {
    const navigate = useNavigate();
    const [fetching, setFetching] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        setError,
    } = useForm<RegistrationInputs>({
        resolver: zodResolver(RegistrationSchema),
    });

    const { authenticate } = useAuthenticate();

    const handleRegistration = handleSubmit(async (data) => {
        setFetching(true);
        try {
            const response = await sendRegistrationData(data);
            authenticate(
                response.user.id,
                response.accessToken,
                response.refreshToken
            );
            toast.success("Registration successful!");
            navigate("/");
        } catch (error: any) {
            if (error.response?.status === 409) {
                setError("email", {
                    type: "custom",
                    message: "User with this email already exists",
                });
            } else {
                toast.error(
                    "Failed to register new user. Please try again later."
                );
                console.error("Registration error:", error);
            }
        } finally {
            setFetching(false);
        }
    });

    return (
        <form
            noValidate
            className="flex flex-col w-full lg:w-2/3 gap-6"
            onSubmit={handleRegistration}
        >
            <div className="flex flex-col gap-2">
                <label htmlFor="firstname" className="font-semibold">
                    First Name:
                </label>
                <input
                    {...register("firstname")}
                    className="border border-gray-700 rounded-md px-3 py-2 focus:border-orange-900"
                    type="text"
                    id="firstName"
                    placeholder="Jane"
                />
                <p className="text-red-700 font-medium">
                    {errors.firstname?.message}
                </p>
            </div>
            <div className="flex flex-col gap-2">
                <label htmlFor="lastname" className="font-semibold">
                    Last Name:
                </label>
                <input
                    {...register("lastname")}
                    className="border border-gray-700 rounded-md px-3 py-2 focus:border-orange-900"
                    type="text"
                    id="lastName"
                    placeholder="Doe"
                />
                <p className="text-red-700 font-medium">
                    {errors.lastname?.message}
                </p>
            </div>
            <div className="flex flex-col gap-2">
                <label htmlFor="email" className="font-semibold">
                    Email:
                </label>
                <input
                    {...register("email")}
                    className="border border-gray-700 rounded-md px-3 py-2 focus:border-orange-900"
                    type="email"
                    id="email"
                    placeholder="jane.doe@email.com"
                />
                <p className="text-red-700 font-medium">
                    {errors.email?.message}
                </p>
            </div>
            <div className="flex flex-col gap-2">
                <label htmlFor="password" className="font-semibold">
                    Password:
                </label>
                <input
                    {...register("password")}
                    className="border border-gray-700 rounded-md px-3 py-2 focus:border-orange-900"
                    type="password"
                    id="password"
                    placeholder="password"
                />
                <p className="text-red-700 font-medium">
                    {errors.password?.message}
                </p>
            </div>
            <div className="flex justify-center">
                <BaseButton>
                    {fetching ? "Please wait..." : "REGISTER"}
                </BaseButton>
            </div>
        </form>
    );
};
