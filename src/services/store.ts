import fs from "fs";
import path from "path";
import type { StoreShape } from "../types/signage";

const STORE_PATH = process.env.STORE_PATH || "./data/configs.json";

function absStorePath() {
    return path.isAbsolute(STORE_PATH) ? STORE_PATH : path.join(process.cwd(), STORE_PATH);
}

export function readStore(): StoreShape {
    const p = absStorePath();
    try {
        if (!fs.existsSync(p)) return {};
        const raw = fs.readFileSync(p, "utf-8").trim();
        if (!raw) return {};
        return JSON.parse(raw) as StoreShape;
    } catch {
        return {};
    }
}

export function writeStore(data: StoreShape): void {
    const p = absStorePath();
    const dir = path.dirname(p);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(p, JSON.stringify(data, null, 2), "utf-8");
}

export function nowSec(): number {
    return Math.floor(Date.now() / 1000);
}
