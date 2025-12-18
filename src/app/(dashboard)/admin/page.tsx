"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth.store";
import { adminService } from "@/services/admin.service";
import { AdminStats } from "@/types";
import {
  Card,
  CardHeader,
  CardContent,
  Spinner,
} from "@/components/ui";
import {
  Users,
  FileText,
  LayoutTemplate,
  Flag,
  AlertTriangle,
  TrendingUp,
  Clock,
  CheckCircle,
} from "lucide-react";
import toast from "react-hot-toast";

export default function AdminDashboardPage() {
  const router = useRouter();
  const { user, isLoading: authLoading } = useAuthStore();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!authLoading) {
      if (user?.role !== "Admin") {
        toast.error("Bạn không có quyền truy cập trang này");
        router.push("/dashboard");
        return;
      }
      fetchStats();
    }
  }, [user, authLoading, router]);

  const fetchStats = async () => {
    try {
      const data = await adminService.getStats();
      setStats(data);
    } catch (error) {
      console.error("Failed to fetch stats:", error);
      toast.error("Không thể tải thống kê");
    } finally {
      setIsLoading(false);
    }
  };

  if (authLoading || isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  if (user?.role !== "Admin") {
    return null;
  }

  const statCards = [
    {
      label: "Tổng người dùng",
      value: stats?.totalUsers || 0,
      icon: Users,
      color: "bg-blue-500",
      href: "/admin/users",
    },
    {
      label: "Tổng CV",
      value: stats?.totalResumes || 0,
      icon: FileText,
      color: "bg-green-500",
      href: "/admin",
    },
    {
      label: "Tổng mẫu CV",
      value: stats?.totalTemplates || 0,
      icon: LayoutTemplate,
      color: "bg-purple-500",
      href: "/admin/templates",
    },
    {
      label: "Mẫu chờ duyệt",
      value: stats?.pendingTemplates || 0,
      icon: Clock,
      color: "bg-amber-500",
      href: "/admin/templates",
    },
    {
      label: "Báo cáo chờ xử lý",
      value: stats?.pendingReports || 0,
      icon: Flag,
      color: "bg-red-500",
      href: "/admin/reports",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text-main">
          Trang quản trị
        </h1>
        <p className="text-text-sub mt-1">
          Quản lý người dùng, mẫu CV và các báo cáo
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Link key={index} href={stat.href}>
              <Card
                variant="default"
                padding="md"
                hoverable
                className="h-full"
              >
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
            </Link>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card variant="default" padding="lg" hoverable>
          <Link href="/admin/users" className="block">
            <CardHeader
              title="Quản lý người dùng"
              description="Xem và quản lý tài khoản người dùng"
            />
            <div className="flex items-center gap-2 text-accent">
              <Users className="w-5 h-5" />
              <span className="text-sm font-medium">
                {stats?.totalUsers || 0} người dùng
              </span>
            </div>
          </Link>
        </Card>

        <Card variant="default" padding="lg" hoverable>
          <Link href="/admin/templates" className="block">
            <CardHeader
              title="Duyệt mẫu CV"
              description="Xem xét và phê duyệt các mẫu CV mới"
            />
            <div className="flex items-center gap-2 text-amber-500">
              <Clock className="w-5 h-5" />
              <span className="text-sm font-medium">
                {stats?.pendingTemplates || 0} đang chờ duyệt
              </span>
            </div>
          </Link>
        </Card>

        <Card variant="default" padding="lg" hoverable>
          <Link href="/admin/reports" className="block">
            <CardHeader
              title="Xử lý báo cáo"
              description="Xem và xử lý các báo cáo vi phạm"
            />
            <div className="flex items-center gap-2 text-red-500">
              <Flag className="w-5 h-5" />
              <span className="text-sm font-medium">
                {stats?.pendingReports || 0} báo cáo mới
              </span>
            </div>
          </Link>
        </Card>
      </div>
    </div>
  );
}

