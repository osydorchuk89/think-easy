import type { LoaderFunctionArgs } from "react-router";

import { getAllPosts, getPostById } from "./actions";

export const postsLoader = async () => {
    const posts = await getAllPosts();
    return posts;
};

export const postLoader = async ({ params }: LoaderFunctionArgs) => {
    const { postId } = params as { postId: string };
    const post = await getPostById(postId)
    return post
}
