import { useEffect, useState } from "react";
import { useParams } from "react-router";

import type { Post } from "../../../lib/types";
import { getPostById } from "../../../lib/actions";
import { LoadingSpinner } from "../../ui/LoadingSpinner";
import { PostCard } from "../posts/PostCard";
import { formatDate } from "../../../lib/utils";

export const PostPage = () => {
    const { postId } = useParams() as { postId: string };

    const [post, setPost] = useState<Post | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchPost = async () => {
        setLoading(true);
        try {
            const postData = await getPostById(postId);
            setPost(postData);
        } catch (error) {
            setError("Failed to load post data.");
            console.log(error);
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchPost();
    }, []);
    return (
        <div className="flex flex-col">
            {loading ? (
                <LoadingSpinner />
            ) : error || !post ? (
                <p className="text-red-800 font-semibold">{error}</p>
            ) : (
                <PostCard
                    id={post.id}
                    author={post.authorId}
                    title={post.title}
                    content={post.content}
                    createdAt={formatDate(post.createdAt)}
                    updatedAt={formatDate(post.updatedAt)}
                />
            )}
        </div>
    );
};
