"use client";

import { CVExperience as CVExperienceType, CVTemplateConfig } from "@/types/cv";
import { Briefcase } from "lucide-react";

interface CVExperienceProps {
  experiences: CVExperienceType[];
  config: CVTemplateConfig;
}

export function CVExperience({ experiences, config }: CVExperienceProps) {
  const formatDate = (date?: string, current?: boolean) => {
    if (current) return "Hiện tại";
    if (!date) return "";
    return date;
  };

  return (
    <section className="cv-section">
      <h2
        className="text-lg font-semibold pb-2 mb-4 border-b-2 flex items-center gap-2"
        style={{
          color: config.primaryColor,
          borderColor: config.accentColor,
        }}
      >
        <Briefcase className="w-5 h-5" />
        Kinh nghiệm làm việc
      </h2>

      <div className="space-y-5">
        {experiences.map((exp) => (
          <div key={exp.id} className="relative pl-4 border-l-2 border-gray-200">
            <div
              className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full"
              style={{ backgroundColor: config.accentColor }}
            />
            
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-1">
              <div>
                <h3 className="font-semibold text-gray-900">{exp.position}</h3>
                <p style={{ color: config.accentColor }} className="font-medium">
                  {exp.company}
                  {exp.location && <span className="text-gray-500"> • {exp.location}</span>}
                </p>
              </div>
              <span className="text-sm text-gray-500 whitespace-nowrap">
                {exp.startDate} - {formatDate(exp.endDate, exp.current)}
              </span>
            </div>

            {exp.description && (
              <p className="text-gray-600 mt-2 whitespace-pre-line">{exp.description}</p>
            )}

            {exp.highlights && exp.highlights.length > 0 && (
              <ul className="mt-2 space-y-1">
                {exp.highlights.map((highlight, idx) => (
                  <li key={idx} className="text-gray-600 flex items-start gap-2">
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: config.accentColor }}
                    />
                    {highlight}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

