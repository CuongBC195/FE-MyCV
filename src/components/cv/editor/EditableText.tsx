"use client";

import { useState, useRef, useEffect, KeyboardEvent } from "react";
import { Pencil } from "lucide-react";

interface EditableTextProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  multiline?: boolean;
  style?: React.CSSProperties;
}

export function EditableText({
  value,
  onChange,
  placeholder = "Click để nhập...",
  className = "",
  as: Component = "span",
  multiline = false,
  style,
}: EditableTextProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(value);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

  useEffect(() => {
    setEditValue(value);
  }, [value]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleClick = () => {
    setIsEditing(true);
  };

  const handleBlur = () => {
    setIsEditing(false);
    if (editValue !== value) {
      onChange(editValue);
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Enter" && !multiline) {
      e.preventDefault();
      handleBlur();
    }
    if (e.key === "Escape") {
      setEditValue(value);
      setIsEditing(false);
    }
  };

  if (isEditing) {
    const inputClassName = `
      w-full bg-transparent border-none outline-none focus:ring-2 focus:ring-blue-500 
      rounded px-1 -mx-1 ${className}
    `;

    if (multiline) {
      return (
        <textarea
          ref={inputRef as React.RefObject<HTMLTextAreaElement>}
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          className={`${inputClassName} resize-none min-h-[60px]`}
          style={style}
          rows={3}
        />
      );
    }

    return (
      <input
        ref={inputRef as React.RefObject<HTMLInputElement>}
        type="text"
        value={editValue}
        onChange={(e) => setEditValue(e.target.value)}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        className={inputClassName}
        style={style}
      />
    );
  }

  const isEmpty = !value || value.trim() === "";

  return (
    <Component
      onClick={handleClick}
      className={`
        group cursor-text relative inline-block
        hover:bg-blue-50 hover:outline hover:outline-2 hover:outline-blue-300 
        hover:outline-dashed rounded transition-all
        ${isEmpty ? "text-gray-400 italic" : ""} 
        ${className}
      `}
      style={style}
      title="Click để chỉnh sửa"
    >
      {isEmpty ? placeholder : value}
      <Pencil className="w-3 h-3 absolute -right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-50 text-blue-500" />
    </Component>
  );
}

