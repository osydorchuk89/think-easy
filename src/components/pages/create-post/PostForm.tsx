import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";

import type { PostInputs } from "../../../lib/types";
import { PostSchema } from "../../../lib/schemas";
import { createPost } from "../../../lib/actions";
import { useAuthStore } from "../../../store";
import { BaseButton } from "../../ui/BaseButton";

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

    const { accessToken } = useAuthStore((store) => store);

    const handlePostCreation = handleSubmit(async (data) => {
        if (!accessToken) return;
        setFetching(true);
        try {
            await createPost(data, accessToken);
            toast.success("Post succesfully created!");
            navigate("/posts");
        } catch (error: any) {
            console.error("Post creation error:", error);
        } finally {
            setFetching(false);
        }
    });

    return (
        <form
            noValidate
            className="flex flex-col w-1/3 gap-5"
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
