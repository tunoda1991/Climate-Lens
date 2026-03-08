import { motion } from "framer-motion";
import { useSearchParams } from "react-router-dom";
import { useMemo } from "react";
import { useArticles, useSectors, useCurateNews } from "@/hooks/use-climate-data";
import { articles as mockArticles, sectors as mockSectors } from "@/lib/mock-data";
import SectorGrid from "@/components/SectorGrid";
import ArticleCard from "@/components/ArticleCard";
import TrendingTicker from "@/components/TrendingTicker";

import { RefreshCw } from "lucide-react";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

const Index = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";
  const [curating, setCurating] = useState(false);
  const queryClient = useQueryClient();
  const curateNews = useCurateNews();

  const { data: dbArticles, isLoading: articlesLoading } = useArticles();
  const { data: dbSectors, isLoading: sectorsLoading } = useSectors();

  // Use DB data only (no mock fallback)
  const allArticles = dbArticles || [];
  const allSectors = dbSectors || [];

  const filteredArticles = useMemo(() => {
    if (!searchQuery) return allArticles;
    const q = searchQuery.toLowerCase();
    return allArticles.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.sector.includes(q)
    );
  }, [searchQuery, allArticles]);

  const handleCurate = async () => {
    setCurating(true);
    try {
      const result = await curateNews();
      toast.success(`Curated ${result.inserted} new articles!`);
      queryClient.invalidateQueries({ queryKey: ["articles"] });
      queryClient.invalidateQueries({ queryKey: ["sectors"] });
    } catch (e: any) {
      toast.error(e.message || "Failed to curate news");
    } finally {
      setCurating(false);
    }
  };



  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 gradient-bg dark:gradient-bg gradient-bg-light opacity-40 dark:opacity-100" />
        <div className="absolute inset-0">
          <div className="absolute top-20 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-sector-nature/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "3s" }} />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-10"
          >
            <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-4">
              AI-Curated{" "}
              <span className="text-primary">Climate</span> News
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Real-time intelligence across energy, mobility, food, industry, technology, policy, and nature — powered by AI.
            </p>
            <button
              onClick={handleCurate}
              disabled={curating}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass text-sm font-medium text-foreground hover:bg-primary/10 transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${curating ? "animate-spin" : ""}`} />
              {curating ? "Curating..." : "Curate News with AI"}
            </button>
          </motion.div>
        </div>
      </section>

      {/* Trending Ticker */}
      <section className="container mx-auto px-4 -mt-4 mb-10 relative z-10">
        <TrendingTicker articles={allArticles} />
      </section>

      {/* Sectors */}
      <section className="container mx-auto px-4 mb-14">
        <h2 className="font-display text-2xl font-bold text-foreground mb-6">
          Explore by Sector
        </h2>
        <SectorGrid sectors={allSectors} />
      </section>

      {/* Latest Stories */}
      <section className="container mx-auto px-4 mb-14">
        <h2 className="font-display text-2xl font-bold text-foreground mb-6">
          {searchQuery ? `Results for "${searchQuery}"` : "Latest Stories"}
        </h2>
        {articlesLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="glass rounded-xl h-64 animate-pulse" />
            ))}
          </div>
        ) : filteredArticles.length === 0 ? (
          <div className="glass rounded-xl p-12 text-center">
            <p className="text-muted-foreground">No articles found. Click "Curate New Articles" to get started!</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article, i) => (
              <ArticleCard
                key={article.id}
                article={article}
                featured={i === 0 && !searchQuery}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Index;
