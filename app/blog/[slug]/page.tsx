import { getBlogPostBySlug, getRelatedPosts } from "@/lib/data/blog";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import BlogCard from "@/components/blog/BlogCard";
import {
  Home,
  ChevronRight,
  Clock,
  Calendar,
  User,
  Share2,
  Twitter,
  Facebook,
  Linkedin,
} from "lucide-react";
import type { Metadata } from "next";

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const post = getBlogPostBySlug(params.slug);

  if (!post) {
    return {
      title: "Artikel nicht gefunden",
    };
  }

  return {
    title: `${post.title} | DealsHub Blog`,
    description: post.excerpt,
    authors: [{ name: post.author }],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.imageUrl],
      type: "article",
      publishedTime: post.publishedDate,
      authors: [post.author],
    },
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = getBlogPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(post, 3);

  const shareUrl = `https://dealshub.de/blog/${post.slug}`;
  const shareText = encodeURIComponent(post.title);

  const socialShares = [
    {
      name: "Twitter",
      icon: Twitter,
      url: `https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`,
      color: "hover:bg-blue-400",
    },
    {
      name: "Facebook",
      icon: Facebook,
      url: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`,
      color: "hover:bg-blue-600",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`,
      color: "hover:bg-blue-700",
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <nav className="flex items-center space-x-2 text-sm text-neutral-600 dark:text-neutral-400 mb-8">
          <Link
            href="/"
            className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors flex items-center"
          >
            <Home className="h-4 w-4" />
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link
            href="/blog"
            className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
          >
            Blog
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-neutral-900 dark:text-white font-medium truncate">
            {post.title}
          </span>
        </nav>

        <article>
          <header className="mb-12">
            <div className="flex flex-wrap gap-2 mb-6">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 bg-purple-100 dark:bg-purple-900/30 border border-purple-500/20 rounded-full text-sm font-medium text-purple-700 dark:text-purple-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 dark:text-white mb-6 leading-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-neutral-600 dark:text-neutral-400">
              <div className="flex items-center space-x-2">
                <User className="h-5 w-5" />
                <span className="font-medium">{post.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="h-5 w-5" />
                <time dateTime={post.publishedDate}>
                  {formatDate(post.publishedDate)}
                </time>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5" />
                <span>{post.readTime} Min. Lesezeit</span>
              </div>
            </div>
          </header>

          <div className="relative aspect-video md:aspect-[21/9] w-full mb-12 rounded-2xl overflow-hidden">
            <Image
              src={post.imageUrl}
              alt={post.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 896px"
            />
          </div>

          <div className="prose prose-lg dark:prose-invert max-w-none mb-12">
            <p className="text-xl text-neutral-700 dark:text-neutral-300 leading-relaxed mb-8 font-medium">
              {post.excerpt}
            </p>

            <div className="whitespace-pre-line text-neutral-700 dark:text-neutral-300 leading-relaxed space-y-6">
              {post.content.split("\n\n").map((paragraph, index) => {
                if (paragraph.startsWith("## ")) {
                  return (
                    <h2
                      key={index}
                      className="text-3xl font-bold text-neutral-900 dark:text-white mt-12 mb-6"
                    >
                      {paragraph.replace("## ", "")}
                    </h2>
                  );
                } else if (paragraph.startsWith("### ")) {
                  return (
                    <h3
                      key={index}
                      className="text-2xl font-bold text-neutral-900 dark:text-white mt-8 mb-4"
                    >
                      {paragraph.replace("### ", "")}
                    </h3>
                  );
                } else if (paragraph.startsWith("**") && paragraph.endsWith("**")) {
                  return (
                    <p key={index} className="font-bold text-lg">
                      {paragraph.replace(/\*\*/g, "")}
                    </p>
                  );
                } else if (paragraph.startsWith("- ")) {
                  const items = paragraph.split("\n");
                  return (
                    <ul key={index} className="list-disc pl-6 space-y-2">
                      {items.map((item, i) => (
                        <li key={i}>{item.replace("- ", "")}</li>
                      ))}
                    </ul>
                  );
                } else if (paragraph.trim().startsWith("|")) {
                  return null;
                } else {
                  return (
                    <p key={index} className="leading-relaxed">
                      {paragraph}
                    </p>
                  );
                }
              })}
            </div>
          </div>

          <div className="border-t border-b border-neutral-200 dark:border-neutral-800 py-8 mb-12">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Share2 className="h-5 w-5 text-neutral-600 dark:text-neutral-400" />
                <span className="font-semibold text-neutral-900 dark:text-white">
                  Artikel teilen:
                </span>
              </div>
              <div className="flex items-center space-x-3">
                {socialShares.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:text-white transition-colors ${social.color}`}
                    aria-label={`Auf ${social.name} teilen`}
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 border border-purple-200 dark:border-purple-800 rounded-2xl p-8 mb-12">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white text-2xl font-bold">
                {post.author.charAt(0)}
              </div>
              <div>
                <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">
                  Über {post.author}
                </h3>
                <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {post.author} ist Shopping-Experte und teilt regelmäßig Tipps
                  und Tricks, wie du beim Online-Shopping bares Geld sparst.
                  Mit jahrelanger Erfahrung kennt {post.author.split(" ")[0]}{" "}
                  alle Tricks der Händler.
                </p>
              </div>
            </div>
          </div>
        </article>

        {relatedPosts.length > 0 && (
          <div className="mt-20">
            <h2 className="text-3xl font-bold text-neutral-900 dark:text-white mb-8">
              Weitere Artikel
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost, index) => (
                <BlogCard
                  key={relatedPost.id}
                  post={relatedPost}
                  index={index}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
