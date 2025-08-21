import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";

import { PostCard } from "./PostCard";
import { SearchBar } from "./SearchBar";
import { PostFilterTag } from "./PostFilterTag";
import { BaseButton } from "../../ui/BaseButton";
import { getAllPosts } from "../../../lib/actions";
import { LoadingSpinner } from "../../ui/LoadingSpinner";
import { type Post } from "../../../lib/types";
import { formatDate } from "../../../lib/utils";

export const PostsPage = () => {
    const [_, setSearchParams] = useSearchParams();
    const [numberOfPosts, setNumberOfPosts] = useState(20);
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchAllPosts = async () => {
        setLoading(true);
        try {
            const postsData = await getAllPosts();
            setPosts(postsData);
        } catch (error) {
            setError("Failed to load posts");
            console.log(error);
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchAllPosts();
    }, []);

    const [searchParams] = useSearchParams();
    const author = searchParams.get("author");
    const search = searchParams.get("search");

    const filters = [];

    if (author) {
        filters.push({ key: "author", value: `Author: ${author}` });
    }
    if (search) {
        filters.push({
            key: "search",
            value: `Search: ${search.toLowerCase()}`,
        });
    }

    const filteredPosts = posts
        .filter((post) => (author ? post.authorId === author : true))
        .filter((post) =>
            search
                ? post.title.toLowerCase().includes(search) ||
                  post.content.toLowerCase().includes(search)
                : true
        );

    return (
        <div className="flex flex-col">
            {loading ? (
                <LoadingSpinner />
            ) : error ? (
                <p className="text-red-800 font-semibold">{error}</p>
            ) : (
                <div className="flex flex-col justify-center gap-8">
                    <h1 className="text-center text-xl font-bold">Posts</h1>
                    {filters.length > 0 && (
                        <ul className="flex flex-row justify-center gap-8">
                            {filters.map((filter) => (
                                <PostFilterTag
                                    key={filter.key}
                                    filter={filter.value}
                                    onRemoveFilter={() => {
                                        setSearchParams((searchParams) => {
                                            searchParams.delete(filter.key);
                                            return searchParams;
                                        });
                                    }}
                                />
                            ))}
                        </ul>
                    )}
                    {!filteredPosts.length ? (
                        <p>There are no posts</p>
                    ) : (
                        <div className="flex flex-col gap-16">
                            <SearchBar />
                            <ul className="flex flex-col gap-8">
                                {filteredPosts
                                    .slice(0, numberOfPosts)
                                    .map((post) => (
                                        <li key={post.id}>
                                            <PostCard
                                                id={post.id}
                                                author={post.authorId}
                                                title={post.title}
                                                content={post.content}
                                                createdAt={formatDate(
                                                    post.createdAt
                                                )}
                                                updatedAt={formatDate(
                                                    post.updatedAt
                                                )}
                                            />
                                        </li>
                                    ))}
                            </ul>
                        </div>
                    )}
                    {numberOfPosts < filteredPosts.length && (
                        <div className="flex justify-center mb-10">
                            <BaseButton
                                onClick={() =>
                                    setNumberOfPosts((prev) => prev + 20)
                                }
                            >
                                Load more
                            </BaseButton>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};
