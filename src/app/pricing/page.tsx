"use client";

import { Check, X, AlertTriangle } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/components/AuthProvider";

const plans = [
  {
    name: "Безплатен",
    price: "0",
    description: "Достъп до основните статии за киберсигурност",
    features: [
      { text: "Безплатни статии", included: true },
      { text: "Основни ръководства", included: true },
      { text: "Бюлетин по имейл", included: true },
      { text: "PRO статии", included: false },
      { text: "Видео съдържание", included: false },
      { text: "Приоритетна поддръжка", included: false },
    ],
    cta: "Текущ план",
    highlighted: false,
  },
  {
    name: "PRO",
    price: "9.99",
    description: "Пълен достъп до всички материали и ресурси",
    features: [
      { text: "Всички безплатни статии", included: true },
      { text: "PRO статии и ръководства", included: true },
      { text: "Видео уроци", included: true },
      { text: "Подробни анализи на заплахи", included: true },
      { text: "Приоритетна поддръжка", included: true },
      { text: "Ранен достъп до ново съдържание", included: true },
    ],
    cta: "Абонирай се",
    highlighted: true,
  },
];

export default function PricingPage() {
  const { user } = useAuth();

  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Абонаментни планове
          </h1>
          <p className="mt-3 text-gray-500">
            Изберете плана, който е най-подходящ за вас
          </p>
        </div>

        {/* Notice */}
        <div className="mx-auto mt-8 flex max-w-lg items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
          <div>
            <p className="text-sm font-medium text-amber-800">
              Системата за плащания все още не е активна
            </p>
            <p className="mt-1 text-xs text-amber-600">
              Работим по интеграцията на платежната система. За момента можете
              да използвате демо акаунта за достъп до PRO съдържание.
            </p>
            {!user && (
              <Link
                href="/login"
                className="mt-2 inline-block text-xs font-medium text-emerald-600 hover:text-emerald-700"
              >
                Влезте с демо акаунт &rarr;
              </Link>
            )}
          </div>
        </div>

        {/* Plans */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border p-8 ${
                plan.highlighted
                  ? "border-emerald-300 bg-emerald-50/50 shadow-lg shadow-emerald-500/10"
                  : "border-gray-200 bg-white"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald-600 px-4 py-1 text-xs font-semibold text-white">
                  Препоръчан
                </div>
              )}
              <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
              <p className="mt-1 text-sm text-gray-500">{plan.description}</p>
              <div className="mt-6">
                <span className="text-4xl font-bold text-gray-900">
                  {plan.price} лв.
                </span>
                <span className="text-gray-500"> / месец</span>
              </div>
              <ul className="mt-8 space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature.text}
                    className="flex items-center gap-2 text-sm"
                  >
                    {feature.included ? (
                      <Check className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <X className="h-4 w-4 text-gray-300" />
                    )}
                    <span
                      className={
                        feature.included ? "text-gray-700" : "text-gray-400"
                      }
                    >
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>
              <button
                disabled
                className={`mt-8 w-full rounded-xl py-3 text-sm font-semibold transition-colors ${
                  plan.highlighted
                    ? "cursor-not-allowed bg-emerald-400 text-white/80"
                    : "cursor-not-allowed border border-gray-200 bg-gray-50 text-gray-400"
                }`}
              >
                {user?.isPremium && plan.highlighted
                  ? "Вече сте PRO"
                  : plan.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Demo info */}
        <div className="mt-12 rounded-2xl border border-gray-200 bg-gray-50 p-6 text-center">
          <h3 className="text-lg font-semibold text-gray-900">
            Искате да тествате PRO съдържанието?
          </h3>
          <p className="mt-2 text-sm text-gray-500">
            Използвайте демо акаунта за пълен достъп:
          </p>
          <div className="mt-3 inline-flex flex-col items-start gap-1 rounded-xl bg-white px-6 py-3 text-sm border border-gray-100">
            <span className="text-gray-500">
              Имейл:{" "}
              <code className="text-emerald-600">demo@cybershield.bg</code>
            </span>
            <span className="text-gray-500">
              Парола: <code className="text-emerald-600">demo123</code>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
