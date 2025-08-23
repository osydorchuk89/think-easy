import { useNavigate } from "react-router";

import { BaseButton } from "../../ui/BaseButton";
import { useAuthStore } from "../../../store";

export const HomePage = () => {
    const { isAuthenticated, userId } = useAuthStore((store) => store);
    const navigate = useNavigate();

    return (
        <div className="flex flex-1 flex-col justify-center items-center gap-24">
            <BaseButton onClick={() => navigate("/posts")}>
                BROWSE ALL POSTS
            </BaseButton>
            {isAuthenticated && (
                <BaseButton onClick={() => navigate(`/posts?author=${userId}`)}>
                    VIEW MY POSTS
                </BaseButton>
            )}
            {isAuthenticated && (
                <BaseButton onClick={() => navigate("/posts/create")}>
                    CREATE NEW POST
                </BaseButton>
            )}
        </div>
    );
};
