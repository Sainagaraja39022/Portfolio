export type Profile = {
  name: string;
  headline: string;
  location: string | null;
  summary: string;
  employment_start: string;
  employment_end: string | null;
  experience_years: string;
  vehicle_models: string | null;
  coverage_improvement: string | null;
  current_role: string | null;
  availability: string | null;
};

export type EducationEntry = {
  degree: string;
  institution: string | null;
  completion_year: number | null;
  grade: string | null;
  details: string | null;
};

export type Skill = {
  name: string;
  category: string;
};

export type ExperienceEntry = {
  role: string;
  organization: string;
  period: string | null;
  summary: string;
  technologies: string[];
  responsibilities: string[];
  current: boolean;
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  repository_url: string | null;
  demo_url: string | null;
  category: string;
  period: string | null;
  role: string | null;
  problem: string | null;
  contributions: string[];
  approach: string | null;
  results: string | null;
  image: string | null;
  metrics: string[];
};

export type Achievement = {
  title: string;
  description: string;
  date: string | null;
  verification_url: string | null;
  category: string | null;
};

export type Principle = {
  title: string;
  description: string;
};

export type Portfolio = {
  profile: Profile;
  education: EducationEntry[];
  skills: Skill[];
  experience: ExperienceEntry[];
  projects: Project[];
  achievements: Achievement[];
  principles: Principle[];
  interests: string[];
};

export type PortfolioResult =
  | { data: Portfolio; error: null }
  | { data: null; error: string };

export async function getPortfolio(): Promise<PortfolioResult> {
  const baseUrl = (
    process.env.PORTFOLIO_API_URL ?? "http://127.0.0.1:8000"
  ).replace(/\/+$/, "");

  let response: Response;
  try {
    response = await fetch(`${baseUrl}/api/v1/portfolio`, {
      cache: "no-store",
    });
  } catch (error) {
    if (!(error instanceof TypeError)) {
      throw error;
    }
    return {
      data: null,
      error: "The portfolio API is unavailable. Start the backend and refresh.",
    };
  }

  if (!response.ok) {
    return {
      data: null,
      error: `The portfolio API returned HTTP ${response.status}.`,
    };
  }

  return { data: await response.json(), error: null };
}
