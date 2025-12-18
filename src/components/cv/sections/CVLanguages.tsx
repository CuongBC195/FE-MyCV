"use client";

import { CVLanguage, CVTemplateConfig } from "@/types/cv";
import { Languages } from "lucide-react";

interface CVLanguagesProps {
  languages: CVLanguage[];
  config: CVTemplateConfig;
}

export function CVLanguages({ languages, config }: CVLanguagesProps) {
  const levelLabels = {
    basic: "Cơ bản",
    conversational: "Giao tiếp",
    fluent: "Thành thạo",
    native: "Bản ngữ",
  };

  const levelWidth = {
    basic: "25%",
    conversational: "50%",
    fluent: "75%",
    native: "100%",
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
        <Languages className="w-5 h-5" />
        Ngôn ngữ
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {languages.map((lang) => (
          <div key={lang.id}>
            <div className="flex justify-between items-center mb-1">
              <span className="font-medium text-gray-900">{lang.name}</span>
              <span className="text-sm text-gray-500">{levelLabels[lang.level]}</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: levelWidth[lang.level],
                  backgroundColor: config.accentColor,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

