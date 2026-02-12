"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { GLACIERS, FEDCHENKO_RETREAT, TAJIKISTAN_STATS } from "@/lib/glacier-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Brain,
  Satellite,
  TrendingDown,
  Calendar,
  Ruler,
  AreaChart,
  Droplets,
  Clock,
  Play,
  RotateCcw,
} from "lucide-react";
import {
  Line,
  LineChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Area,
  AreaChart as RechartsAreaChart,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

// Historical data for Fedchenko glacier
const fedchenkoHistoricalData = [
  { year: 1950, area: 744, length: 78, volume: 159 },
  { year: 1960, area: 735, length: 77.8, volume: 156 },
  { year: 1970, area: 725, length: 77.5, volume: 153 },
  { year: 1980, area: 718, length: 77.3, volume: 151 },
  { year: 1990, area: 712, length: 77.1, volume: 149 },
  { year: 2000, area: 705, length: 77.0, volume: 147 },
  { year: 2010, area: 702, length: 76.9, volume: 145 },
  { year: 2020, area: 700, length: 77.0, volume: 144 },
  { year: 2025, area: 700, length: 77.0, volume: 144 },
];

// Satellite imagery timeline simulation
const satelliteTimeline = [
  { year: 1985, source: "Landsat 5", coverage: "30m resolution" },
  { year: 1999, source: "Landsat 7", coverage: "15m panchromatic" },
  { year: 2013, source: "Landsat 8", coverage: "30m multispectral" },
  { year: 2015, source: "Sentinel-2", coverage: "10m resolution" },
  { year: 2021, source: "Landsat 9", coverage: "30m + thermal" },
];

export default function AnalysisPage() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState(0);
  const [selectedYear, setSelectedYear] = useState(2025);

  const runAnalysis = () => {
    setIsAnalyzing(true);
    setAnalysisStep(0);

    const steps = [1, 2, 3, 4, 5];
    steps.forEach((step, index) => {
      setTimeout(() => {
        setAnalysisStep(step);
        if (step === 5) {
          setTimeout(() => setIsAnalyzing(false), 1000);
        }
      }, (index + 1) * 800);
    });
  };

  const resetAnalysis = () => {
    setIsAnalyzing(false);
    setAnalysisStep(0);
  };

  const glacierColor = "#4BB4DC";
  const volumeColor = "#60A5FA";
  const alertColor = "#EF4444";

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        {/* Hero */}
        <section className="border-b border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-glacier/10 px-3 py-1 text-sm text-glacier">
                  <Brain className="h-4 w-4" />
                  GlacierAI
                </div>
                <h1 className="text-3xl font-bold text-foreground">
                  ИИ-анализатор деградации ледников
                </h1>
                <p className="mt-2 text-muted-foreground">
                  Оценка скорости таяния на основе исторических данных и спутниковых снимков
                </p>
              </div>
              <div className="flex gap-3">
                <Button
                  onClick={runAnalysis}
                  disabled={isAnalyzing}
                  className="bg-glacier text-background hover:bg-glacier-dark"
                >
                  <Play className="mr-2 h-4 w-4" />
                  Запустить анализ
                </Button>
                <Button variant="outline" onClick={resetAnalysis} className="bg-transparent">
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Сброс
                </Button>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
          {/* Analysis steps */}
          <div className="mb-8 rounded-xl border border-border bg-card p-6">
            <h2 className="mb-6 text-lg font-semibold text-foreground">Процесс анализа</h2>
            <div className="grid gap-4 sm:grid-cols-5">
              {[
                { step: 1, name: "Загрузка данных", icon: Satellite },
                { step: 2, name: "Обработка снимков", icon: Brain },
                { step: 3, name: "Сегментация", icon: AreaChart },
                { step: 4, name: "Сравнение контуров", icon: Ruler },
                { step: 5, name: "Генерация отчёта", icon: TrendingDown },
              ].map(({ step, name, icon: Icon }) => (
                <div
                  key={step}
                  className={`relative rounded-lg border p-4 transition-all ${
                    analysisStep >= step
                      ? "border-glacier bg-glacier/10"
                      : "border-border bg-background"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-full ${
                        analysisStep >= step
                          ? "bg-glacier text-background"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {analysisStep >= step ? (
                        <Icon className="h-4 w-4" />
                      ) : (
                        <span className="text-sm">{step}</span>
                      )}
                    </div>
                    <span
                      className={`text-sm font-medium ${
                        analysisStep >= step ? "text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {name}
                    </span>
                  </div>
                  {analysisStep === step && isAnalyzing && (
                    <div className="absolute bottom-0 left-0 h-1 w-full overflow-hidden rounded-b-lg bg-glacier/20">
                      <div className="h-full w-1/2 animate-[shimmer_1s_ease-in-out_infinite] bg-glacier" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Fedchenko Analysis */}
          <div className="mb-8 grid gap-6 lg:grid-cols-2">
            {/* Historical chart */}
            <Card>
              <CardHeader>
                <CardTitle>Динамика ледника Федченко</CardTitle>
                <CardDescription>
                  Изменение площади за 75 лет наблюдений
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    area: {
                      label: "Площадь (км²)",
                      color: glacierColor,
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsAreaChart data={fedchenkoHistoricalData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                      <XAxis dataKey="year" stroke="rgba(255,255,255,0.5)" fontSize={12} />
                      <YAxis stroke="rgba(255,255,255,0.5)" fontSize={12} domain={[690, 750]} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Area
                        type="monotone"
                        dataKey="area"
                        stroke={glacierColor}
                        fill={glacierColor}
                        fillOpacity={0.3}
                        name="Площадь км²"
                      />
                    </RechartsAreaChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* Volume chart */}
            <Card>
              <CardHeader>
                <CardTitle>Потеря объёма льда</CardTitle>
                <CardDescription>
                  Изменение объёма ледника Федченко (км³)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    volume: {
                      label: "Объём (км³)",
                      color: volumeColor,
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={fedchenkoHistoricalData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                      <XAxis dataKey="year" stroke="rgba(255,255,255,0.5)" fontSize={12} />
                      <YAxis stroke="rgba(255,255,255,0.5)" fontSize={12} domain={[140, 165]} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Line
                        type="monotone"
                        dataKey="volume"
                        stroke={volumeColor}
                        strokeWidth={2}
                        dot={{ fill: volumeColor }}
                        name="Объём км³"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>

          {/* Key findings */}
          <div className="mb-8">
            <h2 className="mb-6 text-lg font-semibold text-foreground">
              Результаты анализа: Ледник Федченко
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription className="flex items-center gap-2">
                    <Ruler className="h-4 w-4" />
                    Сокращение длины
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-destructive">
                    -{FEDCHENKO_RETREAT.lengthLoss} км
                  </p>
                  <p className="text-xs text-muted-foreground">за {FEDCHENKO_RETREAT.yearsObserved} лет</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardDescription className="flex items-center gap-2">
                    <AreaChart className="h-4 w-4" />
                    Потеря площади
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-destructive">
                    -{FEDCHENKO_RETREAT.areaLoss} км²
                  </p>
                  <p className="text-xs text-muted-foreground">от исходной площади</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardDescription className="flex items-center gap-2">
                    <Droplets className="h-4 w-4" />
                    Потеря объёма
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-destructive">
                    -{FEDCHENKO_RETREAT.volumeLoss} км³
                  </p>
                  <p className="text-xs text-muted-foreground">пресной воды</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardDescription className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    Скорость отступления
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-destructive">
                    {FEDCHENKO_RETREAT.retreatRate} м/год
                  </p>
                  <p className="text-xs text-muted-foreground">средняя скорость</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Satellite data sources */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Satellite className="h-5 w-5 text-glacier" />
                Источники спутниковых данных
              </CardTitle>
              <CardDescription>
                Хронология доступных снимков для анализа
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-4 top-0 h-full w-0.5 bg-border" />

                <div className="space-y-6">
                  {satelliteTimeline.map((item, index) => (
                    <div key={item.year} className="relative flex gap-6 pl-12">
                      {/* Dot */}
                      <div className="absolute left-2.5 top-1 h-3 w-3 rounded-full bg-glacier" />

                      <div className="flex-1 rounded-lg border border-border bg-background p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-semibold text-foreground">{item.source}</p>
                            <p className="text-sm text-muted-foreground">{item.coverage}</p>
                          </div>
                          <span className="rounded-full bg-glacier/10 px-3 py-1 text-sm font-medium text-glacier">
                            {item.year}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-lg border border-glacier/30 bg-glacier/5 p-4">
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">Рекомендация:</span> Для анализа 
                  используйте бесплатные данные Sentinel-2 через платформу{" "}
                  <a 
                    href="https://scihub.copernicus.eu/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-glacier underline"
                  >
                    Copernicus Open Access Hub
                  </a>{" "}
                  или{" "}
                  <a 
                    href="https://earthengine.google.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-glacier underline"
                  >
                    Google Earth Engine
                  </a>{" "}
                  (бесплатно для исследователей).
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
