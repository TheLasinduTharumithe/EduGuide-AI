import type { InstitutionRecord } from "@/lib/types";

const COLLEGE_SCORECARD_BASE_URL = "https://api.data.gov/ed/collegescorecard/v1/schools.json";
const DEFAULT_FIELDS = [
  "id",
  "school.name",
  "school.city",
  "school.state",
  "latest.admissions.admission_rate.overall",
  "latest.cost.avg_net_price.overall",
  "latest.cost.tuition.in_state",
  "latest.cost.tuition.out_of_state"
].join(",");

interface SearchCollegeOptions {
  query?: string;
  stateCode?: string;
  perPage?: number;
}

function getNestedValue<T>(input: Record<string, unknown>, path: string): T | undefined {
  const direct = input[path] as T | undefined;
  if (typeof direct !== "undefined") return direct;

  return path.split(".").reduce<unknown>((acc, key) => {
    if (!acc || typeof acc !== "object") return undefined;
    return (acc as Record<string, unknown>)[key];
  }, input) as T | undefined;
}

export class CollegeService {
  private apiKey = process.env.COLLEGE_SCORECARD_API_KEY;

  private normalize(item: Record<string, unknown>): InstitutionRecord {
    return {
      id: getNestedValue<number>(item, "id") ?? 0,
      name: getNestedValue<string>(item, "school.name") ?? "Unknown institution",
      city: getNestedValue<string>(item, "school.city"),
      state: getNestedValue<string>(item, "school.state"),
      admissionRate: getNestedValue<number>(item, "latest.admissions.admission_rate.overall"),
      avgNetPrice: getNestedValue<number>(item, "latest.cost.avg_net_price.overall"),
      inStateTuition: getNestedValue<number>(item, "latest.cost.tuition.in_state"),
      outStateTuition: getNestedValue<number>(item, "latest.cost.tuition.out_of_state"),
      programHighlights: []
    };
  }

  async search(options: SearchCollegeOptions): Promise<InstitutionRecord[]> {
    if (!this.apiKey) return [];

    const params = new URLSearchParams({
      api_key: this.apiKey,
      fields: DEFAULT_FIELDS,
      per_page: String(options.perPage ?? 5)
    });

    if (options.query) params.set("school.name", options.query);
    if (options.stateCode) params.set("school.state", options.stateCode);

    const response = await fetch(`${COLLEGE_SCORECARD_BASE_URL}?${params.toString()}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(9000)
    });

    if (!response.ok) {
      throw new Error(`College Scorecard API failed with status ${response.status}`);
    }

    const data = (await response.json()) as { results?: Record<string, unknown>[] };
    if (!Array.isArray(data.results)) return [];

    return data.results.map((item) => this.normalize(item));
  }
}
