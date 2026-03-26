import { Shield, Award, Users, Target } from "lucide-react";

const team = [
  {
    name: "Иван Петров",
    role: "Главен редактор",
    bio: "15+ години опит в информационната сигурност. Сертифициран CISSP и CEH специалист.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
  },
  {
    name: "Мария Георгиева",
    role: "Анализатор по киберсигурност",
    bio: "Експерт по мрежова сигурност и защита на данни. Бивш консултант в Big 4.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face",
  },
  {
    name: "Георги Димитров",
    role: "Етичен хакер",
    bio: "Пентестър с опит в откриването на уязвимости. Участник в bug bounty програми.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
  },
];

export default function AboutPage() {
  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">За нас</h1>
          <p className="mx-auto mt-4 max-w-2xl text-gray-500">
            Ние сме екип от професионалисти по киберсигурност, които вярват, че
            всеки заслужава да бъде защитен в дигиталния свят.
          </p>
        </div>

        {/* Mission */}
        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {[
            {
              icon: Target,
              title: "Мисията ни",
              desc: "Да направим знанието за киберсигурност достъпно за всеки български гражданин, независимо от техническата му подготовка.",
            },
            {
              icon: Users,
              title: "За кого пишем",
              desc: "За обикновените хора — родители, ученици, пенсионери, предприемачи — всеки, който ползва интернет ежедневно.",
            },
            {
              icon: Award,
              title: "Нашият подход",
              desc: "Преобразяваме сложните технически концепции в прости, разбираеми и приложими съвети за ежедневието.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-gray-200 bg-white p-6 hover:shadow-md transition-shadow"
            >
              <item.icon className="h-8 w-8 text-emerald-600" />
              <h3 className="mt-4 text-lg font-semibold text-gray-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Team */}
        <div className="mt-20">
          <h2 className="text-center text-2xl font-bold text-gray-900">
            Нашият екип
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {team.map((member) => (
              <div
                key={member.name}
                className="rounded-2xl border border-gray-200 bg-white p-6 text-center hover:shadow-md transition-shadow"
              >
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="mx-auto h-24 w-24 rounded-full border-2 border-emerald-200 object-cover"
                />
                <h3 className="mt-4 text-lg font-semibold text-gray-900">
                  {member.name}
                </h3>
                <p className="text-sm text-emerald-600">{member.role}</p>
                <p className="mt-3 text-sm text-gray-500">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 rounded-2xl border border-gray-200 bg-gray-50 p-8">
          <div className="grid gap-6 text-center sm:grid-cols-4">
            {[
              { value: "50+", label: "Статии" },
              { value: "10K+", label: "Читатели месечно" },
              { value: "3", label: "Експерти" },
              { value: "100%", label: "На български" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl font-bold text-emerald-600">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
