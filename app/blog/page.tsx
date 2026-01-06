import { BLOG_POSTS } from "@/lib/data/blog";
import BlogGrid from "@/components/blog/BlogGrid";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { motion } from "framer-motion";
import { BookOpen, Lightbulb } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shopping-Tipps & Guides | DealsHub Blog",
  description:
    "Lerne von Experten, wie du beim Online-Shopping noch mehr sparst. Tipps zu Black Friday, Cashback-Apps, Preisvergleich und mehr.",
  keywords: [
    "Shopping Tipps",
    "Geld sparen",
    "Black Friday",
    "Cashback",
    "Preisvergleich",
  ],
};

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950">
      <div className="relative bg-gradient-to-b from-purple-950 to-neutral-950 py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <BackgroundBeams className="z-0" />

        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 bg-purple-500/20 border border-purple-500/30 rounded-full px-4 py-2 mb-6">
            <Lightbulb className="h-4 w-4 text-yellow-400" />
            <span className="text-sm font-medium text-purple-200">
              Insider-Wissen für clevere Shopper
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Shopping-Tipps & Guides
          </h1>

          <p className="text-xl md:text-2xl text-neutral-300 max-w-3xl mx-auto leading-relaxed">
            Entdecke bewährte Strategien, Tools und Tricks, mit denen du bei
            jedem Einkauf Geld sparst. Von Preisvergleich bis Black Friday.
          </p>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6">
              <div className="text-3xl mb-2">📚</div>
              <div className="text-2xl font-bold text-white mb-1">
                {BLOG_POSTS.length}
              </div>
              <div className="text-sm text-neutral-300">Artikel</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6">
              <div className="text-3xl mb-2">💡</div>
              <div className="text-2xl font-bold text-white mb-1">50+</div>
              <div className="text-sm text-neutral-300">Spar-Tipps</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6">
              <div className="text-3xl mb-2">⏱️</div>
              <div className="text-2xl font-bold text-white mb-1">
                {Math.round(
                  BLOG_POSTS.reduce((acc, post) => acc + post.readTime, 0) / 60
                )}
                h
              </div>
              <div className="text-sm text-neutral-300">Lesematerial</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="mb-12">
          <div className="flex items-center space-x-2 mb-4">
            <BookOpen className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            <h2 className="text-3xl font-bold text-neutral-900 dark:text-white">
              Alle Artikel
            </h2>
          </div>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            {BLOG_POSTS.length} Artikel voller praktischer Tipps und Tricks
          </p>
        </div>

        <BlogGrid posts={BLOG_POSTS} />
      </div>

      <div className="bg-gradient-to-b from-purple-50 to-white dark:from-purple-950/20 dark:to-neutral-950 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white mb-6">
            Beliebte Themen
          </h2>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {Array.from(
              new Set(BLOG_POSTS.flatMap((post) => post.tags))
            ).map((tag) => (
              <span
                key={tag}
                className="px-6 py-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-full text-neutral-700 dark:text-neutral-300 hover:border-purple-500 dark:hover:border-purple-500 transition-colors cursor-pointer"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
