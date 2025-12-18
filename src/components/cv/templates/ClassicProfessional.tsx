"use client";

import { CVData, CVTemplateConfig } from "@/types/cv";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Linkedin,
  Github,
  Briefcase,
  GraduationCap,
  Code,
  Award,
  Languages,
  FolderGit2,
} from "lucide-react";

interface ClassicProfessionalProps {
  data: CVData;
  config?: CVTemplateConfig;
}

export function ClassicProfessional({ data, config }: ClassicProfessionalProps) {
  const primaryColor = config?.primaryColor || "#1a365d";
  const accentColor = config?.accentColor || "#2b6cb0";

  const { personalInfo, experience, education, skills, certifications, languages, projects } = data;

  return (
    <div className="cv-classic bg-white min-h-[1123px] font-['Georgia',serif] text-[13px] leading-relaxed">
      {/* Header - Dark blue band */}
      <header className="text-white px-8 py-10" style={{ backgroundColor: primaryColor }}>
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold tracking-tight">
            {personalInfo.fullName || "Họ và Tên"}
          </h1>
          <p className="text-xl mt-2 text-blue-200">
            {personalInfo.title || "Vị trí ứng tuyển"}
          </p>
          
          {/* Contact */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 mt-6 text-sm text-blue-100">
            {personalInfo.contact.email && (
              <a href={`mailto:${personalInfo.contact.email}`} className="flex items-center gap-2 hover:text-white">
                <Mail className="w-4 h-4" />
                {personalInfo.contact.email}
              </a>
            )}
            {personalInfo.contact.phone && (
              <span className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                {personalInfo.contact.phone}
              </span>
            )}
            {personalInfo.contact.location && (
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                {personalInfo.contact.location}
              </span>
            )}
            {personalInfo.contact.linkedin && (
              <span className="flex items-center gap-2">
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </span>
            )}
            {personalInfo.contact.github && (
              <span className="flex items-center gap-2">
                <Github className="w-4 h-4" />
                GitHub
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="px-8 py-8 max-w-3xl mx-auto space-y-8">
        {/* Summary */}
        {personalInfo.summary && (
          <section>
            <p className="text-gray-700 text-justify leading-relaxed border-l-4 pl-4 italic" style={{ borderColor: accentColor }}>
              {personalInfo.summary}
            </p>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section>
            <SectionTitle color={accentColor}>
              <Briefcase className="w-5 h-5" />
              KINH NGHIỆM LÀM VIỆC
            </SectionTitle>
            <div className="space-y-6 mt-4">
              {experience.map((exp) => (
                <article key={exp.id} className="relative pl-6 border-l-2 border-gray-200">
                  <div
                    className="absolute left-[-5px] top-1 w-2 h-2 rounded-full"
                    style={{ backgroundColor: accentColor }}
                  />
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-1">
                    <div>
                      <h3 className="font-bold text-gray-900">{exp.position}</h3>
                      <p className="text-gray-600">{exp.company}</p>
                    </div>
                    <time className="text-sm text-gray-500 whitespace-nowrap">
                      {exp.startDate} — {exp.current ? "Hiện tại" : exp.endDate}
                    </time>
                  </div>
                  {exp.description && (
                    <p className="text-gray-700 mt-2 whitespace-pre-line">{exp.description}</p>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section>
            <SectionTitle color={accentColor}>
              <GraduationCap className="w-5 h-5" />
              HỌC VẤN
            </SectionTitle>
            <div className="space-y-4 mt-4">
              {education.map((edu) => (
                <article key={edu.id} className="flex flex-col md:flex-row md:justify-between md:items-start gap-1">
                  <div>
                    <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                    <p className="text-gray-600">{edu.school}</p>
                    {edu.gpa && <p className="text-sm text-gray-500">GPA: {edu.gpa}</p>}
                  </div>
                  <time className="text-sm text-gray-500 whitespace-nowrap">
                    {edu.startDate} — {edu.current ? "Hiện tại" : edu.endDate}
                  </time>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Two column grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Skills */}
          {skills.length > 0 && (
            <section>
              <SectionTitle color={accentColor}>
                <Code className="w-5 h-5" />
                KỸ NĂNG
              </SectionTitle>
              <div className="flex flex-wrap gap-2 mt-4">
                {skills.map((skill) => (
                  <span
                    key={skill.id}
                    className="px-3 py-1 rounded-full text-sm"
                    style={{ backgroundColor: `${accentColor}15`, color: primaryColor }}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Languages */}
          {languages.length > 0 && (
            <section>
              <SectionTitle color={accentColor}>
                <Languages className="w-5 h-5" />
                NGÔN NGỮ
              </SectionTitle>
              <div className="space-y-2 mt-4">
                {languages.map((lang) => (
                  <div key={lang.id} className="flex justify-between">
                    <span className="text-gray-700">{lang.name}</span>
                    <span className="text-gray-500 text-sm">
                      {lang.level === "native" && "Bản ngữ"}
                      {lang.level === "fluent" && "Thành thạo"}
                      {lang.level === "conversational" && "Giao tiếp"}
                      {lang.level === "basic" && "Cơ bản"}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Certifications */}
        {certifications.length > 0 && (
          <section>
            <SectionTitle color={accentColor}>
              <Award className="w-5 h-5" />
              CHỨNG CHỈ
            </SectionTitle>
            <div className="grid md:grid-cols-2 gap-4 mt-4">
              {certifications.map((cert) => (
                <div key={cert.id} className="flex items-start gap-3">
                  <Award className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: accentColor }} />
                  <div>
                    <p className="font-semibold text-gray-800">{cert.name}</p>
                    <p className="text-sm text-gray-600">{cert.issuer}</p>
                    {cert.date && <p className="text-sm text-gray-500">{cert.date}</p>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section>
            <SectionTitle color={accentColor}>
              <FolderGit2 className="w-5 h-5" />
              DỰ ÁN
            </SectionTitle>
            <div className="space-y-4 mt-4">
              {projects.map((project) => (
                <article key={project.id}>
                  <h3 className="font-bold text-gray-900">{project.name}</h3>
                  {project.description && (
                    <p className="text-gray-700 mt-1">{project.description}</p>
                  )}
                  {project.technologies && project.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {project.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 text-xs rounded bg-gray-100 text-gray-600"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

function SectionTitle({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <h2
      className="font-bold text-lg flex items-center gap-2 pb-2 border-b-2"
      style={{ color, borderColor: color }}
    >
      {children}
    </h2>
  );
}

export default ClassicProfessional;

