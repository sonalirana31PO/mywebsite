import { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
}

export function Section({ id, title, children, className = "" }: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-16 py-16 lg:py-24 ${className}`}>
      <div className="container">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-3xl font-black tracking-tighter lg:text-4xl">
            {title}
          </h2>
          {children}
        </div>
      </div>
    </section>
  );
}
