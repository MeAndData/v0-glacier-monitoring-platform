"use client";

import type { Glacier } from "@/lib/glacier-data";
import { cn } from "@/lib/utils";
import { Ruler, Mountain, ArrowDown, MapPin } from "lucide-react";

interface GlacierCardProps {
  glacier: Glacier;
  isSelected?: boolean;
  onClick?: () => void;
}

export function GlacierCard({ glacier, isSelected, onClick }: GlacierCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "w-full text-left rounded-xl border border-border bg-card p-4 transition-all hover:border-glacier/50",
        isSelected && "border-glacier bg-glacier/5"
      )}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <h3 className="font-semibold text-foreground">{glacier.name}</h3>
          <p className="text-xs text-muted-foreground">{glacier.nameEn}</p>
        </div>
        <span className="rounded-full bg-glacier/10 px-2 py-1 text-xs font-medium text-glacier">
          {glacier.basin}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="flex items-center gap-2 text-sm">
          <Ruler className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">Длина:</span>
          <span className="font-medium text-foreground">{glacier.length} км</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Mountain className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">Площадь:</span>
          <span className="font-medium text-foreground">{glacier.area} км²</span>
        </div>
        {glacier.retreat && (
          <div className="flex items-center gap-2 text-sm">
            <ArrowDown className="h-4 w-4 text-destructive" />
            <span className="text-muted-foreground">Отступ:</span>
            <span className="font-medium text-destructive">{glacier.retreat} м/год</span>
          </div>
        )}
        {glacier.elevation && (
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Высота:</span>
            <span className="font-medium text-foreground">{glacier.elevation} м</span>
          </div>
        )}
      </div>

      <p className="mt-3 text-xs leading-relaxed text-muted-foreground line-clamp-2">
        {glacier.description}
      </p>
    </button>
  );
}
