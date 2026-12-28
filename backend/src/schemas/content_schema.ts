import { z } from "zod";

export const TripContentSchema = z.object({
    type: z.enum(["note", "image", "link", "video"]),
    title: z.string().trim().optional(),
    value: z.string().trim()
})