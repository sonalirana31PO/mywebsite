"use client";

import { useState } from "react";
import { Mail, User } from "lucide-react";
import { resume } from "@/lib/resume-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";

export function ReferenceCards() {
  return (
    <div className="space-y-6">
      <Alert>
        <User className="h-4 w-4" />
        <AlertTitle>Professional References</AlertTitle>
        <AlertDescription>
          Click on each reference to view their contact details. References available upon request.
        </AlertDescription>
      </Alert>

      <div className="grid gap-6 md:grid-cols-2">
        {resume.references.map((ref, index) => (
          <Dialog key={index}>
            <DialogTrigger asChild>
              <Card className="cursor-pointer transition-colors hover:border-primary">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    {ref.name}
                  </CardTitle>
                  <CardDescription>Click to reveal contact details</CardDescription>
                </CardHeader>
              </Card>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{ref.name}</DialogTitle>
                <DialogDescription>Professional Reference</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <a href={`mailto:${ref.email}`} className="text-sm hover:underline">
                    {ref.email}
                  </a>
                </div>
                <Button asChild className="w-full">
                  <a href={`mailto:${ref.email}`}>Send Email</a>
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        ))}
      </div>
    </div>
  );
}
