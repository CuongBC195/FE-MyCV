"use client";

import { useState } from "react";
import { CVData, CVTemplateConfig, generateId, defaultCVData } from "@/types/cv";
import { Button, Input, Textarea, Card } from "@/components/ui";
import {
  User,
  Briefcase,
  GraduationCap,
  Code,
  FolderGit2,
  Award,
  Languages,
  Trophy,
  Users,
  Plus,
  Trash2,
  ChevronDown,
  ChevronUp,
  Save,
} from "lucide-react";

interface CVBuilderProps {
  initialData?: CVData;
  config?: CVTemplateConfig;
  onSave?: (data: CVData) => void;
  isSaving?: boolean;
}

type SectionKey = "personal" | "experience" | "education" | "skills" | "projects" | "certifications" | "languages" | "awards" | "references";

export function CVBuilder({ initialData, onSave, isSaving }: CVBuilderProps) {
  const [data, setData] = useState<CVData>(initialData || defaultCVData);
  const [expandedSections, setExpandedSections] = useState<Set<SectionKey>>(
    new Set(["personal"])
  );

  const toggleSection = (section: SectionKey) => {
    setExpandedSections((prev) => {
      const next = new Set(prev);
      if (next.has(section)) {
        next.delete(section);
      } else {
        next.add(section);
      }
      return next;
    });
  };

  const handleSave = () => {
    onSave?.(data);
  };

  // Personal Info handlers
  const updatePersonalInfo = (field: string, value: string) => {
    setData((prev) => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: value,
      },
    }));
  };

  const updateContact = (field: string, value: string) => {
    setData((prev) => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        contact: {
          ...prev.personalInfo.contact,
          [field]: value,
        },
      },
    }));
  };

  // Generic array handlers
  const addItem = <T extends { id: string }>(
    key: keyof CVData,
    newItem: Omit<T, "id">
  ) => {
    setData((prev) => ({
      ...prev,
      [key]: [...(prev[key] as T[]), { ...newItem, id: generateId() }],
    }));
  };

  const updateItem = <T extends { id: string }>(
    key: keyof CVData,
    id: string,
    updates: Partial<T>
  ) => {
    setData((prev) => ({
      ...prev,
      [key]: (prev[key] as T[]).map((item) =>
        item.id === id ? { ...item, ...updates } : item
      ),
    }));
  };

  const removeItem = <T extends { id: string }>(key: keyof CVData, id: string) => {
    setData((prev) => ({
      ...prev,
      [key]: (prev[key] as T[]).filter((item) => item.id !== id),
    }));
  };

  const SectionHeader = ({
    title,
    icon: Icon,
    section,
    count,
  }: {
    title: string;
    icon: React.ElementType;
    section: SectionKey;
    count?: number;
  }) => (
    <button
      type="button"
      onClick={() => toggleSection(section)}
      className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
    >
      <div className="flex items-center gap-3">
        <Icon className="w-5 h-5 text-accent" />
        <span className="font-semibold text-text-main">{title}</span>
        {count !== undefined && count > 0 && (
          <span className="px-2 py-0.5 text-xs bg-accent/10 text-accent rounded-full">
            {count}
          </span>
        )}
      </div>
      {expandedSections.has(section) ? (
        <ChevronUp className="w-5 h-5 text-gray-400" />
      ) : (
        <ChevronDown className="w-5 h-5 text-gray-400" />
      )}
    </button>
  );

  return (
    <div className="cv-builder space-y-4">
      {/* Personal Info Section */}
      <Card variant="default" padding="none" className="overflow-hidden">
        <SectionHeader title="Thông tin cá nhân" icon={User} section="personal" />
        {expandedSections.has("personal") && (
          <div className="p-4 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Họ và tên"
                value={data.personalInfo.fullName}
                onChange={(e) => updatePersonalInfo("fullName", e.target.value)}
                placeholder="Nguyễn Văn A"
              />
              <Input
                label="Vị trí / Chức danh"
                value={data.personalInfo.title}
                onChange={(e) => updatePersonalInfo("title", e.target.value)}
                placeholder="Frontend Developer"
              />
            </div>
            <Textarea
              label="Giới thiệu bản thân"
              value={data.personalInfo.summary || ""}
              onChange={(e) => updatePersonalInfo("summary", e.target.value)}
              placeholder="Viết vài dòng giới thiệu về bản thân..."
              rows={3}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Email"
                type="email"
                value={data.personalInfo.contact.email || ""}
                onChange={(e) => updateContact("email", e.target.value)}
                placeholder="email@example.com"
              />
              <Input
                label="Số điện thoại"
                value={data.personalInfo.contact.phone || ""}
                onChange={(e) => updateContact("phone", e.target.value)}
                placeholder="0123 456 789"
              />
              <Input
                label="Địa chỉ"
                value={data.personalInfo.contact.location || ""}
                onChange={(e) => updateContact("location", e.target.value)}
                placeholder="TP. Hồ Chí Minh"
              />
              <Input
                label="Website"
                value={data.personalInfo.contact.website || ""}
                onChange={(e) => updateContact("website", e.target.value)}
                placeholder="https://example.com"
              />
              <Input
                label="LinkedIn"
                value={data.personalInfo.contact.linkedin || ""}
                onChange={(e) => updateContact("linkedin", e.target.value)}
                placeholder="https://linkedin.com/in/username"
              />
              <Input
                label="GitHub"
                value={data.personalInfo.contact.github || ""}
                onChange={(e) => updateContact("github", e.target.value)}
                placeholder="https://github.com/username"
              />
            </div>
          </div>
        )}
      </Card>

      {/* Experience Section */}
      <Card variant="default" padding="none" className="overflow-hidden">
        <SectionHeader
          title="Kinh nghiệm làm việc"
          icon={Briefcase}
          section="experience"
          count={data.experience.length}
        />
        {expandedSections.has("experience") && (
          <div className="p-4 space-y-4">
            {data.experience.map((exp, index) => (
              <div key={exp.id} className="p-4 border border-gray-200 rounded-lg space-y-3">
                <div className="flex justify-between items-start">
                  <span className="text-sm font-medium text-gray-500">#{index + 1}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeItem("experience", exp.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Input
                    label="Vị trí"
                    value={exp.position}
                    onChange={(e) =>
                      updateItem("experience", exp.id, { position: e.target.value })
                    }
                    placeholder="Senior Developer"
                  />
                  <Input
                    label="Công ty"
                    value={exp.company}
                    onChange={(e) =>
                      updateItem("experience", exp.id, { company: e.target.value })
                    }
                    placeholder="ABC Company"
                  />
                  <Input
                    label="Địa điểm"
                    value={exp.location || ""}
                    onChange={(e) =>
                      updateItem("experience", exp.id, { location: e.target.value })
                    }
                    placeholder="TP. Hồ Chí Minh"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      label="Bắt đầu"
                      value={exp.startDate}
                      onChange={(e) =>
                        updateItem("experience", exp.id, { startDate: e.target.value })
                      }
                      placeholder="01/2020"
                    />
                    <Input
                      label="Kết thúc"
                      value={exp.endDate || ""}
                      onChange={(e) =>
                        updateItem("experience", exp.id, { endDate: e.target.value })
                      }
                      placeholder="Hiện tại"
                      disabled={exp.current}
                    />
                  </div>
                </div>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={exp.current || false}
                    onChange={(e) =>
                      updateItem("experience", exp.id, {
                        current: e.target.checked,
                        endDate: e.target.checked ? undefined : exp.endDate,
                      })
                    }
                    className="rounded border-gray-300"
                  />
                  Đang làm việc tại đây
                </label>
                <Textarea
                  label="Mô tả công việc"
                  value={exp.description || ""}
                  onChange={(e) =>
                    updateItem("experience", exp.id, { description: e.target.value })
                  }
                  placeholder="Mô tả công việc và thành tích..."
                  rows={3}
                />
              </div>
            ))}
            <Button
              variant="outline"
              onClick={() =>
                addItem("experience", {
                  position: "",
                  company: "",
                  startDate: "",
                })
              }
              leftIcon={<Plus className="w-4 h-4" />}
              className="w-full"
            >
              Thêm kinh nghiệm
            </Button>
          </div>
        )}
      </Card>

      {/* Education Section */}
      <Card variant="default" padding="none" className="overflow-hidden">
        <SectionHeader
          title="Học vấn"
          icon={GraduationCap}
          section="education"
          count={data.education.length}
        />
        {expandedSections.has("education") && (
          <div className="p-4 space-y-4">
            {data.education.map((edu, index) => (
              <div key={edu.id} className="p-4 border border-gray-200 rounded-lg space-y-3">
                <div className="flex justify-between items-start">
                  <span className="text-sm font-medium text-gray-500">#{index + 1}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeItem("education", edu.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Input
                    label="Bằng cấp / Chuyên ngành"
                    value={edu.degree}
                    onChange={(e) =>
                      updateItem("education", edu.id, { degree: e.target.value })
                    }
                    placeholder="Cử nhân Công nghệ thông tin"
                  />
                  <Input
                    label="Trường"
                    value={edu.school}
                    onChange={(e) =>
                      updateItem("education", edu.id, { school: e.target.value })
                    }
                    placeholder="Đại học Bách Khoa"
                  />
                  <Input
                    label="GPA"
                    value={edu.gpa || ""}
                    onChange={(e) =>
                      updateItem("education", edu.id, { gpa: e.target.value })
                    }
                    placeholder="3.5/4.0"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      label="Bắt đầu"
                      value={edu.startDate}
                      onChange={(e) =>
                        updateItem("education", edu.id, { startDate: e.target.value })
                      }
                      placeholder="2016"
                    />
                    <Input
                      label="Tốt nghiệp"
                      value={edu.endDate || ""}
                      onChange={(e) =>
                        updateItem("education", edu.id, { endDate: e.target.value })
                      }
                      placeholder="2020"
                    />
                  </div>
                </div>
                <Textarea
                  label="Mô tả"
                  value={edu.description || ""}
                  onChange={(e) =>
                    updateItem("education", edu.id, { description: e.target.value })
                  }
                  placeholder="Các hoạt động, thành tích..."
                  rows={2}
                />
              </div>
            ))}
            <Button
              variant="outline"
              onClick={() =>
                addItem("education", {
                  degree: "",
                  school: "",
                  startDate: "",
                })
              }
              leftIcon={<Plus className="w-4 h-4" />}
              className="w-full"
            >
              Thêm học vấn
            </Button>
          </div>
        )}
      </Card>

      {/* Skills Section */}
      <Card variant="default" padding="none" className="overflow-hidden">
        <SectionHeader
          title="Kỹ năng"
          icon={Code}
          section="skills"
          count={data.skills.length}
        />
        {expandedSections.has("skills") && (
          <div className="p-4 space-y-4">
            {data.skills.map((skill, index) => (
              <div key={skill.id} className="flex items-center gap-3">
                <span className="text-sm text-gray-500 w-6">#{index + 1}</span>
                <Input
                  value={skill.name}
                  onChange={(e) =>
                    updateItem("skills", skill.id, { name: e.target.value })
                  }
                  placeholder="Tên kỹ năng"
                  className="flex-1"
                />
                <select
                  value={skill.level || ""}
                  onChange={(e) =>
                    updateItem("skills", skill.id, {
                      level: e.target.value as "beginner" | "intermediate" | "advanced" | "expert" | undefined,
                    })
                  }
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  <option value="">Mức độ</option>
                  <option value="beginner">Cơ bản</option>
                  <option value="intermediate">Trung bình</option>
                  <option value="advanced">Nâng cao</option>
                  <option value="expert">Chuyên gia</option>
                </select>
                <Input
                  value={skill.category || ""}
                  onChange={(e) =>
                    updateItem("skills", skill.id, { category: e.target.value })
                  }
                  placeholder="Nhóm"
                  className="w-32"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeItem("skills", skill.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
            <Button
              variant="outline"
              onClick={() => addItem("skills", { name: "" })}
              leftIcon={<Plus className="w-4 h-4" />}
              className="w-full"
            >
              Thêm kỹ năng
            </Button>
          </div>
        )}
      </Card>

      {/* Projects Section */}
      <Card variant="default" padding="none" className="overflow-hidden">
        <SectionHeader
          title="Dự án"
          icon={FolderGit2}
          section="projects"
          count={data.projects.length}
        />
        {expandedSections.has("projects") && (
          <div className="p-4 space-y-4">
            {data.projects.map((project, index) => (
              <div key={project.id} className="p-4 border border-gray-200 rounded-lg space-y-3">
                <div className="flex justify-between items-start">
                  <span className="text-sm font-medium text-gray-500">#{index + 1}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeItem("projects", project.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Input
                    label="Tên dự án"
                    value={project.name}
                    onChange={(e) =>
                      updateItem("projects", project.id, { name: e.target.value })
                    }
                    placeholder="My Awesome Project"
                  />
                  <Input
                    label="Công nghệ (cách nhau bởi dấu phẩy)"
                    value={project.technologies?.join(", ") || ""}
                    onChange={(e) =>
                      updateItem("projects", project.id, {
                        technologies: e.target.value.split(",").map((t) => t.trim()).filter(Boolean),
                      })
                    }
                    placeholder="React, Node.js, MongoDB"
                  />
                  <Input
                    label="Link demo"
                    value={project.url || ""}
                    onChange={(e) =>
                      updateItem("projects", project.id, { url: e.target.value })
                    }
                    placeholder="https://project.com"
                  />
                  <Input
                    label="GitHub"
                    value={project.github || ""}
                    onChange={(e) =>
                      updateItem("projects", project.id, { github: e.target.value })
                    }
                    placeholder="https://github.com/..."
                  />
                </div>
                <Textarea
                  label="Mô tả"
                  value={project.description || ""}
                  onChange={(e) =>
                    updateItem("projects", project.id, { description: e.target.value })
                  }
                  placeholder="Mô tả dự án..."
                  rows={2}
                />
              </div>
            ))}
            <Button
              variant="outline"
              onClick={() => addItem("projects", { name: "" })}
              leftIcon={<Plus className="w-4 h-4" />}
              className="w-full"
            >
              Thêm dự án
            </Button>
          </div>
        )}
      </Card>

      {/* Certifications Section */}
      <Card variant="default" padding="none" className="overflow-hidden">
        <SectionHeader
          title="Chứng chỉ"
          icon={Award}
          section="certifications"
          count={data.certifications.length}
        />
        {expandedSections.has("certifications") && (
          <div className="p-4 space-y-4">
            {data.certifications.map((cert, index) => (
              <div key={cert.id} className="p-4 border border-gray-200 rounded-lg space-y-3">
                <div className="flex justify-between items-start">
                  <span className="text-sm font-medium text-gray-500">#{index + 1}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeItem("certifications", cert.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Input
                    label="Tên chứng chỉ"
                    value={cert.name}
                    onChange={(e) =>
                      updateItem("certifications", cert.id, { name: e.target.value })
                    }
                    placeholder="AWS Certified Developer"
                  />
                  <Input
                    label="Đơn vị cấp"
                    value={cert.issuer}
                    onChange={(e) =>
                      updateItem("certifications", cert.id, { issuer: e.target.value })
                    }
                    placeholder="Amazon Web Services"
                  />
                  <Input
                    label="Ngày cấp"
                    value={cert.date || ""}
                    onChange={(e) =>
                      updateItem("certifications", cert.id, { date: e.target.value })
                    }
                    placeholder="01/2023"
                  />
                  <Input
                    label="Link xác nhận"
                    value={cert.url || ""}
                    onChange={(e) =>
                      updateItem("certifications", cert.id, { url: e.target.value })
                    }
                    placeholder="https://..."
                  />
                </div>
              </div>
            ))}
            <Button
              variant="outline"
              onClick={() => addItem("certifications", { name: "", issuer: "" })}
              leftIcon={<Plus className="w-4 h-4" />}
              className="w-full"
            >
              Thêm chứng chỉ
            </Button>
          </div>
        )}
      </Card>

      {/* Languages Section */}
      <Card variant="default" padding="none" className="overflow-hidden">
        <SectionHeader
          title="Ngôn ngữ"
          icon={Languages}
          section="languages"
          count={data.languages.length}
        />
        {expandedSections.has("languages") && (
          <div className="p-4 space-y-4">
            {data.languages.map((lang, index) => (
              <div key={lang.id} className="flex items-center gap-3">
                <span className="text-sm text-gray-500 w-6">#{index + 1}</span>
                <Input
                  value={lang.name}
                  onChange={(e) =>
                    updateItem("languages", lang.id, { name: e.target.value })
                  }
                  placeholder="Tiếng Anh"
                  className="flex-1"
                />
                <select
                  value={lang.level}
                  onChange={(e) =>
                    updateItem("languages", lang.id, {
                      level: e.target.value as "basic" | "conversational" | "fluent" | "native",
                    })
                  }
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  <option value="basic">Cơ bản</option>
                  <option value="conversational">Giao tiếp</option>
                  <option value="fluent">Thành thạo</option>
                  <option value="native">Bản ngữ</option>
                </select>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeItem("languages", lang.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
            <Button
              variant="outline"
              onClick={() => addItem("languages", { name: "", level: "basic" })}
              leftIcon={<Plus className="w-4 h-4" />}
              className="w-full"
            >
              Thêm ngôn ngữ
            </Button>
          </div>
        )}
      </Card>

      {/* Awards Section */}
      <Card variant="default" padding="none" className="overflow-hidden">
        <SectionHeader
          title="Giải thưởng"
          icon={Trophy}
          section="awards"
          count={data.awards.length}
        />
        {expandedSections.has("awards") && (
          <div className="p-4 space-y-4">
            {data.awards.map((award, index) => (
              <div key={award.id} className="p-4 border border-gray-200 rounded-lg space-y-3">
                <div className="flex justify-between items-start">
                  <span className="text-sm font-medium text-gray-500">#{index + 1}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeItem("awards", award.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Input
                    label="Tên giải thưởng"
                    value={award.title}
                    onChange={(e) =>
                      updateItem("awards", award.id, { title: e.target.value })
                    }
                    placeholder="Best Developer Award"
                  />
                  <Input
                    label="Đơn vị trao"
                    value={award.issuer}
                    onChange={(e) =>
                      updateItem("awards", award.id, { issuer: e.target.value })
                    }
                    placeholder="Company XYZ"
                  />
                  <Input
                    label="Ngày"
                    value={award.date || ""}
                    onChange={(e) =>
                      updateItem("awards", award.id, { date: e.target.value })
                    }
                    placeholder="2023"
                  />
                </div>
                <Textarea
                  label="Mô tả"
                  value={award.description || ""}
                  onChange={(e) =>
                    updateItem("awards", award.id, { description: e.target.value })
                  }
                  placeholder="Mô tả giải thưởng..."
                  rows={2}
                />
              </div>
            ))}
            <Button
              variant="outline"
              onClick={() => addItem("awards", { title: "", issuer: "" })}
              leftIcon={<Plus className="w-4 h-4" />}
              className="w-full"
            >
              Thêm giải thưởng
            </Button>
          </div>
        )}
      </Card>

      {/* References Section */}
      <Card variant="default" padding="none" className="overflow-hidden">
        <SectionHeader
          title="Người tham chiếu"
          icon={Users}
          section="references"
          count={data.references.length}
        />
        {expandedSections.has("references") && (
          <div className="p-4 space-y-4">
            {data.references.map((ref, index) => (
              <div key={ref.id} className="p-4 border border-gray-200 rounded-lg space-y-3">
                <div className="flex justify-between items-start">
                  <span className="text-sm font-medium text-gray-500">#{index + 1}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeItem("references", ref.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Input
                    label="Họ tên"
                    value={ref.name}
                    onChange={(e) =>
                      updateItem("references", ref.id, { name: e.target.value })
                    }
                    placeholder="Nguyễn Văn B"
                  />
                  <Input
                    label="Chức vụ"
                    value={ref.position}
                    onChange={(e) =>
                      updateItem("references", ref.id, { position: e.target.value })
                    }
                    placeholder="Manager"
                  />
                  <Input
                    label="Công ty"
                    value={ref.company}
                    onChange={(e) =>
                      updateItem("references", ref.id, { company: e.target.value })
                    }
                    placeholder="ABC Company"
                  />
                  <Input
                    label="Mối quan hệ"
                    value={ref.relationship || ""}
                    onChange={(e) =>
                      updateItem("references", ref.id, { relationship: e.target.value })
                    }
                    placeholder="Quản lý trực tiếp"
                  />
                  <Input
                    label="Email"
                    value={ref.email || ""}
                    onChange={(e) =>
                      updateItem("references", ref.id, { email: e.target.value })
                    }
                    placeholder="email@example.com"
                  />
                  <Input
                    label="Số điện thoại"
                    value={ref.phone || ""}
                    onChange={(e) =>
                      updateItem("references", ref.id, { phone: e.target.value })
                    }
                    placeholder="0123 456 789"
                  />
                </div>
              </div>
            ))}
            <Button
              variant="outline"
              onClick={() => addItem("references", { name: "", position: "", company: "" })}
              leftIcon={<Plus className="w-4 h-4" />}
              className="w-full"
            >
              Thêm người tham chiếu
            </Button>
          </div>
        )}
      </Card>

      {/* Save Button */}
      {onSave && (
        <div className="sticky bottom-4 flex justify-end">
          <Button
            size="lg"
            onClick={handleSave}
            isLoading={isSaving}
            leftIcon={<Save className="w-5 h-5" />}
            className="shadow-lg"
          >
            Lưu CV
          </Button>
        </div>
      )}
    </div>
  );
}

export default CVBuilder;

