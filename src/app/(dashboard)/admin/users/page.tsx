"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth.store";
import { adminService } from "@/services/admin.service";
import { User } from "@/types";
import {
  Button,
  Card,
  Input,
  Badge,
  Avatar,
  Spinner,
  EmptyState,
} from "@/components/ui";
import { formatDate } from "@/lib/utils";
import {
  Search,
  Users,
  Shield,
  Ban,
  CheckCircle,
  MoreHorizontal,
} from "lucide-react";
import toast from "react-hot-toast";

export default function AdminUsersPage() {
  const router = useRouter();
  const { user: currentUser, isLoading: authLoading } = useAuthStore();
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    if (!authLoading) {
      if (currentUser?.role !== "Admin") {
        toast.error("Bạn không có quyền truy cập trang này");
        router.push("/dashboard");
        return;
      }
      fetchUsers();
    }
  }, [currentUser, authLoading, router, page, searchTerm]);

  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      const response = await adminService.getUsers({
        page,
        pageSize: 20,
        search: searchTerm || undefined,
      });
      setUsers(response.items || []);
      setTotalPages(response.totalPages || 1);
    } catch (error) {
      console.error("Failed to fetch users:", error);
      toast.error("Không thể tải danh sách người dùng");
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleBan = async (userId: string, currentStatus: boolean) => {
    try {
      await adminService.updateUserStatus(userId, !currentStatus);
      setUsers((prev) =>
        prev.map((u) =>
          u.id === userId ? { ...u, isBanned: !currentStatus } : u
        )
      );
      toast.success(
        !currentStatus
          ? "Đã khóa tài khoản người dùng"
          : "Đã mở khóa tài khoản người dùng"
      );
    } catch (error) {
      console.error("Failed to update user status:", error);
      toast.error("Không thể cập nhật trạng thái");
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
          Quản lý người dùng
        </h1>
        <p className="text-text-sub mt-1">
          Xem và quản lý tài khoản người dùng
        </p>
      </div>

      {/* Filters */}
      <Card variant="default" padding="md">
        <div className="flex gap-4">
          <div className="flex-1">
            <Input
              placeholder="Tìm kiếm theo email hoặc tên..."
              leftIcon={<Search className="w-4 h-4" />}
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setPage(1);
              }}
            />
          </div>
        </div>
      </Card>

      {/* Users List */}
      {isLoading ? (
        <div className="flex justify-center py-20">
          <Spinner size="lg" />
        </div>
      ) : users.length === 0 ? (
        <Card variant="default" padding="lg">
          <EmptyState
            icon={<Users className="w-8 h-8 text-text-sub" />}
            title="Không tìm thấy người dùng"
            description="Thử thay đổi từ khóa tìm kiếm"
          />
        </Card>
      ) : (
        <Card variant="default" padding="none">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-section-bg">
                <tr>
                  <th className="text-left px-6 py-3 text-sm font-medium text-text-sub">
                    Người dùng
                  </th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-text-sub">
                    Email
                  </th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-text-sub">
                    Vai trò
                  </th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-text-sub">
                    Trạng thái
                  </th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-text-sub">
                    Ngày tạo
                  </th>
                  <th className="text-right px-6 py-3 text-sm font-medium text-text-sub">
                    Hành động
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-section-bg/50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar
                          src={user.avatarUrl}
                          fallback={user.fullName}
                          size="sm"
                        />
                        <span className="font-medium text-text-main">
                          {user.fullName}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-text-sub">
                      {user.email}
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        variant={user.role === "Admin" ? "primary" : "default"}
                        size="sm"
                      >
                        {user.role === "Admin" ? (
                          <span className="flex items-center gap-1">
                            <Shield className="w-3 h-3" />
                            Admin
                          </span>
                        ) : (
                          "User"
                        )}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        variant={user.isBanned ? "danger" : "success"}
                        size="sm"
                      >
                        {user.isBanned ? (
                          <span className="flex items-center gap-1">
                            <Ban className="w-3 h-3" />
                            Bị khóa
                          </span>
                        ) : (
                          <span className="flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" />
                            Hoạt động
                          </span>
                        )}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-sm text-text-sub">
                      {user.createdAt ? formatDate(user.createdAt) : "N/A"}
                    </td>
                    <td className="px-6 py-4 text-right">
                      {user.role !== "Admin" && (
                        <Button
                          size="sm"
                          variant={user.isBanned ? "outline" : "danger"}
                          onClick={() =>
                            handleToggleBan(user.id, user.isBanned || false)
                          }
                        >
                          {user.isBanned ? "Mở khóa" : "Khóa"}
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

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2">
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
  );
}

