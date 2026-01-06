import { getDealBySlug, getSimilarDeals } from "@/lib/data/deals";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { formatPrice, getDiscountBadgeColor } from "@/lib/utils";
import CountdownTimer from "@/components/deals/CountdownTimer";
import DealGrid from "@/components/deals/DealGrid";
import { BackgroundGradient } from "@/components/ui/background-gradient";
import { Button } from "@/components/ui/moving-border";
import {
  Star,
  ExternalLink,
  Home,
  ChevronRight,
  Check,
  Store,
  Tag,
} from "lucide-react";
import type { Metadata } from "next";

interface DealPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({
  params,
}: DealPageProps): Promise<Metadata> {
  const deal = getDealBySlug(params.slug);

  if (!deal) {
    return {
      title: "Deal nicht gefunden",
    };
  }

  return {
    title: `${deal.title} - ${deal.discount}% Rabatt | DealsHub`,
    description: deal.description,
    openGraph: {
      title: deal.title,
      description: `Spare ${deal.discount}% - Jetzt nur ${formatPrice(deal.salePrice)} statt ${formatPrice(deal.originalPrice)}`,
      images: [deal.imageUrl],
    },
  };
}

export default function DealPage({ params }: DealPageProps) {
  const deal = getDealBySlug(params.slug);

  if (!deal) {
    notFound();
  }

  const similarDeals = getSimilarDeals(deal, 3);
  const discountBadgeColor = getDiscountBadgeColor(deal.discount);

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <nav className="flex items-center space-x-2 text-sm text-neutral-600 dark:text-neutral-400 mb-8">
          <Link
            href="/"
            className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors flex items-center"
          >
            <Home className="h-4 w-4" />
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link
            href="/deals"
            className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
          >
            Deals
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link
            href={`/deals?category=${deal.category}`}
            className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
          >
            {deal.category}
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-neutral-900 dark:text-white font-medium truncate max-w-xs">
            {deal.title}
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <BackgroundGradient className="rounded-3xl overflow-hidden">
              <div className="relative aspect-square w-full bg-white dark:bg-neutral-900">
                <Image
                  src={deal.imageUrl}
                  alt={deal.title}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute top-4 left-4">
                  <span
                    className={`${discountBadgeColor} text-white px-4 py-2 rounded-full text-lg font-bold shadow-xl`}
                  >
                    -{deal.discount}%
                  </span>
                </div>
              </div>
            </BackgroundGradient>
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <span className="inline-flex items-center space-x-1 bg-purple-100 dark:bg-purple-900/30 border border-purple-500/20 rounded-full px-3 py-1">
                  <Tag className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                  <span className="text-sm font-semibold text-purple-700 dark:text-purple-300">
                    {deal.category}
                  </span>
                </span>
                <div className="flex items-center space-x-1">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="text-lg font-bold text-neutral-900 dark:text-white">
                    {deal.rating}
                  </span>
                  <span className="text-neutral-600 dark:text-neutral-400">
                    / 5
                  </span>
                </div>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-white mb-4 leading-tight">
                {deal.title}
              </h1>

              <div className="flex items-center space-x-2 text-neutral-600 dark:text-neutral-400 mb-6">
                <Store className="h-5 w-5" />
                <span className="text-lg">Erhältlich bei {deal.shopName}</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 border border-purple-200 dark:border-purple-800 rounded-2xl p-6">
              <div className="space-y-4">
                <div className="flex items-baseline space-x-4">
                  <span className="text-5xl font-bold text-neutral-900 dark:text-white">
                    {formatPrice(deal.salePrice)}
                  </span>
                  <span className="text-2xl text-neutral-500 dark:text-neutral-400 line-through">
                    {formatPrice(deal.originalPrice)}
                  </span>
                </div>
                <p className="text-lg text-green-700 dark:text-green-400 font-semibold">
                  Du sparst {formatPrice(deal.originalPrice - deal.salePrice)} (
                  {deal.discount}%)
                </p>
              </div>
            </div>

            <CountdownTimer expiryDate={deal.expiryDate} />

            <a
              href={deal.affiliateLink}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Button
                borderRadius="1rem"
                className="w-full px-8 py-6 text-xl font-bold"
              >
                <span className="flex items-center justify-center space-x-3">
                  <span>Zum Deal bei {deal.shopName}</span>
                  <ExternalLink className="h-6 w-6" />
                </span>
              </Button>
            </a>

            <p className="text-sm text-neutral-500 dark:text-neutral-400 text-center">
              * Affiliate-Link: Wir erhalten eine kleine Provision, wenn du über
              diesen Link kaufst. Für dich entstehen keine Mehrkosten.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-neutral-900 dark:text-white mb-6">
                Produktbeschreibung
              </h2>
              <div className="prose dark:prose-invert max-w-none">
                <p className="text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {deal.description}
                </p>
              </div>
            </div>

            {deal.features && deal.features.length > 0 && (
              <div>
                <h2 className="text-3xl font-bold text-neutral-900 dark:text-white mb-6">
                  Highlights
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {deal.features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-start space-x-3 p-4 rounded-lg bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800"
                    >
                      <Check className="h-6 w-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-neutral-700 dark:text-neutral-300">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-xl p-6">
              <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">
                💡 Deal-Tipp
              </h3>
              <p className="text-neutral-700 dark:text-neutral-300 text-sm leading-relaxed">
                Dieser Deal ist zeitlich begrenzt! Nutze die Gelegenheit und
                spare {deal.discount}%. Vergleiche vor dem Kauf noch schnell die
                Preise bei anderen Anbietern.
              </p>
            </div>

            <div className="bg-purple-50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800 rounded-xl p-6">
              <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">
                📦 Deal-Info
              </h3>
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-neutral-600 dark:text-neutral-400">
                    Kategorie:
                  </dt>
                  <dd className="text-neutral-900 dark:text-white font-medium">
                    {deal.category}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-neutral-600 dark:text-neutral-400">
                    Shop:
                  </dt>
                  <dd className="text-neutral-900 dark:text-white font-medium">
                    {deal.shopName}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-neutral-600 dark:text-neutral-400">
                    Bewertung:
                  </dt>
                  <dd className="text-neutral-900 dark:text-white font-medium">
                    {deal.rating} / 5 ⭐
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-neutral-600 dark:text-neutral-400">
                    Rabatt:
                  </dt>
                  <dd className="text-green-600 dark:text-green-400 font-bold">
                    {deal.discount}%
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {similarDeals.length > 0 && (
          <div>
            <h2 className="text-3xl font-bold text-neutral-900 dark:text-white mb-8">
              Ähnliche Deals
            </h2>
            <DealGrid deals={similarDeals} />
          </div>
        )}
      </div>
    </div>
  );
}
