"use client";

import Link from "next/link";
import { Mountain, Github, ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-glacier">
                <Mountain className="h-6 w-6 text-background" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Glacier-Smart Tajikistan</p>
                <p className="text-xs text-muted-foreground">Платформа мониторинга ледников</p>
              </div>
            </Link>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              Цифровая платформа визуализации состояния ледников Таджикистана. 
              Поддерживает инициативу об объявлении 2025 года Международным годом сохранения ледников.
            </p>

            <div className="mt-4 flex gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">Модули</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/atlas" className="text-muted-foreground transition-colors hover:text-foreground">
                  Виртуальный атлас
                </Link>
              </li>
              <li>
                <Link href="/analysis" className="text-muted-foreground transition-colors hover:text-foreground">
                  ИИ-анализатор
                </Link>
              </li>
              <li>
                <Link href="/simulator" className="text-muted-foreground transition-colors hover:text-foreground">
                  Симулятор прогноза
                </Link>
              </li>
              <li>
                <Link href="/initiatives" className="text-muted-foreground transition-colors hover:text-foreground">
                  Глобальные инициативы
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">Ресурсы</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="https://earthexplorer.usgs.gov/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
                >
                  USGS Earth Explorer
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://scihub.copernicus.eu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
                >
                  Copernicus Sentinel Hub
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://earthengine.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
                >
                  Google Earth Engine
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-muted-foreground">
              2025 Glacier-Smart Tajikistan. Открытый исходный код.
            </p>
            <p className="text-xs text-muted-foreground">
              Данные: Агентство гидрометеорологии Таджикистана, USGS, ESA
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
