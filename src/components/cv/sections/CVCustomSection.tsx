"use client";

import { CVCustomSection as CVCustomSectionType, CVTemplateConfig } from "@/types/cv";
import { FileText } from "lucide-react";

interface CVCustomSectionProps {
  section: CVCustomSectionType;
  config: CVTemplateConfig;
}

export function CVCustomSection({ section, config }: CVCustomSectionProps) {
  return (
    <section className="cv-section">
      <h2
        className="text-lg font-semibold pb-2 mb-4 border-b-2 flex items-center gap-2"
        style={{
          color: config.primaryColor,
          borderColor: config.accentColor,
        }}
      >
        <FileText className="w-5 h-5" />
        {section.title}
      </h2>
      <div
        className="text-gray-600 leading-relaxed whitespace-pre-line prose prose-sm max-w-none"
        dangerouslySetInnerHTML={{ __html: section.content }}
      />
    </section>
  );
}

