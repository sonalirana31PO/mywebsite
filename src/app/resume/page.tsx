import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { EducationList } from "@/components/EducationList";
import { SkillChips } from "@/components/SkillChips";
import { CertCards } from "@/components/CertCards";
import { LangBadges } from "@/components/LangBadges";
import { AchievementCards } from "@/components/AchievementCards";
import { TrainingList } from "@/components/TrainingList";
import { VolunteeringList } from "@/components/VolunteeringList";
import { ContactCard } from "@/components/ContactCard";
import { Card, CardContent } from "@/components/ui/card";
import { resume } from "@/lib/resume-data";

export const metadata: Metadata = {
  title: `${resume.person.name} - ${resume.person.role}`,
  description: resume.summary,
  openGraph: {
    title: `${resume.person.name} - ${resume.person.role}`,
    description: resume.summary,
    type: "profile",
    locale: "en_US",
    siteName: `${resume.person.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${resume.person.name} - ${resume.person.role}`,
    description: resume.summary,
  },
};

export default function ResumePage() {
  // JSON-LD structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: resume.person.name,
        jobTitle: resume.person.role,
        email: resume.person.email,
        telephone: resume.person.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: resume.person.location,
        },
        sameAs: [resume.person.linkedin],
        knowsLanguage: resume.languages.map((lang) => ({
          "@type": "Language",
          name: lang.name,
        })),
      },
      {
        "@type": "CreativeWork",
        "@id": "#resume",
        name: "Professional Resume",
        author: {
          "@type": "Person",
          name: resume.person.name,
        },
        description: resume.summary,
        inLanguage: "en",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="min-h-screen">
        <Hero />

        <Section id="summary" title="About Me">
          <Card className="border-2 shadow-lg">
            <CardContent className="p-8">
              <p className="text-base leading-relaxed text-muted-foreground">
                {resume.summary}
              </p>
            </CardContent>
          </Card>
        </Section>

        <Section id="achievements" title="Key Achievements">
          <AchievementCards />
        </Section>

        <Section id="experience" title="Experience">
          <ExperienceTimeline />
        </Section>

        <Section id="education" title="Education">
          <EducationList />
        </Section>

        <Section id="training" title="Training">
          <TrainingList />
        </Section>

        <Section id="skills" title="Skills">
          <SkillChips />
        </Section>

        <Section id="certifications" title="Certifications">
          <CertCards />
        </Section>

        <Section id="languages" title="Languages">
          <LangBadges />
        </Section>

        <Section id="volunteering" title="Volunteering">
          <VolunteeringList />
        </Section>

        <Section id="contact" title="Get In Touch">
          <ContactCard />
        </Section>
      </div>
    </>
  );
}

export const revalidate = 3600; // Revalidate every hour
