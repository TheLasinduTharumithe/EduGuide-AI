import type { ResearchPaper } from "@/lib/types";

const OPENALEX_BASE_URL = "https://api.openalex.org/works";

export class OpenAlexService {
  private mailto = process.env.OPENALEX_MAILTO;

  async searchPapers(topic: string, maxResults = 3): Promise<ResearchPaper[]> {
    // Optional research grounding service for academic-paper style queries.
    const resolvedTopic = topic.trim();
    if (!resolvedTopic) return [];

    const searchParams = new URLSearchParams({
      search: resolvedTopic,
      "per-page": String(maxResults)
    });

    if (this.mailto) {
      searchParams.set("mailto", this.mailto);
    }

    const response = await fetch(`${OPENALEX_BASE_URL}?${searchParams.toString()}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(8000)
    });

    if (!response.ok) {
      throw new Error(`OpenAlex API failed with status ${response.status}`);
    }

    const data = (await response.json()) as {
      results?: Array<{
        title?: string;
        publication_year?: number;
        id?: string;
        primary_location?: {
          source?: { display_name?: string };
        };
      }>;
    };

    if (!Array.isArray(data.results)) return [];

    return data.results
      .filter((paper) => Boolean(paper.title))
      .slice(0, maxResults)
      .map((paper) => ({
        title: paper.title ?? "Untitled",
        year: paper.publication_year,
        source: paper.primary_location?.source?.display_name,
        url: paper.id
      }));
  }
}
