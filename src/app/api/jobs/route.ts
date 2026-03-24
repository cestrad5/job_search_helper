import { NextResponse } from "next/server";

const RAPID_API_KEY = process.env.RAPIDAPI_KEY || "";
const RAPID_API_HOST = "jsearch.p.rapidapi.com";

// We'll mock the response if no API key is provided for demonstration.
const MOCK_DATA = [
  {
    employer_name: "TechNova Solutions",
    job_title: "Senior Full-Stack Developer",
    job_apply_link: "https://example.com/apply/1",
  },
  {
    employer_name: "CloudScale Inc",
    job_title: "Remote DevOps Engineer",
    job_apply_link: "https://example.com/apply/2",
  },
  {
    employer_name: "DataMinds",
    job_title: "Machine Learning Engineer - Telework",
    job_apply_link: "https://example.com/apply/3",
  },
  {
    employer_name: "CyberShield Global",
    job_title: "Cybersecurity Architect",
    job_apply_link: "https://example.com/apply/4",
  },
  {
    employer_name: "InnoWeb",
    job_title: "Front-End Developer (React)",
    job_apply_link: "https://example.com/apply/5",
  },
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const profile = searchParams.get("profile") || "Software Engineer";
  const seniority = searchParams.get("seniority") || "Mid";
  
  // Mandatory "Remote" filter
  const query = `${seniority} ${profile} Remote`;

  if (!RAPID_API_KEY) {
    // Return mock data if no key is present to keep MVP working out-of-the-box
    return NextResponse.json({
      status: "mock",
      message: "No RAPIDAPI_KEY found, returning mock data. Add your key to .env.local",
      data: MOCK_DATA.map((job) => ({
        ...job,
        job_title: `[MOCK] ${seniority} ${profile}`,
      })),
    });
  }

  try {
    const url = `https://jsearch.p.rapidapi.com/search?query=${encodeURIComponent(query)}&page=1&num_pages=6`;
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "x-rapidapi-key": RAPID_API_KEY,
        "x-rapidapi-host": RAPID_API_HOST,
      },
    });

    if (!response.ok) {
      throw new Error(`RapidAPI error: ${response.statusText}`);
    }

    const result = await response.json();
    
    // Process results to match our table columns and limit to 40 max
    const jobs = result.data.slice(0, 40).map((job: any) => ({
      employer_name: job.employer_name,
      job_title: job.job_title,
      job_apply_link: job.job_apply_link,
    }));

    return NextResponse.json({ status: "success", data: jobs });

  } catch (error: any) {
    console.error("API Route Error:", error);
    return NextResponse.json(
      { status: "error", message: error.message || "Failed to fetch jobs" },
      { status: 500 }
    );
  }
}
