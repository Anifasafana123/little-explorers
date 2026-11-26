"use client";

import React, { useState, useEffect } from "react";
import { Volume2 } from "lucide-react";
import { MEMORY_PAIRS } from "@/data/questions";
import { TranslationSchema } from "@/data/translations";
import { LanguageCode, speakText, playFeedbackTone } from "@/utils/speech";
import GameProgress from "@/components/GameProgress";

interface MemoryChallengeProps {
  t: TranslationSchema;
  language: LanguageCode;
  onComplete: (score: number, maxScore: number, stars: number) => void;
}

interface CardItem {
  uid: number;
  pairId: string;
  emoji: string;
  bg: string;
  isFlipped: boolean;
  isMatched: boolean;
}

function createShuffledDeck(): CardItem[] {
  const doubled = [...MEMORY_PAIRS, ...MEMORY_PAIRS].map((item, index) => ({
    uid: index,
    pairId: item.pairId,
    emoji: item.emoji,
    bg: item.bg,
    isFlipped: false,
    isMatched: false,
  }));

  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled;
}

export default function MemoryChallenge({
  t,
  language,
  onComplete,
}: MemoryChallengeProps) {
  const [cards, setCards] = useState<CardItem[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<number>(0);
  const [moves, setMoves] = useState<number>(0);
  const [locked, setLocked] = useState<boolean>(false);

  useEffect(() => {
    setCards(createShuffledDeck());
    speakText(t.memory.instruction, language);
  }, [language, t.memory.instruction]);

  const handleCardClick = (index: number) => {
    if (locked || cards[index].isFlipped || cards[index].isMatched) return;

    playFeedbackTone("click");
    const updated = [...cards];
    updated[index].isFlipped = true;
    setCards(updated);

    const nextFlipped = [...flippedIndices, index];
    setFlippedIndices(nextFlipped);

    if (nextFlipped.length === 2) {
      setLocked(true);
      setMoves((m) => m + 1);
      const [firstIdx, secondIdx] = nextFlipped;

      if (updated[firstIdx].pairId === updated[secondIdx].pairId) {
        playFeedbackTone("success");
        setTimeout(() => {
          const matchedDeck = [...updated];
          matchedDeck[firstIdx].isMatched = true;
          matchedDeck[secondIdx].isMatched = true;
          setCards(matchedDeck);
          setFlippedIndices([]);
          setLocked(false);

          const nextMatches = matchedPairs + 1;
          setMatchedPairs(nextMatches);

          if (nextMatches === MEMORY_PAIRS.length) {
            setTimeout(() => {
              onComplete(nextMatches, MEMORY_PAIRS.length, nextMatches);
            }, 700);
          }
        }, 500);
      } else {
        setTimeout(() => {
          const resetDeck = [...updated];
          resetDeck[firstIdx].isFlipped = false;
          resetDeck[secondIdx].isFlipped = false;
          setCards(resetDeck);
          setFlippedIndices([]);
          setLocked(false);
        }, 900);
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <GameProgress
        currentStep={matchedPairs}
        totalSteps={MEMORY_PAIRS.length}
        stars={matchedPairs}
      />

      <div className="clay-card p-6 sm:p-8 bg-gradient-to-br from-pink-50 to-rose-50 border-4 border-pink-200">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 bg-white/90 p-4 rounded-2xl border-2 border-pink-200">
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-800">
            {t.memory.instruction}
          </h3>
          <div className="flex items-center gap-3">
            <span className="bg-pink-100 text-pink-800 font-bold px-3 py-1.5 rounded-xl text-sm">
              {t.memory.movesLabel}: {moves}
            </span>
            <button
              onClick={() => speakText(t.memory.instruction, language)}
              className="clay-btn bg-pink-500 hover:bg-pink-600 text-white px-4 py-2"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-5 max-w-2xl mx-auto">
          {cards.map((card, idx) => {
            const revealed = card.isFlipped || card.isMatched;
            return (
              <button
                key={card.uid}
                onClick={() => handleCardClick(idx)}
                className="aspect-square perspective-1000 cursor-pointer focus:outline-none"
              >
                <div
                  className={`w-full h-full relative transition-transform duration-500 transform-style-3d ${
                    revealed ? "rotate-y-180" : ""
                  }`}
                >
                  <div className="absolute inset-0 backface-hidden rounded-3xl bg-gradient-to-br from-pink-400 to-purple-500 border-4 border-white shadow-clay-sm flex items-center justify-center text-4xl sm:text-5xl text-white font-extrabold">
                    ❓
                  </div>

                  <div
                    className={`absolute inset-0 backface-hidden rotate-y-180 rounded-3xl ${
                      card.bg
                    } border-4 ${
                      card.isMatched ? "border-emerald-400 ring-4 ring-emerald-200" : "border-white"
                    } shadow-clay-sm flex items-center justify-center text-5xl sm:text-6xl`}
                  >
                    {card.emoji}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
