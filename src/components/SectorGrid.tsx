import { Link } from "react-router-dom";
import { Zap, Car, Leaf, Factory, Cpu, Scale, TreePine } from "lucide-react";
import { motion } from "framer-motion";
import GlassCard from "./GlassCard";
import { Sector, SectorSlug } from "@/lib/types";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ElementType> = {
  Zap, Car, Leaf, Factory, Cpu, Scale, TreePine,
};

const sectorTextColor: Record<SectorSlug, string> = {
  energy: "text-sector-energy",
  mobility: "text-sector-mobility",
  food: "text-sector-food",
  industry: "text-sector-industry",
  technology: "text-sector-technology",
  policy: "text-sector-policy",
  nature: "text-sector-nature",
};

const sectorBgColor: Record<SectorSlug, string> = {
  energy: "bg-sector-energy/10",
  mobility: "bg-sector-mobility/10",
  food: "bg-sector-food/10",
  industry: "bg-sector-industry/10",
  technology: "bg-sector-technology/10",
  policy: "bg-sector-policy/10",
  nature: "bg-sector-nature/10",
};

interface SectorGridProps {
  sectors: Sector[];
}

const SectorGrid = ({ sectors }: SectorGridProps) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
      {sectors.map((sector, i) => {
        const Icon = iconMap[sector.icon] || Leaf;
        return (
          <motion.div
            key={sector.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
          >
            <Link to={`/sector/${sector.slug}`}>
              <GlassCard className="p-5 text-center group">
                <div
                  className={cn(
                    "w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center transition-transform group-hover:scale-110",
                    sectorBgColor[sector.slug]
                  )}
                >
                  <Icon className={cn("w-6 h-6", sectorTextColor[sector.slug])} />
                </div>
                <h3 className="font-display font-semibold text-foreground text-sm mb-1">
                  {sector.name}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {sector.articleCount} articles
                </p>
              </GlassCard>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
};

export default SectorGrid;
