export type LayoutMode = "split" | "web_only" | "video_only";

export type SignageConfig = {
    webUrl: string;
    videoUrl: string;
    layout: LayoutMode;
    updatedAt: number; // unix seconds
};

export type StoreShape = Record<string, SignageConfig>;
