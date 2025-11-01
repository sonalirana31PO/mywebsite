import { BookOpen, Calendar } from "lucide-react";
import { resume } from "@/lib/resume-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

function formatDate(dateStr: string): string {
  if (dateStr === "Present") return "Present";
  const [year, month] = dateStr.split("-");
  if (!month) return year;
  const date = new Date(parseInt(year), parseInt(month) - 1);
  return date.toLocaleDateString("en-US", { year: "numeric", month: "short" });
}

export function TrainingList() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {resume.training.map((training, index) => (
        <Card key={index} className="border-2 shadow-lg transition-all hover:shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg font-bold">
              <BookOpen className="h-5 w-5 text-primary" />
              {training.name}
            </CardTitle>
            <CardDescription className="text-sm font-medium">
              {training.provider}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Calendar className="h-4 w-4 text-primary" />
              <time dateTime={training.start}>{formatDate(training.start)}</time>
              <span>-</span>
              <time dateTime={training.end}>{formatDate(training.end)}</time>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
