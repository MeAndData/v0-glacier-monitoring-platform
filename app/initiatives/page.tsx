"use client";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Globe,
  Calendar,
  Building2,
  Users,
  Landmark,
  ArrowRight,
  ExternalLink,
  Mountain,
  Droplets,
  Shield,
  Heart,
  Target,
} from "lucide-react";
import Link from "next/link";

const initiatives = [
  {
    id: "glacier-year",
    title: "2025 - Международный год сохранения ледников",
    icon: Calendar,
    status: "Одобрено",
    statusColor: "bg-glacier/10 text-glacier",
    description:
      "По инициативе Президента Таджикистана Эмомали Рахмона Генеральная Ассамблея ООН объявила 2025 год Международным годом сохранения ледников.",
    details: [
      "Резолюция принята единогласно",
      "Поддержана всеми странами-членами ООН",
      "Направлена на повышение осведомлённости",
      "Стимулирует международное сотрудничество",
    ],
  },
  {
    id: "glacier-fund",
    title: "Международный фонд защиты ледников",
    icon: Building2,
    status: "В процессе",
    statusColor: "bg-accent/10 text-accent",
    description:
      "Предложение о создании специализированного международного фонда для финансирования исследований и мер по сохранению ледников.",
    details: [
      "Финансирование научных исследований",
      "Поддержка мониторинговых программ",
      "Разработка адаптационных мер",
      "Помощь горным сообществам",
    ],
  },
  {
    id: "glacier-day",
    title: "Всемирный день защиты ледников",
    icon: Globe,
    status: "Предложено",
    statusColor: "bg-water/10 text-water",
    description:
      "Инициатива об установлении ежегодного Всемирного дня защиты ледников для привлечения внимания к проблеме деградации ледников.",
    details: [
      "Ежегодные мероприятия по всему миру",
      "Образовательные программы",
      "Научные конференции",
      "Медиа-кампании",
    ],
  },
];

const timelineEvents = [
  {
    year: "2003",
    title: "Первые инициативы",
    description: "Таджикистан начинает продвигать вопросы водной безопасности на международном уровне",
  },
  {
    year: "2013",
    title: "Международное десятилетие воды",
    description: "ООН объявляет 2013-2022 годы Международным десятилетием действий «Вода для жизни»",
  },
  {
    year: "2018",
    title: "Душанбинский водный процесс",
    description: "Запуск Душанбинского водного процесса на Конференции высокого уровня по воде",
  },
  {
    year: "2022",
    title: "Резолюция ООН",
    description: "Принятие резолюции об объявлении 2025 года Международным годом сохранения ледников",
  },
  {
    year: "2025",
    title: "Год ледников",
    description: "Международный год сохранения ледников - глобальные мероприятия и инициативы",
  },
];

const statistics = [
  {
    icon: Mountain,
    value: "10 000+",
    label: "Ледников в Таджикистане",
    description: "Крупнейшая ледниковая система в Центральной Азии",
  },
  {
    icon: Droplets,
    value: "52%",
    label: "Воды Центральной Азии",
    description: "Таджикистан - водонапорная башня региона",
  },
  {
    icon: Users,
    value: "70+ млн",
    label: "Человек зависят",
    description: "От ледниковых вод в регионе",
  },
  {
    icon: Target,
    value: "460 км³",
    label: "Запасы воды",
    description: "В ледниках Таджикистана",
  },
];

export default function InitiativesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-glacier/10 via-background to-background" />
          <div className="relative mx-auto max-w-7xl px-4 py-16 lg:px-8">
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-glacier/30 bg-glacier/10 px-4 py-1.5 text-sm text-glacier">
                <Globe className="h-4 w-4" />
                Глобальные инициативы Таджикистана
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
                Лидерство в защите ледников
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Таджикистан играет ключевую роль в продвижении международных инициатив 
                по сохранению ледников и обеспечению водной безопасности для миллионов людей.
              </p>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="border-b border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {statistics.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-glacier/10 text-glacier">
                    <stat.icon className="h-6 w-6" />
                  </div>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                  <p className="mt-1 font-medium text-foreground">{stat.label}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{stat.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Main Initiatives */}
        <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <h2 className="mb-8 text-2xl font-bold text-foreground">Ключевые инициативы</h2>
          <div className="grid gap-6 lg:grid-cols-3">
            {initiatives.map((initiative) => (
              <Card key={initiative.id} className="flex flex-col">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-glacier/10 text-glacier">
                      <initiative.icon className="h-6 w-6" />
                    </div>
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${initiative.statusColor}`}>
                      {initiative.status}
                    </span>
                  </div>
                  <CardTitle className="mt-4">{initiative.title}</CardTitle>
                  <CardDescription>{initiative.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <ul className="space-y-2">
                    {initiative.details.map((detail) => (
                      <li key={detail} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="h-1.5 w-1.5 rounded-full bg-glacier" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section className="border-y border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
            <h2 className="mb-8 text-2xl font-bold text-foreground">Хронология достижений</h2>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 top-0 h-full w-0.5 bg-border lg:left-1/2 lg:-translate-x-1/2" />

              <div className="space-y-8">
                {timelineEvents.map((event, index) => (
                  <div
                    key={event.year}
                    className={`relative flex gap-6 ${
                      index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                    }`}
                  >
                    {/* Dot */}
                    <div className="absolute left-2.5 top-2 z-10 h-3 w-3 rounded-full bg-glacier lg:left-1/2 lg:-translate-x-1/2" />

                    {/* Content */}
                    <div className={`ml-12 flex-1 lg:ml-0 ${index % 2 === 0 ? "lg:pr-12 lg:text-right" : "lg:pl-12"}`}>
                      <div className="rounded-xl border border-border bg-background p-6">
                        <span className="text-2xl font-bold text-glacier">{event.year}</span>
                        <h3 className="mt-2 text-lg font-semibold text-foreground">{event.title}</h3>
                        <p className="mt-2 text-sm text-muted-foreground">{event.description}</p>
                      </div>
                    </div>

                    {/* Spacer for desktop */}
                    <div className="hidden flex-1 lg:block" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Presidential Quote */}
        <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <Card className="border-glacier/30 bg-glacier/5">
            <CardContent className="p-8">
              <div className="flex flex-col items-center text-center">
                <Landmark className="mb-6 h-12 w-12 text-glacier" />
                <blockquote className="max-w-3xl text-xl leading-relaxed text-foreground italic">
                  &ldquo;Ледники являются стратегическим ресурсом не только Таджикистана, 
                  но и всего региона Центральной Азии. Их сохранение - это вопрос 
                  выживания миллионов людей и будущих поколений.&rdquo;
                </blockquote>
                <footer className="mt-6">
                  <p className="font-semibold text-foreground">Эмомали Рахмон</p>
                  <p className="text-sm text-muted-foreground">Президент Республики Таджикистан</p>
                </footer>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Call to Action */}
        <section className="border-t border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-glacier/10 text-glacier">
                <Heart className="h-8 w-8" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">Присоединяйтесь к инициативе</h2>
              <p className="mt-4 max-w-xl text-muted-foreground">
                Каждый может внести вклад в сохранение ледников - от повышения осведомлённости 
                до участия в исследовательских программах.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Button asChild className="bg-glacier text-background hover:bg-glacier-dark">
                  <Link href="/atlas">
                    Исследовать атлас
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="bg-transparent">
                  <a
                    href="https://www.un.org/en/observances/glacier-day"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    ООН о ледниках
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
