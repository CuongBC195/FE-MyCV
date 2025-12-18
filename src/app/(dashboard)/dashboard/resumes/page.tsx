"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { resumeService } from "@/services/resume.service";
import { Resume } from "@/types";
import {
  Button,
  Card,
  Badge,
  EmptyState,
  Spinner,
  Input,
} from "@/components/ui";
import { formatDate } from "@/lib/utils";
import {
  Plus,
  FileText,
  Eye,
  Download,
  Edit3,
  Trash2,
  Search,
  Clock,
  LayoutGrid,
  List,
} from "lucide-react";
import toast from "react-hot-toast";

export default function ResumesPage() {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const response = await resumeService.getResumes(1, 50);
      setResumes(response.items || []);
    } catch (error) {
      console.error("Failed to fetch resumes:", error);
      toast.error("Không thể tải danh sách CV");
    } finally {
      setIsLoading(false);
    }
  };

  const handleExportPdf = async (id: string, title: string) => {
    try {
      const blob = await resumeService.exportPdf(id);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${title}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      toast.success("Xuất PDF thành công!");
    } catch (error) {
      console.error("Failed to export PDF:", error);
      toast.error("Không thể xuất PDF");
    }
  };

  const filteredResumes = resumes.filter((resume) =>
    resume.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-main">CV của tôi</h1>
          <p className="text-text-sub mt-1">
            Quản lý tất cả các CV bạn đã tạo
          </p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />} asChild>
          <Link href="/dashboard/resumes/new">Tạo CV mới</Link>
        </Button>
      </div>

      {/* Filters */}
      <Card variant="default" padding="md">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          <div className="flex-1">
            <Input
              placeholder="Tìm kiếm CV..."
              leftIcon={<Search className="w-4 h-4" />}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-text-sub">Xem:</span>
            <div className="flex border border-border rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 ${
                  viewMode === "grid"
                    ? "bg-primary text-white"
                    : "bg-white text-text-sub hover:bg-section-bg"
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 ${
                  viewMode === "list"
                    ? "bg-primary text-white"
                    : "bg-white text-text-sub hover:bg-section-bg"
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </Card>

      {/* Content */}
      {isLoading ? (
        <div className="flex justify-center py-20">
          <Spinner size="lg" />
        </div>
      ) : filteredResumes.length === 0 ? (
        <Card variant="default" padding="lg">
          <EmptyState
            icon={<FileText className="w-8 h-8 text-text-sub" />}
            title={searchTerm ? "Không tìm thấy CV" : "Chưa có CV nào"}
            description={
              searchTerm
                ? "Thử tìm kiếm với từ khóa khác"
                : "Bắt đầu tạo CV đầu tiên của bạn để gây ấn tượng với nhà tuyển dụng."
            }
            action={
              !searchTerm && (
                <Button leftIcon={<Plus className="w-4 h-4" />} asChild>
                  <Link href="/dashboard/resumes/new">Tạo CV mới</Link>
                </Button>
              )
            }
          />
        </Card>
      ) : viewMode === "grid" ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredResumes.map((resume) => (
            <div
              key={resume.id}
              className="group bg-white border border-border rounded-xl overflow-hidden hover:border-accent hover:shadow-lg transition-all"
            >
              {/* Preview */}
              <div className="aspect-[3/4] bg-section-bg relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <FileText className="w-16 h-16 text-border" />
                </div>
                {/* Overlay Actions */}
                <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <Button size="sm" variant="secondary" asChild>
                    <Link href={`/dashboard/resumes/${resume.id}`}>
                      <Edit3 className="w-4 h-4" />
                    </Link>
                  </Button>
                  {resume.isPublic && resume.slug && (
                    <Button size="sm" variant="secondary" asChild>
                      <Link href={`/cv/${resume.slug}`} target="_blank">
                        <Eye className="w-4 h-4" />
                      </Link>
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => handleExportPdf(resume.id, resume.title)}
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Info */}
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-text-main truncate">
                      {resume.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-1 text-sm text-text-sub">
                      <Clock className="w-3.5 h-3.5" />
                      {formatDate(resume.updatedAt || resume.createdAt || new Date())}
                    </div>
                  </div>
                  <Badge
                    variant={resume.isPublic ? "success" : "default"}
                    size="sm"
                  >
                    {resume.isPublic ? "Công khai" : "Riêng tư"}
                  </Badge>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <Card variant="default" padding="none">
          <div className="divide-y divide-border">
            {filteredResumes.map((resume) => (
              <div
                key={resume.id}
                className="flex items-center gap-4 p-4 hover:bg-section-bg/50 transition-colors"
              >
                <div className="w-16 h-20 bg-section-bg rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText className="w-8 h-8 text-border" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-text-main truncate">
                    {resume.title}
                  </h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-sm text-text-sub flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {formatDate(resume.updatedAt || resume.createdAt || new Date())}
                    </span>
                    <Badge
                      variant={resume.isPublic ? "success" : "default"}
                      size="sm"
                    >
                      {resume.isPublic ? "Công khai" : "Riêng tư"}
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button size="sm" variant="ghost" asChild>
                    <Link href={`/dashboard/resumes/${resume.id}`}>
                      <Edit3 className="w-4 h-4" />
                    </Link>
                  </Button>
                  {resume.isPublic && resume.slug && (
                    <Button size="sm" variant="ghost" asChild>
                      <Link href={`/cv/${resume.slug}`} target="_blank">
                        <Eye className="w-4 h-4" />
                      </Link>
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleExportPdf(resume.id, resume.title)}
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

