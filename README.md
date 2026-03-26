# CyberShield

> **Choose language / Изберете език:**
> [English](#english) | [Български](#български)

---

## English

An informational web portal about cybersecurity in Bulgarian, built as a university project. The site provides practical tips and guides from cybersecurity experts, written in plain language for everyday users.

### Features

- **Blog with categories** — articles on phishing, passwords, VPN, 2FA, Wi-Fi security, etc.
- **Free and PRO content** — locked articles with blur effect for non-authenticated users
- **Demo account** — `demo@cybershield.bg` / `demo123` for PRO content access
- **Search and filtering** — by keyword and category
- **Embedded videos** — YouTube embeds in select articles
- **Responsive design** — works on all devices

### Tech Stack

- [Next.js](https://nextjs.org/) — React framework (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) — styling
- [Lucide React](https://lucide.dev/) — icons
- [Cloudflare Pages](https://pages.cloudflare.com/) — hosting (static export)

### Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
```

Static files are generated in the `out/` folder.

### Deploy to Cloudflare Pages

1. Connect the GitHub repo in the Cloudflare Pages Dashboard
2. **Build command:** `npm run build`
3. **Build output directory:** `out`

### Project Structure

```
src/
├── app/                  # Pages (Next.js App Router)
│   ├── page.tsx          # Home page
│   ├── blog/             # Blog and individual posts
│   ├── about/            # About us
│   ├── pricing/          # Subscription plans
│   └── login/            # Login
├── components/           # React components
├── data/                 # Post data
└── lib/                  # Utility functions (auth)
```

---

## Български

Информационен уеб портал за киберсигурност на български език, създаден като университетски проект. Сайтът предоставя практични съвети и ръководства от експерти, написани на разбираем език за обикновените потребители.

### Функционалности

- **Блог с категории** — статии за фишинг, пароли, VPN, 2FA, Wi-Fi сигурност и др.
- **Безплатно и PRO съдържание** — заключени статии с blur ефект за нелогнати потребители
- **Демо акаунт** — `demo@cybershield.bg` / `demo123` за достъп до PRO съдържание
- **Търсене и филтриране** — по ключова дума и категория
- **Вградени видеа** — YouTube embed в някои статии
- **Мобилно-адаптивен дизайн** — responsive на всички устройства

### Технологии

- [Next.js](https://nextjs.org/) — React framework (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) — стилизиране
- [Lucide React](https://lucide.dev/) — икони
- [Cloudflare Pages](https://pages.cloudflare.com/) — хостинг (static export)

### Стартиране локално

```bash
npm install
npm run dev
```

Отворете [http://localhost:3000](http://localhost:3000) в браузъра.

### Build за продакшън

```bash
npm run build
```

Статичните файлове се генерират в папка `out/`.

### Деплой в Cloudflare Pages

1. Свържете GitHub репото в Cloudflare Pages Dashboard
2. **Build command:** `npm run build`
3. **Build output directory:** `out`

### Структура на проекта

```
src/
├── app/                  # Страници (Next.js App Router)
│   ├── page.tsx          # Начална страница
│   ├── blog/             # Блог и отделни статии
│   ├── about/            # За нас
│   ├── pricing/          # Абонаментни планове
│   └── login/            # Вход
├── components/           # React компоненти
├── data/                 # Данни за статии
└── lib/                  # Помощни функции (auth)
```
