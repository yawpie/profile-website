import type { NextApiRequest, NextApiResponse } from "next";
import {
  getInstagramPosts,
  isInstagramConfigured,
  type InstagramFeedResult,
} from "@/lib/instagram";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<InstagramFeedResult | { error: string }>
) {
  if (!isInstagramConfigured()) {
    return res.status(404).json({ error: "Not found" });
  }

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const rawLimit = Array.isArray(req.query.limit)
    ? req.query.limit[0]
    : req.query.limit;
  const parsedLimit = rawLimit ? Number.parseInt(rawLimit, 10) : 9;
  const limit = Number.isFinite(parsedLimit) ? parsedLimit : 9;

  const result = await getInstagramPosts(limit);

  res.setHeader(
    "Cache-Control",
    "public, s-maxage=1800, stale-while-revalidate=3600"
  );

  return res.status(200).json(result);
}
