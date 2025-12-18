"use client";

import { CVPersonalInfo, CVTemplateConfig } from "@/types/cv";
import { Mail, Phone, MapPin, Globe, Linkedin, Github } from "lucide-react";

interface CVHeaderProps {
  personalInfo: CVPersonalInfo;
  config: CVTemplateConfig;
}

export function CVHeader({ personalInfo, config }: CVHeaderProps) {
  const { fullName, title, avatar, contact } = personalInfo;

  return (
    <header
      className="cv-header p-6 md:p-8 text-white"
      style={{ backgroundColor: config.primaryColor || "#1e293b" }}
    >
      <div className="flex flex-col md:flex-row md:items-center gap-6">
        {/* Avatar */}
        {config.showPhoto && avatar && (
          <div className="flex-shrink-0">
            <img
              src={avatar}
              alt={fullName}
              className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-white/20"
            />
          </div>
        )}

        {/* Info */}
        <div className="flex-1">
          <h1 className="text-2xl md:text-4xl font-bold tracking-tight">
            {fullName || "Họ và tên"}
          </h1>
          <p
            className="text-lg md:text-xl mt-1 font-medium"
            style={{ color: config.accentColor || "#60a5fa" }}
          >
            {title || "Vị trí ứng tuyển"}
          </p>

          {/* Contact Info */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4 text-sm text-slate-300">
            {contact.email && (
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>{contact.email}</span>
              </a>
            )}
            {contact.phone && (
              <a
                href={`tel:${contact.phone}`}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{contact.phone}</span>
              </a>
            )}
            {contact.location && (
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>{contact.location}</span>
              </span>
            )}
            {contact.website && (
              <a
                href={contact.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Globe className="w-4 h-4" />
                <span>{contact.website.replace(/^https?:\/\//, "")}</span>
              </a>
            )}
            {contact.linkedin && (
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            )}
            {contact.github && (
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

