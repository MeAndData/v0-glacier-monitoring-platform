"use client";

import { useState, useRef, useCallback } from "react";
import { cn } from "@/lib/utils";

interface SatelliteViewerProps {
  glacierName: string;
  year: number;
  showMask: boolean;
  maskScale?: number; // 0-1, how much of the area the glacier mask covers
  className?: string;
}

function GlacierTerrain({ seed }: { seed: number }) {
  // Generate deterministic "terrain" patterns using SVG
  const r = (i: number) => ((seed * 9301 + i * 49297) % 233280) / 233280;

  return (
    <g>
      {/* Mountain/rock terrain */}
      {Array.from({ length: 12 }).map((_, i) => (
        <rect
          key={`terrain-${i}`}
          x={r(i * 3) * 100}
          y={r(i * 3 + 1) * 100}
          width={15 + r(i * 3 + 2) * 30}
          height={10 + r(i * 3 + 2) * 20}
          rx={2}
          fill={`oklch(${0.3 + r(i) * 0.15} 0.03 ${220 + r(i + 1) * 40})`}
          opacity={0.6 + r(i + 2) * 0.4}
        />
      ))}
      {/* Ridgelines */}
      {Array.from({ length: 6 }).map((_, i) => (
        <line
          key={`ridge-${i}`}
          x1={r(i * 5) * 100}
          y1={r(i * 5 + 1) * 100}
          x2={r(i * 5 + 2) * 100}
          y2={r(i * 5 + 3) * 100}
          stroke={`oklch(0.35 0.02 240)`}
          strokeWidth={0.5}
          opacity={0.5}
        />
      ))}
    </g>
  );
}

function GlacierMask({ scale, animated }: { scale: number; animated: boolean }) {
  const baseWidth = 60 * scale;
  const baseHeight = 75 * scale;

  return (
    <g
      className={cn(animated && "animate-in fade-in duration-1000")}
    >
      {/* Main glacier body */}
      <ellipse
        cx={50}
        cy={45}
        rx={baseWidth / 2}
        ry={baseHeight / 2}
        fill="oklch(0.75 0.15 200 / 0.45)"
        stroke="oklch(0.85 0.18 200)"
        strokeWidth={0.8}
        strokeDasharray="3 1.5"
      />
      {/* Glacier tongue */}
      <path
        d={`M ${50 - baseWidth * 0.15} ${45 + baseHeight * 0.35} 
            Q ${50} ${45 + baseHeight * 0.6} ${50 + baseWidth * 0.1} ${45 + baseHeight * 0.5}
            Q ${50 + baseWidth * 0.05} ${45 + baseHeight * 0.4} ${50 - baseWidth * 0.15} ${45 + baseHeight * 0.35}`}
        fill="oklch(0.75 0.15 200 / 0.35)"
        stroke="oklch(0.85 0.18 200)"
        strokeWidth={0.5}
      />
      {/* Accumulation zone highlights */}
      <ellipse
        cx={50}
        cy={35}
        rx={baseWidth * 0.25}
        ry={baseHeight * 0.15}
        fill="oklch(0.90 0.08 200 / 0.3)"
      />
      {/* Crevasse lines */}
      {Array.from({ length: 4 }).map((_, i) => (
        <line
          key={`crevasse-${i}`}
          x1={42 + i * 5}
          y1={38 + i * 2}
          x2={44 + i * 5}
          y2={52 + i * 2}
          stroke="oklch(0.60 0.12 210 / 0.4)"
          strokeWidth={0.3}
        />
      ))}
    </g>
  );
}

