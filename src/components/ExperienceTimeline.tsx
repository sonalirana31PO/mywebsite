import { Building } from "lucide-react";
import { resume } from "@/lib/resume-data";

function formatDate(dateStr: string): string {
  if (dateStr === "Present") return "Present";
  const [year, month] = dateStr.split("-");
  const date = new Date(parseInt(year), parseInt(month) - 1);
  return date.toLocaleDateString("en-US", { year: "numeric", month: "short" });
}

export function ExperienceTimeline() {
  return (
    <div className="relative space-y-8 border-l-2 border-border pl-8">
      {resume.experience.map((exp, index) => (
        <div key={index} className="relative">
          {/* Timeline dot */}
          <div className="absolute -left-[41px] top-1 flex h-4 w-4 items-center justify-center rounded-full border-4 border-background bg-primary" />

          <div className="space-y-3">
            <p className="text-sm font-medium text-muted-foreground">
              {formatDate(exp.start)} - {formatDate(exp.end)}
            </p>

            <h3 className="text-xl font-bold tracking-tight">{exp.role}</h3>

            <p className="flex items-center gap-2 text-base font-semibold">
              <Building className="h-4 w-4 text-primary" />
              {exp.company} — {exp.location}
            </p>

            <ul className="ml-5 list-disc space-y-1 text-sm leading-normal text-muted-foreground">
              {exp.bullets.map((bullet, bulletIndex) => (
                <li key={bulletIndex}>{bullet}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}
