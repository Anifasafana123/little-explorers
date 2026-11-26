"use client";

import React, { useState, useEffect } from "react";
import { Volume2, CheckCircle2 } from "lucide-react";
import { TranslationSchema } from "@/data/translations";
import { LanguageCode, speakText, playFeedbackTone } from "@/utils/speech";
import GameProgress from "@/components/GameProgress";

interface DailyRoutineProps {
  t: TranslationSchema;
  language: LanguageCode;
  onComplete: (score: number, maxScore: number, stars: number) => void;
}

interface RoutineStep {
  order: number;
  emoji: string;
  labelKey: "step1" | "step2" | "step3" | "step4" | "step5";
}

const ROUTINE_STEPS: RoutineStep[] = [
  { order: 1, emoji: "⏰", labelKey: "step1" },
  { order: 2, emoji: "🪥", labelKey: "step2" },
  { order: 3, emoji: "🥣", labelKey: "step3" },
  { order: 4, emoji: "🎒", labelKey: "step4" },
  { order: 5, emoji: "🛌", labelKey: "step5" },
];

export default function DailyRoutine({
  t,
  language,
  onComplete,
}: DailyRoutineProps) {
  const [shuffledCards, setShuffledCards] = useState<RoutineStep[]>([]);
  const [completedOrders, setCompletedOrders] = useState<number[]>([]);
  const [wrongOrder, setWrongOrder] = useState<number | null>(null);

  useEffect(() => {
    const copy = [...ROUTINE_STEPS];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setShuffledCards(copy);
    speakText(t.routine.instruction, language);
  }, [language, t.routine.instruction]);

  const expectedOrder = completedOrders.length + 1;

  const handleSelectCard = (step: RoutineStep) => {
    if (completedOrders.includes(step.order)) return;

    if (step.order === expectedOrder) {
      playFeedbackTone("success");
      speakText(t.routine[step.labelKey], language);
      const nextCompleted = [...completedOrders, step.order];
      setCompletedOrders(nextCompleted);

      if (nextCompleted.length === ROUTINE_STEPS.length) {
        setTimeout(() => {
          onComplete(ROUTINE_STEPS.length, ROUTINE_STEPS.length, ROUTINE_STEPS.length);
        }, 900);
      }
    } else {
      playFeedbackTone("error");
      setWrongOrder(step.order);
      speakText(t.tryAgainFeedback, language);
      setTimeout(() => setWrongOrder(null), 500);
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <GameProgress
        currentStep={completedOrders.length}
        totalSteps={ROUTINE_STEPS.length}
        stars={completedOrders.length}
      />

      <div className="clay-card p-6 sm:p-8 bg-gradient-to-br from-teal-50 to-cyan-50 border-4 border-teal-200">
        <div className="flex items-center justify-between gap-4 mb-6 bg-white/90 p-4 rounded-2xl border-2 border-teal-200">
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-800">
              {t.routine.instruction}
            </h3>
            <p className="text-sm font-bold text-teal-700 mt-1">
              {t.routine.tapInOrderHint}
            </p>
          </div>
          <button
            onClick={() => speakText(t.routine.instruction, language)}
            className="clay-btn bg-teal-500 hover:bg-teal-600 text-white px-4 py-2.5 flex-shrink-0"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-8">
          {ROUTINE_STEPS.map((slot) => {
            const isFilled = completedOrders.includes(slot.order);
            return (
              <div
                key={slot.order}
                className={`rounded-3xl p-4 border-4 min-h-[140px] flex flex-col items-center justify-center text-center transition-all ${
                  isFilled
                    ? "bg-emerald-100 border-emerald-400 shadow-clay-sm animate-pop"
                    : slot.order === expectedOrder
                    ? "bg-amber-50 border-dashed border-amber-400"
                    : "bg-white/60 border-dashed border-slate-300"
                }`}
              >
                {isFilled ? (
                  <>
                    <span className="text-5xl mb-2">{slot.emoji}</span>
                    <span className="text-sm font-extrabold text-emerald-900">
                      {t.routine[slot.labelKey]}
                    </span>
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-1" />
                  </>
                ) : (
                  <span className="text-3xl font-extrabold text-slate-400">
                    #{slot.order}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {shuffledCards.map((card) => {
            const isUsed = completedOrders.includes(card.order);
            if (isUsed) return null;

            return (
              <button
                key={card.order}
                onClick={() => handleSelectCard(card)}
                className={`clay-card p-5 bg-white hover:bg-teal-50 border-4 border-teal-200 flex flex-col items-center gap-2 cursor-pointer hover:scale-105 ${
                  wrongOrder === card.order ? "animate-shake border-rose-400 bg-rose-50" : ""
                }`}
              >
                <span className="text-6xl">{card.emoji}</span>
                <span className="text-base font-extrabold text-slate-800 text-center">
                  {t.routine[card.labelKey].replace(/^\d+\.\s*/, "")}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
