// Glacier data for Tajikistan based on scientific sources
export interface Glacier {
  id: string;
  name: string;
  nameEn: string;
  lat: number;
  lng: number;
  length: number; // km
  width?: number; // km
  thickness?: number; // m
  area: number; // km²
  volume?: number; // km³
  elevation?: number; // m
  retreat?: number; // m per year
  basin: string;
  description: string;
}

export interface RiverBasin {
  id: string;
  name: string;
  nameEn: string;
  glacierContribution: number; // percentage
  annualFlow: number; // km³
}

export const TAJIKISTAN_STATS = {
  totalGlaciers: 10000,
  glacierArea: 8500, // km²
  glacierAreaPercentage: 6,
  mountainPercentage: 93,
  totalWaterReserves: 460, // km³
  waterPerCapita: 12000, // m³
  totalRivers: 947,
  centralAsiaWaterShare: 52, // percentage
  glacierFlowContribution: 25, // percentage of annual river flow
};

export const FEDCHENKO_RETREAT = {
  lengthLoss: 1, // km over 70-80 years
  volumeLoss: 15, // km³
  areaLoss: 44, // km²
  retreatRate: 16, // m per year
  yearsObserved: 75,
};

export const GLACIERS: Glacier[] = [
  {
    id: "fedchenko",
    name: "Ледник Федченко",
    nameEn: "Fedchenko Glacier",
    lat: 38.9,
    lng: 72.2,
    length: 77,
    width: 3.1,
    thickness: 1000,
    area: 700,
    volume: 144,
    elevation: 6280,
    retreat: 16,
    basin: "Вандж",
    description: "Крупнейший ледник Таджикистана и второй по величине в мире среди ледников, расположенных вне полярных регионов. Толщина льда достигает 1000-1800 метров.",
  },
  {
    id: "zeravshan",
    name: "Ледник Зеравшан",
    nameEn: "Zeravshan Glacier",
    lat: 39.5,
    lng: 70.3,
    length: 25,
    area: 135,
    elevation: 4800,
    retreat: 12,
    basin: "Зеравшан",
    description: "Исток реки Зеравшан, важнейший источник воды для Узбекистана и северо-западного Таджикистана.",
  },
  {
    id: "grumm-grzhimailo",
    name: "Ледник Грумм-Гржимайло",
    nameEn: "Grumm-Grzhimailo Glacier",
    lat: 38.7,
    lng: 72.5,
    length: 37,
    area: 142.9,
    elevation: 5500,
    retreat: 14,
    basin: "Вандж",
    description: "Один из крупнейших ледников Памира, расположен в системе Федченко.",
  },
  {
    id: "garmo",
    name: "Ледник Гармо",
    nameEn: "Garmo Glacier",
    lat: 38.85,
    lng: 71.95,
    length: 27,
    area: 114.6,
    elevation: 5000,
    retreat: 10,
    basin: "Вандж",
    description: "Крупный ледник на северном склоне пика Коммунизма (ныне пик Исмоила Сомони).",
  },
  {
    id: "fortambek",
    name: "Ледник Фортамбек",
    nameEn: "Fortambek Glacier",
    lat: 38.9,
    lng: 71.8,
    length: 15,
    area: 45,
    elevation: 4600,
    retreat: 8,
    basin: "Муксу",
    description: "Известный ледник, популярный среди альпинистов как база для восхождений.",
  },
  {
    id: "bivachny",
    name: "Ледник Бивачный",
    nameEn: "Bivachny Glacier",
    lat: 38.95,
    lng: 72.1,
    length: 24,
    area: 80,
    elevation: 5200,
    retreat: 11,
    basin: "Вандж",
    description: "Приток ледника Федченко, расположен в системе пика Революции.",
  },
  {
    id: "tanimas",
    name: "Ледник Танымас",
    nameEn: "Tanimas Glacier",
    lat: 38.85,
    lng: 72.45,
    length: 21,
    area: 68,
    elevation: 5100,
    retreat: 9,
    basin: "Вандж",
    description: "Крупный приток ледниковой системы Федченко.",
  },
  {
    id: "sugran",
    name: "Ледник Сугран",
    nameEn: "Sugran Glacier",
    lat: 39.0,
    lng: 71.65,
    length: 18,
    area: 52,
    elevation: 4800,
    retreat: 10,
    basin: "Муксу",
    description: "Один из ледников бассейна реки Муксу в центральном Памире.",
  },
];

export const RIVER_BASINS: RiverBasin[] = [
  { id: "amudarya", name: "Амударья", nameEn: "Amu Darya", glacierContribution: 30, annualFlow: 79 },
  { id: "zeravshan", name: "Зеравшан", nameEn: "Zeravshan", glacierContribution: 35, annualFlow: 5.1 },
  { id: "kafirnigan", name: "Кофарнихон", nameEn: "Kafirnigan", glacierContribution: 20, annualFlow: 5.4 },
  { id: "vandj", name: "Вандж", nameEn: "Vandj", glacierContribution: 45, annualFlow: 3.2 },
  { id: "gunt", name: "Гунт", nameEn: "Gunt", glacierContribution: 40, annualFlow: 2.8 },
];

// Climate scenarios for water security simulation
export interface ClimateScenario {
  id: string;
  name: string;
  tempIncrease: number; // °C by 2034
  glacierLossPercent: number;
  waterFlowChange: number; // percentage
  description: string;
}

export const CLIMATE_SCENARIOS: ClimateScenario[] = [
  {
    id: "optimistic",
    name: "Оптимистичный",
    tempIncrease: 1.0,
    glacierLossPercent: 5,
    waterFlowChange: -3,
    description: "Эффективные меры по сокращению выбросов CO₂ приняты всеми странами.",
  },
  {
    id: "moderate",
    name: "Умеренный",
    tempIncrease: 1.5,
    glacierLossPercent: 12,
    waterFlowChange: -8,
    description: "Частичное выполнение Парижского соглашения.",
  },
  {
    id: "pessimistic",
    name: "Пессимистичный",
    tempIncrease: 2.0,
    glacierLossPercent: 20,
    waterFlowChange: -15,
    description: "Текущие тенденции выбросов сохраняются.",
  },
  {
    id: "catastrophic",
    name: "Катастрофический",
    tempIncrease: 3.0,
    glacierLossPercent: 35,
    waterFlowChange: -25,
    description: "Отсутствие глобальных мер, ускорение потепления.",
  },
];
