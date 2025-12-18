"use client";

import { CVReference, CVTemplateConfig } from "@/types/cv";
import { Users, Mail, Phone } from "lucide-react";

interface CVReferencesProps {
  references: CVReference[];
  config: CVTemplateConfig;
}

export function CVReferences({ references, config }: CVReferencesProps) {
  return (
    <section className="cv-section">
      <h2
        className="text-lg font-semibold pb-2 mb-4 border-b-2 flex items-center gap-2"
        style={{
          color: config.primaryColor,
          borderColor: config.accentColor,
        }}
      >
        <Users className="w-5 h-5" />
        Người tham chiếu
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {references.map((ref) => (
          <div key={ref.id} className="p-4 bg-gray-50 rounded-lg">
            <h3 className="font-semibold text-gray-900">{ref.name}</h3>
            <p className="text-gray-600">
              {ref.position} tại {ref.company}
            </p>
            {ref.relationship && (
              <p className="text-gray-500 text-sm mt-1">{ref.relationship}</p>
            )}
            <div className="mt-2 space-y-1 text-sm">
              {ref.email && (
                <a
                  href={`mailto:${ref.email}`}
                  className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
                >
                  <Mail className="w-3 h-3" />
                  {ref.email}
                </a>
              )}
              {ref.phone && (
                <a
                  href={`tel:${ref.phone}`}
                  className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
                >
                  <Phone className="w-3 h-3" />
                  {ref.phone}
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

