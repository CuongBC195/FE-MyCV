"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth.store";
import { adminService } from "@/services/admin.service";
import { Report, ReportTargetType } from "@/types";
import {
  Button,
  Card,
  Badge,
  Spinner,
  EmptyState,
  Modal,
  ModalFooter,
  Textarea,
} from "@/components/ui";
import { formatDate } from "@/lib/utils";
import {
  Flag,
  FileText,
  LayoutTemplate,
  CheckCircle,
  Clock,
} from "lucide-react";
import toast from "react-hot-toast";

export default function AdminReportsPage() {
  const router = useRouter();
  const { user: currentUser, isLoading: authLoading } = useAuthStore();
  const [reports, setReports] = useState<Report[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [resolveNote, setResolveNote] = useState("");
  const [isResolving, setIsResolving] = useState(false);

  useEffect(() => {
    if (!authLoading) {
      if (currentUser?.role !== "Admin") {
        toast.error("Bạn không có quyền truy cập trang này");
        router.push("/dashboard");
        return;
      }
      fetchReports();
    }
  }, [currentUser, authLoading, router]);

  const fetchReports = async () => {
    try {
      const data = await adminService.getReports();
      setReports(data || []);
    } catch (error) {
      console.error("Failed to fetch reports:", error);
      toast.error("Không thể tải danh sách báo cáo");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResolve = async () => {
    if (!selectedReport || !resolveNote) return;

    setIsResolving(true);
    try {
      await adminService.resolveReport(selectedReport.id, resolveNote);
      setReports((prev) =>
        prev.map((r) =>
          r.id === selectedReport.id
            ? { ...r, status: "Resolved" as const, resolverNote: resolveNote }
            : r
        )
      );
      toast.success("Đã xử lý báo cáo");
      setSelectedReport(null);
      setResolveNote("");
    } catch (error) {
      console.error("Failed to resolve report:", error);
      toast.error("Không thể xử lý báo cáo");
    } finally {
      setIsResolving(false);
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

  const pendingReports = reports.filter((r) => r.status === "Pending");
  const resolvedReports = reports.filter((r) => r.status === "Resolved");

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text-main">
          Xử lý báo cáo
        </h1>
        <p className="text-text-sub mt-1">
          Xem và xử lý các báo cáo vi phạm
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <Card variant="default" padding="md">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-text-main">
                {pendingReports.length}
              </p>
              <p className="text-sm text-text-sub">Chờ xử lý</p>
            </div>
          </div>
        </Card>
        <Card variant="default" padding="md">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-text-main">
                {resolvedReports.length}
              </p>
              <p className="text-sm text-text-sub">Đã xử lý</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Reports List */}
      {isLoading ? (
        <div className="flex justify-center py-20">
          <Spinner size="lg" />
        </div>
      ) : reports.length === 0 ? (
        <Card variant="default" padding="lg">
          <EmptyState
            icon={<Flag className="w-8 h-8 text-text-sub" />}
            title="Không có báo cáo"
            description="Chưa có báo cáo vi phạm nào"
          />
        </Card>
      ) : (
        <Card variant="default" padding="none">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-section-bg">
                <tr>
                  <th className="text-left px-6 py-3 text-sm font-medium text-text-sub">
                    Loại
                  </th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-text-sub">
                    Lý do
                  </th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-text-sub">
                    Ghi chú
                  </th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-text-sub">
                    Trạng thái
                  </th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-text-sub">
                    Ngày báo cáo
                  </th>
                  <th className="text-right px-6 py-3 text-sm font-medium text-text-sub">
                    Hành động
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {reports.map((report) => (
                  <tr key={report.id} className="hover:bg-section-bg/50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {report.targetType === ReportTargetType.Resume ? (
                          <FileText className="w-4 h-4 text-blue-500" />
                        ) : (
                          <LayoutTemplate className="w-4 h-4 text-purple-500" />
                        )}
                        <span className="text-sm text-text-main">
                          {report.targetType === ReportTargetType.Resume
                            ? "CV"
                            : "Mẫu CV"}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-text-main">
                        {report.reason}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-text-sub line-clamp-2">
                        {report.note || "-"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        variant={
                          report.status === "Pending" ? "warning" : "success"
                        }
                        size="sm"
                      >
                        {report.status === "Pending" ? (
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            Chờ xử lý
                          </span>
                        ) : (
                          <span className="flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" />
                            Đã xử lý
                          </span>
                        )}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-sm text-text-sub">
                      {report.createdAt
                        ? formatDate(report.createdAt)
                        : "N/A"}
                    </td>
                    <td className="px-6 py-4 text-right">
                      {report.status === "Pending" && (
                        <Button
                          size="sm"
                          variant="primary"
                          onClick={() => setSelectedReport(report)}
                        >
                          Xử lý
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Resolve Modal */}
      <Modal
        isOpen={!!selectedReport}
        onClose={() => {
          setSelectedReport(null);
          setResolveNote("");
        }}
        title="Xử lý báo cáo"
        size="md"
      >
        <div className="space-y-4">
          <div>
            <p className="text-sm text-text-sub mb-1">Lý do báo cáo:</p>
            <p className="font-medium text-text-main">
              {selectedReport?.reason}
            </p>
          </div>
          {selectedReport?.note && (
            <div>
              <p className="text-sm text-text-sub mb-1">Ghi chú:</p>
              <p className="text-text-main">{selectedReport.note}</p>
            </div>
          )}
          <Textarea
            label="Ghi chú xử lý"
            placeholder="Nhập ghi chú về cách xử lý báo cáo này..."
            value={resolveNote}
            onChange={(e) => setResolveNote(e.target.value)}
          />
        </div>

        <ModalFooter>
          <Button
            variant="outline"
            onClick={() => {
              setSelectedReport(null);
              setResolveNote("");
            }}
          >
            Hủy
          </Button>
          <Button
            onClick={handleResolve}
            isLoading={isResolving}
            disabled={!resolveNote}
          >
            Xác nhận xử lý
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}

