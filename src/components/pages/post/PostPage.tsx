import { useLoaderData, useNavigate } from "react-router";

import type { Post } from "../../../lib/types";
import { formatDate } from "../../../lib/utils";
import { BaseButton } from "../../ui/BaseButton";

export const PostPage = () => {
    const post = useLoaderData() as Post;
    const navigate = useNavigate();

    return (
        <div className="flex flex-col gap-8">
            <h1 className="text-center text-lg font-bold">{post.title}</h1>
            <h3 className="text-center italic">
                by <span className="font-semibold">{post.authorId}</span>
            </h3>
            <div>
                <p>{post.content}</p>
            </div>
            <div className="flex flex-col text-sm items-end">
                <p>Created: {formatDate(post.createdAt)}</p>
                <p>Last updated: {formatDate(post.updatedAt)}</p>
            </div>
            <div className="flex justify-center items-center">
                <BaseButton onClick={() => navigate("/posts")}>
                    BACK TO ALL POSTS
                </BaseButton>
            </div>
        </div>
    );
};
