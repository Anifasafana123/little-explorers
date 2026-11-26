"use client";

import React from "react";
import { Star } from "lucide-react";

interface GameProgressProps {
  currentStep: number;
  totalSteps: number;
  stars: number;
}

export default function GameProgress({
  currentStep,
  totalSteps,
  stars,
}: GameProgressProps) {
  const pct = Math.min(100, Math.round((currentStep / totalSteps) * 100));

  return (
    <div className="flex items-center gap-4 mb-6 bg-white/80 p-3 rounded-2xl border-2 border-mint-200">
      <div className="flex-1 h-5 bg-slate-200 rounded-full overflow-hidden p-0.5">
        <div
          className="h-full bg-gradient-to-r from-mint-400 to-teal-500 rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="font-extrabold text-slate-700 text-sm sm:text-base whitespace-nowrap">
        {currentStep} / {totalSteps}
      </div>
      <div className="flex items-center gap-1 bg-amber-100 px-3 py-1 rounded-xl border border-amber-300 font-extrabold text-amber-700">
        <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
        <span>{stars}</span>
      </div>
    </div>
  );
}
