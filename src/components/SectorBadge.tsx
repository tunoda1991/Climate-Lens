import { cn } from "@/lib/utils";
import { SectorSlug } from "@/lib/types";

const sectorColorMap: Record<SectorSlug, string> = {
  energy: "bg-sector-energy/20 text-sector-energy",
  mobility: "bg-sector-mobility/20 text-sector-mobility",
  food: "bg-sector-food/20 text-sector-food",
  industry: "bg-sector-industry/20 text-sector-industry",
  technology: "bg-sector-technology/20 text-sector-technology",
  policy: "bg-sector-policy/20 text-sector-policy",
  nature: "bg-sector-nature/20 text-sector-nature",
};

interface SectorBadgeProps {
  sector: SectorSlug;
  className?: string;
}

const SectorBadge = ({ sector, className }: SectorBadgeProps) => {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize",
        sectorColorMap[sector],
        className
      )}
    >
      {sector}
    </span>
  );
};

export default SectorBadge;
