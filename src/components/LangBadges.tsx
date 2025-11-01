import { Languages } from "lucide-react";
import { resume } from "@/lib/resume-data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export function LangBadges() {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex flex-wrap items-center gap-4">
          <Languages className="h-6 w-6 text-muted-foreground" />
          {resume.languages.map((lang, index) => (
            <div key={index} className="flex items-center gap-2">
              <span className="font-medium">{lang.name}</span>
              <Badge variant="outline">{lang.level}</Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
