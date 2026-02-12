"use client";

import { useEffect, useRef, useState } from "react";
import { GLACIERS, type Glacier } from "@/lib/glacier-data";
import { cn } from "@/lib/utils";

interface GlacierMapProps {
  selectedGlacier?: Glacier | null;
  onGlacierSelect?: (glacier: Glacier) => void;
}

export function GlacierMap({ selectedGlacier, onGlacierSelect }: GlacierMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [hoveredGlacier, setHoveredGlacier] = useState<Glacier | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  // Tajikistan bounds
  const bounds = {
    minLat: 36.5,
    maxLat: 41.0,
    minLng: 67.0,
    maxLng: 75.0,
  };

  const latToY = (lat: number) => {
    const height = 100;
    return ((bounds.maxLat - lat) / (bounds.maxLat - bounds.minLat)) * height;
  };

  const lngToX = (lng: number) => {
    const width = 100;
    return ((lng - bounds.minLng) / (bounds.maxLng - bounds.minLng)) * width;
  };

  useEffect(() => {
    setMapLoaded(true);
  }, []);

  return (
    <div
      ref={mapRef}
      className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-mountain/30"
    >
      {/* Background map pattern */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `
            radial-gradient(circle at 30% 40%, rgba(75,180,220,0.1) 0%, transparent 40%),
            radial-gradient(circle at 70% 60%, rgba(75,180,220,0.1) 0%, transparent 40%),
            linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 100% 100%, 20px 20px, 20px 20px'
        }}
      />

      {/* SVG Map */}
      <svg
        viewBox="0 0 100 100"
        className={cn(
          "absolute inset-0 h-full w-full transition-opacity duration-500",
          mapLoaded ? "opacity-100" : "opacity-0"
        )}
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Tajikistan outline (simplified) */}
        <path
          d="M15 35 L25 25 L40 22 L55 20 L70 25 L85 35 L90 50 L85 65 L75 75 L60 78 L45 75 L30 70 L20 60 L15 45 Z"
          fill="rgba(75,180,220,0.05)"
          stroke="rgba(75,180,220,0.3)"
          strokeWidth="0.5"
        />

        {/* Mountain regions */}
        <path
          d="M30 35 L45 28 L65 30 L80 40 L75 55 L60 60 L45 58 L35 50 Z"
          fill="rgba(75,180,220,0.1)"
          stroke="rgba(75,180,220,0.2)"
          strokeWidth="0.3"
        />

        {/* Glacier markers */}
        {GLACIERS.map((glacier) => {
          const x = lngToX(glacier.lng);
          const y = latToY(glacier.lat);
          const isSelected = selectedGlacier?.id === glacier.id;
          const isHovered = hoveredGlacier?.id === glacier.id;
          const size = Math.min(4, Math.max(1.5, glacier.area / 100));

          return (
            <g key={glacier.id}>
              {/* Pulse animation for selected */}
              {isSelected && (
                <circle
                  cx={x}
                  cy={y}
                  r={size + 4}
                  fill="none"
                  stroke="rgb(75,180,220)"
                  strokeWidth="1"
                  opacity="0.5"
                  className="animate-ping"
                />
              )}

              {/* Glacier circle */}
              <circle
                cx={x}
                cy={y}
                r={size}
                fill={isSelected ? "rgb(75,180,220)" : isHovered ? "rgba(75,180,220,0.8)" : "rgba(75,180,220,0.6)"}
                stroke="rgb(75,180,220)"
                strokeWidth={isSelected || isHovered ? "1" : "0.5"}
                className="cursor-pointer transition-all"
                onMouseEnter={() => setHoveredGlacier(glacier)}
                onMouseLeave={() => setHoveredGlacier(null)}
                onClick={() => onGlacierSelect?.(glacier)}
              />

              {/* Label for larger glaciers */}
              {glacier.area > 100 && (
                <text
                  x={x + size + 2}
                  y={y + 1}
                  fill="rgba(255,255,255,0.7)"
                  fontSize="2.5"
                  className="pointer-events-none select-none"
                >
                  {glacier.name.replace("Ледник ", "")}
                </text>
              )}
            </g>
          );
        })}

        {/* Scale indicator */}
        <g transform="translate(5, 90)">
          <line x1="0" y1="0" x2="10" y2="0" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
          <line x1="0" y1="-1" x2="0" y2="1" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
          <line x1="10" y1="-1" x2="10" y2="1" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
          <text x="5" y="3" fill="rgba(255,255,255,0.5)" fontSize="2" textAnchor="middle">
            100 км
          </text>
        </g>

        {/* Compass */}
        <g transform="translate(90, 15)">
          <circle cx="0" cy="0" r="4" fill="rgba(0,0,0,0.3)" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
          <text x="0" y="0.5" fill="rgba(255,255,255,0.7)" fontSize="2.5" textAnchor="middle">
            N
          </text>
          <line x1="0" y1="-2" x2="0" y2="-4" stroke="rgba(255,255,255,0.5)" strokeWidth="0.5" />
        </g>
      </svg>

      {/* Hover tooltip */}
      {hoveredGlacier && !selectedGlacier && (
        <div
          className="absolute z-10 rounded-lg border border-border bg-card p-3 shadow-lg"
          style={{
            left: `${lngToX(hoveredGlacier.lng)}%`,
            top: `${latToY(hoveredGlacier.lat)}%`,
            transform: "translate(-50%, -120%)",
          }}
        >
          <p className="font-semibold text-foreground">{hoveredGlacier.name}</p>
          <p className="text-xs text-muted-foreground">
            {hoveredGlacier.length} км | {hoveredGlacier.area} км²
          </p>
        </div>
      )}

      {/* Legend */}
      <div className="absolute bottom-4 left-4 rounded-lg border border-border bg-card/90 p-3 backdrop-blur-sm">
        <p className="mb-2 text-xs font-semibold text-foreground">Легенда</p>
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-glacier" />
            <span className="text-xs text-muted-foreground">Крупные ледники {">"} 100 км²</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-glacier/60" />
            <span className="text-xs text-muted-foreground">Средние ледники</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-glacier/40" />
            <span className="text-xs text-muted-foreground">Малые ледники</span>
          </div>
        </div>
      </div>

      {/* Map info */}
      <div className="absolute right-4 top-4 rounded-lg border border-border bg-card/90 px-3 py-2 backdrop-blur-sm">
        <p className="text-xs text-muted-foreground">Таджикистан</p>
        <p className="text-sm font-semibold text-foreground">{GLACIERS.length} ледников</p>
      </div>
    </div>
  );
}
