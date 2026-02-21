import { ExternalLink, Calendar, User } from "lucide-react";
import Image from "next/image";

// bring in concrete shape for articles so we avoid `any`
import type { Article } from "@/types/news";

export default function ArticleCard({ article }: { article: Article }) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <article className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden h-full flex flex-col group">
      {/* Image Container */}
      <div className="relative h-40 bg-slate-200 overflow-hidden">
        {article.image_url ? (
          <Image
            src={article.image_url}
            alt={article.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-slate-300 to-slate-400 flex items-center justify-center">
            <span className="text-slate-500 text-sm">No image available</span>
          </div>
        )}
      </div>

      {/* Content Container */}
      <div className="flex flex-col flex-1 p-4">
        {/* Source and Category */}
        <div className="flex items-center justify-between mb-3 gap-2">
          <div className="flex items-center gap-2">
            {article.source_icon && (
              <Image
                src={article.source_icon}
                alt={article.source_name ?? ""}
                width={20}
                height={20}
                className="rounded"
              />
            )}
            <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
              {article.source_name}
            </span>
          </div>
          {article.category && article.category[0] && (
            <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2 py-1 rounded">
              {article.category[0]}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2 leading-tight">{article.title}</h3>

        {/* Description */}
        {article.description && (
          <p className="text-sm text-slate-600 mb-4 line-clamp-2 flex-1">{article.description}</p>
        )}

        {/* Meta Information */}
        <div className="space-y-2 mb-4 text-xs text-slate-500">
          {article.creator && article.creator[0] && (
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span className="capitalize">{article.creator[0]}</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(article.pubDate)}</span>
          </div>
          {article.country && article.country[0] && (
            <div className="text-xs">
              <span className="text-slate-600 capitalize">{article.country[0]}</span>
              {article.language && <span className="text-slate-500 ml-2">• {article.language}</span>}
            </div>
          )}
        </div>

        {/* Read More Link */}
        <a
          href={article.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium text-sm group/link"
        >
          Read Full Article
          <ExternalLink className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
        </a>
      </div>
    </article>
  );
}
