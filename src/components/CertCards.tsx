import { Award } from "lucide-react";
import { resume } from "@/lib/resume-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function CertCards() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {resume.certifications.map((cert, index) => (
        <Card key={index} className="border-2 shadow-lg transition-all hover:shadow-xl">
          <CardHeader>
            <CardDescription className="text-sm font-medium text-muted-foreground">
              {cert.issuer}
            </CardDescription>
            <CardTitle className="text-base font-bold leading-tight">
              {cert.name}
            </CardTitle>
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}
