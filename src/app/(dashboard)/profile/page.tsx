"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuthStore } from "@/store/auth.store";
import { profileService } from "@/services/profile.service";
import { ProfileSection, SectionType } from "@/types";
import {
  Button,
  Card,
  CardHeader,
  CardContent,
  Input,
  Textarea,
  Avatar,
  Badge,
  Spinner,
  Modal,
  ModalFooter,
} from "@/components/ui";
import {
  User,
  Mail,
  Phone,
  Globe,
  Github,
  Linkedin,
  Twitter,
  Plus,
  Edit3,
  Trash2,
  GraduationCap,
  Briefcase,
  Code,
  FolderOpen,
  Award,
  Languages,
  Heart,
  Trophy,
  Users,
  FileText,
  Save,
} from "lucide-react";
import toast from "react-hot-toast";

const profileSchema = z.object({
  fullName: z.string().min(1, "Họ tên là bắt buộc"),
  phone: z.string().optional(),
  avatarUrl: z.string().url("URL không hợp lệ").optional().or(z.literal("")),
  bio: z.string().optional(),
  website: z.string().url("URL không hợp lệ").optional().or(z.literal("")),
  github: z.string().optional(),
  linkedin: z.string().optional(),
  twitter: z.string().optional(),
});

type ProfileFormData = z.infer<typeof profileSchema>;

const sectionTypeIcons: Record<SectionType, typeof GraduationCap> = {
  [SectionType.Education]: GraduationCap,
  [SectionType.Experience]: Briefcase,
  [SectionType.Skills]: Code,
  [SectionType.Projects]: FolderOpen,
  [SectionType.Certifications]: Award,
  [SectionType.Languages]: Languages,
  [SectionType.Interests]: Heart,
  [SectionType.Awards]: Trophy,
  [SectionType.References]: Users,
  [SectionType.Custom]: FileText,
};

const sectionTypeNames: Record<SectionType, string> = {
  [SectionType.Education]: "Học vấn",
  [SectionType.Experience]: "Kinh nghiệm làm việc",
  [SectionType.Skills]: "Kỹ năng",
  [SectionType.Projects]: "Dự án",
  [SectionType.Certifications]: "Chứng chỉ",
  [SectionType.Languages]: "Ngôn ngữ",
  [SectionType.Interests]: "Sở thích",
  [SectionType.Awards]: "Giải thưởng",
  [SectionType.References]: "Người tham chiếu",
  [SectionType.Custom]: "Tùy chỉnh",
};

