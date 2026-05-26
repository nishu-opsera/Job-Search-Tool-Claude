export type WorkType = "Remote" | "Hybrid" | "On-site";

export type SortOption = "best_match" | "most_recent" | "highest_salary";

export interface JobListing {
  id: string;
  title: string;
  company: string;
  location: string;
  workType: WorkType;
  experienceLevel: string;
  salary: {
    min: number;
    max: number;
    currency: string;
    period: "year" | "month" | "hour";
  };
  postedRelative: string;
  postedAt: string;
  matchScore: number;
  featured: boolean;
  description: string;
  skills: string[];
  benefits: string[];
  applyUrl: string;
}

export interface TokenUsage {
  inputTokens: number;
  outputTokens: number;
  cacheCreationInputTokens: number;
  cacheReadInputTokens: number;
  totalTokens: number;
  estimatedCostUsd: number;
  model: string;
}

export interface JobSearchResponse {
  jobs: JobListing[];
  usage: TokenUsage;
  requestId: string;
  generatedAt: string;
}

export interface JobSearchError {
  error: string;
  message: string;
  requestId: string;
}
