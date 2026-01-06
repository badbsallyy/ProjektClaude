"use client";

import { useState, useMemo } from "react";
import { DEALS } from "@/lib/data/deals";
import DealGrid from "@/components/deals/DealGrid";
import { Category, SortOption } from "@/types";
import { motion } from "framer-motion";
import { Filter, SortDesc } from "lucide-react";

const categories: { name: string; value: Category | "all" }[] = [
  { name: "Alle", value: "all" },
  { name: "Elektronik", value: "Elektronik" },
  { name: "Mode", value: "Mode" },
  { name: "Gaming", value: "Gaming" },
  { name: "Haushalt", value: "Haushalt" },
  { name: "Sport", value: "Sport" },
];

const sortOptions: { label: string; value: SortOption }[] = [
  { label: "Neueste", value: "newest" },
  { label: "Beste Rabatte", value: "discount" },
  { label: "Bald ablaufend", value: "expiring" },
  { label: "Preis: Niedrig → Hoch", value: "price-low" },
  { label: "Preis: Hoch → Niedrig", value: "price-high" },
];

export default function DealsPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category | "all">(
    "all"
  );
  const [sortBy, setSortBy] = useState<SortOption>("newest");

  const filteredAndSortedDeals = useMemo(() => {
    let filtered =
      selectedCategory === "all"
        ? DEALS
        : DEALS.filter((deal) => deal.category === selectedCategory);

    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "discount":
          return b.discount - a.discount;
        case "expiring":
          return (
            new Date(a.expiryDate).getTime() -
            new Date(b.expiryDate).getTime()
          );
        case "price-low":
          return a.salePrice - b.salePrice;
        case "price-high":
          return b.salePrice - a.salePrice;
        case "newest":
        default:
          return b.id.localeCompare(a.id);
      }
    });

    return sorted;
  }, [selectedCategory, sortBy]);

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950">
      <div className="bg-gradient-to-b from-purple-100 to-white dark:from-purple-950/20 dark:to-neutral-950 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 dark:text-white mb-6">
              Alle Deals
            </h1>
            <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto">
              Durchstöbere {DEALS.length} handverlesene Angebote und finde die
              besten Schnäppchen in allen Kategorien
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-6 mb-12">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-4">
              <Filter className="h-5 w-5 text-neutral-600 dark:text-neutral-400" />
              <h2 className="text-lg font-semibold text-neutral-900 dark:text-white">
                Kategorie
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category.value}
                  onClick={() => setSelectedCategory(category.value)}
                  className={`px-6 py-3 rounded-full font-medium transition-all ${
                    selectedCategory === category.value
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg scale-105"
                      : "bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700"
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:w-64">
            <div className="flex items-center space-x-2 mb-4">
              <SortDesc className="h-5 w-5 text-neutral-600 dark:text-neutral-400" />
              <h2 className="text-lg font-semibold text-neutral-900 dark:text-white">
                Sortierung
              </h2>
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="w-full px-4 py-3 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white border border-neutral-200 dark:border-neutral-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-8">
          <p className="text-neutral-600 dark:text-neutral-400">
            {filteredAndSortedDeals.length} Deal
            {filteredAndSortedDeals.length !== 1 ? "s" : ""} gefunden
          </p>
        </div>

        <DealGrid deals={filteredAndSortedDeals} />

        {filteredAndSortedDeals.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-2">
              Keine Deals gefunden
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400">
              Versuche eine andere Kategorie oder Filter-Einstellung
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
