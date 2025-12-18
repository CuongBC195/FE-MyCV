"use client";

import { useState } from "react";
import { Settings, Eye, EyeOff, GripVertical } from "lucide-react";

interface SectionWrapperProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  onToggleVisibility?: () => void;
  isVisible?: boolean;
  primaryColor?: string;
  accentColor?: string;
  className?: string;
}

export function SectionWrapper({
  title,
  icon,
  children,
  onToggleVisibility,
  isVisible = true,
  primaryColor = "#1e293b",
  accentColor = "#3b82f6",
  className = "",
}: SectionWrapperProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section
      className={`
        cv-section relative group
        ${!isVisible ? "opacity-40" : ""}
        ${className}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Section controls */}
      <div
        className={`
          absolute -left-12 top-0 flex flex-col items-center gap-1
          transition-opacity duration-200
          ${isHovered ? "opacity-100" : "opacity-0"}
        `}
      >
        <div className="cursor-grab active:cursor-grabbing p-1.5 hover:bg-gray-100 rounded" title="Kéo để sắp xếp">
          <GripVertical className="w-4 h-4 text-gray-400" />
        </div>
        {onToggleVisibility && (
          <button
            onClick={onToggleVisibility}
            className="p-1.5 hover:bg-gray-100 rounded"
            title={isVisible ? "Ẩn section" : "Hiện section"}
          >
            {isVisible ? (
              <Eye className="w-4 h-4 text-gray-500" />
            ) : (
              <EyeOff className="w-4 h-4 text-gray-400" />
            )}
          </button>
        )}
      </div>

      {/* Section header */}
      <h2
        className="text-lg font-semibold pb-2 mb-4 border-b-2 flex items-center gap-2"
        style={{
          color: primaryColor,
          borderColor: accentColor,
        }}
      >
        {icon}
        <span className="group-hover:text-blue-600 transition-colors">{title}</span>
      </h2>

      {/* Section content */}
      <div className={!isVisible ? "pointer-events-none" : ""}>
        {children}
      </div>
    </section>
  );
}

