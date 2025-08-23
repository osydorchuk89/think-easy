import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";

import type { PostInputs } from "../../../lib/types";
import { PostSchema } from "../../../lib/schemas";
import { createPost, refreshAccessToken } from "../../../lib/actions";
import { useAuthStore } from "../../../store";
import { BaseButton } from "../../ui/BaseButton";
import { useLogout } from "../../../hooks/useLogout";

export const PostForm = () => {
    const navigate = useNavigate();
    const [fetching, setFetching] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<PostInputs>({
        resolver: zodResolver(PostSchema),
    });

    const { accessToken, refreshToken, setAccessToken } = useAuthStore(
        (store) => store
    );
    const logout = useLogout();

    const handlePostCreation = handleSubmit(async (data) => {
        if (!accessToken || !refreshToken) return;
        setFetching(true);
        try {
            await createPost(data, accessToken);
            navigate("/posts");
            toast.success("Post succesfully created!");
        } catch (error: any) {
            // if a 401 error is caught, first try to refresh access token
            if (error.response?.status === 401) {
                try {
                    const { access_token: newAccessToken } =
                        await refreshAccessToken(accessToken, refreshToken);

                    setAccessToken(newAccessToken);
                    localStorage.setItem("accessToken", newAccessToken);

                    // retry creating the post with the new token
                    await createPost(data, newAccessToken);
                    navigate("/posts");
                    toast.success("Post succesfully created!");
                } catch (refreshError) {
                    toast.error(
                        "Your session has expired. Please log in again."
                    );
                    logout();
                    navigate("/login");
                }
            } else {
                toast.error("Failed to create post. Please try again later.");
                console.error("Post creation error:", error);
            }
        } finally {
            setFetching(false);
        }
    });

    return (
        <form
            noValidate
            className="flex flex-col w-1/2 gap-5"
            onSubmit={handlePostCreation}
        >
            <div className="flex flex-col gap-2">
                <label htmlFor="title" className="font-semibold">
                    Title:
                </label>
                <input
                    {...register("title")}
                    className="border border-gray-700 rounded-md px-3 py-2 focus:border-orange-900"
                    type="text"
                    id="title"
                    placeholder="title"
                />
                <p className="text-red-700 font-medium">
                    {errors.title?.message}
                </p>
            </div>
            <div className="flex flex-col gap-2">
                <label htmlFor="content" className="font-semibold">
                    Content:
                </label>
                <textarea
                    {...register("content")}
                    className="border border-gray-700 rounded-md px-3 py-2 focus:border-orange-900"
                    id="content"
                    placeholder="content"
                    rows={10}
                />
                <p className="text-red-700 font-medium">
                    {errors.content?.message}
                </p>
            </div>
            <div className="flex justify-center">
                <BaseButton>{fetching ? "Please wait..." : "POST"}</BaseButton>
            </div>
        </form>
    );
};
