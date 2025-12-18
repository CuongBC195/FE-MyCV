export { ModernTwoColumn } from "./ModernTwoColumn";
export { ClassicProfessional } from "./ClassicProfessional";
export { MinimalClean } from "./MinimalClean";

export type TemplateType = "modern-two-column" | "classic-professional" | "minimal-clean" | "one-column";

export const templateList = [
  {
    id: "modern-two-column",
    name: "Modern Two Column",
    nameVi: "Hai cột hiện đại",
    description: "Layout 2 cột với sidebar, phù hợp cho nhiều ngành nghề",
    thumbnail: "/templates/modern-two-column.png",
  },
  {
    id: "classic-professional",
    name: "Classic Professional",
    nameVi: "Chuyên nghiệp cổ điển",
    description: "Thiết kế truyền thống, phù hợp cho doanh nghiệp và tài chính",
    thumbnail: "/templates/classic-professional.png",
  },
  {
    id: "minimal-clean",
    name: "Minimal Clean",
    nameVi: "Tối giản",
    description: "Đơn giản, sạch sẽ, phù hợp cho tech và startup",
    thumbnail: "/templates/minimal-clean.png",
  },
  {
    id: "one-column",
    name: "One Column",
    nameVi: "Một cột",
    description: "Layout một cột truyền thống",
    thumbnail: "/templates/one-column.png",
  },
];

