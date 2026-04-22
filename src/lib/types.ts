export type SourceLabel = "Gemini AI" | "Wikipedia" | "College Scorecard" | "OpenAlex" | "Hybrid Knowledge Layer" | "Control Layer";

export type MessageRole = "user" | "assistant";

export interface SourceTag {
  label: SourceLabel;
  url?: string;
}

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  source?: SourceTag;
  createdAt: string;
}

export interface ChatApiResponse {
  reply: string;
  source?: SourceTag;
  suggestions?: string[];
  meta?: {
    groundedBy?: string[];
  };
}

export interface InstitutionRecord {
  id: number;
  name: string;
  city?: string;
  state?: string;
  admissionRate?: number;
  avgNetPrice?: number;
  inStateTuition?: number;
  outStateTuition?: number;
  programHighlights: string[];
}

export interface WikipediaSummary {
  title: string;
  summary: string;
  url?: string;
}

export interface ResearchPaper {
  title: string;
  year?: number;
  source?: string;
  url?: string;
}

export interface GroundingPayload {
  source: SourceTag;
  contextText: string;
}
