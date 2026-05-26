export const ROLE_FUNCTIONS = [
  "Engineering",
  "Product",
  "Design",
  "Data & Analytics",
  "Marketing",
  "Sales",
  "Customer Success",
  "Operations",
  "Finance",
  "Human Resources",
  "Legal & Compliance",
  "Executive",
] as const;

export const EXPERIENCE_LEVELS = [
  "Intern",
  "Entry Level",
  "Junior",
  "Mid Level",
  "Senior",
  "Lead",
  "Staff / Principal",
  "Manager",
  "Director",
  "VP",
  "C-Suite",
] as const;

export const COUNTRIES = [
  "United States",
  "Canada",
  "United Kingdom",
  "Germany",
  "France",
  "Netherlands",
  "Ireland",
  "India",
  "Singapore",
  "Australia",
  "Japan",
  "Brazil",
  "United Arab Emirates",
  "Remote (Global)",
] as const;

export const WORK_TYPES = ["Remote", "Hybrid", "On-site"] as const;

export interface QuickChip {
  id: string;
  label: string;
  filters: {
    title?: string;
    roleFunction?: (typeof ROLE_FUNCTIONS)[number];
    experienceLevel?: (typeof EXPERIENCE_LEVELS)[number];
    skills?: string;
    country?: (typeof COUNTRIES)[number];
    workType?: (typeof WORK_TYPES)[number];
  };
}

export const QUICK_CHIPS: QuickChip[] = [
  {
    id: "us-engineer",
    label: "US Engineer",
    filters: {
      title: "Software Engineer",
      roleFunction: "Engineering",
      country: "United States",
    },
  },
  {
    id: "remote-data-scientist",
    label: "Remote Data Scientist",
    filters: {
      title: "Data Scientist",
      roleFunction: "Data & Analytics",
      country: "Remote (Global)",
      workType: "Remote",
    },
  },
  {
    id: "senior-pm",
    label: "Senior Product Manager",
    filters: {
      title: "Product Manager",
      roleFunction: "Product",
      experienceLevel: "Senior",
    },
  },
  {
    id: "uk-designer",
    label: "UK Designer",
    filters: {
      title: "Product Designer",
      roleFunction: "Design",
      country: "United Kingdom",
    },
  },
  {
    id: "india-fullstack",
    label: "India Full-Stack",
    filters: {
      title: "Full-Stack Engineer",
      roleFunction: "Engineering",
      country: "India",
      skills: "React, Node.js, TypeScript",
    },
  },
  {
    id: "remote-devops",
    label: "Remote DevOps",
    filters: {
      title: "DevOps Engineer",
      roleFunction: "Engineering",
      country: "Remote (Global)",
      workType: "Remote",
      skills: "AWS, Kubernetes, Terraform",
    },
  },
  {
    id: "ml-engineer",
    label: "ML Engineer",
    filters: {
      title: "Machine Learning Engineer",
      roleFunction: "Data & Analytics",
      experienceLevel: "Mid Level",
    },
  },
  {
    id: "exec-cto",
    label: "CTO / Tech Exec",
    filters: {
      title: "Chief Technology Officer",
      roleFunction: "Executive",
      experienceLevel: "C-Suite",
    },
  },
];

// Prices in USD per million tokens (approximate public pricing as of 2026).
// Used only for an informational cost estimate shown in the UI.
export const MODEL_PRICING: Record<
  string,
  { input: number; output: number; cacheWrite: number; cacheRead: number }
> = {
  "claude-opus-4-7": { input: 15, output: 75, cacheWrite: 18.75, cacheRead: 1.5 },
  "claude-sonnet-4-6": { input: 3, output: 15, cacheWrite: 3.75, cacheRead: 0.3 },
  "claude-haiku-4-5-20251001": { input: 1, output: 5, cacheWrite: 1.25, cacheRead: 0.1 },
};

export const DEFAULT_MODEL = "claude-sonnet-4-6";

export const JOBS_PER_SEARCH = 6;
