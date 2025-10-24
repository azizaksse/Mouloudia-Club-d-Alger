import Parser from "rss-parser";
import type { Item as RssParserItem } from "rss-parser";

import { fetchNewsApiArticles } from "@/lib/news/providers/newsApi";

export type NewsArticle = {
  title: string;
  link: string;
  isoDate?: string;
  summary?: string;
  source: string;
  imageUrl?: string;
};

const FEED_URLS = [
  "https://www.algerie360.com/tag/mca/feed/",
  "https://www.algerie360.com/tag/mouloudia-alger/feed/",
  "https://www.elmoudjaweb.com/category/sports/mca/feed/",
  "https://news.google.com/rss/search?q=site:lfp.dz&hl=ar&gl=DZ&ceid=DZ:ar",
];

const parser = new Parser({
  headers: {
    "user-agent":
      "MCA-Club-News/1.0 (+https://mouloudia1921.com; mailto:contact@mouloudia1921.com)",
  },
});

export async function getLatestNews(limit = 6): Promise<NewsArticle[]> {
  try {
    const apiArticles = await fetchNewsApiArticles(limit);
    if (apiArticles.length) {
      return apiArticles.slice(0, limit);
    }

    const feeds = await Promise.all(
      FEED_URLS.map(async (url) => {
        try {
          return await parser.parseURL(url);
        } catch {
          return { items: [], title: url } as Parser.Output<unknown>;
        }
      })
    );

    const articles = feeds
      .flatMap((feed, index) =>
        feed.items.map((item) => ({
          title: item.title ?? "MCA News",
          link: item.link ?? "#",
          isoDate: item.isoDate,
          summary: item.contentSnippet ?? item.content?.slice(0, 140),
          source: feed.title ?? FEED_URLS[index],
          imageUrl: extractImage(getItemContent(item)),
        }))
      )
      .filter((article) => article.link !== "#");

    const deduped = dedupeByLink(articles);

    return deduped
      .sort(
        (a, b) =>
          new Date(b.isoDate ?? 0).getTime() - new Date(a.isoDate ?? 0).getTime()
      )
      .slice(0, limit);
  } catch (error) {
    console.error("Failed to load MCA news feed", error);
    return [];
  }
}

function dedupeByLink(articles: NewsArticle[]): NewsArticle[] {
  const seen = new Set<string>();
  return articles.filter((article) => {
    if (seen.has(article.link)) {
      return false;
    }
    seen.add(article.link);
    return true;
  });
}

function extractImage(content?: string): string | undefined {
  if (!content) {
    return undefined;
  }

  const match = content.match(/<img[^>]*src=["']([^"']+)["'][^>]*>/i);
  return match?.[1];
}

function getItemContent(item: RssParserItem): string | undefined {
  if (item.content) {
    return item.content;
  }

  const encoded = (item as Record<string, unknown>)["content:encoded"];
  return typeof encoded === "string" ? encoded : undefined;
}
