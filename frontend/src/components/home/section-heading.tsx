import React from "react";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  icon: LucideIcon;
  badge: string;
  title: React.ReactNode;
  description?: string;
  align?: "center" | "left";
  className?: string;
}

// Badge pill + title + description, matching the header style used by the
// Career Guide and Resume Analyzer sections.
const SectionHeading = ({
  icon: Icon,
  badge,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) => {
  return (
    <div
      className={cn(
        align === "center" ? "text-center" : "text-left",
        className
      )}
    >
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border bg-blue-50 dark:bg-blue-950 mb-4">
        <Icon size={16} className="text-blue-600" />
        <span className="text-sm font-medium">{badge}</span>
      </div>
      <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
      {description && (
        <p
          className={cn(
            "text-lg opacity-70 max-w-2xl",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
