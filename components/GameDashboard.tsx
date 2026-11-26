"use client";

import React from "react";
import { GAMES_LIST, GameId } from "@/data/games";
import { TranslationSchema } from "@/data/translations";
import { ExplorerProgress } from "@/utils/storage";
import GameCard from "./GameCard";

interface GameDashboardProps {
  t: TranslationSchema;
  progress: ExplorerProgress;
  onSelectGame: (gameId: GameId) => void;
}

export default function GameDashboard({
  t,
  progress,
  onSelectGame,
}: GameDashboardProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 py-6 pb-16">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-teal-800 flex items-center gap-2">
          <span>🎮</span>
          <span>{t.chooseGameHeading}</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {GAMES_LIST.map((game) => (
          <GameCard
            key={game.id}
            game={game}
            t={t}
            starsEarned={progress.games[game.id]?.starsEarned || 0}
            onSelect={onSelectGame}
          />
        ))}
      </div>
    </section>
  );
}
