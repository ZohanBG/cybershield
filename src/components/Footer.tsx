import Link from "next/link";
import { Shield } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <Shield className="h-6 w-6 text-emerald-600" />
              <span className="text-lg font-bold text-gray-900">
                Cyber<span className="text-emerald-600">Shield</span>
              </span>
            </div>
            <p className="mt-3 text-sm text-gray-500">
              Информационен портал за киберсигурност на български език.
              Помагаме на обикновените хора да се защитят в дигиталния свят.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-700">
              Навигация
            </h3>
            <ul className="mt-3 space-y-2">
              {[
                { href: "/", label: "Начало" },
                { href: "/blog", label: "Блог" },
                { href: "/about", label: "За нас" },
                { href: "/pricing", label: "Абонамент" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-500 transition-colors hover:text-emerald-600"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-700">
              Контакт
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-gray-500">
              <li>info@cybershield.bg</li>
              <li>София, България</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-200 pt-6 text-center text-xs text-gray-400">
          &copy; {new Date().getFullYear()} CyberShield. Всички права запазени.
          Университетски проект.
        </div>
      </div>
    </footer>
  );
}
