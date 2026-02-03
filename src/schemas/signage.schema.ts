import { z } from "zod";

export const PutConfigBodySchema = z.object({
    deviceId: z.string().min(1),
    webUrl: z.string().url().optional(),
    videoUrl: z.string().url().optional(),
    layout: z.enum(["split", "web_only", "video_only"]).optional(),
});

export type PutConfigBody = z.infer<typeof PutConfigBodySchema>;
