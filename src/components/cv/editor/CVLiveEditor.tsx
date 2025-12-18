"use client";

import { useState, useCallback } from "react";
import {
  CVData,
  CVTemplateConfig,
  CVExperience,
  CVEducation,
  CVSkill,
  CVProject,
  CVCertification,
  CVLanguage,
  generateId,
  defaultCVData,
} from "@/types/cv";
import { EditableText } from "./EditableText";
import { EditableList } from "./EditableList";
import { SectionWrapper } from "./SectionWrapper";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Linkedin,
  Github,
  User,
  Briefcase,
  GraduationCap,
  Code,
  FolderGit2,
  Award,
  Languages,
  ExternalLink,
  Save,
  Undo,
  Redo,
  Palette,
  LayoutTemplate,
  Eye,
} from "lucide-react";
import { Button } from "@/components/ui";
import { CVRenderer } from "../CVRenderer";

interface CVLiveEditorProps {
  initialData?: CVData;
  config?: CVTemplateConfig;
  onSave?: (data: CVData) => void;
  isSaving?: boolean;
}

const defaultConfig: CVTemplateConfig = {
  layout: "one-column",
  primaryColor: "#1e293b",
  accentColor: "#3b82f6",
  fontFamily: "Inter",
  fontSize: "medium",
  showPhoto: false,
};

