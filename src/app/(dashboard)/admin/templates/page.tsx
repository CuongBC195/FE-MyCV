"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth.store";
import { adminService } from "@/services/admin.service";
import { Template } from "@/types";
import {
  Button,
  Card,
  Badge,
  Spinner,
  EmptyState,
} from "@/components/ui";
import { formatDate } from "@/lib/utils";
import {
  FileText,
  Check,
  X,
  Trash2,
  Eye,
  Clock,
} from "lucide-react";
import toast from "react-hot-toast";

export default function AdminTemplatesPage() {
  const router = useRouter();
  const { user: currentUser, isLoading: authLoading } = useAuthStore();
  const [templates, setTemplates] = useState<Template[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!authLoading) {
      if (currentUser?.role !== "Admin") {
        toast.error("Bạn không có quyền truy cập trang này");
        router.push("/dashboard");
        return;
      }
      fetchTemplates();
    }
  }, [currentUser, authLoading, router]);

  const fetchTemplates = async () => {
    try {
      const data = await adminService.getPendingTemplates();
      setTemplates(data || []);
    } catch (error) {
      console.error("Failed to fetch templates:", error);
      toast.error("Không thể tải danh sách mẫu CV");
    } finally {
      setIsLoading(false);
    }
  };

  const handleApprove = async (id: string, approve: boolean) => {
    try {
      await adminService.approveTemplate(id, approve);
      setTemplates((prev) => prev.filter((t) => t.id !== id));
      toast.success(
        approve ? "Đã phê duyệt mẫu CV" : "Đã từ chối mẫu CV"
      );
    } catch (error) {
      console.error("Failed to approve template:", error);
      toast.error("Không thể xử lý mẫu CV");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Bạn có chắc muốn xóa mẫu CV này?")) return;

    try {
      await adminService.deleteTemplate(id);
      setTemplates((prev) => prev.filter((t) => t.id !== id));
      toast.success("Đã xóa mẫu CV");
    } catch (error) {
      console.error("Failed to delete template:", error);
      toast.error("Không thể xóa mẫu CV");
    }
  };

  if (authLoading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  if (currentUser?.role !== "Admin") {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text-main">
          Duyệt mẫu CV
        </h1>
        <p className="text-text-sub mt-1">
          Xem xét và phê duyệt các mẫu CV được gửi lên
        </p>
      </div>

      {/* Templates List */}
      {isLoading ? (
        <div className="flex justify-center py-20">
          <Spinner size="lg" />
        </div>
      ) : templates.length === 0 ? (
        <Card variant="default" padding="lg">
          <EmptyState
            icon={<Clock className="w-8 h-8 text-text-sub" />}
            title="Không có mẫu CV chờ duyệt"
            description="Tất cả mẫu CV đã được xử lý"
          />
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template) => (
            <Card key={template.id} variant="default" padding="none">
              {/* Preview */}
              <div className="aspect-[3/4] bg-section-bg relative">
                {template.thumbnailUrl ? (
                  <img
                    src={template.thumbnailUrl}
                    alt={template.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <FileText className="w-16 h-16 text-border" />
                  </div>
                )}
                <Badge
                  variant="warning"
                  className="absolute top-3 left-3"
                >
                  <Clock className="w-3 h-3 mr-1" />
                  Chờ duyệt
                </Badge>
              </div>

              {/* Info */}
              <div className="p-4">
                <h3 className="font-semibold text-text-main mb-1">
                  {template.name}
                </h3>
                <div className="flex items-center gap-2 text-sm text-text-sub mb-4">
                  {template.category && (
                    <Badge variant="outline" size="sm">
                      {template.category}
                    </Badge>
                  )}
                  <span>
                    {template.price === 0
                      ? "Miễn phí"
                      : `${template.price.toLocaleString()}đ`}
                  </span>
                </div>
                <p className="text-xs text-text-sub mb-4">
                  Gửi lên:{" "}
                  {template.createdAt
                    ? formatDate(template.createdAt)
                    : "N/A"}
                </p>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="primary"
                    className="flex-1"
                    leftIcon={<Check className="w-4 h-4" />}
                    onClick={() => handleApprove(template.id, true)}
                  >
                    Duyệt
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1"
                    leftIcon={<X className="w-4 h-4" />}
                    onClick={() => handleApprove(template.id, false)}
                  >
                    Từ chối
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDelete(template.id)}
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

