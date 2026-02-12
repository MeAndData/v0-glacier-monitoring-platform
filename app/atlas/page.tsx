"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { GlacierMap } from "@/components/glacier-map";
import { GlacierCard } from "@/components/glacier-card";
import { GlacierDetail } from "@/components/glacier-detail";
import { GLACIERS, TAJIKISTAN_STATS, type Glacier } from "@/lib/glacier-data";
import { Search, Filter, Mountain, Droplets, Ruler } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function AtlasPage() {
  const [selectedGlacier, setSelectedGlacier] = useState<Glacier | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterBasin, setFilterBasin] = useState<string | null>(null);

  const basins = [...new Set(GLACIERS.map((g) => g.basin))];

  const filteredGlaciers = GLACIERS.filter((glacier) => {
    const matchesSearch =
      glacier.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      glacier.nameEn.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesBasin = !filterBasin || glacier.basin === filterBasin;
    return matchesSearch && matchesBasin;
  });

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
                  Виртуальный атлас ледников
                </h1>
                <p className="mt-2 text-muted-foreground">
                  Интерактивная карта {TAJIKISTAN_STATS.totalGlaciers.toLocaleString()}+ ледников Таджикистана
                </p>
              </div>
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-2">
                  <Mountain className="h-5 w-5 text-glacier" />
                  <div>
                    <p className="text-2xl font-bold text-foreground">{TAJIKISTAN_STATS.glacierArea.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">км² площади</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Droplets className="h-5 w-5 text-glacier" />
                  <div>
                    <p className="text-2xl font-bold text-foreground">{TAJIKISTAN_STATS.totalWaterReserves}</p>
                    <p className="text-xs text-muted-foreground">км³ воды</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Ruler className="h-5 w-5 text-glacier" />
                  <div>
                    <p className="text-2xl font-bold text-foreground">77</p>
                    <p className="text-xs text-muted-foreground">км (Федченко)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Map */}
            <div className="lg:col-span-2">
              <GlacierMap
                selectedGlacier={selectedGlacier}
                onGlacierSelect={setSelectedGlacier}
              />

              {/* Selected glacier detail */}
              {selectedGlacier && (
                <div className="mt-6">
                  <GlacierDetail
                    glacier={selectedGlacier}
                    onClose={() => setSelectedGlacier(null)}
                  />
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Search and filter */}
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Поиск ледников..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button
                    variant={filterBasin === null ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFilterBasin(null)}
                    className={filterBasin === null ? "bg-glacier text-background hover:bg-glacier-dark" : "bg-transparent"}
                  >
                    Все
                  </Button>
                  {basins.map((basin) => (
                    <Button
                      key={basin}
                      variant={filterBasin === basin ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFilterBasin(basin)}
                      className={filterBasin === basin ? "bg-glacier text-background hover:bg-glacier-dark" : "bg-transparent"}
                    >
                      {basin}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Glacier list */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-foreground">
                    Ледники ({filteredGlaciers.length})
                  </h3>
                  <Filter className="h-4 w-4 text-muted-foreground" />
                </div>

                <div className="max-h-[600px] space-y-3 overflow-y-auto pr-2">
                  {filteredGlaciers.map((glacier) => (
                    <GlacierCard
                      key={glacier.id}
                      glacier={glacier}
                      isSelected={selectedGlacier?.id === glacier.id}
                      onClick={() => setSelectedGlacier(glacier)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
