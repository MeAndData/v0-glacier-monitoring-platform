"use client";

import { FEDCHENKO_RETREAT } from "@/lib/glacier-data";
import { TrendingDown, Clock, Ruler, AreaChart } from "lucide-react";

export function FedchenkoHighlight() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-card">
      {/* Background pattern */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(75,180,220,0.3) 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-destructive/10 px-3 py-1 text-sm text-destructive">
              <TrendingDown className="h-4 w-4" />
              Деградация ледника
            </div>

            <h2 className="text-3xl font-bold text-foreground">
              Ледник Федченко: сигнал тревоги
            </h2>

            <p className="text-lg leading-relaxed text-muted-foreground">
              Крупнейший ледник Памира демонстрирует устойчивую тенденцию к сокращению. 
              За последние 70-80 лет его площадь уменьшилась на{" "}
              <span className="font-semibold text-destructive">44 км²</span>, 
              а объём сократился на{" "}
              <span className="font-semibold text-destructive">15 км³</span>.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg border border-border bg-background p-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Ruler className="h-4 w-4" />
                  <span className="text-sm">Сокращение длины</span>
                </div>
                <p className="mt-2 text-2xl font-bold text-destructive">
                  {FEDCHENKO_RETREAT.lengthLoss} км
                </p>
              </div>
              <div className="rounded-lg border border-border bg-background p-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span className="text-sm">Скорость отступления</span>
                </div>
                <p className="mt-2 text-2xl font-bold text-destructive">
                  {FEDCHENKO_RETREAT.retreatRate} м/год
                </p>
              </div>
              <div className="rounded-lg border border-border bg-background p-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <AreaChart className="h-4 w-4" />
                  <span className="text-sm">Потеря площади</span>
                </div>
                <p className="mt-2 text-2xl font-bold text-destructive">
                  {FEDCHENKO_RETREAT.areaLoss} км²
                </p>
              </div>
              <div className="rounded-lg border border-border bg-background p-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <TrendingDown className="h-4 w-4" />
                  <span className="text-sm">Потеря объёма</span>
                </div>
                <p className="mt-2 text-2xl font-bold text-destructive">
                  {FEDCHENKO_RETREAT.volumeLoss} км³
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            {/* Visualization of glacier retreat */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-background p-6">
              <div className="absolute inset-0 flex items-center justify-center">
                <svg viewBox="0 0 400 300" className="h-full w-full">
                  {/* Grid lines */}
                  {[...Array(6)].map((_, i) => (
                    <line
                      key={`h-${i}`}
                      x1="40"
                      y1={40 + i * 40}
                      x2="380"
                      y2={40 + i * 40}
                      stroke="currentColor"
                      strokeOpacity="0.1"
                      strokeWidth="1"
                    />
                  ))}
                  {[...Array(8)].map((_, i) => (
                    <line
                      key={`v-${i}`}
                      x1={40 + i * 50}
                      y1="40"
                      x2={40 + i * 50}
                      y2="260"
                      stroke="currentColor"
                      strokeOpacity="0.1"
                      strokeWidth="1"
                    />
                  ))}

                  {/* Historical glacier outline (larger) */}
                  <path
                    d="M60 180 Q120 100 200 80 Q280 60 340 100 Q360 140 340 180 Q300 220 200 240 Q100 260 60 180"
                    fill="rgba(75,180,220,0.1)"
                    stroke="rgba(75,180,220,0.3)"
                    strokeWidth="2"
                    strokeDasharray="8 4"
                  />

                  {/* Current glacier outline (smaller) */}
                  <path
                    d="M80 175 Q130 110 200 95 Q265 80 320 115 Q335 145 320 175 Q285 205 200 220 Q115 235 80 175"
                    fill="rgba(75,180,220,0.3)"
                    stroke="rgb(75,180,220)"
                    strokeWidth="2"
                  />

                  {/* Labels */}
                  <text x="200" y="160" textAnchor="middle" className="fill-foreground text-xs font-medium">
                    Федченко
                  </text>
                  <text x="340" y="50" textAnchor="end" className="fill-muted-foreground text-[10px]">
                    1950 (контур)
                  </text>
                  <text x="340" y="65" textAnchor="end" className="fill-glacier text-[10px]">
                    2025 (текущий)
                  </text>

                  {/* Retreat arrows */}
                  <g className="animate-pulse">
                    <path d="M140 120 L155 135" stroke="rgb(239,68,68)" strokeWidth="2" markerEnd="url(#arrowhead)" />
                    <path d="M260 100 L245 115" stroke="rgb(239,68,68)" strokeWidth="2" markerEnd="url(#arrowhead)" />
                    <path d="M300 160 L280 160" stroke="rgb(239,68,68)" strokeWidth="2" markerEnd="url(#arrowhead)" />
                  </g>

                  <defs>
                    <marker id="arrowhead" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                      <polygon points="0 0, 6 3, 0 6" fill="rgb(239,68,68)" />
                    </marker>
                  </defs>
                </svg>
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-muted-foreground">
                <span>Сравнение контуров 1950-2025</span>
                <span className="text-destructive">-44 км²</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
