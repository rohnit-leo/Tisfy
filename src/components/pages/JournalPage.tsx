import React, { useState } from "react";
import { BookOpen, User, Clock, ArrowRight, X } from "lucide-react";
import { JOURNAL_ARTICLES } from "../../data/articles";
import { ConcernArticle } from "../../types";

export const JournalPage: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<ConcernArticle | null>(null);

  return (
    <div className="py-12 bg-white font-sans min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs uppercase font-bold tracking-widest text-amber-800 flex items-center justify-center gap-1">
            <BookOpen className="w-4 h-4 text-amber-700" /> Editorial Press
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-stone-900">
            The TISFY Beauty Journal
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 leading-relaxed">
            In-depth formulation science, salon protocols, and trend reports authored by senior hair artists and dermatologists.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {JOURNAL_ARTICLES.map((article) => (
            <div
              key={article.id}
              onClick={() => setSelectedArticle(article)}
              className="group cursor-pointer bg-stone-50 rounded-3xl overflow-hidden border border-stone-200 hover:border-amber-400 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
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

                  <h3 className="font-serif font-bold text-stone-900 text-lg leading-snug group-hover:text-amber-900 transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-xs text-stone-500 line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-200 flex items-center justify-between text-xs font-bold text-amber-900">
                  <span>Read Article</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Full Article Reader Modal */}
        {selectedArticle && (
          <div className="fixed inset-0 z-50 bg-stone-900/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-stone-200 relative p-6 sm:p-10 space-y-6">
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 p-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-3">
                <span className="bg-amber-100 text-amber-950 font-bold text-xs px-3 py-1 rounded-full uppercase tracking-wider">
                  {selectedArticle.category}
                </span>
                <h2 className="font-serif text-2xl sm:text-4xl font-bold text-stone-900 leading-snug">
                  {selectedArticle.title}
                </h2>
                <div className="flex items-center gap-4 text-xs text-stone-400 border-y border-stone-100 py-3">
                  <span>By {selectedArticle.author}</span>
                  <span>•</span>
                  <span>Published {selectedArticle.date}</span>
                  <span>•</span>
                  <span>{selectedArticle.readTime}</span>
                </div>
              </div>

              <div className="aspect-16/9 rounded-2xl overflow-hidden bg-stone-100">
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="text-stone-700 text-sm leading-relaxed whitespace-pre-line font-sans space-y-4">
                {selectedArticle.content}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
