"use client";

import { Mail, Phone, MapPin, Linkedin, Copy, Check, Download, Sparkles } from "lucide-react";
import { useState } from "react";
import { resume } from "@/lib/resume-data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";
import { DownloadMenu } from "./DownloadMenu";

export function Hero() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const copyToClipboard = async (text: string, type: "email" | "phone") => {
    await navigator.clipboard.writeText(text);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const initials = resume.person.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <section id="hero" className="relative overflow-hidden py-20 lg:py-32">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#e7ebf320_1px,transparent_1px),linear-gradient(to_bottom,#e7ebf320_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="container">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Left content */}
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-4">
                <Badge className="w-fit bg-primary/10 text-primary hover:bg-primary/20">
                  <Sparkles className="mr-1 h-3 w-3" />
                  Available for opportunities
                </Badge>

                <h1 className="text-4xl font-black tracking-tighter sm:text-5xl lg:text-6xl xl:text-7xl">
                  {resume.person.name}
                </h1>

                <p className="text-base font-semibold text-primary sm:text-lg">
                  {resume.person.role}
                </p>

                <p className="max-w-lg text-base leading-relaxed text-muted-foreground lg:text-lg">
                  {resume.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button size="lg" className="gap-2 font-bold shadow-lg shadow-primary/20" asChild>
                  <a href={resume.assets.pdfUrl} target="_blank" rel="noopener noreferrer">
                    <Download className="h-4 w-4" />
                    Download CV
                  </a>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="gap-2 border-2 font-bold"
                  asChild
                >
                  <a href="#contact">
                    <Mail className="h-4 w-4" />
                    Contact Me
                  </a>
                </Button>
              </div>
            </div>

            {/* Right card */}
            <Card className="border-2 shadow-xl">
              <CardContent className="p-8">
                <div className="flex flex-col gap-6">
                  {/* Avatar */}
                  <div className="flex items-center gap-6">
                    <Avatar className="h-24 w-24 border-4 border-primary/10 shadow-lg">
                      <AvatarFallback className="bg-gradient-to-br from-primary via-primary to-accent text-3xl text-primary-foreground">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-lg font-bold">{resume.person.name}</p>
                      <p className="text-sm text-muted-foreground">{resume.person.role}</p>
                    </div>
                  </div>

                  {/* Contact details */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 rounded-lg border bg-muted/50 p-3 transition-colors hover:bg-muted">
                      <MapPin className="h-4 w-4 flex-shrink-0 text-primary" />
                      <span className="text-sm font-medium">{resume.person.location}</span>
                    </div>

                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            onClick={() => copyToClipboard(resume.person.email, "email")}
                            className="flex w-full items-center gap-3 rounded-lg border bg-muted/50 p-3 transition-colors hover:bg-muted"
                          >
                            <Mail className="h-4 w-4 flex-shrink-0 text-primary" />
                            <span className="flex-1 truncate text-left text-sm font-medium">
                              {resume.person.email}
                            </span>
                            {copiedEmail ? (
                              <Check className="h-4 w-4 flex-shrink-0 text-green-600" />
                            ) : (
                              <Copy className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
                            )}
                          </button>
                        </TooltipTrigger>
                        <TooltipContent>Click to copy</TooltipContent>
                      </Tooltip>
                    </TooltipProvider>

                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            onClick={() => copyToClipboard(resume.person.phone, "phone")}
                            className="flex w-full items-center gap-3 rounded-lg border bg-muted/50 p-3 transition-colors hover:bg-muted"
                          >
                            <Phone className="h-4 w-4 flex-shrink-0 text-primary" />
                            <span className="flex-1 text-left text-sm font-medium">
                              {resume.person.phone}
                            </span>
                            {copiedPhone ? (
                              <Check className="h-4 w-4 flex-shrink-0 text-green-600" />
                            ) : (
                              <Copy className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
                            )}
                          </button>
                        </TooltipTrigger>
                        <TooltipContent>Click to copy</TooltipContent>
                      </Tooltip>
                    </TooltipProvider>

                    <a
                      href={resume.person.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-lg border bg-muted/50 p-3 transition-colors hover:bg-muted"
                    >
                      <Linkedin className="h-4 w-4 flex-shrink-0 text-primary" />
                      <span className="text-sm font-medium">LinkedIn Profile</span>
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
