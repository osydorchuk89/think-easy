import { useRef, type RefObject } from "react";

import { useTruncatedElement } from "../../../hooks/useTruncatedElement";
import { Link, useSearchParams } from "react-router";

interface PostCardProps {
    id: string;
    author: string;
    title: string;
    content: string;
    createdAt: string;
    updatedAt: string;
}

export const PostCard = (props: PostCardProps) => {
    const ref = useRef<HTMLParagraphElement>(null);
    const { isTruncated, isShowingMore, toggleIsShowingMore } =
        useTruncatedElement({
            ref: ref as RefObject<HTMLParagraphElement>,
        });
        
    const [_, setSearchParams] = useSearchParams();

    const handleAuthorClick = () => {
        setSearchParams((searchParams) => {
            searchParams.set("author", props.author);
            return searchParams;
        });
    };
    return (
        <article className="w-full flex flex-col rounded-lg shadow-lg px-8 py-4 bg-sky-50 gap-4">
            <Link
                to={`/posts/${props.id}`}
                className="text-center text-lg font-bold hover:underline"
            >
                {props.title}
            </Link>
            <h3 className="text-center italic">
                by{" "}
                <a
                    className="font-semibold cursor-pointer hover:underline"
                    onClick={handleAuthorClick}
                >
                    {props.author}
                </a>
            </h3>
            <div>
                <p
                    ref={ref}
                    className={
                        !isShowingMore ? "line-clamp-5 w-full" : "w-full"
                    }
                >
                    {props.content}
                </p>
                {isTruncated && (
                    <a
                        className="mt-1 text-sky-700 hover:text-sky-950 text-base font-medium cursor-pointer"
                        onClick={toggleIsShowingMore}
                    >
                        {isShowingMore ? "SHOW LESS" : "SHOW MORE"}
                    </a>
                )}
            </div>
            <div className="flex flex-col text-sm items-end">
                <p>Created: {props.createdAt}</p>
                <p>Last updated: {props.updatedAt}</p>
            </div>
        </article>
    );
};
