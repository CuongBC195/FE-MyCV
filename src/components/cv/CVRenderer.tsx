"use client";

import { CVData, CVTemplateConfig } from "@/types/cv";
import { CVHeader } from "./sections/CVHeader";
import { CVSummary } from "./sections/CVSummary";
import { CVExperience } from "./sections/CVExperience";
import { CVEducation } from "./sections/CVEducation";
import { CVSkills } from "./sections/CVSkills";
import { CVProjects } from "./sections/CVProjects";
import { CVCertifications } from "./sections/CVCertifications";
import { CVLanguages } from "./sections/CVLanguages";
import { CVAwards } from "./sections/CVAwards";
import { CVReferences } from "./sections/CVReferences";
import { CVCustomSection } from "./sections/CVCustomSection";
import { ModernTwoColumn, ClassicProfessional, MinimalClean } from "./templates";

interface CVRendererProps {
  data: CVData;
  config?: CVTemplateConfig;
  className?: string;
}

const defaultConfig: CVTemplateConfig = {
  layout: "one-column",
  primaryColor: "#1e293b",
  accentColor: "#3b82f6",
  fontFamily: "Inter",
  fontSize: "medium",
  showPhoto: false,
  sectionOrder: [
    "summary",
    "experience",
    "education",
    "skills",
    "projects",
    "certifications",
    "languages",
    "awards",
    "references",
  ],
};

export function CVRenderer({ data, config = defaultConfig, className = "" }: CVRendererProps) {
  const mergedConfig = { ...defaultConfig, ...config };

  // Render different templates based on layout
  switch (mergedConfig.layout) {
    case "two-column":
    case "modern":
      return (
        <div className={className}>
          <ModernTwoColumn data={data} config={mergedConfig} />
        </div>
      );
    case "classic":
      return (
        <div className={className}>
          <ClassicProfessional data={data} config={mergedConfig} />
        </div>
      );
    case "minimal":
      return (
        <div className={className}>
          <MinimalClean data={data} config={mergedConfig} />
        </div>
      );
    case "one-column":
    default:
      return <OneColumnTemplate data={data} config={mergedConfig} className={className} />;
  }
}

// Original one-column template as a component
function OneColumnTemplate({ 
  data, 
  config, 
  className = "" 
}: { 
  data: CVData; 
  config: CVTemplateConfig;
  className?: string;
}) {
  const renderSection = (sectionKey: string) => {
    switch (sectionKey) {
      case "summary":
        return data.personalInfo.summary ? (
          <CVSummary key="summary" summary={data.personalInfo.summary} config={config} />
        ) : null;
      case "experience":
        return data.experience.length > 0 ? (
          <CVExperience key="experience" experiences={data.experience} config={config} />
        ) : null;
      case "education":
        return data.education.length > 0 ? (
          <CVEducation key="education" educations={data.education} config={config} />
        ) : null;
      case "skills":
        return data.skills.length > 0 ? (
          <CVSkills key="skills" skills={data.skills} config={config} />
        ) : null;
      case "projects":
        return data.projects.length > 0 ? (
          <CVProjects key="projects" projects={data.projects} config={config} />
        ) : null;
      case "certifications":
        return data.certifications.length > 0 ? (
          <CVCertifications key="certifications" certifications={data.certifications} config={config} />
        ) : null;
      case "languages":
        return data.languages.length > 0 ? (
          <CVLanguages key="languages" languages={data.languages} config={config} />
        ) : null;
      case "awards":
        return data.awards.length > 0 ? (
          <CVAwards key="awards" awards={data.awards} config={config} />
        ) : null;
      case "references":
        return data.references.length > 0 ? (
          <CVReferences key="references" references={data.references} config={config} />
        ) : null;
      default:
        return null;
    }
  };

  const fontSizeClass = {
    small: "text-sm",
    medium: "text-base",
    large: "text-lg",
  }[config.fontSize || "medium"];

  return (
    <div
      className={`cv-renderer bg-white ${fontSizeClass} ${className}`}
      style={{
        fontFamily: config.fontFamily,
        "--cv-primary": config.primaryColor,
        "--cv-accent": config.accentColor,
      } as React.CSSProperties}
    >
      {/* Header with Personal Info */}
      <CVHeader personalInfo={data.personalInfo} config={config} />

      {/* Content Sections */}
      <div className="cv-body p-6 md:p-8 space-y-6">
        {config.sectionOrder?.map((sectionKey) => renderSection(sectionKey))}

        {/* Custom Sections */}
        {data.customSections.map((section) => (
          <CVCustomSection key={section.id} section={section} config={config} />
        ))}
      </div>
    </div>
  );
}

export default CVRenderer;

