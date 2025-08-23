import axiosInstance from "./axiosInstance";
import type {
    LoginInputs,
    LoginResponse,
    Post,
    PostInputs,
    RefreshTokenResponse,
    RegistrationInputs,
} from "./types";

export const getAllPosts = async (): Promise<Post[]> => {
    try {
        const response = await axiosInstance.get("/posts");
        return response.data;
    } catch (error) {
        console.log(error);
        throw error;
    }
};

export const getPostById = async (postId: string): Promise<Post> => {
    try {
        const response = await axiosInstance.get(`/posts/${postId}`);
        return response.data;
    } catch (error) {
        console.log(error);
        throw error;
    }
}

export const getPostsByAuthor = async (userId: string): Promise<Post[]> => {
    try {
        const response = await axiosInstance.get(`/posts/user/${userId}`);
        return response.data;
    } catch (error) {
        console.log(error);
        throw error;
    }
};

export const sendRegistrationData = async (
    data: RegistrationInputs
): Promise<LoginResponse> => {
    try {
        const response = await axiosInstance.post(`/auth/signup`, data);
        return response.data;
    } catch (error) {
        console.log(error);
        throw error;
    }
};

export const sendLoginData = async (
    data: LoginInputs
): Promise<LoginResponse> => {
    try {
        const response = await axiosInstance.post(`/auth/login`, data);
        console.log(response.data);
        return response.data;
    } catch (error) {
        console.log(error);
        throw error;
    }
};

export const refreshAccessToken = async (accessToken: string, refreshToken: string): Promise<RefreshTokenResponse> => {
    try {
        const response = await axiosInstance.post(`/auth/refresh-token`, refreshToken, {
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
        });
        return response.data;
    } catch (error) {
        console.log(error);
        throw error;
    }
}

export const createPost = async (data: PostInputs, accessToken: string) => {
    try {
        const response = await axiosInstance.post(`/posts`, data, {
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
        });
        return response.data;
    } catch (error) {
        console.log(error);
        throw error;
    }
};
