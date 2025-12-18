"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";
import { resumeService } from "@/services/resume.service";
import { Resume } from "@/types";
import { CVData, CVTemplateConfig, defaultCVData } from "@/types/cv";
import { CVRenderer } from "@/components/cv";
import { Button, Spinner } from "@/components/ui";
import {
  Share2,
  FileText,
  Download,
  Printer,
} from "lucide-react";
import toast from "react-hot-toast";

export default function PublicResumePage() {
  const params = useParams();
  const [resume, setResume] = useState<Resume | null>(null);
  const [cvData, setCvData] = useState<CVData>(defaultCVData);
  const [templateConfig, setTemplateConfig] = useState<CVTemplateConfig>({
    layout: "one-column",
    primaryColor: "#1e293b",
    accentColor: "#3b82f6",
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const slug = params.slug as string;

  const fetchResume = useCallback(async () => {
    try {
      const data = await resumeService.getPublicResume(slug);
      setResume(data);

      // Parse CV data
      if (data.dataSnapshot) {
        if ((data.dataSnapshot as CVData).personalInfo) {
          setCvData(data.dataSnapshot as CVData);
        } else {
          // Convert old format to new format
          const oldData = data.dataSnapshot as Record<string, unknown>;
          setCvData({
            ...defaultCVData,
            personalInfo: {
              fullName: (oldData.fullName as string) || "",
              title: (oldData.title as string) || "",
              summary: (oldData.summary as string) || "",
              contact: {
                email: (oldData.email as string) || "",
                phone: (oldData.phone as string) || "",
                location: (oldData.location as string) || "",
                website: (oldData.website as string) || "",
              },
            },
          });
        }
      }

      // Parse template config
      if (data.template?.structureConfig) {
        setTemplateConfig((prev) => ({
          ...prev,
          ...(data.template?.structureConfig as CVTemplateConfig),
        }));
      }
    } catch (err: unknown) {
      console.error("Failed to fetch resume:", err);
      const error = err as { response?: { status?: number } };
      if (error.response?.status === 404) {
        setError("Không tìm thấy CV này");
      } else {
        setError("Không thể tải CV");
      }
    } finally {
      setIsLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    if (slug) {
      fetchResume();
    }
  }, [slug, fetchResume]);

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({
          title: resume?.title || "CV",
          url: url,
        });
      } else {
        await navigator.clipboard.writeText(url);
        toast.success("Đã sao chép link!");
      }
    } catch {
      toast.error("Không thể chia sẻ");
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error || !resume) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center p-8">
          <FileText className="w-20 h-20 text-gray-300 mx-auto mb-6" />
          <h1 className="text-2xl font-bold text-gray-900 mb-3">
            {error || "CV không tồn tại"}
          </h1>
          <p className="text-gray-500 max-w-md">
            CV này không tồn tại hoặc đã bị ẩn bởi chủ sở hữu.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Bar - Hidden when printing */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 print:hidden">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="font-semibold text-gray-900 truncate">
            {resume.title}
          </h1>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handlePrint}
              leftIcon={<Printer className="w-4 h-4" />}
            >
              In
            </Button>
            <Button
              variant="outline"
              size="sm"
              leftIcon={<Share2 className="w-4 h-4" />}
              onClick={handleShare}
            >
              Chia sẻ
            </Button>
          </div>
        </div>
      </div>

      {/* CV Content */}
      <div className="max-w-4xl mx-auto py-8 px-4 print:p-0 print:max-w-none">
        <div className="bg-white shadow-xl rounded-lg overflow-hidden print:shadow-none print:rounded-none">
          <CVRenderer data={cvData} config={templateConfig} />
        </div>
      </div>

      {/* Footer - Hidden when printing */}
      <div className="text-center py-8 text-sm text-gray-500 print:hidden">
        Được tạo bằng{" "}
        <a href="/" className="text-blue-500 hover:underline font-medium">
          MyCV
        </a>
      </div>

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          body {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .cv-renderer {
            box-shadow: none !important;
          }
        }
      `}</style>
    </div>
  );
}