export function SatelliteViewer({
  glacierName,
  year,
  showMask,
  maskScale = 0.85,
  className,
}: SatelliteViewerProps) {
  return (
    <div className={cn("relative overflow-hidden rounded-lg border border-border", className)}>
      {/* Satellite image simulation */}
      <svg viewBox="0 0 100 100" className="h-full w-full" style={{ background: "oklch(0.2 0.02 240)" }}>
        <defs>
          {/* Terrain noise filter */}
          <filter id={`terrain-${year}`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="6" seed={year} />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.25
                      0 0 0 0 0.22
                      0 0 0 0 0.20
                      0 0 0 0.8 0"
            />
          </filter>
          {/* Snow/ice filter */}
          <filter id={`snow-${year}`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="4" seed={year + 100} />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.85
                      0 0 0 0 0.88
                      0 0 0 0 0.92
                      0 0 0 0.5 0"
            />
          </filter>
        </defs>

        {/* Base terrain layer */}
        <rect width="100" height="100" filter={`url(#terrain-${year})`} />

        {/* Snow/ice patches */}
        <rect width="100" height="100" filter={`url(#snow-${year})`} opacity={0.4} />

        {/* Rock outcrops */}
        <GlacierTerrain seed={year} />

        {/* Glacier body (always visible as snow/ice) */}
        <ellipse
          cx={50}
          cy={45}
          rx={30 * maskScale}
          ry={38 * maskScale}
          fill="oklch(0.80 0.05 210 / 0.3)"
        />

        {/* AI Mask overlay */}
        {showMask && <GlacierMask scale={maskScale} animated={true} />}

        {/* Grid overlay for scientific look */}
        <g stroke="oklch(0.5 0 0 / 0.1)" strokeWidth={0.2}>
          {Array.from({ length: 10 }).map((_, i) => (
            <line key={`vg-${i}`} x1={i * 10} y1={0} x2={i * 10} y2={100} />
          ))}
          {Array.from({ length: 10 }).map((_, i) => (
            <line key={`hg-${i}`} x1={0} y1={i * 10} x2={100} y2={i * 10} />
          ))}
        </g>
      </svg>

      {/* Info overlay */}
      <div className="absolute bottom-0 left-0 right-0 bg-background/80 px-3 py-2 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-foreground">{glacierName}</p>
            <p className="text-xs text-muted-foreground">{year}</p>
          </div>
          {showMask && (
            <span className="rounded-full bg-glacier/20 px-2 py-0.5 text-xs font-medium text-glacier">
              AI Mask
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

interface BeforeAfterSliderProps {
  glacierName: string;
  yearBefore: number;
  yearAfter: number;
  maskScaleBefore: number;
  maskScaleAfter: number;
  className?: string;
}

export function BeforeAfterSlider({
  glacierName,
  yearBefore,
  yearAfter,
  maskScaleBefore,
  maskScaleAfter,
  className,
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current || !isDragging.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    setSliderPosition(Math.max(5, Math.min(95, x)));
  }, []);

  const handleMouseDown = () => { isDragging.current = true; };
  const handleMouseUp = () => { isDragging.current = false; };

  return (
    <div
      ref={containerRef}
      className={cn("relative cursor-col-resize select-none overflow-hidden rounded-lg border border-border", className)}
      onMouseMove={(e) => handleMove(e.clientX)}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchMove={(e) => handleMove(e.touches[0].clientX)}
      onTouchStart={handleMouseDown}
      onTouchEnd={handleMouseUp}
    >
      {/* Before (full width) */}
      <div className="relative aspect-square w-full">
        <SatelliteViewer
          glacierName={glacierName}
          year={yearBefore}
          showMask={true}
          maskScale={maskScaleBefore}
          className="absolute inset-0 rounded-none border-0"
        />
      </div>

      {/* After (clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 0 0 ${sliderPosition}%)` }}
      >
        <SatelliteViewer
          glacierName={glacierName}
          year={yearAfter}
          showMask={true}
          maskScale={maskScaleAfter}
          className="absolute inset-0 rounded-none border-0"
        />
      </div>

      {/* Slider line */}
      <div
        className="absolute top-0 bottom-0 z-10 w-0.5 bg-foreground"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 left-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-foreground bg-background">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-foreground">
            <path d="M5 3L2 8L5 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M11 3L14 8L11 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      {/* Labels */}
      <div className="pointer-events-none absolute top-3 left-3 z-10 rounded bg-background/80 px-2 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
        {yearBefore}
      </div>
      <div className="pointer-events-none absolute top-3 right-3 z-10 rounded bg-background/80 px-2 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
        {yearAfter}
      </div>
    </div>
  );
}
