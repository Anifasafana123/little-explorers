"use client";

import React, { useState, useEffect } from "react";
import { Volume2, ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { TranslationSchema } from "@/data/translations";
import { LanguageCode, speakText, playFeedbackTone } from "@/utils/speech";
import GameProgress from "@/components/GameProgress";

interface MazeAdventureProps {
  t: TranslationSchema;
  language: LanguageCode;
  onComplete: (score: number, maxScore: number, stars: number) => void;
}

const MAZE_LEVELS: number[][][] = [
  [
    [0, 0, 1, 1, 1],
    [1, 0, 0, 2, 1],
    [1, 1, 0, 1, 1],
    [1, 2, 0, 0, 0],
    [1, 1, 1, 1, 0],
  ],
  [
    [0, 1, 0, 0, 0],
    [0, 0, 0, 1, 0],
    [1, 2, 1, 1, 0],
    [1, 0, 0, 0, 0],
    [1, 1, 2, 1, 0],
  ],
  [
    [0, 0, 0, 2, 1],
    [1, 1, 0, 1, 1],
    [0, 0, 0, 0, 1],
    [0, 1, 2, 0, 1],
    [0, 0, 1, 0, 0],
  ],
];

export default function MazeAdventure({
  t,
  language,
  onComplete,
}: MazeAdventureProps) {
  const [levelIdx, setLevelIdx] = useState<number>(0);
  const [bunnyPos, setBunnyPos] = useState<{ r: number; c: number }>({ r: 0, c: 0 });
  const [stars, setStars] = useState<number>(0);
  const [trapWarning, setTrapWarning] = useState<boolean>(false);

  const grid = MAZE_LEVELS[levelIdx];
  const goalPos = { r: 4, c: 4 };

  useEffect(() => {
    setBunnyPos({ r: 0, c: 0 });
    speakText(t.maze.instruction, language);
  }, [levelIdx, language, t.maze.instruction]);

  const attemptMove = (targetR: number, targetC: number) => {
    if (targetR < 0 || targetR > 4 || targetC < 0 || targetC > 4) return;
    const dr = Math.abs(targetR - bunnyPos.r);
    const dc = Math.abs(targetC - bunnyPos.c);
    if (dr + dc !== 1) return;

    const cell = grid[targetR][targetC];
    if (cell === 1) {
      playFeedbackTone("click");
      return;
    }
    if (cell === 2) {
      playFeedbackTone("error");
      setTrapWarning(true);
      speakText(t.maze.dangerTrap, language);
      setTimeout(() => setTrapWarning(false), 1200);
      return;
    }

    playFeedbackTone("click");
    setBunnyPos({ r: targetR, c: targetC });

    if (targetR === goalPos.r && targetC === goalPos.c) {
      playFeedbackTone("success");
      const nextStars = stars + 1;
      setStars(nextStars);
      setTimeout(() => {
        if (levelIdx + 1 < MAZE_LEVELS.length) {
          setLevelIdx(levelIdx + 1);
        } else {
          onComplete(nextStars, MAZE_LEVELS.length, nextStars);
        }
      }, 700);
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp") attemptMove(bunnyPos.r - 1, bunnyPos.c);
      if (e.key === "ArrowDown") attemptMove(bunnyPos.r + 1, bunnyPos.c);
      if (e.key === "ArrowLeft") attemptMove(bunnyPos.r, bunnyPos.c - 1);
      if (e.key === "ArrowRight") attemptMove(bunnyPos.r, bunnyPos.c + 1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  return (
    <div className="max-w-4xl mx-auto">
      <GameProgress
        currentStep={levelIdx + 1}
        totalSteps={MAZE_LEVELS.length}
        stars={stars}
      />

      <div className="clay-card p-6 sm:p-8 bg-gradient-to-br from-lime-50 to-emerald-50 border-4 border-lime-300">
        <div className="flex items-center justify-between gap-4 mb-4 bg-white/90 p-4 rounded-2xl border-2 border-lime-300">
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-800">
            {t.maze.instruction}
          </h3>
          <button
            onClick={() => speakText(t.maze.instruction, language)}
            className="clay-btn bg-lime-600 hover:bg-lime-700 text-white px-4 py-2.5 flex-shrink-0"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>

        {trapWarning && (
          <div className="mb-4 p-3 rounded-2xl bg-rose-400 text-white text-center font-extrabold animate-shake">
            ⚠️ {t.maze.dangerTrap}
          </div>
        )}

        <div className="grid grid-cols-5 gap-2 sm:gap-3 max-w-md mx-auto bg-emerald-800 p-3 sm:p-4 rounded-3xl shadow-clay">
          {grid.map((row, rIdx) =>
            row.map((cell, cIdx) => {
              const isBunny = bunnyPos.r === rIdx && bunnyPos.c === cIdx;
              const isCarrot = goalPos.r === rIdx && goalPos.c === cIdx;
              const isAdjacent =
                Math.abs(rIdx - bunnyPos.r) + Math.abs(cIdx - bunnyPos.c) === 1;

              return (
                <button
                  key={`${rIdx}-${cIdx}`}
                  onClick={() => attemptMove(rIdx, cIdx)}
                  className={`aspect-square rounded-2xl flex items-center justify-center text-3xl sm:text-4xl transition-all cursor-pointer ${
                    cell === 1
                      ? "bg-emerald-700 border-2 border-emerald-600"
                      : cell === 2
                      ? "bg-amber-200 border-2 border-amber-400"
                      : isAdjacent
                      ? "bg-lime-200 border-4 border-lime-500 animate-pulse"
                      : "bg-lime-100 border-2 border-lime-300"
                  }`}
                >
                  {isBunny ? (
                    <span className="animate-bounce">🐰</span>
                  ) : isCarrot ? (
                    <span>🥕</span>
                  ) : cell === 1 ? (
                    <span>🌳</span>
                  ) : cell === 2 ? (
                    <span>🪨</span>
                  ) : null}
                </button>
              );
            })
          )}
        </div>

        <div className="mt-6 flex flex-col items-center gap-2">
          <p className="text-sm font-bold text-slate-600 mb-1">{t.maze.moveHint}</p>
          <button
            onClick={() => attemptMove(bunnyPos.r - 1, bunnyPos.c)}
            className="clay-btn bg-amber-400 text-slate-900 w-16 h-14"
          >
            <ArrowUp className="w-7 h-7" />
          </button>
          <div className="flex gap-3">
            <button
              onClick={() => attemptMove(bunnyPos.r, bunnyPos.c - 1)}
              className="clay-btn bg-amber-400 text-slate-900 w-16 h-14"
            >
              <ArrowLeft className="w-7 h-7" />
            </button>
            <button
              onClick={() => attemptMove(bunnyPos.r + 1, bunnyPos.c)}
              className="clay-btn bg-amber-400 text-slate-900 w-16 h-14"
            >
              <ArrowDown className="w-7 h-7" />
            </button>
            <button
              onClick={() => attemptMove(bunnyPos.r, bunnyPos.c + 1)}
              className="clay-btn bg-amber-400 text-slate-900 w-16 h-14"
            >
              <ArrowRight className="w-7 h-7" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
