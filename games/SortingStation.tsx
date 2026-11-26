"use client";

import React, { useState, useEffect } from "react";
import { Volume2 } from "lucide-react";
import { SORTING_ITEMS, SortCategory, SortableItem } from "@/data/questions";
import { TranslationSchema } from "@/data/translations";
import { LanguageCode, speakText, playFeedbackTone } from "@/utils/speech";
import GameProgress from "@/components/GameProgress";

interface SortingStationProps {
  t: TranslationSchema;
  language: LanguageCode;
  onComplete: (score: number, maxScore: number, stars: number) => void;
}

export default function SortingStation({
  t,
  language,
  onComplete,
}: SortingStationProps) {
  const [remainingItems, setRemainingItems] = useState<SortableItem[]>(SORTING_ITEMS);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(SORTING_ITEMS[0].id);
  const [sortedCount, setSortedCount] = useState<number>(0);
  const [bucketItems, setBucketItems] = useState<Record<SortCategory, string[]>>({
    fruits: [],
    animals: [],
    shapes: [],
    vehicles: [],
  });
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    speakText(t.sorting.instruction, language);
  }, [language, t.sorting.instruction]);

  const categories: Array<{
    key: SortCategory;
    label: string;
    emoji: string;
    bg: string;
    border: string;
  }> = [
    { key: "fruits", label: t.sorting.catFruits, emoji: "🧺", bg: "bg-rose-100", border: "border-rose-400" },
    { key: "animals", label: t.sorting.catAnimals, emoji: "🐾", bg: "bg-amber-100", border: "border-amber-400" },
    { key: "shapes", label: t.sorting.catShapes, emoji: "🔷", bg: "bg-purple-100", border: "border-purple-400" },
    { key: "vehicles", label: t.sorting.catVehicles, emoji: "🚦", bg: "bg-sky-100", border: "border-sky-400" },
  ];

  const handlePlaceInCategory = (targetCategory: SortCategory, itemOverride?: SortableItem) => {
    const activeItem =
      itemOverride || remainingItems.find((i) => i.id === selectedItemId) || remainingItems[0];
    if (!activeItem) return;

    if (activeItem.category === targetCategory) {
      playFeedbackTone("success");
      const nextRemaining = remainingItems.filter((i) => i.id !== activeItem.id);
      setRemainingItems(nextRemaining);
      setBucketItems((prev) => ({
        ...prev,
        [targetCategory]: [...prev[targetCategory], activeItem.emoji],
      }));
      setSelectedItemId(nextRemaining[0]?.id || null);

      const nextSorted = sortedCount + 1;
      setSortedCount(nextSorted);

      if (nextSorted === SORTING_ITEMS.length) {
        setTimeout(() => {
          onComplete(nextSorted, SORTING_ITEMS.length, nextSorted);
        }, 700);
      }
    } else {
      playFeedbackTone("error");
      setFeedback(t.tryAgainFeedback);
      speakText(t.tryAgainFeedback, language);
      setTimeout(() => setFeedback(null), 1200);
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <GameProgress
        currentStep={sortedCount}
        totalSteps={SORTING_ITEMS.length}
        stars={sortedCount}
      />

      <div className="clay-card p-6 sm:p-8 bg-gradient-to-br from-sky-50 to-indigo-50 border-4 border-sky-200">
        <div className="flex items-center justify-between gap-4 mb-6 bg-white/90 p-4 rounded-2xl border-2 border-sky-200">
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-800">
            {t.sorting.instruction}
          </h3>
          <button
            onClick={() => speakText(t.sorting.instruction, language)}
            className="clay-btn bg-sky-500 hover:bg-sky-600 text-white px-4 py-2.5 flex-shrink-0"
          >
            <Volume2 className="w-5 h-5" />
            <span>{t.listenBtn}</span>
          </button>
        </div>

        {feedback && (
          <div className="mb-4 p-3 rounded-2xl bg-rose-400 text-white text-center font-extrabold text-lg animate-shake">
            🤔 {feedback}
          </div>
        )}

        <div className="bg-white rounded-3xl p-5 border-4 border-dashed border-sky-300 mb-8 min-h-[120px] flex flex-wrap items-center justify-center gap-4">
          {remainingItems.map((item) => {
            const isSelected = item.id === selectedItemId;
            return (
              <button
                key={item.id}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData("text/plain", item.id);
                  setSelectedItemId(item.id);
                }}
                onClick={() => {
                  playFeedbackTone("click");
                  setSelectedItemId(item.id);
                }}
                className={`w-20 h-20 sm:w-24 sm:h-24 rounded-3xl text-5xl sm:text-6xl flex items-center justify-center transition-all cursor-pointer ${
                  isSelected
                    ? "bg-amber-200 border-4 border-amber-500 scale-110 shadow-clay-sm"
                    : "bg-slate-100 border-2 border-slate-200 hover:scale-105"
                }`}
              >
                {item.emoji}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <div
              key={cat.key}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const id = e.dataTransfer.getData("text/plain");
                const found = remainingItems.find((i) => i.id === id);
                handlePlaceInCategory(cat.key, found);
              }}
              onClick={() => handlePlaceInCategory(cat.key)}
              className={`clay-card ${cat.bg} border-4 ${cat.border} p-5 flex flex-col items-center justify-between min-h-[190px] cursor-pointer hover:scale-105 transition-transform`}
            >
              <div className="text-center">
                <div className="text-4xl mb-1">{cat.emoji}</div>
                <div className="text-xl font-extrabold text-slate-800">{cat.label}</div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 mt-3 bg-white/80 w-full rounded-2xl p-2 min-h-[56px]">
                {bucketItems[cat.key].map((em, i) => (
                  <span key={i} className="text-3xl animate-pop">
                    {em}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
