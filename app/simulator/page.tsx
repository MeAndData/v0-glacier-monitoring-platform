"use client";

import { useState, useMemo } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import {
  CLIMATE_SCENARIOS,
  RIVER_BASINS,
  TAJIKISTAN_STATS,
  type ClimateScenario,
} from "@/lib/glacier-data";
import {
  Line,
  LineChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart,
  Bar,
  BarChart,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Thermometer, Droplets, AlertTriangle, TrendingDown, Users } from "lucide-react";

// Generate projection data based on scenario
function generateProjectionData(scenario: ClimateScenario) {
  const baseYear = 2025;
  const endYear = 2034;
  const baseWater = TAJIKISTAN_STATS.waterPerCapita;
  const baseGlacierArea = TAJIKISTAN_STATS.glacierArea;

  const data = [];
  for (let year = baseYear; year <= endYear; year++) {
    const yearIndex = year - baseYear;
    const progress = yearIndex / (endYear - baseYear);

    // Calculate gradual changes
    const glacierLoss = scenario.glacierLossPercent * progress;
    const waterChange = scenario.waterFlowChange * progress;
    const tempIncrease = scenario.tempIncrease * progress;

    data.push({
      year,
      glacierArea: Math.round(baseGlacierArea * (1 - glacierLoss / 100)),
      waterPerCapita: Math.round(baseWater * (1 + waterChange / 100)),
      tempChange: +(tempIncrease).toFixed(2),
      glacierLossPercent: +(glacierLoss).toFixed(1),
    });
  }
  return data;
}

// Generate river flow data
function generateRiverFlowData(scenario: ClimateScenario) {
  return RIVER_BASINS.map((river) => {
    const baseFlow = river.annualFlow;
    const glacierImpact = (river.glacierContribution / 100) * (scenario.waterFlowChange / 100);
    return {
      name: river.name,
      currentFlow: baseFlow,
      projectedFlow: +(baseFlow * (1 + glacierImpact)).toFixed(2),
      glacierContribution: river.glacierContribution,
    };
  });
}

