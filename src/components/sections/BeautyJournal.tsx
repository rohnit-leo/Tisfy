import React from "react";
import { BookOpen, ArrowRight, Clock, User } from "lucide-react";
import { JOURNAL_ARTICLES } from "../../data/articles";
import { ConcernArticle, PageView } from "../../types";

interface BeautyJournalProps {
  setActiveView: (view: PageView) => void;
  onSelectArticle: (article: ConcernArticle) => void;
}

export const BeautyJournal: React.FC<BeautyJournalProps> = ({
  setActiveView,
  onSelectArticle,
}) => {
  return (
    <section className="py-16 bg-stone-50 border-y border-stone-200/80 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-amber-800 flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" /> TISFY Editorial Press
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-stone-900 mt-1">
              The Beauty Journal & Trend Reports
            </h2>
          </div>
          <button
            onClick={() => {
              setActiveView("journal");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="text-xs font-bold text-amber-900 hover:underline flex items-center gap-1 mt-2 md:mt-0"
          >
            <span>View All Articles</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {JOURNAL_ARTICLES.map((article) => (
            <div
              key={article.id}
              onClick={() => {
                onSelectArticle(article);
                setActiveView("journal");
              }}
              className="group cursor-pointer bg-white rounded-3xl overflow-hidden border border-stone-200/90 hover:border-amber-400 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative aspect-16/10 overflow-hidden bg-stone-100">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <span className="absolute top-3 left-3 bg-stone-900/90 text-amber-300 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                  {article.category}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-[11px] text-stone-400">
                    <span className="flex items-center gap-1">
                      <User className="w-3 h-3" /> {article.author}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {article.readTime}
                    </span>
                  </div>

                  <h3 className="font-serif font-bold text-stone-900 text-base leading-snug group-hover:text-amber-900 transition-colors line-clamp-2">
                    {article.title}
                  </h3>

                  <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-bold text-amber-900 group-hover:translate-x-1 transition-transform">
                  <span>Read Full Guide</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
