"use client";

import { CVData, CVTemplateConfig } from "@/types/cv";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Linkedin,
  Github,
} from "lucide-react";

interface MinimalCleanProps {
  data: CVData;
  config?: CVTemplateConfig;
}

export function MinimalClean({ data, config }: MinimalCleanProps) {
  const accentColor = config?.accentColor || "#000000";

  const { personalInfo, experience, education, skills, certifications, languages, projects } = data;

  return (
    <div className="cv-minimal bg-white min-h-[1123px] font-['Inter',sans-serif] text-[13px] leading-relaxed p-10">
      {/* Header - Minimal */}
      <header className="mb-8">
        <h1 className="text-3xl font-light tracking-wide text-gray-900">
          {personalInfo.fullName || "Họ và Tên"}
        </h1>
        <p className="text-lg text-gray-500 mt-1">
          {personalInfo.title || "Vị trí ứng tuyển"}
        </p>
        
        {/* Contact - single line */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-4 text-sm text-gray-600">
          {personalInfo.contact.email && (
            <span className="flex items-center gap-1">
              <Mail className="w-3.5 h-3.5" />
              {personalInfo.contact.email}
            </span>
          )}
          {personalInfo.contact.phone && (
            <span className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5" />
              {personalInfo.contact.phone}
            </span>
          )}
          {personalInfo.contact.location && (
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              {personalInfo.contact.location}
            </span>
          )}
          {personalInfo.contact.website && (
            <span className="flex items-center gap-1">
              <Globe className="w-3.5 h-3.5" />
              {personalInfo.contact.website.replace(/^https?:\/\//, "")}
            </span>
          )}
          {personalInfo.contact.linkedin && (
            <span className="flex items-center gap-1">
              <Linkedin className="w-3.5 h-3.5" />
              LinkedIn
            </span>
          )}
          {personalInfo.contact.github && (
            <span className="flex items-center gap-1">
              <Github className="w-3.5 h-3.5" />
              GitHub
            </span>
          )}
        </div>
      </header>

      <div className="h-px bg-gray-200 mb-8" />

      {/* Summary */}
      {personalInfo.summary && (
        <section className="mb-8">
          <p className="text-gray-700 leading-relaxed">
            {personalInfo.summary}
          </p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-4">
            Kinh nghiệm
          </h2>
          <div className="space-y-5">
            {experience.map((exp) => (
              <article key={exp.id}>
                <div className="flex justify-between items-baseline gap-4">
                  <h3 className="font-semibold text-gray-900">
                    {exp.position}
                    <span className="font-normal text-gray-500"> tại {exp.company}</span>
                  </h3>
                  <time className="text-sm text-gray-400 whitespace-nowrap">
                    {exp.startDate} – {exp.current ? "Nay" : exp.endDate}
                  </time>
                </div>
                {exp.description && (
                  <p className="text-gray-600 mt-1.5 whitespace-pre-line">{exp.description}</p>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-4">
            Học vấn
          </h2>
          <div className="space-y-4">
            {education.map((edu) => (
              <article key={edu.id}>
                <div className="flex justify-between items-baseline gap-4">
                  <h3 className="font-semibold text-gray-900">
                    {edu.degree}
                    <span className="font-normal text-gray-500"> — {edu.school}</span>
                  </h3>
                  <time className="text-sm text-gray-400 whitespace-nowrap">
                    {edu.startDate} – {edu.current ? "Nay" : edu.endDate}
                  </time>
                </div>
                {edu.gpa && <p className="text-sm text-gray-500 mt-0.5">GPA: {edu.gpa}</p>}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Skills - inline */}
      {skills.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-3">
            Kỹ năng
          </h2>
          <p className="text-gray-700">
            {skills.map((s) => s.name).join(" · ")}
          </p>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-4">
            Dự án
          </h2>
          <div className="space-y-4">
            {projects.map((project) => (
              <article key={project.id}>
                <h3 className="font-semibold text-gray-900">{project.name}</h3>
                {project.description && (
                  <p className="text-gray-600 mt-1">{project.description}</p>
                )}
                {project.technologies && project.technologies.length > 0 && (
                  <p className="text-sm text-gray-500 mt-1">
                    {project.technologies.join(", ")}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Certifications & Languages - side by side */}
      <div className="grid grid-cols-2 gap-8">
        {certifications.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-3">
              Chứng chỉ
            </h2>
            <div className="space-y-2">
              {certifications.map((cert) => (
                <div key={cert.id}>
                  <p className="font-medium text-gray-800">{cert.name}</p>
                  <p className="text-sm text-gray-500">{cert.issuer} {cert.date && `· ${cert.date}`}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {languages.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-3">
              Ngôn ngữ
            </h2>
            <div className="space-y-1">
              {languages.map((lang) => (
                <p key={lang.id} className="text-gray-700">
                  {lang.name}
                  <span className="text-gray-400">
                    {" "}— {lang.level === "native" && "Bản ngữ"}
                    {lang.level === "fluent" && "Thành thạo"}
                    {lang.level === "conversational" && "Giao tiếp"}
                    {lang.level === "basic" && "Cơ bản"}
                  </span>
                </p>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default MinimalClean;

