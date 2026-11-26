"use client";

import React from "react";
import { Play, Clock, Star } from "lucide-react";
import { GameConfig } from "@/data/games";
import { TranslationSchema } from "@/data/translations";
import { playFeedbackTone } from "@/utils/speech";

interface GameCardProps {
  game: GameConfig;
  t: TranslationSchema;
  starsEarned: number;
  onSelect: (gameId: GameConfig["id"]) => void;
}

export default function GameCard({ game, t, starsEarned, onSelect }: GameCardProps) {
  const gameText = t.games[game.id];

  return (
    <div
      onClick={() => {
        playFeedbackTone("click");
        onSelect(game.id);
      }}
      className={`clay-card ${game.accentBg} border-4 ${game.accentBorder} p-6 flex flex-col justify-between cursor-pointer hover:-translate-y-2 hover:shadow-xl group`}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="inline-flex items-center gap-1 bg-white/90 text-slate-700 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
            <Clock className="w-3.5 h-3.5 text-teal-600" />
            {t.durationBadge}
          </span>

          <span className="inline-flex items-center gap-1 bg-amber-100 border border-amber-300 text-amber-800 text-xs font-extrabold px-2.5 py-1 rounded-full">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
            {starsEarned}
          </span>
        </div>

        <div className="w-24 h-24 mx-auto mb-4 rounded-3xl bg-white shadow-clay-sm flex items-center justify-center text-6xl group-hover:scale-110 group-hover:rotate-3 transition-transform">
          {game.emoji}
        </div>

        <h3 className="text-2xl font-extrabold text-slate-800 text-center mb-2">
          {gameText.title}
        </h3>
        <p className="text-slate-600 text-center text-sm sm:text-base font-medium leading-snug mb-6">
          {gameText.desc}
        </p>
      </div>

      <button
        type="button"
        className={`clay-btn w-full py-3.5 px-5 text-lg ${game.badgeColor}`}
      >
        <Play className="w-5 h-5 fill-current" />
        <span>{t.startGameBtn}</span>
      </button>
    </div>
  );
}
