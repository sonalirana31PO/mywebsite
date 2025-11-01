"use client";

import { Mail, Phone, Linkedin, Copy, Check } from "lucide-react";
import { useState } from "react";
import { resume } from "@/lib/resume-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export function ContactCard() {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="mb-8 max-w-md text-base text-muted-foreground mx-auto">
        I'm always open to discussing new products, projects, or partnership opportunities.
        Feel free to reach out!
      </p>

      <div className="flex flex-wrap justify-center gap-4">
        <Button size="lg" className="gap-2 font-bold shadow-lg shadow-primary/20" asChild>
          <a href={`mailto:${resume.person.email}`}>
            <Mail className="h-4 w-4" />
            Email Me
          </a>
        </Button>
        <Button
          variant="outline"
          size="lg"
          className="gap-2 border-2 font-bold"
          asChild
        >
          <a href={resume.person.linkedin} target="_blank" rel="noopener noreferrer">
            <Linkedin className="h-4 w-4" />
            LinkedIn
          </a>
        </Button>
      </div>

      <p className="mt-12 text-xs text-muted-foreground">
        © {new Date().getFullYear()} {resume.person.name}. All Rights Reserved.
      </p>
    </div>
  );
}
