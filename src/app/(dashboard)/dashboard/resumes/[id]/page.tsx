"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { resumeService } from "@/services/resume.service";
import { Resume } from "@/types";
import { CVData, CVTemplateConfig, defaultCVData } from "@/types/cv";
import { CVLiveEditor } from "@/components/cv";
import {
  Button,
  Card,
  Input,
  Spinner,
  Badge,
} from "@/components/ui";
import {
  ArrowLeft,
  Download,
  Globe,
  Lock,
  Copy,
  ExternalLink,
  LayoutTemplate,
  Sparkles,
} from "lucide-react";
import toast from "react-hot-toast";

export default function ResumeEditorPage() {
  const params = useParams();
  const router = useRouter();
  const [resume, setResume] = useState<Resume | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [title, setTitle] = useState("");
  const [isPublic, setIsPublic] = useState(false);
  const [cvData, setCvData] = useState<CVData>(defaultCVData);
  const [templateConfig, setTemplateConfig] = useState<CVTemplateConfig>({
    layout: "one-column",
    primaryColor: "#1e293b",
    accentColor: "#3b82f6",
  });

  const resumeId = params.id as string;

  const fetchResume = useCallback(async () => {
    try {
      const data = await resumeService.getResume(resumeId);
      setResume(data);
      setTitle(data.title);
      setIsPublic(data.isPublic);

      // Parse existing data or use default
      if (data.dataSnapshot) {
        // Check if it's new CVData format or old format
        if ((data.dataSnapshot as CVData).personalInfo) {
          setCvData(data.dataSnapshot as CVData);
        } else {
          // Convert old format to new format
          const oldData = data.dataSnapshot as Record<string, unknown>;
          setCvData({
            ...defaultCVData,
            personalInfo: {
              fullName: (oldData.fullName as string) || "",
              title: (oldData.title as string) || "",
              summary: (oldData.summary as string) || "",
              contact: {
                email: (oldData.email as string) || "",
                phone: (oldData.phone as string) || "",
                location: (oldData.location as string) || "",
                website: (oldData.website as string) || "",
              },
            },
          });
        }
      }

      // Parse template config
      if (data.template?.structureConfig) {
        setTemplateConfig((prev) => ({
          ...prev,
          ...(data.template?.structureConfig as CVTemplateConfig),
        }));
      }
    } catch (error) {
      console.error("Failed to fetch resume:", error);
      toast.error("Không thể tải CV");
      router.push("/dashboard/resumes");
    } finally {
      setIsLoading(false);
    }
  }, [resumeId, router]);

  useEffect(() => {
    if (resumeId) {
      fetchResume();
    }
  }, [resumeId, fetchResume]);

  const handleSave = async (newData: CVData) => {
    setIsSaving(true);
    setCvData(newData);

    try {
      await resumeService.updateResume(resumeId, {
        title,
        dataSnapshot: newData as unknown as Record<string, unknown>,
        isPublic,
      });
      toast.success("Lưu CV thành công!");
    } catch (error) {
      console.error("Failed to save resume:", error);
      toast.error("Không thể lưu CV");
    } finally {
      setIsSaving(false);
    }
  };

  const handleExportPdf = async () => {
    try {
      toast.loading("Đang xuất PDF...", { id: "export-pdf" });
      const blob = await resumeService.exportPdf(resumeId);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${title}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      toast.success("Xuất PDF thành công!", { id: "export-pdf" });
    } catch (error) {
      console.error("Failed to export PDF:", error);
      toast.error("Không thể xuất PDF", { id: "export-pdf" });
    }
  };

  const handleCopyLink = async () => {
    if (!resume?.slug) return;

    const url = `${window.location.origin}/cv/${resume.slug}`;
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Đã sao chép link!");
    } catch {
      toast.error("Không thể sao chép link");
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <Spinner size="lg" />
        <p className="text-text-sub">Đang tải CV...</p>
      </div>
    );
  }

  if (!resume) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Top Navigation */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Left side */}
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/dashboard/resumes">
                  <ArrowLeft className="w-4 h-4" />
                </Link>
              </Button>
              <div className="hidden sm:block">
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="font-semibold text-lg border-none bg-transparent px-2 -mx-2 hover:bg-gray-100 focus:bg-white w-64"
                  placeholder="Tiêu đề CV"
                />
              </div>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-2">
              {/* Template badge */}
              <Badge variant="default" size="sm" className="hidden md:flex items-center gap-1">
                <LayoutTemplate className="w-3 h-3" />
                {resume.template?.name || "Template"}
              </Badge>

              {/* Visibility toggle */}
              <button
                onClick={() => setIsPublic(!isPublic)}
                className={`
                  flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors
                  ${isPublic 
                    ? "bg-green-100 text-green-700 hover:bg-green-200" 
                    : "bg-amber-100 text-amber-700 hover:bg-amber-200"
                  }
                `}
              >
                {isPublic ? (
                  <>
                    <Globe className="w-4 h-4" />
                    <span className="hidden sm:inline">Công khai</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span className="hidden sm:inline">Riêng tư</span>
                  </>
                )}
              </button>

              {/* Share button */}
              {isPublic && resume.slug && (
                <div className="hidden md:flex items-center gap-1 border border-gray-200 rounded-lg overflow-hidden">
                  <Button variant="ghost" size="sm" onClick={handleCopyLink}>
                    <Copy className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href={`/cv/${resume.slug}`} target="_blank">
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              )}

              {/* Export button */}
              <Button
                variant="outline"
                size="sm"
                onClick={handleExportPdf}
                leftIcon={<Download className="w-4 h-4" />}
                className="hidden sm:flex"
              >
                PDF
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Editor Area */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Tips banner */}
        <div className="mb-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl p-4 flex items-center gap-3 shadow-lg">
          <Sparkles className="w-6 h-6 flex-shrink-0" />
          <div>
            <p className="font-medium">Chỉnh sửa trực tiếp trên CV</p>
            <p className="text-sm text-blue-100">
              Click vào bất kỳ nội dung nào để chỉnh sửa • Kéo thả để sắp xếp • Hover để xem các tùy chọn
            </p>
          </div>
        </div>

        {/* Live Editor */}
        <CVLiveEditor
          initialData={cvData}
          config={templateConfig}
          onSave={handleSave}
          isSaving={isSaving}
        />
      </div>
    </div>
  );
}
