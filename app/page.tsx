import DealHero from "@/components/deals/DealHero";
import DealGrid from "@/components/deals/DealGrid";
import { getFeaturedDeals } from "@/lib/data/deals";
import { BLOG_POSTS } from "@/lib/data/blog";
import BlogCard from "@/components/blog/BlogCard";
import Link from "next/link";
import { ArrowRight, TrendingUp, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/moving-border";

export default function Home() {
  const featuredDeals = getFeaturedDeals();
  const latestPosts = BLOG_POSTS.slice(0, 3);

  return (
    <div className="min-h-screen">
      <DealHero />

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-neutral-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-purple-100 dark:bg-purple-900/30 border border-purple-500/20 rounded-full px-4 py-2 mb-4">
              <TrendingUp className="h-4 w-4 text-purple-600 dark:text-purple-400" />
              <span className="text-sm font-medium text-purple-700 dark:text-purple-300">
                Heute im Trend
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-white mb-4">
              Featured Deals
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              Unsere handverlesenen Top-Angebote mit den höchsten Rabatten und
              besten Bewertungen
            </p>
          </div>

          <DealGrid deals={featuredDeals} />

          <div className="text-center mt-12">
            <Link href="/deals">
              <Button
                borderRadius="1rem"
                className="px-8 py-4 text-base font-semibold"
              >
                <span className="flex items-center space-x-2">
                  <span>Alle {featuredDeals.length + 6}+ Deals ansehen</span>
                  <ArrowRight className="h-5 w-5" />
                </span>
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-neutral-50 to-white dark:from-neutral-900 dark:to-neutral-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-pink-100 dark:bg-pink-900/30 border border-pink-500/20 rounded-full px-4 py-2 mb-4">
              <Sparkles className="h-4 w-4 text-pink-600 dark:text-pink-400" />
              <span className="text-sm font-medium text-pink-700 dark:text-pink-300">
                Insider-Wissen
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-white mb-4">
              Shopping-Tipps & Guides
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              Lerne von Experten, wie du noch mehr sparst und die besten Deals
              findest
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestPosts.map((post, index) => (
              <BlogCard key={post.id} post={post} index={index} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/blog">
              <button className="px-8 py-4 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold hover:from-pink-600 hover:to-purple-700 transition-colors duration-200 shadow-lg hover:shadow-xl">
                Alle Artikel lesen
              </button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-neutral-950">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white mb-6">
            Warum DealsHub?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="p-6 rounded-xl bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 border border-purple-200 dark:border-purple-800">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">
                Handverlesen
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400">
                Jeder Deal wird manuell geprüft und bewertet
              </p>
            </div>
            <div className="p-6 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30 border border-blue-200 dark:border-blue-800">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">
                Immer aktuell
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400">
                Täglich neue Deals und ablaufende werden entfernt
              </p>
            </div>
            <div className="p-6 rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 border border-green-200 dark:border-green-800">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">
                Echte Rabatte
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400">
                Keine Fake-Deals - nur echte Ersparnisse
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
