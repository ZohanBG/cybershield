"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Shield, AlertCircle } from "lucide-react";
import { authenticate } from "@/lib/auth";
import { useAuth } from "@/components/AuthProvider";

export default function LoginPage() {
  const router = useRouter();
  const { login, user } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="w-full max-w-sm rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">
          <Shield className="mx-auto h-12 w-12 text-emerald-600" />
          <h1 className="mt-4 text-xl font-bold text-gray-900">
            Вече сте влезли
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Здравейте, {user.name}!{" "}
            {user.isPremium && "Имате PRO достъп."}
          </p>
          <button
            onClick={() => router.push("/blog")}
            className="mt-6 w-full rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            Към блога
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const user = authenticate(email, password);
    if (user) {
      login(user);
      router.push("/blog");
    } else {
      setError("Грешен имейл или парола. Опитайте с демо акаунта.");
    }
  };

  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          {/* Header */}
          <div className="text-center">
            <Shield className="mx-auto h-10 w-10 text-emerald-600" />
            <h1 className="mt-3 text-2xl font-bold text-gray-900">Вход</h1>
            <p className="mt-1 text-sm text-gray-500">
              Влезте, за да получите достъп до PRO съдържание
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            {error && (
              <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Имейл
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                placeholder="demo@cybershield.bg"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700"
              >
                Парола
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                placeholder="••••••"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
            >
              Вход
            </button>
          </form>

          {/* Demo credentials */}
          <div className="mt-6 rounded-xl border border-gray-100 bg-gray-50 p-4">
            <p className="text-center text-xs font-medium text-gray-500">
              Демо акаунт за тестване
            </p>
            <div className="mt-2 space-y-1 text-center text-xs text-gray-400">
              <p>
                Имейл:{" "}
                <code className="text-emerald-600">
                  demo@cybershield.bg
                </code>
              </p>
              <p>
                Парола:{" "}
                <code className="text-emerald-600">demo123</code>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
