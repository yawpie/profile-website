export const animeListUrl = "https://myanimelist.net/animelist/yawpie";

export type AnimeStatus = 1 | 2 | 3 | 4 | 6;

export interface AnimeEntry {
  id: number;
  title: string;
  englishTitle: string;
  poster: string | null;
  status: AnimeStatus;
  score: number;
  watchedEpisodes: number;
  totalEpisodes: number;
}

export function getAnimeUrl(id: number) {
  return `https://myanimelist.net/anime/${id}`;
}

export function formatEpisodeProgress({ watchedEpisodes, totalEpisodes }: AnimeEntry) {
  return totalEpisodes > 0
    ? `${watchedEpisodes} / ${totalEpisodes} eps`
    : `${watchedEpisodes} eps watched`;
}

interface MyAnimeListEntry {
  anime_id: number;
  anime_title: string | number;
  anime_title_eng?: string | null;
  anime_image_path?: string | null;
  status: AnimeStatus;
  score: number;
  num_watched_episodes: number;
  anime_num_episodes: number;
  updated_at: number;
}

// The public list uses status 7 for all entries and returns up to 300 per request.
const upstreamPageSize = 300;

export async function getAnimeList(): Promise<AnimeEntry[]> {
  const entries = new Map<number, MyAnimeListEntry>();
  const signal = AbortSignal.timeout(8000);

  for (let offset = 0; ; offset += upstreamPageSize) {
    const url = new URL(`${animeListUrl}/load.json`);
    url.searchParams.set("status", "7");
    url.searchParams.set("offset", String(offset));

    const response = await fetch(url, { signal });
    if (!response.ok) {
      throw new Error(`MyAnimeList returned HTTP ${response.status}`);
    }

    const page: MyAnimeListEntry[] = await response.json();
    if (!Array.isArray(page)) {
      throw new Error("MyAnimeList did not return a list");
    }

    for (const entry of page) {
      entries.set(entry.anime_id, entry);
    }

    if (page.length < upstreamPageSize) break;
  }

  return [...entries.values()]
    .sort((a, b) => b.updated_at - a.updated_at)
    .map((entry) => ({
      id: entry.anime_id,
      title: String(entry.anime_title),
      englishTitle: entry.anime_title_eng || "",
      poster: entry.anime_image_path?.startsWith("https://cdn.myanimelist.net/")
        ? entry.anime_image_path
        : null,
      status: entry.status,
      score: entry.score,
      watchedEpisodes: entry.num_watched_episodes,
      totalEpisodes: entry.anime_num_episodes,
    }));
}
