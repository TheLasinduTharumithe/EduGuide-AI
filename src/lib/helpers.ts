export function createId(): string {
  return `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
}

export function formatPercent(value?: number): string {
  if (typeof value !== "number" || Number.isNaN(value)) return "Not available";
  return `${(value * 100).toFixed(1)}%`;
}

export function formatCurrency(value?: number): string {
  if (typeof value !== "number" || Number.isNaN(value)) return "Not available";
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

export function cleanText(input: string): string {
  return input.replace(/\s+/g, " ").trim();
}

export function truncateText(input: string, maxLength: number): string {
  if (input.length <= maxLength) return input;
  return `${input.slice(0, maxLength).trim()}...`;
}

export function sentenceSnippet(input: string, maxSentences = 3): string {
  const sentences = input
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);

  return sentences.slice(0, maxSentences).join(" ");
}

export function normalizeText(input: string): string {
  return input.toLowerCase().replace(/[^\w\s]/g, " ").replace(/\s+/g, " ").trim();
}

const GREETING_WORDS = ["hello", "hi", "hey", "good morning", "good evening"];
const EDUCATION_DOMAIN_REGEX =
  /\b(education|study|studies|course|courses|college|colleges|university|universities|campus|campuses|admission|admissions|scholarship|scholarships|tuition|major|majors|degree|degrees|academic|academics|subject|subjects|career|careers|internship|internships|research|paper|papers|machine learning|artificial intelligence|data science|exam|exams|teacher|teachers|student|students|curriculum|program|programs|software development|sdlc|algorithm|algorithms|programming|database|databases|networking|business|management|engineering|mathematics|math|science|it)\b/;

const CLEARLY_NON_EDUCATIONAL_REGEX =
  /\b(celebrity gossip|gossip|movie review|entertainment news|who won the match|sports score|lottery numbers|crypto signal|betting tips|relationship advice|dating advice|fashion trend|song lyrics|joke|roast me|political gossip)\b/;

export function isEducationDomainMessage(message: string): boolean {
  const normalized = normalizeText(message);
  if (!normalized) return false;

  if (GREETING_WORDS.some((item) => normalized.includes(item))) {
    return true;
  }

  if (EDUCATION_DOMAIN_REGEX.test(normalized)) {
    return true;
  }

  // Assume education by default unless clearly unrelated.
  return !CLEARLY_NON_EDUCATIONAL_REGEX.test(normalized);
}

export function inferGroundingHint(message: string): "college" | "wikipedia" | "openalex" | "none" {
  const normalized = normalizeText(message);

  if (/\b(research|paper|papers|journal|article|articles|publications)\b/.test(normalized)) {
    return "openalex";
  }

  if (/\b(college|colleges|university|universities|admission|admissions|tuition|fees|campus|program|programs|major|majors|degree|degrees)\b/.test(normalized)) {
    return "college";
  }

  if (/^(what is|explain|define|tell me about)/.test(normalized)) {
    return "wikipedia";
  }

  return "none";
}

export function extractTopicFromPrompt(message: string): string {
  return normalizeText(message).replace(/^(what is|explain|define|tell me about)\s+/, "").trim();
}
