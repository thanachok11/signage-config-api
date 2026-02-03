import { Router } from "express";
import { requireAdmin } from "../middleware/requireAdmin";
import { PutConfigBodySchema } from "../schemas/signage.schema";
import { readStore, writeStore, nowSec } from "../services/store";
import type { SignageConfig } from "../types/signage";

export const signageRouter = Router();

/**
 * GET /signage/config?deviceId=DEVICE_001
 */
signageRouter.get("/config", (req, res) => {
    const deviceId = String(req.query.deviceId || "").trim();
    if (!deviceId) return res.status(400).json({ error: "MISSING_deviceId" });

    const store = readStore();
    const cfg = store[deviceId];

    if (!cfg) {
        return res.json({
            deviceId,
            exists: false,
            webUrl: "",
            videoUrl: "",
            layout: "split",
            updatedAt: nowSec(),
        });
    }

    return res.json({ deviceId, exists: true, ...cfg });
});

/**
 * PUT /signage/config (admin)
 * Header: x-admin-token
 * Body: { deviceId, webUrl?, videoUrl?, layout? }
 */
signageRouter.put("/config", requireAdmin, (req, res) => {
    const parsed = PutConfigBodySchema.safeParse(req.body);
    if (!parsed.success) {
        return res.status(400).json({ error: "INVALID_BODY", detail: parsed.error.flatten() });
    }

    const { deviceId, webUrl, videoUrl, layout } = parsed.data;

    const store = readStore();
    const prev = store[deviceId];

    const next: SignageConfig = {
        webUrl: webUrl ?? prev?.webUrl ?? "",
        videoUrl: videoUrl ?? prev?.videoUrl ?? "",
        layout: layout ?? prev?.layout ?? "split",
        updatedAt: nowSec(),
    };

    store[deviceId] = next;
    writeStore(store);

    return res.json({ ok: true, deviceId, ...next });
});

/**
 * GET /signage/configs (admin) ดูทั้งหมด
 */
signageRouter.get("/configs", requireAdmin, (_req, res) => {
    const store = readStore();
    return res.json(store);
});
