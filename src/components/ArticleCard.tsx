import { Link } from "react-router-dom";
import { format } from "date-fns";
import GlassCard from "./GlassCard";
import SectorBadge from "./SectorBadge";
import SourceBadge from "./SourceBadge";
import { Article } from "@/lib/types";

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
}

const ArticleCard = ({ article, featured = false }: ArticleCardProps) => {
  return (
    <Link to={`/article/${article.id}`}>
      <GlassCard className={featured ? "md:col-span-2" : ""}>
        <div className={featured ? "md:flex" : ""}>
          <div
            className={`overflow-hidden rounded-t-xl ${featured ? "md:rounded-l-xl md:rounded-tr-none md:w-1/2" : ""}`}
          >
            <img
              src={article.image_url}
              alt={article.title}
              className={`w-full object-cover transition-transform duration-500 hover:scale-105 ${
                featured ? "h-48 md:h-full" : "h-44"
              }`}
              loading="lazy"
            />
          </div>
          <div className={`p-5 ${featured ? "md:w-1/2 md:flex md:flex-col md:justify-center" : ""}`}>
            <div className="flex items-center gap-2 mb-2">
              <SectorBadge sector={article.sector} />
              <SourceBadge type={article.source_type} />
              {article.trending && (
                <span className="text-xs font-bold text-primary animate-pulse">🔥 Trending</span>
              )}
            </div>
            <h3 className={`font-display font-bold text-foreground leading-tight mb-2 ${featured ? "text-xl" : "text-base"}`}>
              {article.title}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
              {article.summary}
            </p>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{article.source_name}</span>
              <time>{format(new Date(article.published_at), "MMM d, yyyy")}</time>
            </div>
          </div>
        </div>
      </GlassCard>
    </Link>
  );
};

export default ArticleCard;
