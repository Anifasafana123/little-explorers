"use client";

import React, { useState, useEffect, useCallback } from "react";
import { translations } from "@/data/translations";
import { GAMES_LIST, GameId } from "@/data/games";
import { LanguageCode } from "@/utils/speech";
import { getProgress, saveGameResult, resetProgress, ExplorerProgress } from "@/utils/storage";
import { useGameTimer } from "@/hooks/useGameTimer";

import Header from "@/components/Header";
import WelcomeSection from "@/components/WelcomeSection";
import GameDashboard from "@/components/GameDashboard";
import GameTimer from "@/components/GameTimer";
import ResultScreen from "@/components/ResultScreen";

import JungleAdventure from "@/games/JungleAdventure";
import PuzzleWorld from "@/games/PuzzleWorld";
import MemoryChallenge from "@/games/MemoryChallenge";
import SortingStation from "@/games/SortingStation";
import DrawingTracing from "@/games/DrawingTracing";
import MazeAdventure from "@/games/MazeAdventure";
import SoundDetective from "@/games/SoundDetective";
import DailyRoutine from "@/games/DailyRoutine";

interface ResultState {
  score: number;
  maxScore: number;
  starsEarned: number;
  isTimeUp: boolean;
}

export default function LittleExplorersPage() {
  const [language, setLanguage] = useState<LanguageCode>("en");
  const [activeGame, setActiveGame] = useState<GameId | null>(null);
  const [gameSessionKey, setGameSessionKey] = useState<number>(0);
  const [result, setResult] = useState<ResultState | null>(null);
  const [progress, setProgress] = useState<ExplorerProgress>({ totalStars: 0, games: {} });

  const t = translations[language];

  useEffect(() => {
    setProgress(getProgress());
  }, []);

  const handleTimeUp = useCallback(() => {
    if (!activeGame) return;
    const cfg = GAMES_LIST.find((g) => g.id === activeGame);
    const maxS = cfg?.maxStars || 5;
    setResult({
      score: 0,
      maxScore: maxS,
      starsEarned: 1,
      isTimeUp: true,
    });
    const updated = saveGameResult(activeGame, 0, 1);
    setProgress(updated);
  }, [activeGame]);

  const { formattedTime, isLowTime, resetTimer } = useGameTimer({
    maxSeconds: 600,
    isActive: Boolean(activeGame && !result),
    onTimeUp: handleTimeUp,
  });

  const startGame = (gameId: GameId) => {
    setResult(null);
    setActiveGame(gameId);
    setGameSessionKey((k) => k + 1);
    resetTimer();
  };

  const exitToDashboard = () => {
    setActiveGame(null);
    setResult(null);
    resetTimer();
  };

  const handleGameComplete = (score: number, maxScore: number, starsEarned: number) => {
    if (!activeGame) return;
    const updated = saveGameResult(activeGame, score, starsEarned);
    setProgress(updated);
    setResult({
      score,
      maxScore,
      starsEarned,
      isTimeUp: false,
    });
  };

  const handleResetStars = () => {
    const empty = resetProgress();
    setProgress(empty);
  };

  const activeGameConfig = GAMES_LIST.find((g) => g.id === activeGame);

  return (
    <div className="min-h-screen flex flex-col bg-mint-50">
      <Header
        language={language}
        onLanguageChange={setLanguage}
        onHomeClick={exitToDashboard}
        totalStars={progress.totalStars}
        t={t}
        isPlayingGame={Boolean(activeGame)}
      />

      <main className="flex-1">
        {!activeGame ? (
          <>
            <WelcomeSection
              t={t}
              language={language}
              totalStars={progress.totalStars}
              onResetStars={handleResetStars}
            />
            <GameDashboard
              t={t}
              progress={progress}
              onSelectGame={startGame}
            />
          </>
        ) : (
          <div className="max-w-7xl mx-auto px-4 py-6 pb-16">
            {activeGameConfig && !result && (
              <GameTimer
                formattedTime={formattedTime}
                isLowTime={isLowTime}
                onExit={exitToDashboard}
                t={t}
                gameTitle={t.games[activeGame].title}
                gameEmoji={activeGameConfig.emoji}
              />
            )}

            {result && activeGameConfig ? (
              <ResultScreen
                gameTitle={t.games[activeGame].title}
                gameEmoji={activeGameConfig.emoji}
                score={result.score}
                maxScore={result.maxScore}
                starsEarned={result.starsEarned}
                isTimeUp={result.isTimeUp}
                t={t}
                language={language}
                onPlayAgain={() => startGame(activeGame)}
                onBackToGames={exitToDashboard}
              />
            ) : (
              <div key={gameSessionKey}>
                {activeGame === "jungle" && (
                  <JungleAdventure t={t} language={language} onComplete={handleGameComplete} />
                )}
                {activeGame === "puzzle" && (
                  <PuzzleWorld t={t} language={language} onComplete={handleGameComplete} />
                )}
                {activeGame === "memory" && (
                  <MemoryChallenge t={t} language={language} onComplete={handleGameComplete} />
                )}
                {activeGame === "sorting" && (
                  <SortingStation t={t} language={language} onComplete={handleGameComplete} />
                )}
                {activeGame === "drawing" && (
                  <DrawingTracing t={t} language={language} onComplete={handleGameComplete} />
                )}
                {activeGame === "maze" && (
                  <MazeAdventure t={t} language={language} onComplete={handleGameComplete} />
                )}
                {activeGame === "sound" && (
                  <SoundDetective t={t} language={language} onComplete={handleGameComplete} />
                )}
                {activeGame === "routine" && (
                  <DailyRoutine t={t} language={language} onComplete={handleGameComplete} />
                )}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
