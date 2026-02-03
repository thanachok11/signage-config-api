import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { signageRouter } from "./routes/signage.routes";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/health", (_req, res) => res.json({ ok: true }));

app.use("/signage", signageRouter);

const port = Number(process.env.PORT || 5002);
app.listen(port, () => {
    console.log(`signage-config-api running on :${port}`);
});
