"use client";

import React, { useState, useEffect } from "react";
import { Volume2 } from "lucide-react";
import { PUZZLE_LEVELS } from "@/data/questions";
import { TranslationSchema } from "@/data/translations";
import { LanguageCode, speakText, playFeedbackTone } from "@/utils/speech";
import GameProgress from "@/components/GameProgress";

interface PuzzleWorldProps {
  t: TranslationSchema;
  language: LanguageCode;
  onComplete: (score: number, maxScore: number, stars: number) => void;
}

function ShapeSvg({
  shape,
  color,
  dashed = false,
}: {
  shape: "circle" | "triangle" | "square" | "star";
  color: string;
  dashed?: boolean;
}) {
  const strokeProps = dashed
    ? { fill: "#FFFFFF", stroke: "#64748B", strokeWidth: 5, strokeDasharray: "10 8" }
    : { fill: color, stroke: "#FFFFFF", strokeWidth: 4 };

  return (
    <svg viewBox="0 0 120 120" className="w-28 h-28 sm:w-32 sm:h-32">
      {shape === "circle" && <circle cx="60" cy="60" r="46" {...strokeProps} />}
      {shape === "square" && <rect x="18" y="18" width="84" height="84" rx="16" {...strokeProps} />}
      {shape === "triangle" && <polygon points="60,14 108,102 12,102" {...strokeProps} />}
      {shape === "star" && (
        <polygon
          points="60,10 74,42 110,46 83,70 91,105 60,86 29,105 37,70 10,46 46,42"
          {...strokeProps}
        />
      )}
    </svg>
  );
}

export default function PuzzleWorld({
  t,
  language,
  onComplete,
}: PuzzleWorldProps) {
  const [levelIdx, setLevelIdx] = useState<number>(0);
  const [stars, setStars] = useState<number>(0);
  const [solved, setSolved] = useState<boolean>(false);
  const [shakeId, setShakeId] = useState<string | null>(null);

  const currentPuzzle = PUZZLE_LEVELS[levelIdx];

  useEffect(() => {
    speakText(t.puzzle.instruction, language);
  }, [levelIdx, language, t.puzzle.instruction]);

  const handleSelectOption = (optId: string, isCorrect: boolean) => {
    if (solved) return;

    if (isCorrect) {
      playFeedbackTone("success");
      setSolved(true);
      const nextStars = stars + 1;
      setStars(nextStars);

      setTimeout(() => {
        setSolved(false);
        if (levelIdx + 1 < PUZZLE_LEVELS.length) {
          setLevelIdx(levelIdx + 1);
        } else {
          onComplete(nextStars, PUZZLE_LEVELS.length, nextStars);
        }
      }, 1200);
    } else {
      playFeedbackTone("error");
      setShakeId(optId);
      speakText(t.tryAgainFeedback, language);
      setTimeout(() => setShakeId(null), 500);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <GameProgress
        currentStep={levelIdx + 1}
        totalSteps={PUZZLE_LEVELS.length}
        stars={stars}
      />

      <div className="clay-card p-6 sm:p-8 bg-gradient-to-br from-amber-50 to-orange-50 border-4 border-amber-200">
        <div className="flex items-center justify-between gap-4 mb-6 bg-white/90 p-4 rounded-2xl border-2 border-amber-200">
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-800">
            {t.puzzle.instruction}
          </h3>
          <button
            onClick={() => speakText(t.puzzle.instruction, language)}
            className="clay-btn bg-amber-400 hover:bg-amber-500 text-slate-900 px-4 py-2.5 flex-shrink-0"
          >
            <Volume2 className="w-5 h-5" />
            <span>{t.listenBtn}</span>
          </button>
        </div>

        <div
          className={`rounded-3xl p-8 bg-gradient-to-r ${currentPuzzle.bgGradient} border-4 border-white shadow-inner flex flex-col sm:flex-row items-center justify-center gap-8 mb-8`}
        >
          <div className="text-8xl sm:text-9xl animate-float">
            {currentPuzzle.sceneEmoji}
          </div>

          <div className="text-4xl font-extrabold text-slate-400">➕</div>

          <div
            className={`p-4 rounded-3xl transition-all duration-300 ${
              solved
                ? "bg-white scale-110 shadow-clay border-4 border-emerald-400"
                : "bg-white/60 border-4 border-dashed border-slate-400"
            }`}
          >
            <ShapeSvg
              shape={currentPuzzle.missingShape}
              color={currentPuzzle.missingColor}
              dashed={!solved}
            />
          </div>
        </div>

        <p className="text-center text-lg font-extrabold text-slate-700 mb-4">
          {solved ? `🎉 ${t.puzzle.completeLabel}` : t.puzzle.pickPiece}
        </p>

        <div className="grid grid-cols-3 gap-4 sm:gap-6 max-w-2xl mx-auto">
          {currentPuzzle.options.map((opt) => (
            <button
              key={opt.id}
              onClick={() => handleSelectOption(opt.id, opt.isCorrect)}
              className={`clay-card p-4 sm:p-6 bg-white hover:bg-amber-50 border-4 border-amber-200 flex items-center justify-center cursor-pointer hover:scale-105 ${
                shakeId === opt.id ? "animate-shake border-rose-400 bg-rose-50" : ""
              }`}
            >
              <ShapeSvg shape={opt.shape} color={opt.color} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
