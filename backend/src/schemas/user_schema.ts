import { z } from "zod";

const email = z.email({ message: "Invalid email format" })
    .max(254, { message: "Email is too long" });

// Rules for choosing a new password (signup, update, reset).
// Each rule has its own message so the user knows exactly what to fix.
// bcrypt only uses the first 72 bytes, so that is the upper limit.
const newPassword = z.string({ error: "Password is required" })
    .min(8, { message: "Password must be at least 8 characters" })
    .max(72, { message: "Password must be at most 72 characters" })
    .regex(/[A-Z]/, { message: "Password must contain an uppercase letter" })
    .regex(/[a-z]/, { message: "Password must contain a lowercase letter" })
    .regex(/[0-9]/, { message: "Password must contain a number" })
    .regex(/[^A-Za-z0-9]/, { message: "Password must contain a special character" });

export const UserSignupSchema = z.object({
    firstName: z.string({ error: "First name is required" }).trim()
        .min(1, { message: "First name can't be empty" })
        .max(30, { message: "First name must be at most 30 characters" }),
    lastName: z.string().trim()
        .max(30, { message: "Last name must be at most 30 characters" })
        .optional(),
    email,
    password: newPassword,
});

// Profile edit: same rules as signup, but the password is only changed when one is sent
export const UserUpdateSchema = UserSignupSchema.partial({ password: true });

// Login only checks that a password was sent: strength rules apply when a password
// is chosen, not when it's typed in, or users with older passwords get locked out.
export const UserSigninSchema = z.object({
    email,
    password: z.string({ error: "Password is required" }).min(1, { message: "Password is required" }),
});

export const ForgotPassSchema = z.object({
    email,
    password: newPassword,
});