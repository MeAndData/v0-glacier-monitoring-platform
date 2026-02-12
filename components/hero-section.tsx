"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-glacier/20 via-background to-background" />
      
      {/* Grid pattern */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:py-32 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm text-accent">
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              2025 - Международный год сохранения ледников
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
              Мониторинг ледников{" "}
              <span className="text-glacier">Таджикистана</span>
            </h1>

            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
              Цифровая платформа визуализации состояния ледников страны, 
              владеющей <span className="font-semibold text-foreground">52% запасов питьевой воды</span> Центральной Азии. 
              Поддерживаем инициативу Президента Эмомали Рахмона о сохранении ледников.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-glacier text-background hover:bg-glacier-dark">
                <Link href="/atlas">
                  Исследовать атлас
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-transparent">
                <Link href="/simulator">
                  <Play className="mr-2 h-4 w-4" />
                  Симулятор прогноза
                </Link>
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div>
                <p className="text-3xl font-bold text-foreground">10 000+</p>
                <p className="text-sm text-muted-foreground">Ледников</p>
              </div>
              <div className="h-8 w-px bg-border" />
              <div>
                <p className="text-3xl font-bold text-foreground">460 км³</p>
                <p className="text-sm text-muted-foreground">Запасы воды</p>
              </div>
              <div className="h-8 w-px bg-border" />
              <div>
                <p className="text-3xl font-bold text-foreground">93%</p>
                <p className="text-sm text-muted-foreground">Горный рельеф</p>
              </div>
            </div>
          </div>

          <div className="relative">
            {/* Visualization placeholder */}
            <div className="relative aspect-square">
              {/* Animated circles representing glaciers */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative h-full w-full">
                  {/* Outer ring */}
                  <div className="absolute inset-0 rounded-full border border-glacier/20 animate-[pulse_4s_ease-in-out_infinite]" />
                  <div className="absolute inset-[10%] rounded-full border border-glacier/30 animate-[pulse_3s_ease-in-out_infinite_0.5s]" />
                  <div className="absolute inset-[20%] rounded-full border border-glacier/40 animate-[pulse_2s_ease-in-out_infinite_1s]" />
                  
                  {/* Center content */}
                  <div className="absolute inset-[30%] flex flex-col items-center justify-center rounded-full bg-glacier/10 backdrop-blur-sm">
                    <div className="text-center">
                      <p className="text-4xl font-bold text-glacier">77 км</p>
                      <p className="text-sm text-muted-foreground">Ледник Федченко</p>
                      <p className="mt-2 text-xs text-muted-foreground">
                        Крупнейший ледник<br />вне полярных регионов
                      </p>
                    </div>
                  </div>

                  {/* Glacier markers */}
                  {[
                    { top: "15%", left: "50%", name: "Гармо" },
                    { top: "30%", left: "80%", name: "Зеравшан" },
                    { top: "70%", left: "75%", name: "Танымас" },
                    { top: "85%", left: "45%", name: "Сугран" },
                    { top: "65%", left: "15%", name: "Фортамбек" },
                    { top: "25%", left: "20%", name: "Грумм-Гржимайло" },
                  ].map((marker, i) => (
                    <div
                      key={marker.name}
                      className="absolute flex items-center gap-2"
                      style={{ top: marker.top, left: marker.left, transform: "translate(-50%, -50%)" }}
                    >
                      <div 
                        className="h-3 w-3 rounded-full bg-glacier shadow-lg shadow-glacier/50"
                        style={{ animationDelay: `${i * 0.2}s` }}
                      />
                      <span className="hidden whitespace-nowrap text-xs text-muted-foreground lg:block">
                        {marker.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
