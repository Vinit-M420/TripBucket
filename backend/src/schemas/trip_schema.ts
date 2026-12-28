import { z } from "zod";

export const UserTripSchema = z.object({
    destination: z.string({ error: "Destination is required" }).trim()
        .min(1, { message: "Destination is required" })
        .max(50, { message: "Destination must be at most 50 characters" }),
    to_date: z.string().optional(), // This might expect ISO format
    from_date: z.string().optional(),
    bannerURL: z.string().trim().optional(),
    // No .default() here: with .partial() in the edit route it would make a public trip
    // private whenever isPublic is left out. Mongoose defaults it to false on create.
    isPublic: z.boolean().optional(),
}) 

