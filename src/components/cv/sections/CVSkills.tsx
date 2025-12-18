"use client";

import { CVSkill, CVTemplateConfig } from "@/types/cv";
import { Code } from "lucide-react";

interface CVSkillsProps {
  skills: CVSkill[];
  config: CVTemplateConfig;
}

export function CVSkills({ skills, config }: CVSkillsProps) {
  // Group skills by category
  const groupedSkills = skills.reduce((acc, skill) => {
    const category = skill.category || "Khác";
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(skill);
    return acc;
  }, {} as Record<string, CVSkill[]>);

  const levelColors = {
    beginner: "bg-gray-200",
    intermediate: "bg-blue-200",
    advanced: "bg-green-200",
    expert: "bg-purple-200",
  };

  const levelLabels = {
    beginner: "Cơ bản",
    intermediate: "Trung bình",
    advanced: "Nâng cao",
    expert: "Chuyên gia",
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
        <Code className="w-5 h-5" />
        Kỹ năng
      </h2>

      <div className="space-y-4">
        {Object.entries(groupedSkills).map(([category, categorySkills]) => (
          <div key={category}>
            {Object.keys(groupedSkills).length > 1 && (
              <h3 className="text-sm font-medium text-gray-700 mb-2">{category}</h3>
            )}
            <div className="flex flex-wrap gap-2">
              {categorySkills.map((skill) => (
                <span
                  key={skill.id}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium text-gray-700 ${
                    skill.level ? levelColors[skill.level] : "bg-gray-100"
                  }`}
                  title={skill.level ? levelLabels[skill.level] : undefined}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

