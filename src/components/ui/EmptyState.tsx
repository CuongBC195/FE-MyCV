"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { FileX } from "lucide-react";

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-12 px-4 text-center",
        className
      )}
    >
      <div className="w-16 h-16 rounded-full bg-section-bg flex items-center justify-center mb-4">
        {icon || <FileX className="w-8 h-8 text-text-sub" />}
      </div>
      <h3 className="text-lg font-semibold text-text-main mb-2">{title}</h3>
      {description && (
        <p className="text-sm text-text-sub max-w-sm mb-6">{description}</p>
      )}
      {action}
    </div>
  );
}

