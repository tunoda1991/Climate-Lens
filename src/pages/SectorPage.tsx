import { useParams, Link } from "react-router-dom";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Zap, Car, Leaf, Factory, Cpu, Scale, TreePine, ArrowLeft } from "lucide-react";
import { useArticles, useSectors } from "@/hooks/use-climate-data";
import ArticleCard from "@/components/ArticleCard";
import { SourceType, SectorSlug } from "@/lib/types";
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

const sourceFilters: { value: SourceType | "all"; label: string }[] = [
  { value: "all", label: "All Sources" },
  { value: "news", label: "News" },
  { value: "disclosure", label: "Disclosures" },
];

const SectorPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const [sourceFilter, setSourceFilter] = useState<SourceType | "all">("all");
  const [sortBy, setSortBy] = useState<"newest" | "oldest">("newest");

  const { data: dbSectors } = useSectors();
  const { data: dbArticles, isLoading } = useArticles(slug, sourceFilter !== "all" ? sourceFilter : undefined);

  const sector = dbSectors?.find((s) => s.slug === slug);
  const Icon = sector ? iconMap[sector.icon] || Leaf : Leaf;

  const sortedArticles = useMemo(() => {
    if (!dbArticles) return [];
    return [...dbArticles].sort((a, b) => {
      const da = new Date(a.published_at).getTime();
      const db = new Date(b.published_at).getTime();
      return sortBy === "newest" ? db - da : da - db;
    });
  }, [dbArticles, sortBy]);

  if (!sector && dbSectors) {
    return (
      <div className="min-h-screen pt-24 container mx-auto px-4 text-center">
        <h1 className="font-display text-3xl font-bold text-foreground mb-4">Sector Not Found</h1>
        <Link to="/" className="text-primary hover:underline">← Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          {sector && (
            <>
              <div className="flex items-center gap-4 mb-4">
                <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center", `bg-sector-${sector.slug}/10`)}>
                  <Icon className={cn("w-7 h-7", sectorTextColor[sector.slug as SectorSlug])} />
                </div>
                <div>
                  <h1 className="font-display text-3xl font-bold text-foreground">{sector.name}</h1>
                  <p className="text-muted-foreground">{sector.articleCount} articles curated</p>
                </div>
              </div>
              <p className="text-muted-foreground max-w-2xl">{sector.description}</p>
            </>
          )}
        </motion.div>

        <div className="glass rounded-xl p-4 mb-8 flex flex-wrap gap-3 items-center justify-between">
          <div className="flex gap-2 flex-wrap">
            {sourceFilters.map((f) => (
              <button
                key={f.value}
                onClick={() => setSourceFilter(f.value)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-sm font-medium transition-colors",
                  sourceFilter === f.value
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted/50 text-muted-foreground hover:text-foreground"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "newest" | "oldest")}
            className="px-3 py-1.5 rounded-lg text-sm bg-muted/50 text-foreground border-0 focus:ring-2 focus:ring-primary/30"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
            {[1, 2, 3].map((i) => (
              <div key={i} className="glass rounded-xl h-64 animate-pulse" />
            ))}
          </div>
        ) : sortedArticles.length === 0 ? (
          <div className="glass rounded-xl p-12 text-center mb-14">
            <p className="text-muted-foreground">No articles found with the selected filters.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
            {sortedArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SectorPage;
