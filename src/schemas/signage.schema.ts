import { z } from "zod";

export const ScreenConfigSchema = z
    .object({
        orientation: z.enum(["row", "column"]).optional(),
        splitRatio: z.number().min(0).max(100).optional(),
        gapPx: z.number().min(0).max(200).optional(),
        paddingPx: z.number().min(0).max(200).optional(),
    })
    .optional();

export const PutConfigBodySchema = z.object({
    deviceId: z.string().min(1),
    webUrl: z.string().url().optional(),
    videoUrl: z.string().url().optional(),
    layout: z.enum(["split", "web_only", "video_only"]).optional(),

    screen: ScreenConfigSchema,
});

export type PutConfigBody = z.infer<typeof PutConfigBodySchema>;
