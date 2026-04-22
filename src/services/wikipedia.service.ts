import { cleanText, sentenceSnippet, truncateText } from "@/lib/helpers";
import type { WikipediaSummary } from "@/lib/types";

const WIKIPEDIA_SUMMARY_BASE_URL = "https://en.wikipedia.org/api/rest_v1/page/summary";

export class WikipediaService {
  async getTopicSummary(topic: string): Promise<WikipediaSummary | null> {
    // Supplementary knowledge source used only for concise factual grounding.
    const resolvedTopic = topic.trim();
    if (!resolvedTopic) return null;

    const response = await fetch(`${WIKIPEDIA_SUMMARY_BASE_URL}/${encodeURIComponent(resolvedTopic)}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(8000)
    });

    if (response.status === 404) {
      return null;
    }

    if (!response.ok) {
      throw new Error(`Wikipedia API failed with status ${response.status}`);
    }

    const data = (await response.json()) as {
      title?: string;
      extract?: string;
      content_urls?: { desktop?: { page?: string } };
      type?: string;
    };

    if (!data.extract || data.type === "disambiguation") {
      return null;
    }

    const conciseSummary = truncateText(sentenceSnippet(cleanText(data.extract), 3), 540);

    return {
      title: data.title ?? resolvedTopic,
      summary: conciseSummary,
      url: data.content_urls?.desktop?.page
    };
  }
}
