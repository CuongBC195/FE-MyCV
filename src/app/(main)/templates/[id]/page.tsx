"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { templateService } from "@/services/template.service";
import { Template } from "@/types";
import {
  Button,
  Card,
  Badge,
  Spinner,
} from "@/components/ui";
import {
  ArrowLeft,
  FileText,
  Eye,
  Copy,
  Download,
  Share2,
  Star,
} from "lucide-react";
import { useAuthStore } from "@/store/auth.store";
import toast from "react-hot-toast";

export default function TemplateDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const [template, setTemplate] = useState<Template | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const templateId = params.id as string;

  useEffect(() => {
    if (templateId) {
      fetchTemplate();
    }
  }, [templateId]);

  const fetchTemplate = async () => {
    try {
      const data = await templateService.getTemplate(templateId);
      setTemplate(data);
    } catch (error) {
      console.error("Failed to fetch template:", error);
      toast.error("Không thể tải thông tin mẫu CV");
    } finally {
      setIsLoading(false);
    }
  };

  const handleFork = async () => {
    if (!isAuthenticated) {
      toast.error("Vui lòng đăng nhập để sử dụng tính năng này");
      router.push("/login");
      return;
    }

    try {
      const forkedTemplate = await templateService.forkTemplate(templateId);
      toast.success("Đã sao chép mẫu CV thành công!");
      router.push("/dashboard/resumes/new");
    } catch (error) {
      console.error("Failed to fork template:", error);
      toast.error("Không thể sao chép mẫu CV");
    }
  };

  const handleShare = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Đã sao chép link!");
    } catch (error) {
      toast.error("Không thể sao chép link");
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!template) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Card variant="default" padding="lg" className="text-center">
          <h2 className="text-xl font-semibold text-text-main mb-2">
            Không tìm thấy mẫu CV
          </h2>
          <p className="text-text-sub mb-4">
            Mẫu CV này không tồn tại hoặc đã bị xóa.
          </p>
          <Button asChild>
            <Link href="/templates">Quay lại danh sách</Link>
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Button variant="ghost" size="sm" className="mb-6" asChild>
          <Link href="/templates">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Quay lại
          </Link>
        </Button>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Preview */}
          <div className="relative">
            <div className="sticky top-24">
              <div className="aspect-[3/4] bg-section-bg rounded-2xl overflow-hidden shadow-xl">
                {template.thumbnailUrl ? (
                  <img
                    src={template.thumbnailUrl}
                    alt={template.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <FileText className="w-24 h-24 text-border" />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                {template.category && (
                  <Badge variant="secondary">{template.category}</Badge>
                )}
                {template.price === 0 ? (
                  <Badge variant="success">Miễn phí</Badge>
                ) : (
                  <Badge variant="warning">
                    {template.price.toLocaleString()}đ
                  </Badge>
                )}
              </div>
              <h1 className="text-3xl font-bold text-text-main mb-4">
                {template.name}
              </h1>
              <div className="flex items-center gap-4 text-text-sub">
                <span className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  {template.viewCount || 0} lượt xem
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3">
              <Button
                size="lg"
                leftIcon={<Copy className="w-4 h-4" />}
                onClick={handleFork}
              >
                Sử dụng mẫu này
              </Button>
              <Button
                size="lg"
                variant="outline"
                leftIcon={<Share2 className="w-4 h-4" />}
                onClick={handleShare}
              >
                Chia sẻ
              </Button>
            </div>

            {/* Features */}
            <Card variant="ghost" padding="lg" className="border border-border">
              <h3 className="font-semibold text-text-main mb-4">
                Tính năng nổi bật
              </h3>
              <ul className="space-y-3">
                {[
                  "Thiết kế chuyên nghiệp, phù hợp mọi ngành nghề",
                  "Dễ dàng tùy chỉnh màu sắc và font chữ",
                  "Tối ưu cho ATS (Hệ thống theo dõi ứng viên)",
                  "Xuất PDF chất lượng cao",
                  "Hỗ trợ tiếng Việt đầy đủ",
                ].map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-3 h-3 text-accent"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <span className="text-text-sub">{feature}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* How to use */}
            <Card variant="ghost" padding="lg" className="border border-border">
              <h3 className="font-semibold text-text-main mb-4">
                Cách sử dụng
              </h3>
              <ol className="space-y-3">
                {[
                  'Nhấn "Sử dụng mẫu này" để bắt đầu',
                  "Điền thông tin cá nhân của bạn",
                  "Tùy chỉnh nội dung và màu sắc",
                  "Xem trước và xuất PDF khi hoàn tất",
                ].map((step, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary text-white text-sm flex items-center justify-center flex-shrink-0">
                      {index + 1}
                    </span>
                    <span className="text-text-sub pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

