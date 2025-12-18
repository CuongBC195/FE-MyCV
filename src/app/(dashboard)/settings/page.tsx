"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuthStore } from "@/store/auth.store";
import {
  Button,
  Card,
  CardHeader,
  CardContent,
  Input,
} from "@/components/ui";
import {
  Lock,
  Bell,
  Eye,
  EyeOff,
  Shield,
  Trash2,
} from "lucide-react";
import toast from "react-hot-toast";

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, "Mật khẩu hiện tại là bắt buộc"),
    newPassword: z
      .string()
      .min(6, "Mật khẩu mới phải có ít nhất 6 ký tự")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        "Mật khẩu phải chứa chữ hoa, chữ thường và số"
      ),
    confirmPassword: z.string().min(1, "Xác nhận mật khẩu là bắt buộc"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Mật khẩu xác nhận không khớp",
    path: ["confirmPassword"],
  });

type PasswordFormData = z.infer<typeof passwordSchema>;

export default function SettingsPage() {
  const { user } = useAuthStore();
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PasswordFormData>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onPasswordSubmit = async (data: PasswordFormData) => {
    setIsSaving(true);
    try {
      // API call would go here
      toast.success("Đổi mật khẩu thành công!");
      reset();
    } catch (error) {
      console.error("Failed to change password:", error);
      toast.error("Không thể đổi mật khẩu");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text-main">Cài đặt</h1>
        <p className="text-text-sub mt-1">
          Quản lý cài đặt tài khoản và bảo mật
        </p>
      </div>

      {/* Change Password */}
      <Card variant="default" padding="lg">
        <CardHeader
          title="Đổi mật khẩu"
          description="Cập nhật mật khẩu để bảo vệ tài khoản"
        />
        <CardContent>
          <form
            onSubmit={handleSubmit(onPasswordSubmit)}
            className="space-y-4"
          >
            <Input
              label="Mật khẩu hiện tại"
              type={showCurrentPassword ? "text" : "password"}
              leftIcon={<Lock className="w-4 h-4" />}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                  className="hover:text-text-main transition-colors"
                >
                  {showCurrentPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              }
              error={errors.currentPassword?.message}
              {...register("currentPassword")}
            />

            <Input
              label="Mật khẩu mới"
              type={showNewPassword ? "text" : "password"}
              leftIcon={<Lock className="w-4 h-4" />}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="hover:text-text-main transition-colors"
                >
                  {showNewPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              }
              hint="Ít nhất 6 ký tự, gồm chữ hoa, chữ thường và số"
              error={errors.newPassword?.message}
              {...register("newPassword")}
            />

            <Input
              label="Xác nhận mật khẩu mới"
              type={showConfirmPassword ? "text" : "password"}
              leftIcon={<Lock className="w-4 h-4" />}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="hover:text-text-main transition-colors"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              }
              error={errors.confirmPassword?.message}
              {...register("confirmPassword")}
            />

            <div className="flex justify-end pt-4">
              <Button type="submit" isLoading={isSaving}>
                Đổi mật khẩu
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card variant="default" padding="lg">
        <CardHeader
          title="Thông báo"
          description="Quản lý cài đặt thông báo"
        />
        <CardContent>
          <div className="space-y-4">
            {[
              {
                title: "Thông báo email",
                description: "Nhận email khi có cập nhật quan trọng",
              },
              {
                title: "Thông báo CV",
                description: "Nhận thông báo khi CV của bạn được xem",
              },
              {
                title: "Tin tức và khuyến mãi",
                description: "Nhận tin tức và ưu đãi từ MyCV",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 rounded-lg bg-section-bg"
              >
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-text-sub" />
                  <div>
                    <p className="font-medium text-text-main">{item.title}</p>
                    <p className="text-sm text-text-sub">{item.description}</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-accent/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
                </label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Privacy */}
      <Card variant="default" padding="lg">
        <CardHeader
          title="Quyền riêng tư"
          description="Quản lý cài đặt quyền riêng tư"
        />
        <CardContent>
          <div className="space-y-4">
            {[
              {
                title: "Hiển thị hồ sơ công khai",
                description: "Cho phép người khác tìm thấy hồ sơ của bạn",
              },
              {
                title: "Hiển thị trạng thái online",
                description: "Cho người khác biết khi bạn đang trực tuyến",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 rounded-lg bg-section-bg"
              >
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-text-sub" />
                  <div>
                    <p className="font-medium text-text-main">{item.title}</p>
                    <p className="text-sm text-text-sub">{item.description}</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-accent/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
                </label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card variant="default" padding="lg" className="border-red-200">
        <CardHeader
          title="Vùng nguy hiểm"
          description="Các hành động không thể hoàn tác"
        />
        <CardContent>
          <div className="flex items-center justify-between p-4 rounded-lg bg-red-50 border border-red-200">
            <div className="flex items-center gap-3">
              <Trash2 className="w-5 h-5 text-red-500" />
              <div>
                <p className="font-medium text-text-main">Xóa tài khoản</p>
                <p className="text-sm text-text-sub">
                  Xóa vĩnh viễn tài khoản và tất cả dữ liệu
                </p>
              </div>
            </div>
            <Button variant="danger" size="sm">
              Xóa tài khoản
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

