import { createHmac } from "node:crypto";
import { connectToDatabase } from "@/lib/mongodb/connect";
import { RateLimit } from "@/models/security/RateLimit";

let expiryIndexPromise: Promise<string> | null = null;

function getClientAddress(request: Request) {
  const forwardedAddress = request.headers
    .get("x-forwarded-for")
    ?.split(",")
    .at(-1)
    ?.trim();
  const realAddress = request.headers.get("x-real-ip")?.trim();
  const address = realAddress || forwardedAddress;

  if (address) return address;
  return process.env.NODE_ENV === "production" ? null : "local-development";
}

function isDuplicateKeyError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === 11000
  );
}

async function ensureExpiryIndex() {
  if (!expiryIndexPromise) {
    expiryIndexPromise = RateLimit.collection.createIndex(
      { expiresAt: 1 },
      { expireAfterSeconds: 0 },
    );
  }

  try {
    await expiryIndexPromise;
  } catch (error) {
    expiryIndexPromise = null;
    throw error;
  }
}

export async function consumeRateLimit(
  request: Request,
  policy: { scope: string; maxRequests: number; windowMs: number },
) {
  const address = getClientAddress(request);
  if (!address) {
    throw new Error("Client IP address is unavailable for rate limiting.");
  }

  const secret = process.env.RATE_LIMIT_SECRET || process.env.MONGODB_URI;
  if (!secret) {
    throw new Error("A rate limit HMAC secret is not configured.");
  }

  await connectToDatabase();
  await ensureExpiryIndex();

  const now = Date.now();
  const windowStart = Math.floor(now / policy.windowMs) * policy.windowMs;
  const expiresAt = new Date(windowStart + policy.windowMs);
  const addressHash = createHmac("sha256", secret)
    .update(`portfolio-rate-limit:${policy.scope}:`)
    .update(address)
    .digest("hex");
  const bucketId = `${windowStart}:${addressHash}`;

  let record;
  try {
    record = await RateLimit.findOneAndUpdate(
      { _id: bucketId },
      {
        $inc: { count: 1 },
        $setOnInsert: { expiresAt },
      },
      { upsert: true, new: true },
    ).lean();
  } catch (error) {
    if (!isDuplicateKeyError(error)) throw error;

    record = await RateLimit.findOneAndUpdate(
      { _id: bucketId },
      { $inc: { count: 1 } },
      { new: true },
    ).lean();
  }

  if (!record) {
    throw new Error("Failed to record rate limit.");
  }

  return {
    allowed: record.count <= policy.maxRequests,
    retryAfterSeconds: Math.max(
      1,
      Math.ceil((expiresAt.getTime() - now) / 1000),
    ),
  };
}
