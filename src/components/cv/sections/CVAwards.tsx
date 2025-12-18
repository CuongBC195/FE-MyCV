"use client";

import { CVAward, CVTemplateConfig } from "@/types/cv";
import { Trophy } from "lucide-react";

interface CVAwardsProps {
  awards: CVAward[];
  config: CVTemplateConfig;
}

export function CVAwards({ awards, config }: CVAwardsProps) {
  return (
    <section className="cv-section">
      <h2
        className="text-lg font-semibold pb-2 mb-4 border-b-2 flex items-center gap-2"
        style={{
          color: config.primaryColor,
          borderColor: config.accentColor,
        }}
      >
        <Trophy className="w-5 h-5" />
        Giải thưởng
      </h2>

      <div className="space-y-4">
        {awards.map((award) => (
          <div key={award.id} className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-semibold text-gray-900">{award.title}</h3>
              <p className="text-gray-600">{award.issuer}</p>
              {award.description && (
                <p className="text-gray-500 text-sm mt-1">{award.description}</p>
              )}
            </div>
            {award.date && (
              <span className="text-sm text-gray-500 whitespace-nowrap">{award.date}</span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

