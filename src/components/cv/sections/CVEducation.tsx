"use client";

import { CVEducation as CVEducationType, CVTemplateConfig } from "@/types/cv";
import { GraduationCap } from "lucide-react";

interface CVEducationProps {
  educations: CVEducationType[];
  config: CVTemplateConfig;
}

export function CVEducation({ educations, config }: CVEducationProps) {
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
        <GraduationCap className="w-5 h-5" />
        Học vấn
      </h2>

      <div className="space-y-5">
        {educations.map((edu) => (
          <div key={edu.id} className="relative pl-4 border-l-2 border-gray-200">
            <div
              className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full"
              style={{ backgroundColor: config.accentColor }}
            />
            
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-1">
              <div>
                <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                <p style={{ color: config.accentColor }} className="font-medium">
                  {edu.school}
                  {edu.location && <span className="text-gray-500"> • {edu.location}</span>}
                </p>
              </div>
              <span className="text-sm text-gray-500 whitespace-nowrap">
                {edu.startDate} - {formatDate(edu.endDate, edu.current)}
              </span>
            </div>

            {edu.gpa && (
              <p className="text-gray-600 mt-1">
                <span className="font-medium">GPA:</span> {edu.gpa}
              </p>
            )}

            {edu.description && (
              <p className="text-gray-600 mt-2 whitespace-pre-line">{edu.description}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

