"use client";

import { useState, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { AI_PIPELINE_STEPS } from "@/lib/glacier-data";
import {
  Satellite,
  Calculator,
  Brain,
  Grid3X3,
  Ruler,
  Play,
  RotateCcw,
  CheckCircle2,
  Loader2,
} from "lucide-react";

const stepIcons = [Satellite, Calculator, Brain, Grid3X3, Ruler];

interface AiPipelineProps {
  onComplete?: () => void;
  className?: string;
}

export function AiPipeline({ onComplete, className }: AiPipelineProps) {
  const [currentStep, setCurrentStep] = useState(-1);
  const [isRunning, setIsRunning] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [stepProgress, setStepProgress] = useState(0);

  const runPipeline = useCallback(() => {
    setIsRunning(true);
    setIsComplete(false);
    setCurrentStep(0);
    setStepProgress(0);
  }, []);

  const resetPipeline = useCallback(() => {
    setIsRunning(false);
    setIsComplete(false);
    setCurrentStep(-1);
    setStepProgress(0);
  }, []);

  useEffect(() => {
    if (!isRunning || currentStep < 0 || currentStep >= AI_PIPELINE_STEPS.length) return;

    const step = AI_PIPELINE_STEPS[currentStep];
    const interval = 50;
    const increments = step.duration / interval;
    let progress = 0;

    const timer = setInterval(() => {
      progress += 100 / increments;
      setStepProgress(Math.min(100, progress));

      if (progress >= 100) {
        clearInterval(timer);
        if (currentStep < AI_PIPELINE_STEPS.length - 1) {
          setTimeout(() => {
            setCurrentStep((prev) => prev + 1);
            setStepProgress(0);
          }, 300);
        } else {
          setIsRunning(false);
          setIsComplete(true);
          onComplete?.();
        }
      }
    }, interval);

    return () => clearInterval(timer);
  }, [currentStep, isRunning, onComplete]);

  return (
    <div className={cn("rounded-xl border border-border bg-card p-6", className)}>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            AI Pipeline: Анализ спутниковых снимков
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Автоматическая сегментация ледника и расчёт площади
          </p>
        </div>
        <div className="flex items-center gap-2">
          {isComplete && (
            <Button variant="outline" size="sm" onClick={resetPipeline}>
              <RotateCcw className="mr-2 h-4 w-4" />
              Сброс
            </Button>
          )}
          <Button
            size="sm"
            onClick={runPipeline}
            disabled={isRunning}
            className="bg-glacier text-background hover:bg-glacier-dark"
          >
            {isRunning ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Анализ...
              </>
            ) : (
              <>
                <Play className="mr-2 h-4 w-4" />
                {isComplete ? "Повторить" : "Запустить анализ"}
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        {AI_PIPELINE_STEPS.map((step, index) => {
          const Icon = stepIcons[index] || Brain;
          const isActive = currentStep === index;
          const isDone = currentStep > index || isComplete;
          const isPending = currentStep < index && !isComplete;

          return (
            <div
              key={step.id}
              className={cn(
                "flex items-start gap-4 rounded-lg border px-4 py-3 transition-all duration-300",
                isActive
                  ? "border-glacier/50 bg-glacier/5"
                  : isDone
                    ? "border-glacier/30 bg-glacier/5"
                    : "border-border bg-card"
              )}
            >
              {/* Step icon */}
              <div
                className={cn(
                  "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors",
                  isActive
                    ? "bg-glacier/20 text-glacier"
                    : isDone
                      ? "bg-glacier/20 text-glacier"
                      : "bg-secondary text-muted-foreground"
                )}
              >
                {isDone ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : isActive ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <Icon className="h-5 w-5" />
                )}
              </div>

              {/* Step content */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <p
                    className={cn(
                      "text-sm font-medium",
                      isActive || isDone ? "text-foreground" : "text-muted-foreground"
                    )}
                  >
                    {step.title}
                  </p>
                  <span className="text-xs text-muted-foreground">
                    {isDone ? "Готово" : isActive ? `${Math.round(stepProgress)}%` : `Шаг ${step.id}`}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground">{step.description}</p>

                {/* Progress bar */}
                {isActive && (
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-glacier transition-all duration-100"
                      style={{ width: `${stepProgress}%` }}
                    />
                  </div>
                )}

                {/* Detail (shown when active or done) */}
                {(isActive || isDone) && (
                  <p className="mt-1.5 font-mono text-xs text-glacier/80">
                    {step.detail}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Completion message */}
      {isComplete && (
        <div className="mt-4 rounded-lg border border-glacier/30 bg-glacier/5 px-4 py-3">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-glacier" />
            <p className="text-sm font-medium text-foreground">
              Анализ завершён успешно
            </p>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Бинарная маска сгенерирована. Площадь ледника рассчитана. Перейдите к результатам ниже.
          </p>
        </div>
      )}
    </div>
  );
}
