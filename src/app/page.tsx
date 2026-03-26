import Link from "next/link";
import { Shield, Lock, Eye, Zap, BookOpen, ArrowRight } from "lucide-react";
import { posts } from "@/data/posts";
import PostCard from "@/components/PostCard";

export default function Home() {
  const latestPosts = posts.slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden px-4 pb-20 pt-24 sm:px-6 lg:px-8">
        <div className="hero-glow absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2" />
        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-sm text-emerald-700">
            <Shield className="h-4 w-4" />
            Защитете се в дигиталния свят
          </div>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Киберсигурност{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent">
              за всеки
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-500">
            Практични съвети и ръководства от експерти по киберсигурност,
            написани на разбираем език. Защитете себе си и близките си от
            онлайн заплахи.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-emerald-700 hover:shadow-lg hover:shadow-emerald-500/25"
            >
              Разгледай статиите
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-6 py-3 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50 hover:text-gray-900"
            >
              Научи повече за нас
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-y border-gray-100 bg-gray-50 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center text-2xl font-bold text-gray-900 sm:text-3xl">
            Защо CyberShield?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-gray-500">
            Помагаме ви да разберете заплахите и да предприемете конкретни
            стъпки за защита.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: BookOpen,
                title: "Разбираем език",
                desc: "Без технически жаргон — всичко е обяснено просто и ясно.",
              },
              {
                icon: Shield,
                title: "Експертни съвети",
                desc: "Съдържание от професионалисти с дългогодишен опит в киберсигурността.",
              },
              {
                icon: Eye,
                title: "Актуални заплахи",
                desc: "Информация за най-новите измами и как да се предпазите от тях.",
              },
              {
                icon: Zap,
                title: "Практични стъпки",
                desc: "Конкретни действия, които можете да предприемете веднага.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-gray-100 bg-white p-6 transition-colors hover:border-emerald-200 hover:shadow-md"
              >
                <feature.icon className="h-8 w-8 text-emerald-600" />
                <h3 className="mt-4 text-lg font-semibold text-gray-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-gray-500">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest posts */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                Последни статии
              </h2>
              <p className="mt-2 text-gray-500">
                Най-новите ни публикации за киберсигурност
              </p>
            </div>
            <Link
              href="/blog"
              className="hidden items-center gap-1 text-sm font-medium text-emerald-600 transition-colors hover:text-emerald-700 sm:flex"
            >
              Виж всички
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {latestPosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 text-sm font-medium text-emerald-600"
            >
              Виж всички статии
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-cyan-50 p-10 text-center sm:p-16">
          <Lock className="mx-auto h-10 w-10 text-emerald-600" />
          <h2 className="mt-4 text-2xl font-bold text-gray-900 sm:text-3xl">
            Получете достъп до PRO съдържание
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-gray-500">
            Отключете премиум статии с подробни ръководства, видео уроци и
            разширени материали за киберсигурност.
          </p>
          <Link
            href="/pricing"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-emerald-700 hover:shadow-lg hover:shadow-emerald-500/25"
          >
            Виж абонаментните планове
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
