"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { templateService } from "@/services/template.service";
import { resumeService } from "@/services/resume.service";
import { profileService } from "@/services/profile.service";
import { Template, ProfileSection } from "@/types";
import {
  Button,
  Card,
  Input,
  Spinner,
  EmptyState,
} from "@/components/ui";
import {
  ArrowLeft,
  FileText,
  Check,
  Search,
} from "lucide-react";
import toast from "react-hot-toast";

export default function NewResumePage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [templates, setTemplates] = useState<Template[]>([]);
  const [sections, setSections] = useState<ProfileSection[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // Form state
  const [selectedTemplate, setSelectedTemplate] = useState<string>("");
  const [title, setTitle] = useState("");
  const [selectedSections, setSelectedSections] = useState<string[]>([]);
  const [isPublic, setIsPublic] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [templatesRes, sectionsRes] = await Promise.all([
        templateService.getTemplates({ page: 1, pageSize: 50 }),
        profileService.getSections(),
      ]);
      setTemplates(templatesRes.items || []);
      setSections(sectionsRes || []);
    } catch (error) {
      console.error("Failed to fetch data:", error);
      toast.error("Không thể tải dữ liệu");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreate = async () => {
    if (!selectedTemplate || !title) {
      toast.error("Vui lòng điền đầy đủ thông tin");
      return;
    }

    setIsCreating(true);
    try {
      const resume = await resumeService.createResume({
        templateId: selectedTemplate,
        title,
        profileSectionIds: selectedSections,
        isPublic,
      });
      toast.success("Tạo CV thành công!");
      router.push(`/dashboard/resumes/${resume.id}`);
    } catch (error) {
      console.error("Failed to create resume:", error);
      toast.error("Không thể tạo CV");
    } finally {
      setIsCreating(false);
    }
  };

  const filteredTemplates = templates.filter((t) =>
    t.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleSection = (id: string) => {
    setSelectedSections((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/dashboard/resumes">
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-text-main">Tạo CV mới</h1>
          <p className="text-text-sub mt-1">
            Bước {step}/3: {step === 1 ? "Chọn mẫu" : step === 2 ? "Thông tin cơ bản" : "Chọn nội dung"}
          </p>
        </div>
      </div>

      {/* Progress */}
      <div className="flex items-center gap-2">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-2 flex-1">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                s === step
                  ? "bg-accent text-primary"
                  : s < step
                  ? "bg-green-500 text-white"
                  : "bg-section-bg text-text-sub"
              }`}
            >
              {s < step ? <Check className="w-4 h-4" /> : s}
            </div>
            {s < 3 && (
              <div
                className={`flex-1 h-1 rounded ${
                  s < step ? "bg-green-500" : "bg-section-bg"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step Content */}
      {step === 1 && (
        <Card variant="default" padding="lg">
          <div className="mb-6">
            <Input
              placeholder="Tìm kiếm mẫu..."
              leftIcon={<Search className="w-4 h-4" />}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {filteredTemplates.length === 0 ? (
            <EmptyState
              title="Không tìm thấy mẫu"
              description="Thử tìm kiếm với từ khóa khác"
            />
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredTemplates.map((template) => (
                <div
                  key={template.id}
                  onClick={() => setSelectedTemplate(template.id)}
                  className={`cursor-pointer rounded-xl overflow-hidden border-2 transition-all ${
                    selectedTemplate === template.id
                      ? "border-accent shadow-lg"
                      : "border-border hover:border-accent/50"
                  }`}
                >
                  <div className="aspect-[3/4] bg-section-bg relative">
                    {template.thumbnailUrl ? (
                      <img
                        src={template.thumbnailUrl}
                        alt={template.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <FileText className="w-12 h-12 text-border" />
                      </div>
                    )}
                    {selectedTemplate === template.id && (
                      <div className="absolute top-2 right-2 w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-primary" />
                      </div>
                    )}
                  </div>
                  <div className="p-3">
                    <h3 className="font-medium text-text-main truncate">
                      {template.name}
                    </h3>
                    {template.category && (
                      <p className="text-sm text-text-sub">{template.category}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="flex justify-end mt-6 pt-6 border-t border-border">
            <Button
              onClick={() => setStep(2)}
              disabled={!selectedTemplate}
            >
              Tiếp tục
            </Button>
          </div>
        </Card>
      )}

      {step === 2 && (
        <Card variant="default" padding="lg">
          <div className="max-w-md mx-auto space-y-6">
            <Input
              label="Tiêu đề CV"
              placeholder="VD: CV ứng tuyển vị trí Frontend Developer"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <div>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isPublic}
                  onChange={(e) => setIsPublic(e.target.checked)}
                  className="w-5 h-5 rounded border-border text-accent focus:ring-accent"
                />
                <div>
                  <span className="font-medium text-text-main">Công khai CV</span>
                  <p className="text-sm text-text-sub">
                    Cho phép người khác xem CV qua link chia sẻ
                  </p>
                </div>
              </label>
            </div>
          </div>

          <div className="flex justify-between mt-6 pt-6 border-t border-border">
            <Button variant="outline" onClick={() => setStep(1)}>
              Quay lại
            </Button>
            <Button onClick={() => setStep(3)} disabled={!title}>
              Tiếp tục
            </Button>
          </div>
        </Card>
      )}

      {step === 3 && (
        <Card variant="default" padding="lg">
          <div className="mb-4">
            <h2 className="font-semibold text-text-main">Chọn nội dung từ hồ sơ</h2>
            <p className="text-sm text-text-sub mt-1">
              Chọn các phần thông tin bạn muốn đưa vào CV (có thể bỏ qua)
            </p>
          </div>

          {sections.length === 0 ? (
            <EmptyState
              title="Chưa có thông tin hồ sơ"
              description="Bạn có thể thêm thông tin sau khi tạo CV"
            />
          ) : (
            <div className="space-y-3">
              {sections.map((section) => (
                <label
                  key={section.id}
                  className={`flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-all ${
                    selectedSections.includes(section.id)
                      ? "border-accent bg-accent/5"
                      : "border-border hover:border-accent/50"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selectedSections.includes(section.id)}
                    onChange={() => toggleSection(section.id)}
                    className="w-5 h-5 rounded border-border text-accent focus:ring-accent"
                  />
                  <div>
                    <span className="font-medium text-text-main">
                      {getSectionTypeName(section.type)}
                    </span>
                  </div>
                </label>
              ))}
            </div>
          )}

          <div className="flex justify-between mt-6 pt-6 border-t border-border">
            <Button variant="outline" onClick={() => setStep(2)}>
              Quay lại
            </Button>
            <Button onClick={handleCreate} isLoading={isCreating}>
              Tạo CV
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}

function getSectionTypeName(type: number): string {
  const names: Record<number, string> = {
    0: "Học vấn",
    1: "Kinh nghiệm làm việc",
    2: "Kỹ năng",
    3: "Dự án",
    4: "Chứng chỉ",
    5: "Ngôn ngữ",
    6: "Sở thích",
    7: "Giải thưởng",
    8: "Người tham chiếu",
    9: "Tùy chỉnh",
  };
  return names[type] || "Khác";
}

