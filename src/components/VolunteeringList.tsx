import { Heart, Building } from "lucide-react";
import { resume } from "@/lib/resume-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function formatDate(dateStr: string): string {
  if (dateStr === "Present") return "Present";
  // Handle year-only dates
  if (dateStr.length === 4) return dateStr;
  const [year, month] = dateStr.split("-");
  if (!month) return year;
  const date = new Date(parseInt(year), parseInt(month) - 1);
  return date.toLocaleDateString("en-US", { year: "numeric", month: "short" });
}

export function VolunteeringList() {
  return (
    <div className="space-y-6">
      {resume.volunteering.map((vol, index) => (
        <Card key={index} className="border-2 shadow-lg">
          <CardHeader>
            <div className="space-y-3">
              <CardTitle className="flex items-start gap-2 text-xl font-bold">
                <Heart className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span>{vol.role}</span>
              </CardTitle>

              <p className="flex items-center gap-2 text-base font-semibold">
                <Building className="h-4 w-4 text-primary" />
                {vol.organization} — {vol.location}
              </p>

              <p className="text-sm font-medium text-muted-foreground">
                {formatDate(vol.start)} - {formatDate(vol.end)}
              </p>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="ml-5 list-disc space-y-1 text-sm leading-normal text-muted-foreground">
              {vol.bullets.map((bullet, bulletIndex) => (
                <li key={bulletIndex}>{bullet}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
