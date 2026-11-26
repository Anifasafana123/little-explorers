"use client";

import React from "react";
import { Home, Star, Sparkles } from "lucide-react";
import { LanguageCode, playFeedbackTone } from "@/utils/speech";
import { TranslationSchema } from "@/data/translations";

interface HeaderProps {
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  onHomeClick: () => void;
  totalStars: number;
  t: TranslationSchema;
  isPlayingGame: boolean;
}

export default function Header({
  language,
  onLanguageChange,
  onHomeClick,
  totalStars,
  t,
  isPlayingGame,
}: HeaderProps) {
  const languages: Array<{ code: LanguageCode; label: string; flag: string }> = [
    { code: "en", label: "English", flag: "🇬🇧" },
    { code: "ta", label: "தமிழ்", flag: "🇱🇰" },
    { code: "si", label: "සිංහල", flag: "🇱🇰" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b-4 border-mint-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => {
            playFeedbackTone("click");
            onHomeClick();
          }}
          className="flex items-center gap-3 text-left group cursor-pointer focus:outline-none"
        >
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-mint-400 to-skykid-400 p-1.5 shadow-clay-sm group-hover:scale-105 transition-transform flex items-center justify-center">
            <svg viewBox="0 0 64 64" className="w-full h-full">
              <circle cx="32" cy="8" r="5" fill="#FACC15" />
              <rect x="30" y="11" width="4" height="7" fill="#FFFFFF" />
              <rect x="12" y="18" width="40" height="34" rx="12" fill="#FFFFFF" />
              <rect x="17" y="24" width="30" height="18" rx="7" fill="#0F172A" />
              <circle cx="25" cy="33" r="4" fill="#38BDF8" />
              <circle cx="39" cy="33" r="4" fill="#38BDF8" />
              <circle cx="26" cy="32" r="1.5" fill="#FFFFFF" />
              <circle cx="40" cy="32" r="1.5" fill="#FFFFFF" />
              <path d="M 26 46 Q 32 50 38 46" stroke="#F43F5E" strokeWidth="3" strokeLinecap="round" fill="none" />
              <circle cx="10" cy="34" r="4" fill="#FACC15" />
              <circle cx="54" cy="34" r="4" fill="#FACC15" />
            </svg>
          </div>

          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl sm:text-2xl font-extrabold text-teal-700 tracking-tight">
                {t.siteTitle}
              </span>
              <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
            </div>
            <p className="text-xs sm:text-sm font-semibold text-slate-500 hidden sm:block">
              {t.siteSubtitle}
            </p>
          </div>
        </button>

        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          <div className="flex items-center gap-1.5 bg-sunny-100 border-2 border-sunny-300 px-3.5 py-2 rounded-2xl shadow-sm">
            <Star className="w-6 h-6 text-amber-500 fill-amber-400 animate-wiggle" />
            <span className="font-extrabold text-amber-800 text-base sm:text-lg">
              {totalStars}
            </span>
          </div>

          <div className="flex items-center bg-mint-100 p-1 rounded-2xl border-2 border-mint-200">
            {languages.map((item) => {
              const active = language === item.code;
              return (
                <button
                  key={item.code}
                  onClick={() => {
                    playFeedbackTone("click");
                    onLanguageChange(item.code);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-sm sm:text-base font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-teal-600 text-white shadow-sm scale-105"
                      : "text-teal-800 hover:bg-white/70"
                  }`}
                >
                  <span className="mr-1">{item.flag}</span>
                  {item.label}
                </button>
              );
            })}
          </div>

          {isPlayingGame && (
            <button
              onClick={() => {
                playFeedbackTone("click");
                onHomeClick();
              }}
              className="clay-btn bg-skykid-400 hover:bg-skykid-500 text-white px-4 py-2.5 text-sm sm:text-base"
            >
              <Home className="w-5 h-5" />
              <span>{t.homeBtn}</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
