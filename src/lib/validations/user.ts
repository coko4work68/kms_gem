import { z } from "zod";

export const userSchema = z.object({
    email: z.string().email("Invalid email address"),
    username: z.string().min(3, "Username must be at least 3 characters").max(50),
    password: z.string().min(6, "Password must be at least 6 characters"),
    role: z.enum(["member", "admin", "guest"]).default("member"),
});
