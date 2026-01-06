"use client";

import { Deal } from "@/types";
import { formatPrice, getDiscountBadgeColor, getTimeLeftString } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Clock, ExternalLink } from "lucide-react";
import { BackgroundGradient } from "@/components/ui/background-gradient";

interface DealCardProps {
  deal: Deal;
  index?: number;
}

export default function DealCard({ deal, index = 0 }: DealCardProps) {
  const discountBadgeColor = getDiscountBadgeColor(deal.discount);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="h-full"
    >
      <BackgroundGradient className="rounded-3xl h-full bg-white dark:bg-zinc-900 overflow-hidden">
        <Link href={`/deals/${deal.slug}`} className="block h-full">
          <div className="relative h-64 w-full overflow-hidden">
            <Image
              src={deal.imageUrl}
              alt={deal.title}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />

            <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
              <span
                className={`${discountBadgeColor} text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg`}
              >
                -{deal.discount}%
              </span>
              {deal.isFeatured && (
                <span className="bg-yellow-500 text-black px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                  Featured
                </span>
              )}
            </div>

            <div className="absolute bottom-4 left-4 right-4">
              <div className="bg-black/70 backdrop-blur-sm px-3 py-2 rounded-lg flex items-center space-x-2 text-white text-sm">
                <Clock className="h-4 w-4" />
                <span>{getTimeLeftString(deal.expiryDate)}</span>
              </div>
            </div>
          </div>

          <div className="p-6 space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-wider">
                  {deal.category}
                </span>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                    {deal.rating}
                  </span>
                </div>
              </div>
              <h3 className="text-lg font-bold text-neutral-900 dark:text-white line-clamp-2 leading-tight">
                {deal.title}
              </h3>
            </div>

            <p className="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2">
              {deal.description}
            </p>

            <div className="space-y-2">
              <div className="flex items-baseline space-x-2">
                <span className="text-2xl font-bold text-neutral-900 dark:text-white">
                  {formatPrice(deal.salePrice)}
                </span>
                <span className="text-sm text-neutral-500 dark:text-neutral-400 line-through">
                  {formatPrice(deal.originalPrice)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-neutral-500 dark:text-neutral-400">
                  bei {deal.shopName}
                </span>
                <ExternalLink className="h-4 w-4 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
          </div>
        </Link>
      </BackgroundGradient>
    </motion.div>
  );
}
