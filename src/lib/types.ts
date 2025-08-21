export interface User {
    createdAt: Date;
    email: string;
    firstname: string;
    id: string;
    lastname: string;
    password: string;
    role: string;
    updatedAt: Date;
}

export interface Post {
    id: string;
    authorId: string;
    title: string;
    content: string;
    createdAt: Date;
    updatedAt: Date;
    published: boolean;
}

export interface PostInputs {
    title: string;
    content: string;
}

export interface LoginInputs {
    email: string;
    password: string;
}

export interface RegistrationInputs extends LoginInputs {
    firstname: string;
    lastname: string;
}

export interface RegistrationResponse {
    accessToken: string;
    refreshToken: string;
}

export interface LoginResponse extends RegistrationResponse {
    user: User;
}