export default function ProfilePage() {
  const { user, fetchUser } = useAuthStore();
  const [sections, setSections] = useState<ProfileSection[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [showAddSection, setShowAddSection] = useState(false);
  const [editingSection, setEditingSection] = useState<ProfileSection | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      avatarUrl: "",
      bio: "",
      website: "",
      github: "",
      linkedin: "",
      twitter: "",
    },
  });

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (user) {
      reset({
        fullName: user.fullName || "",
        phone: user.phone || "",
        avatarUrl: user.avatarUrl || "",
        bio: user.bio || "",
        website: user.socialLinks?.website || "",
        github: user.socialLinks?.github || "",
        linkedin: user.socialLinks?.linkedin || "",
        twitter: user.socialLinks?.twitter || "",
      });
    }
  }, [user, reset]);

  const fetchData = async () => {
    try {
      const sectionsData = await profileService.getSections();
      setSections(sectionsData || []);
      
    } catch (error) {
      console.error("Failed to fetch sections:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = async (data: ProfileFormData) => {
    setIsSaving(true);
    try {
      await profileService.updateProfile({
        fullName: data.fullName,
        phone: data.phone,
        avatarUrl: data.avatarUrl,
        bio: data.bio,
        socialLinks: {
          website: data.website || "",
          github: data.github || "",
          linkedin: data.linkedin || "",
          twitter: data.twitter || "",
        },
      });
      await fetchUser();
      toast.success("Cập nhật hồ sơ thành công!");
    } catch (error) {
      console.error("Failed to update profile:", error);
      toast.error("Không thể cập nhật hồ sơ");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteSection = async (id: string) => {
    if (!confirm("Bạn có chắc muốn xóa phần này?")) return;

    try {
      await profileService.deleteSection(id);
      setSections((prev) => prev.filter((s) => s.id !== id));
      toast.success("Đã xóa thành công!");
    } catch (error) {
      console.error("Failed to delete section:", error);
      toast.error("Không thể xóa");
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text-main">Hồ sơ của tôi</h1>
        <p className="text-text-sub mt-1">
          Quản lý thông tin cá nhân và các phần nội dung CV
        </p>
      </div>

      {/* Profile Info */}
      <Card variant="default" padding="lg">
        <CardHeader title="Thông tin cá nhân" />
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Avatar */}
            <div className="flex items-center gap-6">
              <Avatar
                src={user?.avatarUrl}
                fallback={user?.fullName}
                size="xl"
              />
              <div>
                <p className="font-medium text-text-main">{user?.fullName}</p>
                <p className="text-sm text-text-sub">{user?.email}</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                label="Họ và tên"
                leftIcon={<User className="w-4 h-4" />}
                error={errors.fullName?.message}
                {...register("fullName")}
              />
              <Input
                label="Số điện thoại"
                leftIcon={<Phone className="w-4 h-4" />}
                error={errors.phone?.message}
                {...register("phone")}
              />
            </div>

            <Input
              label="URL ảnh đại diện"
              placeholder="https://example.com/avatar.jpg"
              leftIcon={<Globe className="w-4 h-4" />}
              error={errors.avatarUrl?.message}
              {...register("avatarUrl")}
            />

            <Textarea
              label="Giới thiệu bản thân"
              placeholder="Viết một vài dòng về bản thân..."
              error={errors.bio?.message}
              {...register("bio")}
            />

            <div className="border-t border-border pt-6">
              <h3 className="font-medium text-text-main mb-4">Liên kết xã hội</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <Input
                  label="Website"
                  placeholder="https://yourwebsite.com"
                  leftIcon={<Globe className="w-4 h-4" />}
                  error={errors.website?.message}
                  {...register("website")}
                />
                <Input
                  label="GitHub"
                  placeholder="username"
                  leftIcon={<Github className="w-4 h-4" />}
                  error={errors.github?.message}
                  {...register("github")}
                />
                <Input
                  label="LinkedIn"
                  placeholder="username"
                  leftIcon={<Linkedin className="w-4 h-4" />}
                  error={errors.linkedin?.message}
                  {...register("linkedin")}
                />
                <Input
                  label="Twitter"
                  placeholder="username"
                  leftIcon={<Twitter className="w-4 h-4" />}
                  error={errors.twitter?.message}
                  {...register("twitter")}
                />
              </div>
            </div>

            <div className="flex justify-end">
              <Button
                type="submit"
                isLoading={isSaving}
                disabled={!isDirty}
                leftIcon={<Save className="w-4 h-4" />}
              >
                Lưu thay đổi
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Profile Sections */}
      <Card variant="default" padding="lg">
        <CardHeader
          title="Nội dung hồ sơ"
          description="Thêm các phần thông tin để đưa vào CV"
          action={
            <Button
              size="sm"
              leftIcon={<Plus className="w-4 h-4" />}
              onClick={() => setShowAddSection(true)}
            >
              Thêm phần
            </Button>
          }
        />
        <CardContent>
          {sections.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-text-sub mb-4">Chưa có nội dung nào</p>
              <Button
                variant="outline"
                leftIcon={<Plus className="w-4 h-4" />}
                onClick={() => setShowAddSection(true)}
              >
                Thêm phần mới
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {sections.map((section) => {
                const Icon = sectionTypeIcons[section.type] || FileText;
                return (
                  <div
                    key={section.id}
                    className="flex items-start gap-4 p-4 rounded-lg border border-border hover:border-accent/50 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-accent" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-text-main">
                        {sectionTypeNames[section.type]}
                      </h3>
                      <p className="text-sm text-text-sub mt-1 line-clamp-2">
                        {JSON.stringify(section.content).slice(0, 100)}...
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setEditingSection(section)}
                      >
                        <Edit3 className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDeleteSection(section.id)}
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add Section Modal */}
      <AddSectionModal
        isOpen={showAddSection}
        onClose={() => setShowAddSection(false)}
        onSuccess={(section) => {
          setSections((prev) => [...prev, section]);
          setShowAddSection(false);
        }}
        existingSectionsCount={sections.length}
      />
    </div>
  );
}

interface AddSectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (section: ProfileSection) => void;
  existingSectionsCount: number;
}

function AddSectionModal({
  isOpen,
  onClose,
  onSuccess,
  existingSectionsCount,
}: AddSectionModalProps) {
  const [selectedType, setSelectedType] = useState<SectionType | null>(null);
  const [content, setContent] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  const handleCreate = async () => {
    if (selectedType === null || !content) return;

    setIsCreating(true);
    try {
      const section = await profileService.createSection({
        type: selectedType,
        content: JSON.parse(content),
        orderIndex: existingSectionsCount,
      });
      onSuccess(section);
      setSelectedType(null);
      setContent("");
      toast.success("Thêm phần mới thành công!");
    } catch (error) {
      console.error("Failed to create section:", error);
      toast.error("Không thể tạo phần mới");
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Thêm phần mới"
      size="lg"
    >
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-text-main mb-3">
            Loại nội dung
          </label>
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(sectionTypeNames).map(([type, name]) => {
              const Icon = sectionTypeIcons[Number(type) as SectionType];
              return (
                <button
                  key={type}
                  onClick={() => setSelectedType(Number(type) as SectionType)}
                  className={`flex items-center gap-3 p-3 rounded-lg border text-left transition-all ${
                    selectedType === Number(type)
                      ? "border-accent bg-accent/5"
                      : "border-border hover:border-accent/50"
                  }`}
                >
                  <Icon className="w-5 h-5 text-accent" />
                  <span className="text-sm font-medium">{name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <Textarea
          label="Nội dung (JSON)"
          placeholder='{"title": "...", "description": "..."}'
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="font-mono text-sm"
        />
      </div>

      <ModalFooter>
        <Button variant="outline" onClick={onClose}>
          Hủy
        </Button>
        <Button
          onClick={handleCreate}
          isLoading={isCreating}
          disabled={selectedType === null || !content}
        >
          Tạo mới
        </Button>
      </ModalFooter>
    </Modal>
  );
}

