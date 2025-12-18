"use client";

import { CVTemplateConfig } from "@/types/cv";
import { User } from "lucide-react";

interface CVSummaryProps {
  summary: string;
  config: CVTemplateConfig;
}

export function CVSummary({ summary, config }: CVSummaryProps) {
  return (
    <section className="cv-section">
      <h2
        className="text-lg font-semibold pb-2 mb-4 border-b-2 flex items-center gap-2"
        style={{
          color: config.primaryColor,
          borderColor: config.accentColor,
        }}
      >
        <User className="w-5 h-5" />
        Giới thiệu bản thân
      </h2>
      <p className="text-gray-600 leading-relaxed whitespace-pre-line">
        {summary}
      </p>
    </section>
  );
}

