"use client";

import { CVProject, CVTemplateConfig } from "@/types/cv";
import { FolderGit2, ExternalLink, Github } from "lucide-react";

interface CVProjectsProps {
  projects: CVProject[];
  config: CVTemplateConfig;
}

export function CVProjects({ projects, config }: CVProjectsProps) {
  return (
    <section className="cv-section">
      <h2
        className="text-lg font-semibold pb-2 mb-4 border-b-2 flex items-center gap-2"
        style={{
          color: config.primaryColor,
          borderColor: config.accentColor,
        }}
      >
        <FolderGit2 className="w-5 h-5" />
        Dự án
      </h2>

      <div className="space-y-5">
        {projects.map((project) => (
          <div key={project.id} className="relative pl-4 border-l-2 border-gray-200">
            <div
              className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full"
              style={{ backgroundColor: config.accentColor }}
            />
            
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-1">
              <div>
                <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                  {project.name}
                  <span className="flex items-center gap-1">
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                  </span>
                </h3>
              </div>
              {(project.startDate || project.endDate) && (
                <span className="text-sm text-gray-500 whitespace-nowrap">
                  {project.startDate}
                  {project.endDate && ` - ${project.endDate}`}
                </span>
              )}
            </div>

            {project.description && (
              <p className="text-gray-600 mt-2 whitespace-pre-line">{project.description}</p>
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
          </div>
        ))}
      </div>
    </section>
  );
}

