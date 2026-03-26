"use client";

import Link from "next/link";
import { ArrowLeft, Clock, Lock, User, Calendar } from "lucide-react";
import { getPostBySlug, posts } from "@/data/posts";
import { useAuth } from "@/components/AuthProvider";

export default function PostContent({ slug }: { slug: string }) {
  const post = getPostBySlug(slug);
  const { user } = useAuth();

  if (!post) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">
            Статията не е намерена
          </h1>
          <Link
            href="/blog"
            className="mt-4 inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Обратно към блога
          </Link>
        </div>
      </div>
    );
  }

  const isLocked = post.isPremium && (!user || !user.isPremium);

  return (
    <article className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        {/* Back link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-emerald-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Обратно към блога
        </Link>

        {/* Header */}
        <div className="mt-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
              {post.category}
            </span>
            {post.isPremium && (
              <span className="flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                <Lock className="h-3 w-3" />
                PRO
              </span>
            )}
          </div>
          <h1 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">
            {post.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <User className="h-4 w-4" />
              {post.author}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {new Date(post.date).toLocaleDateString("bg-BG")}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {post.readTime}
            </span>
          </div>
        </div>

        {/* Hero image */}
        <div className="mt-8 overflow-hidden rounded-2xl">
          <img
            src={post.image}
            alt={post.title}
            className="h-64 w-full object-cover sm:h-80"
          />
        </div>

        {/* Video embed */}
        {post.videoUrl && !isLocked && (
          <div className="mt-8 overflow-hidden rounded-2xl">
            <div className="relative pb-[56.25%]">
              <iframe
                src={post.videoUrl}
                title={post.title}
                className="absolute inset-0 h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        )}

        {/* Content */}
        {isLocked ? (
          <div className="mt-8">
            <div className="prose">
              <p>{post.excerpt}</p>
            </div>

            <div className="relative mt-8">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white" />
              <div className="blur-sm select-none" aria-hidden>
                <div className="prose">
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                    ullamco laboris.
                  </p>
                  <p>
                    Duis aute irure dolor in reprehenderit in voluptate velit
                    esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
                    occaecat cupidatat non proident.
                  </p>
                </div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="rounded-2xl border border-gray-200 bg-white/90 p-8 text-center shadow-lg backdrop-blur-sm">
                  <Lock className="mx-auto h-10 w-10 text-amber-500" />
                  <h3 className="mt-3 text-lg font-semibold text-gray-900">
                    Премиум съдържание
                  </h3>
                  <p className="mt-2 text-sm text-gray-500">
                    Тази статия е достъпна само за PRO абонати.
                  </p>
                  <Link
                    href="/login"
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
                  >
                    Влезте в акаунта си
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div
            className="prose mt-8"
            dangerouslySetInnerHTML={{
              __html: post.content
                .replace(/^## (.+)$/gm, "<h2>$1</h2>")
                .replace(/^### (.+)$/gm, "<h3>$1</h3>")
                .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
                .replace(/^- (.+)$/gm, "<li>$1</li>")
                .replace(/(<li>.*<\/li>\n?)+/g, "<ul>$&</ul>")
                .replace(
                  /^(\d+)\. (.+)$/gm,
                  "<li>$2</li>"
                )
                .replace(
                  /^(?!<[hulo])((?!<\/?(h[23]|li|ul|ol|strong)[ >]).+)$/gm,
                  "<p>$1</p>"
                )
                .replace(/<p><\/p>/g, "")
                .replace(/\n{2,}/g, ""),
            }}
          />
        )}

        {/* Related posts */}
        <div className="mt-16 border-t border-gray-200 pt-10">
          <h2 className="text-xl font-bold text-gray-900">Свързани статии</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {posts
              .filter((p) => p.slug !== post.slug)
              .slice(0, 2)
              .map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-emerald-300 hover:shadow-md"
                >
                  <span className="text-xs text-emerald-600">
                    {p.category}
                  </span>
                  <h3 className="mt-1 font-medium text-gray-900">{p.title}</h3>
                  <p className="mt-1 text-xs text-gray-400">
                    {p.author} &middot; {p.readTime}
                  </p>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </article>
  );
}
