import { Trophy } from "lucide-react";
import { resume } from "@/lib/resume-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function AchievementCards() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {resume.achievements.map((achievement, index) => (
        <Card key={index} className="border-2 shadow-lg transition-all hover:shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-start gap-2 text-lg font-bold">
              <Trophy className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
              <span className="leading-tight">{achievement.title}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {achievement.detail}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
