import { PostForm } from "./PostForm";

export const CreatePostPage = () => {
    return (
        <div className="flex flex-col items-center">
            <p className="text-2xl my-10 font-bold text-center">
                Register new account
            </p>
            <PostForm />
        </div>
    );
};
