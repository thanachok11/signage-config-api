export type LayoutMode = "split" | "web_only" | "video_only";
export type ScreenOrientation = "row" | "column";

export type ScreenConfig = {
    orientation: ScreenOrientation; // row=ซ้ายขวา, column=บนล่าง
    splitRatio: number; // video % (0..100)
    gapPx: number; // 0..200
    paddingPx: number; // 0..200
};

export type SignageConfig = {
    webUrl: string;
    videoUrl: string;
    layout: LayoutMode;
    updatedAt: number; // unix seconds
    screen?: ScreenConfig;
};

export type StoreShape = Record<string, SignageConfig>;
