import { NextResponse } from "next/server";
import { DEFAULT_FALLBACK_SUGGESTIONS, DOMAIN_LIMIT_MESSAGE, GENERIC_ERROR_MESSAGE } from "@/lib/constants";
import { extractTopicFromPrompt, formatCurrency, formatPercent, inferGroundingHint, isEducationDomainMessage, normalizeText } from "@/lib/helpers";
import type { ChatApiResponse, GroundingPayload } from "@/lib/types";
import { GeminiService } from "@/services/gemini.service";
import { CollegeService } from "@/services/college.service";
import { WikipediaService } from "@/services/wikipedia.service";
import { OpenAlexService } from "@/services/openalex.service";

export const runtime = "nodejs";

const geminiService = new GeminiService();
const collegeService = new CollegeService();
const wikipediaService = new WikipediaService();
const openAlexService = new OpenAlexService();

function extractStateCode(message: string): string | undefined {
  const match = normalizeText(message).match(/\bin\s+([a-z]{2})\b/);
  return match?.[1]?.toUpperCase();
}

function extractCollegeQuery(message: string): string | undefined {
  const normalized = normalizeText(message);
  const stripped = normalized
    .replace(/\b(best|top|find|show|list)\b/g, "")
    .replace(/\b(universities|university|colleges|college|in|usa|us)\b/g, "")
    .trim();
  return stripped || undefined;
}

function extractResearchTopic(message: string): string {
  return normalizeText(message)
    .replace(/\b(find|show|search|research|papers|paper|articles|on|about)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

async function buildGroundingPayload(message: string): Promise<GroundingPayload | null> {
  const hint = inferGroundingHint(message);

  // Coursework note:
  // The chatbot uses Gemini AI as its primary knowledge and reasoning engine,
  // supplemented by external APIs for structured data.
  if (hint === "college") {
    const institutions = await collegeService.search({
      query: extractCollegeQuery(message),
      stateCode: extractStateCode(message),
      perPage: 4
    });

    if (!institutions.length) return null;

    const contextText = institutions
      .map(
        (item, index) =>
          `${index + 1}. ${item.name} (${item.city ?? "N/A"}, ${item.state ?? "N/A"}) | Admission: ${formatPercent(
            item.admissionRate
          )} | In-state tuition: ${formatCurrency(item.inStateTuition)} | Net price: ${formatCurrency(item.avgNetPrice)}`
      )
      .join("\n");

    return {
      source: { label: "College Scorecard" },
      contextText: `College Scorecard data:\n${contextText}`
    };
  }

  if (hint === "wikipedia") {
    const topic = extractTopicFromPrompt(message);
    if (!topic) return null;
    const summary = await wikipediaService.getTopicSummary(topic);
    if (!summary) return null;

    return {
      source: { label: "Wikipedia", url: summary.url },
      contextText: `Wikipedia summary for "${summary.title}":\n${summary.summary}`
    };
  }

  if (hint === "openalex") {
    const researchTopic = extractResearchTopic(message) || message;
    const papers = await openAlexService.searchPapers(researchTopic, 3);
    if (!papers.length) return null;

    const contextText = papers
      .map((paper, index) => `${index + 1}. ${paper.title} (${paper.year ?? "Year N/A"}) - ${paper.source ?? "Source N/A"}`)
      .join("\n");

    return {
      source: { label: "OpenAlex" },
      contextText: `OpenAlex papers:\n${contextText}`
    };
  }

  return null;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { message?: string };
    const message = body.message?.trim() ?? "";

    if (!message) {
      return NextResponse.json(
        {
          reply: "Please type a message before sending.",
          source: { label: "Control Layer" },
          suggestions: DEFAULT_FALLBACK_SUGGESTIONS
        },
        { status: 400 }
      );
    }

    if (!isEducationDomainMessage(message)) {
      const response: ChatApiResponse = {
        reply: DOMAIN_LIMIT_MESSAGE,
        source: { label: "Control Layer" },
        suggestions: DEFAULT_FALLBACK_SUGGESTIONS
      };

      return NextResponse.json(response);
    }

    let grounding: GroundingPayload | null = null;
    try {
      grounding = await buildGroundingPayload(message);
    } catch {
      grounding = null;
    }
    const reply = await geminiService.generateEducationReply(message, grounding?.contextText);

    const response: ChatApiResponse = {
      reply,
      source: grounding?.source ?? { label: "Gemini AI" },
      suggestions: DEFAULT_FALLBACK_SUGGESTIONS,
      meta: grounding ? { groundedBy: ["Gemini AI", grounding.source.label] } : { groundedBy: ["Gemini AI"] }
    };

    return NextResponse.json(response);
  } catch (error) {
    const details = error instanceof Error ? error.message : "Unknown error";
    console.error("Chat API error:", details);

    let reply = GENERIC_ERROR_MESSAGE;
    if (/GEMINI_API_KEY is missing/i.test(details)) {
      reply = "Gemini API key is missing. Add GEMINI_API_KEY in your .env.local file and restart the Next.js server.";
    } else if (/not found|404/i.test(details) && /gemini/i.test(details)) {
      reply = "Your configured Gemini model is unavailable for this API key. Set GEMINI_MODEL=gemini-2.5-flash in .env.local and restart the server.";
    }

    const response: ChatApiResponse = {
      reply,
      source: { label: "Control Layer" },
      suggestions: DEFAULT_FALLBACK_SUGGESTIONS
    };
    return NextResponse.json(response, { status: 500 });
  }
}
