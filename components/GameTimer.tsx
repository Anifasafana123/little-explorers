"use client";

import React from "react";
import { Timer, LogOut } from "lucide-react";
import { TranslationSchema } from "@/data/translations";
import { playFeedbackTone } from "@/utils/speech";

interface GameTimerProps {
  formattedTime: string;
  isLowTime: boolean;
  onExit: () => void;
  t: TranslationSchema;
  gameTitle: string;
  gameEmoji: string;
}

export default function GameTimer({
  formattedTime,
  isLowTime,
  onExit,
  t,
  gameTitle,
  gameEmoji,
}: GameTimerProps) {
  return (
    <div className="clay-card p-4 mb-6 flex flex-wrap items-center justify-between gap-4 bg-white">
      <div className="flex items-center gap-3">
        <span className="text-4xl">{gameEmoji}</span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800">
          {gameTitle}
        </h2>
      </div>

      <div className="flex items-center gap-3">
        <div
          className={`flex items-center gap-2 px-4 py-2 rounded-2xl border-2 font-extrabold text-lg ${
            isLowTime
              ? "bg-rose-100 border-rose-400 text-rose-700 animate-pulse"
              : "bg-skykid-100 border-skykid-300 text-skykid-800"
          }`}
        >
          <Timer className="w-6 h-6" />
          <span className="text-sm font-bold hidden sm:inline">{t.timeRemaining}:</span>
          <span className="font-mono text-xl">{formattedTime}</span>
        </div>

        <button
          onClick={() => {
            playFeedbackTone("click");
            onExit();
          }}
          className="clay-btn bg-rose-400 hover:bg-rose-500 text-white px-4 py-2.5 text-base"
        >
          <LogOut className="w-5 h-5" />
          <span>{t.exitGameBtn}</span>
        </button>
      </div>
    </div>
  );
}
