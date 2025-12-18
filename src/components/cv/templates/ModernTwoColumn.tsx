"use client";

import { CVData, CVTemplateConfig } from "@/types/cv";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Linkedin,
  Github,
  Calendar,
  Award,
  Languages,
  Heart,
  Briefcase,
  GraduationCap,
  User,
  Code,
  CheckCircle,
} from "lucide-react";

interface ModernTwoColumnProps {
  data: CVData;
  config?: CVTemplateConfig;
}

export function ModernTwoColumn({ data, config }: ModernTwoColumnProps) {
  const primaryColor = config?.primaryColor || "#8B7355";
  const accentColor = config?.accentColor || "#6B5344";
  const sidebarBg = "#F5F0E8";

  const { personalInfo, experience, education, skills, certifications, languages, awards, projects } = data;

  return (
    <div className="cv-modern-two-column bg-white min-h-[1123px] font-['Noto_Sans',sans-serif] text-[13px] leading-relaxed">
      {/* Header */}
      <header className="text-center py-8 px-6 border-b-2" style={{ borderColor: primaryColor }}>
        <h1 className="text-4xl font-serif tracking-wide mb-2" style={{ color: accentColor }}>
          {personalInfo.fullName || "Họ và Tên"}
        </h1>
        <p className="text-lg text-gray-600 mb-4">
          {personalInfo.title || "Vị trí ứng tuyển"}
        </p>
        
        {/* Contact row */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-gray-600">
          {personalInfo.contact.email && (
            <span className="flex items-center gap-1.5">
              <Mail className="w-4 h-4" style={{ color: primaryColor }} />
              {personalInfo.contact.email}
            </span>
          )}
          {personalInfo.contact.phone && (
            <span className="flex items-center gap-1.5">
              <Phone className="w-4 h-4" style={{ color: primaryColor }} />
              {personalInfo.contact.phone}
            </span>
          )}
          {personalInfo.contact.location && (
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4" style={{ color: primaryColor }} />
              {personalInfo.contact.location}
            </span>
          )}
          {personalInfo.contact.website && (
            <span className="flex items-center gap-1.5">
              <Globe className="w-4 h-4" style={{ color: primaryColor }} />
              {personalInfo.contact.website.replace(/^https?:\/\//, "")}
            </span>
          )}
          {personalInfo.contact.linkedin && (
            <span className="flex items-center gap-1.5">
              <Linkedin className="w-4 h-4" style={{ color: primaryColor }} />
              LinkedIn
            </span>
          )}
          {personalInfo.contact.github && (
            <span className="flex items-center gap-1.5">
              <Github className="w-4 h-4" style={{ color: primaryColor }} />
              GitHub
            </span>
          )}
        </div>
      </header>

      {/* Two Column Layout */}
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-[280px] flex-shrink-0 p-6 space-y-6" style={{ backgroundColor: sidebarBg }}>
          {/* Skills */}
          {skills.length > 0 && (
            <section>
              <SectionTitle icon={<Code className="w-4 h-4" />} color={primaryColor}>
                KỸ NĂNG
              </SectionTitle>
              <ul className="space-y-1.5 mt-3">
                {skills.map((skill) => (
                  <li key={skill.id} className="flex items-start gap-2 text-gray-700">
                    <CheckCircle className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: primaryColor }} />
                    <span>{skill.name}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Certifications */}
          {certifications.length > 0 && (
            <section>
              <SectionTitle icon={<Award className="w-4 h-4" />} color={primaryColor}>
                CHỨNG CHỈ
              </SectionTitle>
              <div className="space-y-3 mt-3">
                {certifications.map((cert) => (
                  <div key={cert.id}>
                    <p className="font-semibold text-gray-800">{cert.name}</p>
                    {cert.date && (
                      <p className="text-sm text-gray-500">{cert.date}</p>
                    )}
                    <p className="text-gray-600 text-sm">{cert.issuer}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Languages */}
          {languages.length > 0 && (
            <section>
              <SectionTitle icon={<Languages className="w-4 h-4" />} color={primaryColor}>
                NGÔN NGỮ
              </SectionTitle>
              <div className="space-y-2 mt-3">
                {languages.map((lang) => (
                  <div key={lang.id} className="flex justify-between items-center">
                    <span className="text-gray-700">{lang.name}</span>
                    <span className="text-sm text-gray-500">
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

          {/* Awards */}
          {awards.length > 0 && (
            <section>
              <SectionTitle icon={<Award className="w-4 h-4" />} color={primaryColor}>
                GIẢI THƯỞNG
              </SectionTitle>
              <div className="space-y-2 mt-3">
                {awards.map((award) => (
                  <div key={award.id}>
                    <p className="font-semibold text-gray-800">{award.title}</p>
                    <p className="text-sm text-gray-600">{award.issuer}</p>
                    {award.date && (
                      <p className="text-sm text-gray-500">{award.date}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects in sidebar if few */}
          {projects.length > 0 && projects.length <= 2 && (
            <section>
              <SectionTitle icon={<Briefcase className="w-4 h-4" />} color={primaryColor}>
                DỰ ÁN
              </SectionTitle>
              <div className="space-y-2 mt-3">
                {projects.map((project) => (
                  <div key={project.id}>
                    <p className="font-semibold text-gray-800">{project.name}</p>
                    {project.technologies && project.technologies.length > 0 && (
                      <p className="text-sm text-gray-500">
                        {project.technologies.join(", ")}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 space-y-6">
          {/* Summary */}
          {personalInfo.summary && (
            <section>
              <SectionTitle icon={<User className="w-4 h-4" />} color={primaryColor} underline>
                GIỚI THIỆU
              </SectionTitle>
              <p className="text-gray-700 mt-3 text-justify leading-relaxed">
                {personalInfo.summary}
              </p>
            </section>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <section>
              <SectionTitle icon={<Briefcase className="w-4 h-4" />} color={primaryColor} underline>
                KINH NGHIỆM LÀM VIỆC
              </SectionTitle>
              <div className="space-y-5 mt-3">
                {experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-gray-900 uppercase tracking-wide">
                          {exp.position}
                        </h3>
                        <p className="text-gray-600 italic">{exp.company}</p>
                      </div>
                      <span className="text-sm text-gray-500 whitespace-nowrap">
                        {exp.startDate} - {exp.current ? "Hiện tại" : exp.endDate}
                      </span>
                    </div>
                    {exp.description && (
                      <div className="mt-2 text-gray-700 text-sm">
                        {exp.description.split("\n").map((line, i) => {
                          if (line.trim().startsWith("•") || line.trim().startsWith("-")) {
                            return (
                              <p key={i} className="ml-4 flex items-start gap-2">
                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: primaryColor }} />
                                {line.replace(/^[•\-]\s*/, "")}
                              </p>
                            );
                          }
                          return <p key={i}>{line}</p>;
                        })}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {education.length > 0 && (
            <section>
              <SectionTitle icon={<GraduationCap className="w-4 h-4" />} color={primaryColor} underline>
                HỌC VẤN
              </SectionTitle>
              <div className="space-y-4 mt-3">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-gray-900 uppercase tracking-wide">
                          {edu.degree}
                        </h3>
                        <p className="text-gray-600 italic">{edu.school}</p>
                      </div>
                      <span className="text-sm text-gray-500 whitespace-nowrap">
                        {edu.startDate} - {edu.current ? "Hiện tại" : edu.endDate}
                      </span>
                    </div>
                    {edu.gpa && (
                      <p className="text-sm text-gray-600 mt-1">GPA: {edu.gpa}</p>
                    )}
                    {edu.description && (
                      <p className="text-gray-700 text-sm mt-1">{edu.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects in main if many */}
          {projects.length > 2 && (
            <section>
              <SectionTitle icon={<Briefcase className="w-4 h-4" />} color={primaryColor} underline>
                DỰ ÁN
              </SectionTitle>
              <div className="space-y-4 mt-3">
                {projects.map((project) => (
                  <div key={project.id}>
                    <h3 className="font-bold text-gray-900">{project.name}</h3>
                    {project.description && (
                      <p className="text-gray-700 text-sm mt-1">{project.description}</p>
                    )}
                    {project.technologies && project.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {project.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 text-xs rounded"
                            style={{ backgroundColor: sidebarBg, color: accentColor }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

// Section Title Component
function SectionTitle({
  children,
  icon,
  color,
  underline = false,
}: {
  children: React.ReactNode;
  icon?: React.ReactNode;
  color: string;
  underline?: boolean;
}) {
  return (
    <h2
      className={`font-bold text-sm uppercase tracking-wider flex items-center gap-2 ${
        underline ? "pb-2 border-b-2" : ""
      }`}
      style={{ color, borderColor: underline ? color : undefined }}
    >
      {icon}
      {children}
    </h2>
  );
}

export default ModernTwoColumn;

