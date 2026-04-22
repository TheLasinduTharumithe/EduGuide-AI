import { GoogleGenerativeAI } from "@google/generative-ai";
import { EDU_GUIDE_SYSTEM_PROMPT } from "@/lib/prompts";

export class GeminiService {
  private apiKey = process.env.GEMINI_API_KEY ?? process.env.GOOGLE_API_KEY;
  private modelName = process.env.GEMINI_MODEL ?? "gemini-2.5-flash";

  private normalizeModelName(name: string): string {
    return name.replace(/^models\//, "").trim();
  }

  private candidateModels(): string[] {
    const normalizedConfigured = this.normalizeModelName(this.modelName);
    return Array.from(new Set([normalizedConfigured, "gemini-2.5-flash", "gemini-2.0-flash", "gemini-flash-latest"]));
  }

  async generateEducationReply(userMessage: string, groundingContext?: string): Promise<string> {
    if (!this.apiKey) {
      throw new Error("GEMINI_API_KEY is missing.");
    }

    const client = new GoogleGenerativeAI(this.apiKey);

    const prompt = groundingContext
      ? `Student question: ${userMessage}

Use this optional factual context if helpful:
${groundingContext}

Generate a clear education-focused response.`
      : `Student question: ${userMessage}

Generate a clear education-focused response.`;
    let lastError: string | null = null;

    for (const candidateModel of this.candidateModels()) {
      try {
        const model = client.getGenerativeModel({
          model: candidateModel,
          systemInstruction: EDU_GUIDE_SYSTEM_PROMPT
        });

        const result = await model.generateContent(prompt);
        const text = result.response.text().trim();
        if (text) return text;
        lastError = `Empty response from model ${candidateModel}.`;
      } catch (error) {
        const message = error instanceof Error ? error.message : "Unknown Gemini error";
        lastError = message;
        continue;
      }
    }

    throw new Error(`Gemini generation failed. ${lastError ?? "No valid response."}`);
  }
}
