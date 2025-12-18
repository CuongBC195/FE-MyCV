"use client";

import { useState } from "react";
import { Plus, Trash2, GripVertical, ChevronUp, ChevronDown } from "lucide-react";

interface EditableListProps<T> {
  items: T[];
  onAdd: () => void;
  onRemove: (index: number) => void;
  onReorder: (fromIndex: number, toIndex: number) => void;
  renderItem: (item: T, index: number) => React.ReactNode;
  addLabel?: string;
  emptyMessage?: string;
  className?: string;
}

export function EditableList<T>({
  items,
  onAdd,
  onRemove,
  onReorder,
  renderItem,
  addLabel = "Thêm mới",
  emptyMessage = "Chưa có mục nào",
  className = "",
}: EditableListProps<T>) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex !== null && draggedIndex !== index) {
      onReorder(draggedIndex, index);
      setDraggedIndex(index);
    }
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  const moveUp = (index: number) => {
    if (index > 0) {
      onReorder(index, index - 1);
    }
  };

  const moveDown = (index: number) => {
    if (index < items.length - 1) {
      onReorder(index, index + 1);
    }
  };

  return (
    <div className={`editable-list ${className}`}>
      {items.length === 0 ? (
        <div className="text-center py-8 text-gray-400 italic border-2 border-dashed border-gray-200 rounded-lg">
          {emptyMessage}
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item, index) => (
            <div
              key={index}
              className={`
                relative group
                ${draggedIndex === index ? "opacity-50" : ""}
              `}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              draggable
              onDragStart={() => handleDragStart(index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDragEnd={handleDragEnd}
            >
              {/* Drag handle & actions */}
              <div
                className={`
                  absolute -left-10 top-0 bottom-0 flex flex-col items-center justify-center gap-1
                  transition-opacity duration-200
                  ${hoveredIndex === index ? "opacity-100" : "opacity-0"}
                `}
              >
                <button
                  onClick={() => moveUp(index)}
                  disabled={index === 0}
                  className="p-1 hover:bg-gray-100 rounded disabled:opacity-30"
                  title="Di chuyển lên"
                >
                  <ChevronUp className="w-4 h-4 text-gray-500" />
                </button>
                <div className="cursor-grab active:cursor-grabbing p-1 hover:bg-gray-100 rounded">
                  <GripVertical className="w-4 h-4 text-gray-400" />
                </div>
                <button
                  onClick={() => moveDown(index)}
                  disabled={index === items.length - 1}
                  className="p-1 hover:bg-gray-100 rounded disabled:opacity-30"
                  title="Di chuyển xuống"
                >
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                </button>
              </div>

              {/* Delete button */}
              <button
                onClick={() => onRemove(index)}
                className={`
                  absolute -right-8 top-2 p-1.5 
                  bg-red-50 hover:bg-red-100 rounded-full
                  transition-opacity duration-200
                  ${hoveredIndex === index ? "opacity-100" : "opacity-0"}
                `}
                title="Xóa"
              >
                <Trash2 className="w-4 h-4 text-red-500" />
              </button>

              {/* Item content */}
              <div className="transition-all hover:bg-blue-50/30 rounded-lg">
                {renderItem(item, index)}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add button */}
      <button
        onClick={onAdd}
        className="
          mt-4 w-full py-3 
          border-2 border-dashed border-gray-300 hover:border-blue-400
          text-gray-500 hover:text-blue-500
          rounded-lg flex items-center justify-center gap-2
          transition-colors
        "
      >
        <Plus className="w-5 h-5" />
        {addLabel}
      </button>
    </div>
  );
}

