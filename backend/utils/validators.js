import { z } from "zod";

export const registerSchema = z.object({
    name: z.string(),
    email: z.string().email(),
    password: z.string().min(8)
});

export const taskSchema = z.object({
    title: z.string()
});