export function CVLiveEditor({
  initialData,
  config = defaultConfig,
  onSave,
  isSaving,
}: CVLiveEditorProps) {
  const [data, setData] = useState<CVData>(initialData || defaultCVData);
  const [currentConfig, setCurrentConfig] = useState<CVTemplateConfig>({
    ...defaultConfig,
    ...config,
  });
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showTemplatePicker, setShowTemplatePicker] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);

  const templates = [
    { id: "one-column", name: "Một cột", icon: "📄" },
    { id: "two-column", name: "Hai cột", icon: "📑" },
    { id: "classic", name: "Cổ điển", icon: "📋" },
    { id: "minimal", name: "Tối giản", icon: "📃" },
  ];

  // History for undo/redo
  const [history, setHistory] = useState<CVData[]>([initialData || defaultCVData]);
  const [historyIndex, setHistoryIndex] = useState(0);

  const saveToHistory = useCallback((newData: CVData) => {
    setHistory((prev) => [...prev.slice(0, historyIndex + 1), newData]);
    setHistoryIndex((prev) => prev + 1);
  }, [historyIndex]);

  const undo = () => {
    if (historyIndex > 0) {
      setHistoryIndex((prev) => prev - 1);
      setData(history[historyIndex - 1]);
    }
  };

  const redo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex((prev) => prev + 1);
      setData(history[historyIndex + 1]);
    }
  };

  // Update helpers
  const updateData = useCallback((updates: Partial<CVData>) => {
    setData((prev) => {
      const newData = { ...prev, ...updates };
      saveToHistory(newData);
      return newData;
    });
  }, [saveToHistory]);

  const updatePersonalInfo = (field: string, value: string) => {
    updateData({
      personalInfo: {
        ...data.personalInfo,
        [field]: value,
      },
    });
  };

  const updateContact = (field: string, value: string) => {
    updateData({
      personalInfo: {
        ...data.personalInfo,
        contact: {
          ...data.personalInfo.contact,
          [field]: value,
        },
      },
    });
  };

  // Generic list operations
  const addItem = <T extends { id: string }>(key: keyof CVData, template: Omit<T, "id">) => {
    const newItem = { ...template, id: generateId() } as T;
    updateData({
      [key]: [...(data[key] as T[]), newItem],
    });
  };

  const updateItem = <T extends { id: string }>(key: keyof CVData, index: number, updates: Partial<T>) => {
    const items = [...(data[key] as T[])];
    items[index] = { ...items[index], ...updates };
    updateData({ [key]: items });
  };

  const removeItem = (key: keyof CVData, index: number) => {
    const items = [...(data[key] as unknown[])];
    items.splice(index, 1);
    updateData({ [key]: items });
  };

  const reorderItems = (key: keyof CVData, fromIndex: number, toIndex: number) => {
    const items = [...(data[key] as unknown[])];
    const [removed] = items.splice(fromIndex, 1);
    items.splice(toIndex, 0, removed);
    updateData({ [key]: items });
  };

  const handleSave = () => {
    onSave?.(data);
  };

  const colorPresets = [
    { primary: "#1e293b", accent: "#3b82f6", name: "Classic Blue" },
    { primary: "#8B7355", accent: "#6B5344", name: "Warm Brown" },
    { primary: "#0f172a", accent: "#8b5cf6", name: "Purple Night" },
    { primary: "#164e63", accent: "#06b6d4", name: "Cyan" },
    { primary: "#14532d", accent: "#22c55e", name: "Green" },
    { primary: "#7c2d12", accent: "#f97316", name: "Orange" },
    { primary: "#581c87", accent: "#d946ef", name: "Pink" },
    { primary: "#0c0a09", accent: "#fbbf24", name: "Gold" },
  ];

  // Preview mode - show rendered CV
  if (previewMode) {
    return (
      <div className="cv-live-editor">
        {/* Floating Toolbar */}
        <div className="sticky top-4 z-50 flex justify-center mb-6">
          <div className="bg-white shadow-lg rounded-full px-4 py-2 flex items-center gap-2 border border-gray-200">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setPreviewMode(false)}
              leftIcon={<LayoutTemplate className="w-4 h-4" />}
            >
              Chỉnh sửa
            </Button>
            <div className="w-px h-6 bg-gray-200" />
            <Button
              size="sm"
              onClick={handleSave}
              isLoading={isSaving}
              leftIcon={<Save className="w-4 h-4" />}
            >
              Lưu
            </Button>
          </div>
        </div>

        {/* Preview */}
        <div className="max-w-4xl mx-auto shadow-2xl">
          <CVRenderer data={data} config={currentConfig} />
        </div>
      </div>
    );
  }

  return (
    <div className="cv-live-editor relative">
      {/* Floating Toolbar */}
      <div className="sticky top-4 z-50 flex justify-center mb-6">
        <div className="bg-white shadow-lg rounded-full px-4 py-2 flex items-center gap-2 border border-gray-200">
          <Button
            variant="ghost"
            size="sm"
            onClick={undo}
            disabled={historyIndex <= 0}
            title="Hoàn tác (Ctrl+Z)"
          >
            <Undo className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={redo}
            disabled={historyIndex >= history.length - 1}
            title="Làm lại (Ctrl+Y)"
          >
            <Redo className="w-4 h-4" />
          </Button>
          <div className="w-px h-6 bg-gray-200" />
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowColorPicker(!showColorPicker)}
              title="Đổi màu"
            >
              <Palette className="w-4 h-4" />
              <div
                className="w-3 h-3 rounded-full ml-1 border border-white shadow"
                style={{ backgroundColor: currentConfig.accentColor }}
              />
            </Button>
            {showColorPicker && (
              <div className="absolute top-full left-0 mt-2 p-3 bg-white rounded-lg shadow-xl border border-gray-200 grid grid-cols-4 gap-2 w-48">
                {colorPresets.map((preset) => (
                  <button
                    key={preset.name}
                    onClick={() => {
                      setCurrentConfig((prev) => ({
                        ...prev,
                        primaryColor: preset.primary,
                        accentColor: preset.accent,
                      }));
                      setShowColorPicker(false);
                    }}
                    className="w-8 h-8 rounded-full border-2 border-white shadow hover:scale-110 transition-transform"
                    style={{ backgroundColor: preset.accent }}
                    title={preset.name}
                  />
                ))}
              </div>
            )}
          </div>
          
          {/* Template picker */}
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowTemplatePicker(!showTemplatePicker)}
              title="Chọn template"
            >
              <LayoutTemplate className="w-4 h-4" />
            </Button>
            {showTemplatePicker && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 p-2 bg-white rounded-lg shadow-xl border border-gray-200 w-40">
                {templates.map((template) => (
                  <button
                    key={template.id}
                    onClick={() => {
                      setCurrentConfig((prev) => ({
                        ...prev,
                        layout: template.id as CVTemplateConfig["layout"],
                      }));
                      setShowTemplatePicker(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm flex items-center gap-2 transition-colors ${
                      currentConfig.layout === template.id
                        ? "bg-blue-50 text-blue-600"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    <span>{template.icon}</span>
                    {template.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Preview button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setPreviewMode(true)}
            title="Xem trước"
          >
            <Eye className="w-4 h-4" />
          </Button>
          
          <div className="w-px h-6 bg-gray-200" />
          <Button
            size="sm"
            onClick={handleSave}
            isLoading={isSaving}
            leftIcon={<Save className="w-4 h-4" />}
          >
            Lưu
          </Button>
        </div>
      </div>

      {/* CV Document */}
      <div
        className="cv-document bg-white shadow-2xl rounded-lg overflow-hidden max-w-4xl mx-auto"
        style={{ fontFamily: currentConfig.fontFamily }}
      >
        {/* Header */}
        <header
          className="cv-header p-8 text-white"
          style={{ backgroundColor: currentConfig.primaryColor }}
        >
          <EditableText
            value={data.personalInfo.fullName}
            onChange={(v) => updatePersonalInfo("fullName", v)}
            placeholder="Họ và tên"
            as="h1"
            className="text-3xl md:text-4xl font-bold tracking-tight"
          />
          <EditableText
            value={data.personalInfo.title}
            onChange={(v) => updatePersonalInfo("title", v)}
            placeholder="Vị trí ứng tuyển"
            as="p"
            className="text-xl mt-2 font-medium"
            style={{ color: currentConfig.accentColor }}
          />

          {/* Contact Info */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 mt-6 text-sm text-slate-300">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <EditableText
                value={data.personalInfo.contact.email || ""}
                onChange={(v) => updateContact("email", v)}
                placeholder="email@example.com"
                className="hover:text-white"
              />
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <EditableText
                value={data.personalInfo.contact.phone || ""}
                onChange={(v) => updateContact("phone", v)}
                placeholder="0123 456 789"
                className="hover:text-white"
              />
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <EditableText
                value={data.personalInfo.contact.location || ""}
                onChange={(v) => updateContact("location", v)}
                placeholder="TP. Hồ Chí Minh"
                className="hover:text-white"
              />
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4" />
              <EditableText
                value={data.personalInfo.contact.website || ""}
                onChange={(v) => updateContact("website", v)}
                placeholder="website.com"
                className="hover:text-white"
              />
            </div>
            <div className="flex items-center gap-2">
              <Linkedin className="w-4 h-4" />
              <EditableText
                value={data.personalInfo.contact.linkedin || ""}
                onChange={(v) => updateContact("linkedin", v)}
                placeholder="linkedin.com/in/..."
                className="hover:text-white"
              />
            </div>
            <div className="flex items-center gap-2">
              <Github className="w-4 h-4" />
              <EditableText
                value={data.personalInfo.contact.github || ""}
                onChange={(v) => updateContact("github", v)}
                placeholder="github.com/..."
                className="hover:text-white"
              />
            </div>
          </div>
        </header>

        {/* Body */}
        <div className="cv-body p-8 space-y-8 pl-16">
          {/* Summary */}
          <SectionWrapper
            title="Giới thiệu bản thân"
            icon={<User className="w-5 h-5" />}
            primaryColor={currentConfig.primaryColor}
            accentColor={currentConfig.accentColor}
          >
            <EditableText
              value={data.personalInfo.summary || ""}
              onChange={(v) => updatePersonalInfo("summary", v)}
              placeholder="Viết vài dòng giới thiệu về bản thân, điểm mạnh và mục tiêu nghề nghiệp của bạn..."
              as="p"
              multiline
              className="text-gray-600 leading-relaxed w-full"
            />
          </SectionWrapper>

          {/* Experience */}
          <SectionWrapper
            title="Kinh nghiệm làm việc"
            icon={<Briefcase className="w-5 h-5" />}
            primaryColor={currentConfig.primaryColor}
            accentColor={currentConfig.accentColor}
          >
            <EditableList<CVExperience>
              items={data.experience}
              onAdd={() =>
                addItem<CVExperience>("experience", {
                  position: "",
                  company: "",
                  startDate: "",
                  endDate: "",
                  description: "",
                })
              }
              onRemove={(index) => removeItem("experience", index)}
              onReorder={(from, to) => reorderItems("experience", from, to)}
              addLabel="Thêm kinh nghiệm"
              emptyMessage="Click để thêm kinh nghiệm làm việc"
              renderItem={(exp, index) => (
                <div className="pl-4 border-l-2 border-gray-200 py-2">
                  <div
                    className="absolute -left-[5px] top-4 w-2 h-2 rounded-full"
                    style={{ backgroundColor: currentConfig.accentColor }}
                  />
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-1">
                    <div className="flex-1">
                      <EditableText
                        value={exp.position}
                        onChange={(v) => updateItem<CVExperience>("experience", index, { position: v })}
                        placeholder="Vị trí công việc"
                        as="h3"
                        className="font-semibold text-gray-900"
                      />
                      <div className="flex items-center gap-1">
                        <EditableText
                          value={exp.company}
                          onChange={(v) => updateItem<CVExperience>("experience", index, { company: v })}
                          placeholder="Tên công ty"
                          className="font-medium"
                          style={{ color: currentConfig.accentColor }}
                        />
                        {exp.location && (
                          <>
                            <span className="text-gray-400">•</span>
                            <EditableText
                              value={exp.location || ""}
                              onChange={(v) => updateItem<CVExperience>("experience", index, { location: v })}
                              placeholder="Địa điểm"
                              className="text-gray-500"
                            />
                          </>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <EditableText
                        value={exp.startDate}
                        onChange={(v) => updateItem<CVExperience>("experience", index, { startDate: v })}
                        placeholder="MM/YYYY"
                        className="whitespace-nowrap"
                      />
                      <span>-</span>
                      <EditableText
                        value={exp.endDate || ""}
                        onChange={(v) => updateItem<CVExperience>("experience", index, { endDate: v })}
                        placeholder="Hiện tại"
                        className="whitespace-nowrap"
                      />
                    </div>
                  </div>
                  <EditableText
                    value={exp.description || ""}
                    onChange={(v) => updateItem<CVExperience>("experience", index, { description: v })}
                    placeholder="Mô tả công việc, trách nhiệm và thành tích..."
                    as="p"
                    multiline
                    className="text-gray-600 mt-2 w-full"
                  />
                </div>
              )}
            />
          </SectionWrapper>

          {/* Education */}
          <SectionWrapper
            title="Học vấn"
            icon={<GraduationCap className="w-5 h-5" />}
            primaryColor={currentConfig.primaryColor}
            accentColor={currentConfig.accentColor}
          >
            <EditableList<CVEducation>
              items={data.education}
              onAdd={() =>
                addItem<CVEducation>("education", {
                  degree: "",
                  school: "",
                  startDate: "",
                  endDate: "",
                })
              }
              onRemove={(index) => removeItem("education", index)}
              onReorder={(from, to) => reorderItems("education", from, to)}
              addLabel="Thêm học vấn"
              emptyMessage="Click để thêm học vấn"
              renderItem={(edu, index) => (
                <div className="pl-4 border-l-2 border-gray-200 py-2">
                  <div
                    className="absolute -left-[5px] top-4 w-2 h-2 rounded-full"
                    style={{ backgroundColor: currentConfig.accentColor }}
                  />
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-1">
                    <div className="flex-1">
                      <EditableText
                        value={edu.degree}
                        onChange={(v) => updateItem<CVEducation>("education", index, { degree: v })}
                        placeholder="Bằng cấp / Chuyên ngành"
                        as="h3"
                        className="font-semibold text-gray-900"
                      />
                      <EditableText
                        value={edu.school}
                        onChange={(v) => updateItem<CVEducation>("education", index, { school: v })}
                        placeholder="Tên trường"
                        className="font-medium"
                        style={{ color: currentConfig.accentColor }}
                      />
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <EditableText
                        value={edu.startDate}
                        onChange={(v) => updateItem<CVEducation>("education", index, { startDate: v })}
                        placeholder="YYYY"
                        className="whitespace-nowrap"
                      />
                      <span>-</span>
                      <EditableText
                        value={edu.endDate || ""}
                        onChange={(v) => updateItem<CVEducation>("education", index, { endDate: v })}
                        placeholder="YYYY"
                        className="whitespace-nowrap"
                      />
                    </div>
                  </div>
                  {(edu.gpa || true) && (
                    <div className="flex items-center gap-2 mt-1 text-gray-600">
                      <span className="font-medium">GPA:</span>
                      <EditableText
                        value={edu.gpa || ""}
                        onChange={(v) => updateItem<CVEducation>("education", index, { gpa: v })}
                        placeholder="3.5/4.0"
                      />
                    </div>
                  )}
                </div>
              )}
            />
          </SectionWrapper>

          {/* Skills */}
          <SectionWrapper
            title="Kỹ năng"
            icon={<Code className="w-5 h-5" />}
            primaryColor={currentConfig.primaryColor}
            accentColor={currentConfig.accentColor}
          >
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill, index) => (
                <div
                  key={skill.id}
                  className="group relative px-3 py-1.5 rounded-full bg-gray-100 hover:bg-blue-50 transition-colors"
                >
                  <EditableText
                    value={skill.name}
                    onChange={(v) => updateItem<CVSkill>("skills", index, { name: v })}
                    placeholder="Kỹ năng"
                    className="text-sm font-medium text-gray-700"
                  />
                  <button
                    onClick={() => removeItem("skills", index)}
                    className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                  >
                    ×
                  </button>
                </div>
              ))}
              <button
                onClick={() => addItem<CVSkill>("skills", { name: "" })}
                className="px-3 py-1.5 rounded-full border-2 border-dashed border-gray-300 hover:border-blue-400 text-gray-400 hover:text-blue-500 text-sm transition-colors"
              >
                + Thêm kỹ năng
              </button>
            </div>
          </SectionWrapper>

          {/* Projects */}
          <SectionWrapper
            title="Dự án"
            icon={<FolderGit2 className="w-5 h-5" />}
            primaryColor={currentConfig.primaryColor}
            accentColor={currentConfig.accentColor}
          >
            <EditableList<CVProject>
              items={data.projects}
              onAdd={() =>
                addItem<CVProject>("projects", {
                  name: "",
                  description: "",
                  technologies: [],
                })
              }
              onRemove={(index) => removeItem("projects", index)}
              onReorder={(from, to) => reorderItems("projects", from, to)}
              addLabel="Thêm dự án"
              emptyMessage="Click để thêm dự án"
              renderItem={(project, index) => (
                <div className="pl-4 border-l-2 border-gray-200 py-2">
                  <div
                    className="absolute -left-[5px] top-4 w-2 h-2 rounded-full"
                    style={{ backgroundColor: currentConfig.accentColor }}
                  />
                  <div className="flex items-start justify-between gap-2">
                    <EditableText
                      value={project.name}
                      onChange={(v) => updateItem<CVProject>("projects", index, { name: v })}
                      placeholder="Tên dự án"
                      as="h3"
                      className="font-semibold text-gray-900"
                    />
                    <div className="flex items-center gap-1">
                      {project.url && (
                        <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-600">
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-600">
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                  <EditableText
                    value={project.description || ""}
                    onChange={(v) => updateItem<CVProject>("projects", index, { description: v })}
                    placeholder="Mô tả dự án..."
                    as="p"
                    multiline
                    className="text-gray-600 mt-1 w-full"
                  />
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {project.technologies?.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-0.5 text-xs rounded bg-gray-100 text-gray-600"
                      >
                        {tech}
                      </span>
                    ))}
                    <EditableText
                      value={project.technologies?.join(", ") || ""}
                      onChange={(v) =>
                        updateItem<CVProject>("projects", index, {
                          technologies: v.split(",").map((t) => t.trim()).filter(Boolean),
                        })
                      }
                      placeholder="React, Node.js, ..."
                      className="text-xs text-gray-400"
                    />
                  </div>
                </div>
              )}
            />
          </SectionWrapper>

          {/* Certifications */}
          <SectionWrapper
            title="Chứng chỉ"
            icon={<Award className="w-5 h-5" />}
            primaryColor={currentConfig.primaryColor}
            accentColor={currentConfig.accentColor}
          >
            <EditableList<CVCertification>
              items={data.certifications}
              onAdd={() =>
                addItem<CVCertification>("certifications", {
                  name: "",
                  issuer: "",
                })
              }
              onRemove={(index) => removeItem("certifications", index)}
              onReorder={(from, to) => reorderItems("certifications", from, to)}
              addLabel="Thêm chứng chỉ"
              emptyMessage="Click để thêm chứng chỉ"
              renderItem={(cert, index) => (
                <div className="flex items-start justify-between gap-4 py-2">
                  <div className="flex-1">
                    <EditableText
                      value={cert.name}
                      onChange={(v) => updateItem<CVCertification>("certifications", index, { name: v })}
                      placeholder="Tên chứng chỉ"
                      as="h3"
                      className="font-semibold text-gray-900"
                    />
                    <EditableText
                      value={cert.issuer}
                      onChange={(v) => updateItem<CVCertification>("certifications", index, { issuer: v })}
                      placeholder="Đơn vị cấp"
                      className="text-gray-600"
                    />
                  </div>
                  <EditableText
                    value={cert.date || ""}
                    onChange={(v) => updateItem<CVCertification>("certifications", index, { date: v })}
                    placeholder="MM/YYYY"
                    className="text-sm text-gray-500 whitespace-nowrap"
                  />
                </div>
              )}
            />
          </SectionWrapper>

          {/* Languages */}
          <SectionWrapper
            title="Ngôn ngữ"
            icon={<Languages className="w-5 h-5" />}
            primaryColor={currentConfig.primaryColor}
            accentColor={currentConfig.accentColor}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.languages.map((lang, index) => (
                <div key={lang.id} className="group relative">
                  <div className="flex justify-between items-center mb-1">
                    <EditableText
                      value={lang.name}
                      onChange={(v) => updateItem<CVLanguage>("languages", index, { name: v })}
                      placeholder="Ngôn ngữ"
                      className="font-medium text-gray-900"
                    />
                    <select
                      value={lang.level}
                      onChange={(e) =>
                        updateItem<CVLanguage>("languages", index, {
                          level: e.target.value as CVLanguage["level"],
                        })
                      }
                      className="text-sm text-gray-500 bg-transparent border-none cursor-pointer hover:text-gray-700"
                    >
                      <option value="basic">Cơ bản</option>
                      <option value="conversational">Giao tiếp</option>
                      <option value="fluent">Thành thạo</option>
                      <option value="native">Bản ngữ</option>
                    </select>
                    <button
                      onClick={() => removeItem("languages", index)}
                      className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                    >
                      ×
                    </button>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width:
                          lang.level === "native"
                            ? "100%"
                            : lang.level === "fluent"
                            ? "75%"
                            : lang.level === "conversational"
                            ? "50%"
                            : "25%",
                        backgroundColor: currentConfig.accentColor,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => addItem<CVLanguage>("languages", { name: "", level: "basic" })}
              className="mt-4 w-full py-2 border-2 border-dashed border-gray-300 hover:border-blue-400 text-gray-500 hover:text-blue-500 rounded-lg text-sm transition-colors"
            >
              + Thêm ngôn ngữ
            </button>
          </SectionWrapper>
        </div>
      </div>

      {/* Help tooltip */}
      <div className="fixed bottom-4 right-4 bg-gray-900 text-white px-4 py-2 rounded-lg text-sm shadow-lg opacity-80">
        💡 Click vào bất kỳ text nào để chỉnh sửa
      </div>
    </div>
  );
}

