"use client";

import { StatsCard } from "./stats-card";
import { TAJIKISTAN_STATS } from "@/lib/glacier-data";
import {
  Snowflake,
  Droplets,
  Mountain,
  Users,
  Waves,
  Globe,
} from "lucide-react";

export function DashboardStats() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <StatsCard
        title="Всего ледников"
        value={TAJIKISTAN_STATS.totalGlaciers.toLocaleString()}
        description="Крупнейшая сеть ледников в Центральной Азии"
        icon={Snowflake}
      />
      <StatsCard
        title="Площадь оледенения"
        value={TAJIKISTAN_STATS.glacierArea.toLocaleString()}
        unit="км²"
        description={`${TAJIKISTAN_STATS.glacierAreaPercentage}% территории страны`}
        icon={Mountain}
      />
      <StatsCard
        title="Запасы пресной воды"
        value={TAJIKISTAN_STATS.totalWaterReserves}
        unit="км³"
        description="Стратегический ресурс Центральной Азии"
        icon={Droplets}
      />
      <StatsCard
        title="Вода на душу населения"
        value={TAJIKISTAN_STATS.waterPerCapita.toLocaleString()}
        unit="м³"
        description="Один из высочайших показателей в мире"
        icon={Users}
      />
      <StatsCard
        title="Доля в стоке рек"
        value={TAJIKISTAN_STATS.glacierFlowContribution}
        unit="%"
        description="Ледники обеспечивают четверть годового стока"
        icon={Waves}
        trend="down"
        trendValue="-3% к 2034"
      />
      <StatsCard
        title="Доля воды Центральной Азии"
        value={TAJIKISTAN_STATS.centralAsiaWaterShare}
        unit="%"
        description="Таджикистан - водонапорная башня региона"
        icon={Globe}
      />
    </div>
  );
}
