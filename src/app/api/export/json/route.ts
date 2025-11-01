import { NextResponse } from "next/server";
import { resume } from "@/lib/resume-data";

export async function GET() {
  const exportData = {
    person: resume.person,
    summary: resume.summary,
    achievements: resume.achievements,
    experience: resume.experience,
    education: resume.education,
    training: resume.training,
    skills: resume.skills,
    certifications: resume.certifications,
    languages: resume.languages,
    volunteering: resume.volunteering,
  };

  const json = JSON.stringify(exportData, null, 2);

  return new NextResponse(json, {
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": "attachment; filename=sonali-rana-resume.json",
    },
  });
}