export default function SimulatorPage() {
  const [selectedScenario, setSelectedScenario] = useState<ClimateScenario>(
    CLIMATE_SCENARIOS[1] // Moderate by default
  );
  const [yearRange, setYearRange] = useState([2034]);

  const projectionData = useMemo(
    () => generateProjectionData(selectedScenario),
    [selectedScenario]
  );

  const riverFlowData = useMemo(
    () => generateRiverFlowData(selectedScenario),
    [selectedScenario]
  );

  const targetYear = yearRange[0];
  const targetYearData = projectionData.find((d) => d.year === targetYear) || projectionData[projectionData.length - 1];

  // Color configurations
  const glacierColor = "#4BB4DC";
  const waterColor = "#60A5FA";
  const tempColor = "#EF4444";

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        {/* Hero */}
        <section className="border-b border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">
                  Симулятор Water Security 2025-2034
                </h1>
                <p className="mt-2 text-muted-foreground">
                  Прогнозирование стока {TAJIKISTAN_STATS.totalRivers} рек Таджикистана в зависимости от сценариев изменения климата
                </p>
              </div>
              <div className="rounded-lg border border-accent/30 bg-accent/10 px-4 py-2">
                <p className="text-sm text-accent">Запасы ледников в 13 раз превышают годовой сток рек</p>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
          {/* Scenario selector */}
          <div className="mb-8">
            <h2 className="mb-4 text-lg font-semibold text-foreground">Выберите климатический сценарий</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CLIMATE_SCENARIOS.map((scenario) => (
                <button
                  key={scenario.id}
                  type="button"
                  onClick={() => setSelectedScenario(scenario)}
                  className={`rounded-xl border p-4 text-left transition-all ${
                    selectedScenario.id === scenario.id
                      ? "border-glacier bg-glacier/10"
                      : "border-border bg-card hover:border-glacier/50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-foreground">{scenario.name}</span>
                    <span className={`text-sm font-bold ${
                      scenario.tempIncrease <= 1.5 ? "text-glacier" : 
                      scenario.tempIncrease <= 2 ? "text-accent" : "text-destructive"
                    }`}>
                      +{scenario.tempIncrease}°C
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">{scenario.description}</p>
                  <div className="mt-3 flex items-center gap-4 text-xs">
                    <span className="text-destructive">-{scenario.glacierLossPercent}% ледников</span>
                    <span className="text-water">{scenario.waterFlowChange}% стока</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Year slider */}
          <div className="mb-8 rounded-xl border border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Прогноз на год: {targetYear}</h3>
              <span className="text-sm text-muted-foreground">2025 - 2034</span>
            </div>
            <Slider
              value={yearRange}
              onValueChange={setYearRange}
              min={2025}
              max={2034}
              step={1}
              className="mt-4"
            />
          </div>

          {/* Key metrics */}
          <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardDescription className="flex items-center gap-2">
                  <Thermometer className="h-4 w-4" />
                  Повышение температуры
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className={`text-3xl font-bold ${
                  targetYearData.tempChange <= 1.5 ? "text-glacier" : 
                  targetYearData.tempChange <= 2 ? "text-accent" : "text-destructive"
                }`}>
                  +{targetYearData.tempChange}°C
                </p>
                <p className="text-xs text-muted-foreground">к {targetYear} году</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription className="flex items-center gap-2">
                  <TrendingDown className="h-4 w-4" />
                  Потеря площади ледников
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-destructive">
                  -{targetYearData.glacierLossPercent}%
                </p>
                <p className="text-xs text-muted-foreground">
                  {TAJIKISTAN_STATS.glacierArea - targetYearData.glacierArea} км² утеряно
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription className="flex items-center gap-2">
                  <Droplets className="h-4 w-4" />
                  Площадь оледенения
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-glacier">
                  {targetYearData.glacierArea.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground">км² к {targetYear}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Вода на душу населения
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-foreground">
                  {targetYearData.waterPerCapita.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground">м³/год к {targetYear}</p>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Glacier area projection */}
            <Card>
              <CardHeader>
                <CardTitle>Прогноз площади оледенения</CardTitle>
                <CardDescription>
                  Динамика изменения площади ледников (км²)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    glacierArea: {
                      label: "Площадь ледников",
                      color: glacierColor,
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={projectionData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                      <XAxis dataKey="year" stroke="rgba(255,255,255,0.5)" fontSize={12} />
                      <YAxis stroke="rgba(255,255,255,0.5)" fontSize={12} domain={['auto', 'auto']} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Area
                        type="monotone"
                        dataKey="glacierArea"
                        stroke={glacierColor}
                        fill={glacierColor}
                        fillOpacity={0.3}
                        name="Площадь ледников"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* Temperature projection */}
            <Card>
              <CardHeader>
                <CardTitle>Прогноз роста температуры</CardTitle>
                <CardDescription>
                  Среднее повышение температуры (°C)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    tempChange: {
                      label: "Изменение температуры",
                      color: tempColor,
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={projectionData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                      <XAxis dataKey="year" stroke="rgba(255,255,255,0.5)" fontSize={12} />
                      <YAxis stroke="rgba(255,255,255,0.5)" fontSize={12} domain={[0, 'auto']} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Line
                        type="monotone"
                        dataKey="tempChange"
                        stroke={tempColor}
                        strokeWidth={2}
                        dot={{ fill: tempColor }}
                        name="Изменение °C"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* River flow comparison */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Влияние на сток рек</CardTitle>
                <CardDescription>
                  Сравнение текущего и прогнозируемого стока основных рек (км³/год)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    currentFlow: {
                      label: "Текущий сток",
                      color: glacierColor,
                    },
                    projectedFlow: {
                      label: "Прогноз " + targetYear,
                      color: waterColor,
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={riverFlowData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                      <XAxis type="number" stroke="rgba(255,255,255,0.5)" fontSize={12} />
                      <YAxis dataKey="name" type="category" stroke="rgba(255,255,255,0.5)" fontSize={12} width={100} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Legend />
                      <Bar dataKey="currentFlow" fill={glacierColor} name="Текущий сток" />
                      <Bar dataKey="projectedFlow" fill={waterColor} name={`Прогноз ${targetYear}`} />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>

          {/* Warning section */}
          {selectedScenario.tempIncrease >= 2 && (
            <div className="mt-8 rounded-xl border border-destructive/30 bg-destructive/5 p-6">
              <div className="flex items-start gap-4">
                <AlertTriangle className="h-6 w-6 flex-shrink-0 text-destructive" />
                <div>
                  <h3 className="font-semibold text-destructive">Предупреждение: риск катастрофического маловодья</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    При повышении температуры на {selectedScenario.tempIncrease}°C тысячи малых ледников могут полностью исчезнуть. 
                    Это создаст риск катастрофического маловодья для {TAJIKISTAN_STATS.totalRivers} рек Таджикистана 
                    и поставит под угрозу водоснабжение всей Центральной Азии, где Таджикистан обеспечивает {TAJIKISTAN_STATS.centralAsiaWaterShare}% пресной воды.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
