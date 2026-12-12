export type InstagramMediaType = "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";

export interface InstagramPost {
  id: string;
  caption?: string | null;
  media_type: InstagramMediaType;
  media_url: string;
  thumbnail_url?: string | null;
  permalink: string;
  timestamp: string;
}

export interface InstagramFeedResult {
  posts: InstagramPost[];
  configured: boolean;
  error?: string;
}

const DEFAULT_GRAPH_BASE_URL = "https://graph.instagram.com/v21.0";
const MEDIA_FIELDS =
  "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp";
const PLACEHOLDER_TOKEN_PATTERN = /^(your_|token_|placeholder|changeme|xxx)/i;

export function isInstagramConfigured(): boolean {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN?.trim();
  if (!token) return false;
  return !PLACEHOLDER_TOKEN_PATTERN.test(token);
}

export function getPostPreviewUrl(post: InstagramPost): string {
  if (post.media_type === "VIDEO") {
    return post.thumbnail_url || post.media_url;
  }
  return post.media_url;
}

/**
 * Fetches Instagram posts via Meta App (Instagram API with Instagram Login
 * or Instagram Graph API).
 *
 * Required env var:
 * - INSTAGRAM_ACCESS_TOKEN: Long-lived access token from Meta Developer App
 *
 * Optional env vars:
 * - INSTAGRAM_USER_ID: IG User ID (defaults to "me" for Instagram Login tokens)
 * - INSTAGRAM_GRAPH_BASE_URL: Defaults to "https://graph.instagram.com/v21.0"
 *   (set to "https://graph.facebook.com/v21.0" if using Facebook Login for Business)
 */
export async function getInstagramPosts(
  limit = 9
): Promise<InstagramFeedResult> {
  const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN?.trim();

  if (!isInstagramConfigured() || !accessToken) {
    return {
      posts: [],
      configured: false,
    };
  }

  const userId = process.env.INSTAGRAM_USER_ID?.trim() || "me";
  const baseUrl = (
    process.env.INSTAGRAM_GRAPH_BASE_URL?.trim() || DEFAULT_GRAPH_BASE_URL
  ).replace(/\/+$/, "");

  const safeLimit = Math.min(Math.max(limit, 1), 25);
  const endpoint = new URL(`${baseUrl}/${encodeURIComponent(userId)}/media`);
  endpoint.searchParams.set("fields", MEDIA_FIELDS);
  endpoint.searchParams.set("limit", String(safeLimit));
  endpoint.searchParams.set("access_token", accessToken);

  try {
    const res = await fetch(endpoint.toString(), {
      method: "GET",
      headers: { Accept: "application/json" },
    });

    if (!res.ok) {
      let message = `Meta API error: ${res.status} ${res.statusText}`;
      try {
        const errBody = await res.json();
        if (errBody?.error?.message) {
          message = errBody.error.message;
        }
      } catch {
        // Ignore JSON parse errors on non-JSON responses
      }
      console.warn(message);
      return {
        posts: [],
        configured: true,
        error: message,
      };
    }

    const payload = await res.json();
    const rawPosts: InstagramPost[] = Array.isArray(payload?.data)
      ? payload.data
      : [];

    const posts = rawPosts.filter(
      (item) => Boolean(item?.id && item?.permalink && (item?.media_url || item?.thumbnail_url))
    );

    return {
      posts,
      configured: true,
    };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch Instagram posts";
    console.warn("Instagram API request failed:", message);
    return {
      posts: [],
      configured: true,
      error: message,
    };
  }
}
