import { Article } from "@/lib/types";
import SectorBadge from "./SectorBadge";
import { Link } from "react-router-dom";

interface TrendingTickerProps {
  articles: Article[];
}

const TrendingTicker = ({ articles }: TrendingTickerProps) => {
  const trendingArticles = articles.filter((a) => a.trending);
  if (trendingArticles.length === 0) return null;

  // Duplicate for seamless loop
  const doubled = [...trendingArticles, ...trendingArticles];

  return (
    <div className="glass-strong rounded-xl overflow-hidden">
      <div className="flex items-center">
        <div className="flex-shrink-0 px-4 py-3 bg-primary/10 border-r border-border">
          <span className="text-xs font-bold text-primary uppercase tracking-wider">🔥 Trending</span>
        </div>
        <div className="overflow-hidden flex-1">
          <div className="flex animate-ticker whitespace-nowrap">
            {doubled.map((article, i) => (
              <Link
                key={`${article.id}-${i}`}
                to={`/article/${article.id}`}
                className="inline-flex items-center gap-2 px-6 py-3 hover:bg-muted/30 transition-colors"
              >
                <SectorBadge sector={article.sector} />
                <span className="text-sm text-foreground font-medium">{article.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrendingTicker;
