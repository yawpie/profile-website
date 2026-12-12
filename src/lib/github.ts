export interface Repo {
  name: string;
  description: string | null;
  url: string;
  stargazerCount: number;
  forkCount: number;
  primaryLanguage?: {
    name: string;
    color: string;
  } | null;
}

export async function getPinnedRepos(): Promise<Repo[]> {
  if (!process.env.GITHUB_TOKEN) {
    console.warn("GITHUB_TOKEN is not set; returning empty repository list.");
    return [];
  }

  const query = `
    {
      user(login: "yawpie") {
        pinnedItems(first: 6, types: REPOSITORY) {
          nodes {
            ... on Repository {
              name
              description
              url
              stargazerCount
              forkCount
              primaryLanguage {
                name
                color
              }
            }
          }
        }
      }
    }
  `;

  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query }),
    });

    if (!res.ok) {
      console.warn(`GitHub API error: ${res.status} ${res.statusText}`);
      return [];
    }

    const data = await res.json();

    if (data.errors) {
      console.warn("GitHub GraphQL Errors:", data.errors);
      return [];
    }

    return data?.data?.user?.pinnedItems?.nodes ?? [];
  } catch (error) {
    console.warn("Failed to fetch pinned repositories:", error);
    return [];
  }
}
