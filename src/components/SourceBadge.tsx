import { Newspaper, MessageCircle, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { SourceType } from "@/lib/types";

const sourceConfig: Record<SourceType, { icon: React.ElementType; label: string }> = {
  news: { icon: Newspaper, label: "News" },
  social: { icon: MessageCircle, label: "Social" },
  disclosure: { icon: FileText, label: "Disclosure" },
};

interface SourceBadgeProps {
  type: SourceType;
  className?: string;
}

const SourceBadge = ({ type, className }: SourceBadgeProps) => {
  const { icon: Icon, label } = sourceConfig[type];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium bg-muted text-muted-foreground",
        className
      )}
    >
      <Icon className="w-3 h-3" />
      {label}
    </span>
  );
};

export default SourceBadge;
