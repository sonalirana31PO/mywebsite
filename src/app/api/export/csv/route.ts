import { NextResponse } from "next/server";
import { resume } from "@/lib/resume-data";

function escapeCSV(str: string): string {
  if (str.includes(",") || str.includes('"') || str.includes("\n")) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export async function GET() {
  const sections: string[] = [];

  // Experience section
  sections.push("=== EXPERIENCE ===");
  sections.push("Role,Company,Location,Start Date,End Date,Responsibilities");
  resume.experience.forEach((exp) => {
    const responsibilities = exp.bullets.join("; ");
    sections.push(
      [
        escapeCSV(exp.role),
        escapeCSV(exp.company),
        escapeCSV(exp.location),
        exp.start,
        exp.end,
        escapeCSV(responsibilities),
      ].join(",")
    );
  });
  sections.push("");

  // Education section
  sections.push("=== EDUCATION ===");
  sections.push("Degree,Institution,Start,End");
  resume.education.forEach((edu) => {
    sections.push(
      [
        escapeCSV(edu.degree),
        escapeCSV(edu.institution),
        edu.start,
        edu.end,
      ].join(",")
    );
  });
  sections.push("");

  // Skills section
  sections.push("=== SKILLS ===");
  sections.push("Skill");
  resume.skills.forEach((skill) => {
    sections.push(escapeCSV(skill));
  });
  sections.push("");

  // Certifications section
  sections.push("=== CERTIFICATIONS ===");
  sections.push("Name,Issuer");
  resume.certifications.forEach((cert) => {
    sections.push([escapeCSV(cert.name), escapeCSV(cert.issuer)].join(","));
  });
  sections.push("");

  // Languages section
  sections.push("=== LANGUAGES ===");
  sections.push("Language,Level");
  resume.languages.forEach((lang) => {
    sections.push([escapeCSV(lang.name), escapeCSV(lang.level)].join(","));
  });
  sections.push("");

  // Achievements section
  sections.push("=== ACHIEVEMENTS ===");
  sections.push("Title,Detail");
  resume.achievements.forEach((achievement) => {
    sections.push([escapeCSV(achievement.title), escapeCSV(achievement.detail)].join(","));
  });
  sections.push("");

  // Training section
  sections.push("=== TRAINING ===");
  sections.push("Name,Provider,Start,End");
  resume.training.forEach((training) => {
    sections.push(
      [
        escapeCSV(training.name),
        escapeCSV(training.provider),
        training.start,
        training.end,
      ].join(",")
    );
  });
  sections.push("");

  // Volunteering section
  sections.push("=== VOLUNTEERING ===");
  sections.push("Role,Organization,Location,Start,End,Responsibilities");
  resume.volunteering.forEach((vol) => {
    const responsibilities = vol.bullets.join("; ");
    sections.push(
      [
        escapeCSV(vol.role),
        escapeCSV(vol.organization),
        escapeCSV(vol.location),
        vol.start,
        vol.end,
        escapeCSV(responsibilities),
      ].join(",")
    );
  });

  const csv = sections.join("\n");

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": "attachment; filename=sonali-rana-resume.csv",
    },
  });
}
