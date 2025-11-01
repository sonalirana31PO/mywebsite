"use client";

import { useState } from "react";
import { resume } from "@/lib/resume-data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export function SkillChips() {
  return (
    <Card className="border-2 shadow-lg">
      <CardContent className="p-8">
        <div className="flex flex-wrap gap-2">
          {resume.skills.map((skill, index) => (
            <Badge
              key={index}
              variant="secondary"
              className="bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary hover:bg-primary/20"
            >
              {skill}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
