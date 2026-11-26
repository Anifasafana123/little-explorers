"use client";

import React, { useEffect } from "react";
import confetti from "canvas-confetti";
import { Star, RotateCcw, Grid, Award } from "lucide-react";
import { TranslationSchema } from "@/data/translations";
import { LanguageCode, speakText, playFeedbackTone } from "@/utils/speech";

interface ResultScreenProps {
  gameTitle: string;
  gameEmoji: string;
  score: number;
  maxScore: number;
  starsEarned: number;
  isTimeUp: boolean;
  t: TranslationSchema;
  language: LanguageCode;
  onPlayAgain: () => void;
  onBackToGames: () => void;
}

export default function ResultScreen({
  gameTitle,
  gameEmoji,
  score,
  maxScore,
  starsEarned,
  isTimeUp,
  t,
  language,
  onPlayAgain,
  onBackToGames,
}: ResultScreenProps) {
  useEffect(() => {
    playFeedbackTone("win");
    speakText(`${t.congratsTitle} ${t.congratsMessage}`, language);
    try {
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
      });
    } catch {
      // Ignore if canvas-confetti fails in headless env
    }
  }, [language, t.congratsMessage, t.congratsTitle]);

  return (
    <div className="max-w-2xl mx-auto my-6 clay-card p-8 text-center bg-gradient-to-b from-white to-sunny-100 border-4 border-amber-300 animate-pop">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-100 text-teal-800 font-extrabold text-sm mb-4">
        <Award className="w-5 h-5 text-teal-600" />
        <span>{isTimeUp ? t.statusTimeUp : t.statusCompleted}</span>
      </div>

      <div className="text-7xl mb-3 animate-bounce-slow">{gameEmoji}</div>
      <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mb-2">
        {gameTitle}
      </h2>
      <h3 className="text-2xl font-bold text-teal-700 mb-2">
        {t.congratsTitle}
      </h3>
      <p className="text-slate-600 text-lg mb-6">{t.congratsMessage}</p>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white rounded-3xl p-5 border-2 border-skykid-200 shadow-sm">
          <div className="text-sm font-bold text-slate-500 uppercase">
            {t.scoreLabel}
          </div>
          <div className="text-4xl font-extrabold text-skykid-600 mt-1">
            {score} / {maxScore}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 border-2 border-amber-300 shadow-sm">
          <div className="text-sm font-bold text-slate-500 uppercase">
            {t.starsEarnedLabel}
          </div>
          <div className="flex items-center justify-center gap-2 text-4xl font-extrabold text-amber-500 mt-1">
            <Star className="w-9 h-9 fill-amber-400 text-amber-500" />
            <span>+{starsEarned}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          onClick={() => {
            playFeedbackTone("click");
            onPlayAgain();
          }}
          className="clay-btn w-full sm:w-auto bg-amber-400 hover:bg-amber-500 text-slate-900 px-8 py-4 text-xl"
        >
          <RotateCcw className="w-6 h-6" />
          <span>{t.playAgainBtn}</span>
        </button>

        <button
          onClick={() => {
            playFeedbackTone("click");
            onBackToGames();
          }}
          className="clay-btn w-full sm:w-auto bg-teal-500 hover:bg-teal-600 text-white px-8 py-4 text-xl"
        >
          <Grid className="w-6 h-6" />
          <span>{t.backToGamesBtn}</span>
        </button>
      </div>
    </div>
  );
}
