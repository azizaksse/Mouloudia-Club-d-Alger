import type { NewsArticle } from "@/lib/news";

const NEWSDATA_ENDPOINT =
  process.env.NEWSDATA_ENDPOINT ?? "https://newsdata.io/api/1/news";

const DEFAULT_QUERY =
  '("مولودية الجزائر" OR "مولودية الجزائرية" OR "MC Alger" OR "Mouloudia Club d\'Alger" OR "MCA Club")';

type NewsdataResponse = {
  status?: string;
  totalResults?: number;
  results?: Array<{
    title?: string | null;
    link?: string | null;
    description?: string | null;
    content?: string | null;
    pubDate?: string | null;
    source_id?: string | null;
    image_url?: string | null;
    language?: string | null;
    country?: string | null;
    category?: string[] | null;
  }>;
};

export async function fetchNewsApiArticles(limit: number): Promise<NewsArticle[]> {
  const apiKey =
    process.env.NEWSDATA_API_KEY ??
    process.env.NEWS_API_KEY ??
    process.env.NEXT_PUBLIC_NEWS_API_KEY;

  if (!apiKey) {
    return [];
  }

  const params = new URLSearchParams({
    apikey: apiKey,
    q: DEFAULT_QUERY,
    language: "ar,fr",
    category: "sports",
    image: "1",
  });

  let response: Response;
  try {
    response = await fetch(`${NEWSDATA_ENDPOINT}?${params.toString()}`, {
      next: { revalidate: 1800 },
    });
  } catch (error) {
    console.error("Newsdata request failed to reach the server", error);
    return [];
  }

  if (!response.ok) {
    console.error("Newsdata request failed", response.status, response.statusText);
    return [];
  }

  const payload = (await response.json()) as NewsdataResponse;

  if (payload.status !== "success") {
    console.error("Newsdata returned non-success status", payload.status);
    return [];
  }

  if (!payload.results?.length) {
    return [];
  }

  return payload.results
    .filter((article): article is NonNullable<typeof payload.results>[number] => Boolean(article?.link))
    .map((article) => ({
      title: article.title ?? "أخبار مولودية الجزائر",
      link: article.link!,
      isoDate: article.pubDate ?? undefined,
      summary: article.description ?? article.content ?? undefined,
      source: article.source_id ?? "newsdata.io",
      imageUrl: normalizeImageUrl(article.image_url),
    }))
    .slice(0, limit);
}

function normalizeImageUrl(url?: string | null): string | undefined {
  if (!url) {
    return undefined;
  }

  if (url.startsWith("//")) {
    return `https:${url}`;
  }

  if (url.startsWith("http://")) {
    return url.replace("http://", "https://");
  }

  return url;
}
