import { z } from "zod";

export const RegistrationSchema = z.object({
    firstname: z.string().trim().min(1, { message: "This field is required" }),
    lastname: z.string().trim().min(1, { message: "This field is required" }),
    email: z
        .email({ message: "Please enter a valid email" })
        .trim()
        .min(1, { message: "This field is required" }),
    password: z
        .string()
        .trim()
        .min(1, { message: "This field is required" })
        .min(8, { message: "Password should have at least eight characters" }),
});

export const LoginSchema = z.object({
    email: z
        .email({ message: "Please enter a valid email" })
        .trim()
        .min(1, { message: "Email is required" }),
    password: z.string().trim().min(1, { message: "Password is required" }),
});

export const PostSchema = z.object({
    title: z.string().trim().min(1, { message: "This field is required" }),
    content: z.string().trim().min(1, { message: "This field is required" }),
});
