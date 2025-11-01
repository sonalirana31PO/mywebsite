import { GraduationCap, Calendar } from "lucide-react";
import { resume } from "@/lib/resume-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function EducationList() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {resume.education.map((edu, index) => (
        <Card key={index} className="border-2 shadow-lg transition-all hover:shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg font-bold">
              {edu.degree}
            </CardTitle>
            <CardDescription className="text-sm font-medium">{edu.institution}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Calendar className="h-4 w-4 text-primary" />
              <time dateTime={edu.start}>{edu.start}</time>
              <span>-</span>
              <time dateTime={edu.end}>{edu.end}</time>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
