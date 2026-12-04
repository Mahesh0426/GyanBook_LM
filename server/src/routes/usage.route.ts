import { Router } from "express";
import { getLlmUsage } from "../lib/llm-limit.js";
import { requireAuth } from "../middleware/require-auth.middleware.js";
import { asyncHandler } from "../utils/async-handlers.js";

export const usageRoutes = Router();

usageRoutes.use(requireAuth);
usageRoutes.get(
  "/",
  asyncHandler(async (_req, res) => {
    res.json(await getLlmUsage());
  }),
);
