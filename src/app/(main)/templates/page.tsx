"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { templateService } from "@/services/template.service";
import { Template } from "@/types";
import {
  Button,
  Card,
  Input,
  Badge,
  Spinner,
  EmptyState,
  Select,
} from "@/components/ui";
import {
  Search,
  FileText,
  Eye,
  Copy,
  SlidersHorizontal,
  LayoutGrid,
  List,
  Star,
} from "lucide-react";
import { useAuthStore } from "@/store/auth.store";
import toast from "react-hot-toast";

const categories = [
  { value: "", label: "Tất cả danh mục" },
  { value: "professional", label: "Chuyên nghiệp" },
  { value: "creative", label: "Sáng tạo" },
  { value: "minimal", label: "Tối giản" },
  { value: "modern", label: "Hiện đại" },
  { value: "classic", label: "Cổ điển" },
];

const sortOptions = [
  { value: "latest", label: "Mới nhất" },
  { value: "views", label: "Phổ biến nhất" },
];

export default function TemplatesPage() {
  const { isAuthenticated } = useAuthStore();
  const [templates, setTemplates] = useState<Template[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState<"latest" | "views">("latest");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchTemplates();
  }, [category, sort, page]);

  const fetchTemplates = async () => {
    setIsLoading(true);
    try {
      const response = await templateService.getTemplates({
        page,
        pageSize: 12,
        category: category || undefined,
        sort,
      });
      setTemplates(response.items || []);
      setTotalPages(response.totalPages || 1);
    } catch (error) {
      console.error("Failed to fetch templates:", error);
      toast.error("Không thể tải danh sách mẫu CV");
    } finally {
      setIsLoading(false);
    }
  };

  const handleFork = async (id: string) => {
    if (!isAuthenticated) {
      toast.error("Vui lòng đăng nhập để sử dụng tính năng này");
      return;
    }

    try {
      await templateService.forkTemplate(id);
      toast.success("Đã sao chép mẫu CV thành công!");
    } catch (error) {
      console.error("Failed to fork template:", error);
      toast.error("Không thể sao chép mẫu CV");
    }
  };

  const filteredTemplates = templates.filter((t) =>
    t.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-text-main mb-4">
            Mẫu CV chuyên nghiệp
          </h1>
          <p className="text-lg text-text-sub max-w-2xl mx-auto">
            Khám phá hàng trăm mẫu CV được thiết kế chuyên nghiệp, phù hợp với
            mọi ngành nghề và phong cách.
          </p>
        </div>

        {/* Filters */}
        <Card variant="default" padding="md" className="mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Tìm kiếm mẫu CV..."
                leftIcon={<Search className="w-4 h-4" />}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap gap-4 items-center">
              <Select
                options={categories}
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-40"
              />
              <Select
                options={sortOptions}
                value={sort}
                onChange={(e) => setSort(e.target.value as "latest" | "views")}
                className="w-36"
              />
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
        ) : filteredTemplates.length === 0 ? (
          <Card variant="default" padding="lg">
            <EmptyState
              icon={<FileText className="w-8 h-8 text-text-sub" />}
              title="Không tìm thấy mẫu CV"
              description="Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm"
            />
          </Card>
        ) : viewMode === "grid" ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredTemplates.map((template) => (
              <div
                key={template.id}
                className="group bg-white rounded-xl overflow-hidden border border-border hover:border-accent hover:shadow-xl transition-all"
              >
                {/* Preview */}
                <div className="aspect-[3/4] bg-section-bg relative overflow-hidden">
                  {template.thumbnailUrl ? (
                    <img
                      src={template.thumbnailUrl}
                      alt={template.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <FileText className="w-16 h-16 text-border" />
                    </div>
                  )}

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-primary/70 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center gap-3">
                    <Button size="sm" variant="secondary" asChild>
                      <Link href={`/templates/${template.id}`}>
                        <Eye className="w-4 h-4 mr-1" />
                        Xem
                      </Link>
                    </Button>
                    {isAuthenticated && (
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => handleFork(template.id)}
                      >
                        <Copy className="w-4 h-4 mr-1" />
                        Dùng
                      </Button>
                    )}
                  </div>

                  {/* Category Badge */}
                  {template.category && (
                    <Badge
                      variant="secondary"
                      className="absolute top-3 left-3"
                    >
                      {template.category}
                    </Badge>
                  )}
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="font-medium text-text-main truncate">
                    {template.name}
                  </h3>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-1 text-sm text-text-sub">
                      <Eye className="w-3.5 h-3.5" />
                      {template.viewCount || 0}
                    </div>
                    {template.price === 0 ? (
                      <Badge variant="success" size="sm">
                        Miễn phí
                      </Badge>
                    ) : (
                      <Badge variant="warning" size="sm">
                        {template.price.toLocaleString()}đ
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <Card variant="default" padding="none">
            <div className="divide-y divide-border">
              {filteredTemplates.map((template) => (
                <div
                  key={template.id}
                  className="flex items-center gap-4 p-4 hover:bg-section-bg/50 transition-colors"
                >
                  <div className="w-20 h-28 bg-section-bg rounded-lg overflow-hidden flex-shrink-0">
                    {template.thumbnailUrl ? (
                      <img
                        src={template.thumbnailUrl}
                        alt={template.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <FileText className="w-8 h-8 text-border" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-text-main truncate">
                      {template.name}
                    </h3>
                    <div className="flex items-center gap-4 mt-2">
                      {template.category && (
                        <Badge variant="outline" size="sm">
                          {template.category}
                        </Badge>
                      )}
                      <span className="text-sm text-text-sub flex items-center gap-1">
                        <Eye className="w-3.5 h-3.5" />
                        {template.viewCount || 0} lượt xem
                      </span>
                      {template.price === 0 ? (
                        <Badge variant="success" size="sm">
                          Miễn phí
                        </Badge>
                      ) : (
                        <Badge variant="warning" size="sm">
                          {template.price.toLocaleString()}đ
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="outline" asChild>
                      <Link href={`/templates/${template.id}`}>
                        <Eye className="w-4 h-4" />
                      </Link>
                    </Button>
                    {isAuthenticated && (
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => handleFork(template.id)}
                      >
                        <Copy className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-8">
            <Button
              variant="outline"
              size="sm"
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Trước
            </Button>
            <span className="flex items-center px-4 text-sm text-text-sub">
              Trang {page} / {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              disabled={page === totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Sau
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

