"use client";

import React from "react";
import { Star, Volume2, RotateCcw } from "lucide-react";
import { TranslationSchema } from "@/data/translations";
import { LanguageCode, speakText, playFeedbackTone } from "@/utils/speech";

interface WelcomeSectionProps {
  t: TranslationSchema;
  language: LanguageCode;
  totalStars: number;
  onResetStars: () => void;
}

export default function WelcomeSection({
  t,
  language,
  totalStars,
  onResetStars,
}: WelcomeSectionProps) {
  const handleSpeakWelcome = () => {
    playFeedbackTone("click");
    speakText(`${t.welcomeHeading} ${t.welcomeMessage}`, language);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 pt-6 pb-4">
      <div className="clay-card bg-gradient-to-r from-mint-100 via-skykid-100 to-sunny-100 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="w-24 h-24 rounded-full bg-white/40 absolute -top-6 -left-6 pointer-events-none" />
        <div className="w-32 h-32 rounded-full bg-amber-200/30 absolute -bottom-10 right-1/3 pointer-events-none" />

        <div className="flex-shrink-0 animate-float">
          <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-white shadow-clay border-4 border-amber-300 flex items-center justify-center p-2">
            <svg viewBox="0 0 120 120" className="w-full h-full">
              <ellipse cx="60" cy="34" rx="44" ry="11" fill="#F59E0B" />
              <path d="M 32 34 C 32 14, 88 14, 88 34 Z" fill="#FBBF24" />
              <rect x="34" y="28" width="52" height="5" rx="2" fill="#0D9488" />
              <circle cx="60" cy="64" r="32" fill="#FDE68A" />
              <circle cx="27" cy="64" r="8" fill="#FCD34D" />
              <circle cx="93" cy="64" r="8" fill="#FCD34D" />
              <circle cx="48" cy="60" r="5" fill="#1E293B" />
              <circle cx="72" cy="60" r="5" fill="#1E293B" />
              <circle cx="50" cy="58" r="2" fill="#FFFFFF" />
              <circle cx="74" cy="58" r="2" fill="#FFFFFF" />
              <circle cx="40" cy="70" r="5" fill="#FDA4AF" opacity="0.8" />
              <circle cx="80" cy="70" r="5" fill="#FDA4AF" opacity="0.8" />
              <path
                d="M 47 73 Q 60 88 73 73"
                stroke="#E11D48"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="102" cy="86" r="10" fill="#FDE68A" />
              <path d="M 96 76 L 94 70 M 102 74 L 102 68 M 108 76 L 110 70" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        <div className="flex-1 text-center md:text-left z-10">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-teal-800 mb-3 leading-tight">
            {t.welcomeHeading}
          </h1>
          <p className="text-lg sm:text-xl text-slate-700 font-semibold max-w-2xl mb-4">
            {t.welcomeMessage}
          </p>
          <button
            onClick={handleSpeakWelcome}
            className="clay-btn bg-teal-500 hover:bg-teal-600 text-white px-5 py-2.5 text-base inline-flex"
          >
            <Volume2 className="w-5 h-5" />
            <span>{t.listenBtn}</span>
          </button>
        </div>

        <div className="flex-shrink-0 bg-white/95 rounded-3xl p-5 border-4 border-amber-300 shadow-clay-sm text-center min-w-[175px] z-10">
          <div className="flex justify-center mb-1">
            <Star className="w-12 h-12 text-amber-400 fill-amber-400 animate-bounce-slow" />
          </div>
          <div className="text-4xl font-extrabold text-amber-600">{totalStars}</div>
          <div className="text-sm font-bold text-slate-600 mt-1">{t.totalStarsLabel}</div>
          {totalStars > 0 && (
            <button
              onClick={() => {
                playFeedbackTone("click");
                onResetStars();
              }}
              className="mt-2 text-xs text-slate-400 hover:text-rose-500 inline-flex items-center gap-1 cursor-pointer"
              title="Reset Booth Stars"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{t.resetStarsBtn}</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
