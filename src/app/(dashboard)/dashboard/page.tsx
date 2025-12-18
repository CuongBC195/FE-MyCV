"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuthStore } from "@/store/auth.store";
import { resumeService } from "@/services/resume.service";
import { Resume } from "@/types";
import { Button, Card, CardHeader, CardContent, Badge, EmptyState, Spinner } from "@/components/ui";
import { formatDate } from "@/lib/utils";
import {
  Plus,
  FileText,
  Eye,
  Download,
  Edit3,
  MoreHorizontal,
  TrendingUp,
  Clock,
  Globe,
  Lock,
} from "lucide-react";

export default function DashboardPage() {
  const { user } = useAuthStore();
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const response = await resumeService.getResumes(1, 6);
      setResumes(response.items || []);
    } catch (error) {
      console.error("Failed to fetch resumes:", error);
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
    } catch (error) {
      console.error("Failed to export PDF:", error);
    }
  };

  const stats = [
    {
      label: "Tổng số CV",
      value: resumes.length,
      icon: FileText,
      color: "bg-blue-500",
    },
    {
      label: "CV công khai",
      value: resumes.filter((r) => r.isPublic).length,
      icon: Globe,
      color: "bg-green-500",
    },
    {
      label: "CV riêng tư",
      value: resumes.filter((r) => !r.isPublic).length,
      icon: Lock,
      color: "bg-amber-500",
    },
    {
      label: "Đang hoạt động",
      value: resumes.length,
      icon: TrendingUp,
      color: "bg-purple-500",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-main">
            Xin chào, {user?.fullName}!
          </h1>
          <p className="text-text-sub mt-1">
            Quản lý CV và hồ sơ của bạn tại đây
          </p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />} asChild>
          <Link href="/dashboard/resumes/new">Tạo CV mới</Link>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} variant="default" padding="md">
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-text-main">
                    {stat.value}
                  </p>
                  <p className="text-sm text-text-sub">{stat.label}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Recent Resumes */}
      <Card variant="default" padding="lg">
        <CardHeader
          title="CV gần đây"
          description="Các CV bạn đã tạo gần đây"
          action={
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard/resumes">Xem tất cả</Link>
            </Button>
          }
        />
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center py-12">
              <Spinner size="lg" />
            </div>
          ) : resumes.length === 0 ? (
            <EmptyState
              icon={<FileText className="w-8 h-8 text-text-sub" />}
              title="Chưa có CV nào"
              description="Bắt đầu tạo CV đầu tiên của bạn để gây ấn tượng với nhà tuyển dụng."
              action={
                <Button leftIcon={<Plus className="w-4 h-4" />} asChild>
                  <Link href="/dashboard/resumes/new">Tạo CV mới</Link>
                </Button>
              }
            />
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {resumes.map((resume) => (
                <div
                  key={resume.id}
                  className="group border border-border rounded-xl overflow-hidden hover:border-accent transition-colors"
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
                          <Link
                            href={`/cv/${resume.slug}`}
                            target="_blank"
                          >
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
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card variant="ghost" padding="md" hoverable className="border border-border">
          <Link href="/templates" className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
              <FileText className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h3 className="font-medium text-text-main">Duyệt mẫu CV</h3>
              <p className="text-sm text-text-sub">Khám phá các mẫu CV đẹp</p>
            </div>
          </Link>
        </Card>

        <Card variant="ghost" padding="md" hoverable className="border border-border">
          <Link href="/profile" className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
              <Edit3 className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-medium text-text-main">Cập nhật hồ sơ</h3>
              <p className="text-sm text-text-sub">Thêm thông tin của bạn</p>
            </div>
          </Link>
        </Card>

        <Card variant="ghost" padding="md" hoverable className="border border-border">
          <Link href="/settings" className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
              <MoreHorizontal className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-medium text-text-main">Cài đặt tài khoản</h3>
              <p className="text-sm text-text-sub">Quản lý tài khoản</p>
            </div>
          </Link>
        </Card>
      </div>
    </div>
  );
}

