import type { ReactNode } from "react";

// Keep original translations in project data, but render only English.
export default function Lang({
  en,
  as: Tag = "span",
  className,
}: {
  en: ReactNode;
  ko?: ReactNode;
  as?: "span" | "div" | "p" | "h1" | "h2" | "h3";
  className?: string;
}) {
  return <Tag className={className}>{en}</Tag>;
}
