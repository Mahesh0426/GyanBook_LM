import prisma from "./db.js";
import { RateLimitError } from "../types/app-error.js";

/**
 * Global daily cap on LLM-backed actions, shared by ALL accounts combined.
 * Override with the DAILY_LLM_LIMIT env var.
 */
export const DAILY_LLM_LIMIT = Number(process.env.DAILY_LLM_LIMIT ?? 10);

// Arbitrary constant key for the Postgres advisory lock that serialises quota checks
const QUOTA_LOCK_KEY = 74_201_001;

export type LlmUsageKind = "CHAT" | "ARTIFACT";

/** The "day" is a UTC calendar day: it resets at 00:00 UTC. */
function startOfUtcDay(now = new Date()) {
  return new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()),
  );
}

function nextResetAt(now = new Date()) {
  const start = startOfUtcDay(now);
  return new Date(start.getTime() + 24 * 60 * 60 * 1000);
}

/** Current usage for today, for display in the UI. */
export async function getLlmUsage() {
  const used = await prisma.llmUsage.count({
    where: { createdAt: { gte: startOfUtcDay() } },
  });

  return {
    used: Math.min(used, DAILY_LLM_LIMIT),
    limit: DAILY_LLM_LIMIT,
    remaining: Math.max(DAILY_LLM_LIMIT - used, 0),
    resetsAt: nextResetAt().toISOString(),
  };
}

/**
 * Atomically reserves one LLM call from today's global quota.
 * Throws a 429 RateLimitError when the daily limit has been reached.
 *
 * The check + insert runs in a transaction holding a Postgres advisory lock,
 * so concurrent requests cannot both squeeze under the limit.
 */
export async function reserveLlmCall(userId: string, kind: LlmUsageKind) {
  await prisma.$transaction(async (tx) => {
    await tx.$executeRaw`SELECT pg_advisory_xact_lock(${QUOTA_LOCK_KEY})`;

    const used = await tx.llmUsage.count({
      where: { createdAt: { gte: startOfUtcDay() } },
    });

    if (used >= DAILY_LLM_LIMIT) {
      throw new RateLimitError(
        `Daily AI limit reached (${DAILY_LLM_LIMIT} requests per day across all accounts). It resets at 00:00 UTC.`,
        { limit: DAILY_LLM_LIMIT, resetsAt: nextResetAt().toISOString() },
      );
    }

    await tx.llmUsage.create({ data: { userId, kind } });
  });
}
