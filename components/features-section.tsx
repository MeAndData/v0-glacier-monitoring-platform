"use client";

import Link from "next/link";
import { Map, Brain, LineChart, Globe } from "lucide-react";

const features = [
  {
    icon: Map,
    title: "Виртуальный атлас",
    subtitle: "10 000+ ледников",
    description:
      "Интерактивная карта с визуализацией расположения и характеристик всех ледников Таджикистана.",
    href: "/atlas",
    color: "glacier",
  },
  {
    icon: Brain,
    title: "ИИ-анализатор",
    subtitle: "GlacierAI",
    description:
      "Оценка скорости таяния на основе исторических данных и спутниковых снимков Sentinel-2.",
    href: "/analysis",
    color: "water",
  },
  {
    icon: LineChart,
    title: "Симулятор прогноза",
    subtitle: "2025-2034",
    description:
      "Прогнозирование стока рек в зависимости от сценариев изменения климата.",
    href: "/simulator",
    color: "accent",
  },
  {
    icon: Globe,
    title: "Глобальные инициативы",
    subtitle: "Международный фонд",
    description:
      "Информация о предложениях Таджикистана по созданию Международного фонда защиты ледников.",
    href: "/initiatives",
    color: "glacier-light",
  },
];

export function FeaturesSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-bold text-foreground">Модули платформы</h2>
        <p className="mt-3 text-muted-foreground">
          Комплексный инструментарий для мониторинга и прогнозирования
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <Link
            key={feature.title}
            href={feature.href}
            className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-all hover:border-glacier/50 hover:shadow-lg hover:shadow-glacier/5"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-glacier/10 text-glacier transition-colors group-hover:bg-glacier/20">
              <feature.icon className="h-6 w-6" />
            </div>

            <h3 className="text-lg font-semibold text-foreground">
              {feature.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-glacier">
              {feature.subtitle}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {feature.description}
            </p>

            <div className="mt-4 flex items-center text-sm font-medium text-glacier">
              Открыть
              <svg
                className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>

            <div className="absolute bottom-0 left-0 h-1 w-0 bg-glacier transition-all group-hover:w-full" />
          </Link>
        ))}
      </div>
    </section>
  );
}
