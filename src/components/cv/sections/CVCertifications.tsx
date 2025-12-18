"use client";

import { CVCertification, CVTemplateConfig } from "@/types/cv";
import { Award, ExternalLink } from "lucide-react";

interface CVCertificationsProps {
  certifications: CVCertification[];
  config: CVTemplateConfig;
}

export function CVCertifications({ certifications, config }: CVCertificationsProps) {
  return (
    <section className="cv-section">
      <h2
        className="text-lg font-semibold pb-2 mb-4 border-b-2 flex items-center gap-2"
        style={{
          color: config.primaryColor,
          borderColor: config.accentColor,
        }}
      >
        <Award className="w-5 h-5" />
        Chứng chỉ
      </h2>

      <div className="space-y-4">
        {certifications.map((cert) => (
          <div key={cert.id} className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                {cert.name}
                {cert.url && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </h3>
              <p className="text-gray-600">
                {cert.issuer}
                {cert.credentialId && (
                  <span className="text-gray-400 text-sm"> • ID: {cert.credentialId}</span>
                )}
              </p>
            </div>
            <div className="text-sm text-gray-500 text-right whitespace-nowrap">
              {cert.date && <div>{cert.date}</div>}
              {cert.expiryDate && (
                <div className="text-xs text-gray-400">Hết hạn: {cert.expiryDate}</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

