"use client";

import type { Glacier } from "@/lib/glacier-data";
import { Button } from "@/components/ui/button";
import { X, MapPin, Ruler, Mountain, ArrowDown, Droplets, Info } from "lucide-react";

interface GlacierDetailProps {
  glacier: Glacier;
  onClose: () => void;
}

export function GlacierDetail({ glacier, onClose }: GlacierDetailProps) {
  return (
    <div className="rounded-xl border border-glacier/30 bg-card p-6">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-bold text-foreground">{glacier.name}</h2>
          <p className="text-sm text-muted-foreground">{glacier.nameEn}</p>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose} className="bg-transparent">
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-border bg-background p-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Ruler className="h-4 w-4" />
            <span className="text-sm">Длина</span>
          </div>
          <p className="mt-1 text-2xl font-bold text-foreground">{glacier.length} км</p>
        </div>

        {glacier.width && (
          <div className="rounded-lg border border-border bg-background p-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Ruler className="h-4 w-4" />
              <span className="text-sm">Ширина</span>
            </div>
            <p className="mt-1 text-2xl font-bold text-foreground">{glacier.width} км</p>
          </div>
        )}

        <div className="rounded-lg border border-border bg-background p-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Mountain className="h-4 w-4" />
            <span className="text-sm">Площадь</span>
          </div>
          <p className="mt-1 text-2xl font-bold text-foreground">{glacier.area} км²</p>
        </div>

        {glacier.volume && (
          <div className="rounded-lg border border-border bg-background p-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Droplets className="h-4 w-4" />
              <span className="text-sm">Объём льда</span>
            </div>
            <p className="mt-1 text-2xl font-bold text-foreground">{glacier.volume} км³</p>
          </div>
        )}

        {glacier.thickness && (
          <div className="rounded-lg border border-border bg-background p-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <ArrowDown className="h-4 w-4" />
              <span className="text-sm">Толщина льда</span>
            </div>
            <p className="mt-1 text-2xl font-bold text-foreground">{glacier.thickness} м</p>
          </div>
        )}

        {glacier.elevation && (
          <div className="rounded-lg border border-border bg-background p-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span className="text-sm">Высота</span>
            </div>
            <p className="mt-1 text-2xl font-bold text-foreground">{glacier.elevation} м</p>
          </div>
        )}

        {glacier.retreat && (
          <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4">
            <div className="flex items-center gap-2 text-destructive">
              <ArrowDown className="h-4 w-4" />
              <span className="text-sm">Скорость отступления</span>
            </div>
            <p className="mt-1 text-2xl font-bold text-destructive">{glacier.retreat} м/год</p>
          </div>
        )}

        <div className="rounded-lg border border-border bg-background p-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span className="text-sm">Бассейн реки</span>
          </div>
          <p className="mt-1 text-lg font-semibold text-glacier">{glacier.basin}</p>
        </div>
      </div>

      <div className="mt-6 rounded-lg border border-border bg-background p-4">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Info className="h-4 w-4" />
          <span className="text-sm font-medium">Описание</span>
        </div>
        <p className="mt-2 leading-relaxed text-foreground">{glacier.description}</p>
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
        <MapPin className="h-3 w-3" />
        <span>Координаты: {glacier.lat.toFixed(2)}°N, {glacier.lng.toFixed(2)}°E</span>
      </div>
    </div>
  );
}
