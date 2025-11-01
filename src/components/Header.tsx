"use client";

import { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { resume } from "@/lib/resume-data";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const sections = [
  { name: "Hero", id: "hero" },
  { name: "About", id: "summary" },
  { name: "Achievements", id: "achievements" },
  { name: "Experience", id: "experience" },
  { name: "Education", id: "education" },
  { name: "Training", id: "training" },
  { name: "Skills", id: "skills" },
  { name: "Certifications", id: "certifications" },
  { name: "Languages", id: "languages" },
  { name: "Volunteering", id: "volunteering" },
  { name: "Contact", id: "contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState("");

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "/" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentSection(window.location.hash.slice(1));
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const handleSelectSection = (sectionId: string) => {
    window.location.hash = sectionId;
    setOpen(false);
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-glass">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="text-2xl text-primary">★</span>
          <h2 className="text-lg font-bold tracking-tight">{resume.person.name}</h2>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          <a className="text-sm font-medium hover:text-primary transition-colors" href="#summary">
            About
          </a>
          <a className="text-sm font-medium hover:text-primary transition-colors" href="#experience">
            Experience
          </a>
          <a className="text-sm font-medium hover:text-primary transition-colors" href="#education">
            Education
          </a>
          <a className="text-sm font-medium hover:text-primary transition-colors" href="#skills">
            Skills
          </a>
          <a className="text-sm font-medium hover:text-primary transition-colors" href="#contact">
            Contact
          </a>
        </nav>

        <button
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm hover:bg-muted md:hidden"
          aria-label="Search sections"
        >
          <Search className="h-4 w-4" />
        </button>
      </div>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Search sections..." />
        <CommandList>
          <CommandEmpty>No sections found.</CommandEmpty>
          <CommandGroup heading="Sections">
            {sections.map((section) => (
              <CommandItem
                key={section.id}
                onSelect={() => handleSelectSection(section.id)}
              >
                {section.name}
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </header>
  );
}
