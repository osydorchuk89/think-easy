import { createBrowserRouter } from "react-router";

import { MainLayout } from "./components/MainLayout";
import { PostsPage } from "./components/pages/posts/PostsPage";
import { LoginPage } from "./components/pages/login/LoginPage";
import { PostPage } from "./components/pages/post/PostPage";
import { HomePage } from "./components/pages/home/HomePage";
import { RegistrationPage } from "./components/pages/registration/RegistrationPage";
import { CreatePostPage } from "./components/pages/create-post/CreatePostPage";
import { postLoader, postsLoader } from "./lib/loaders";

export const router = createBrowserRouter([
    {
        Component: MainLayout,
        id: "root",
        children: [
            { index: true, Component: HomePage },
            {
                path: "posts",
                children: [
                    {
                        index: true,
                        Component: PostsPage,
                        loader: postsLoader,
                    },
                    {
                        path: ":postId",
                        Component: PostPage,
                        loader: postLoader,
                    },
                    {
                        path: "create",
                        Component: CreatePostPage,
                    },
                ],
            },
            {
                path: "registration",
                Component: RegistrationPage,
            },
            {
                path: "login",
                Component: LoginPage,
            },
        ],
    },
]);
