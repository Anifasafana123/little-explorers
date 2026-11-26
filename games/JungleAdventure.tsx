"use client";

import React, { useState, useEffect } from "react";
import { Volume2 } from "lucide-react";
import { TranslationSchema } from "@/data/translations";
import { LanguageCode, speakText, playFeedbackTone } from "@/utils/speech";
import GameProgress from "@/components/GameProgress";

interface JungleAdventureProps {
  t: TranslationSchema;
  language: LanguageCode;
  onComplete: (score: number, maxScore: number, stars: number) => void;
}

export default function JungleAdventure({
  t,
  language,
  onComplete,
}: JungleAdventureProps) {
  const [step, setStep] = useState<number>(1);
  const [act4SubStep, setAct4SubStep] = useState<1 | 2>(1);
  const [stars, setStars] = useState<number>(0);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [isPatched, setIsPatched] = useState<boolean>(false);
  const [bananaCountTarget, setBananaCountTarget] = useState<number>(4);

  useEffect(() => {
    setBananaCountTarget(Math.floor(Math.random() * 3) + 3);
  }, []);

  const getCurrentPromptText = (): string => {
    if (step === 1) return `${t.jungle.act1Title}. ${t.jungle.act1Q}`;
    if (step === 2) return `${t.jungle.act2Title}. ${t.jungle.act2Q}`;
    if (step === 3) return `${t.jungle.act3Title}. ${t.jungle.act3Q}`;
    if (step === 4) {
      return act4SubStep === 1
        ? `${t.jungle.act4Title}. ${t.jungle.act4Q1}`
        : `${t.jungle.act4Title}. ${t.jungle.act4Q2}`;
    }
    return `${t.jungle.act5Title}. ${t.jungle.act5Q}`;
  };

  useEffect(() => {
    speakText(getCurrentPromptText(), language);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, act4SubStep, language]);

  const handleCorrect = (advanceCallback: () => void) => {
    playFeedbackTone("success");
    setFeedback({ type: "success", text: t.greatJobFeedback });
    setTimeout(() => {
      setFeedback(null);
      advanceCallback();
    }, 1100);
  };

  const handleWrong = () => {
    playFeedbackTone("error");
    setFeedback({ type: "error", text: t.tryAgainFeedback });
    speakText(t.tryAgainFeedback, language);
    setTimeout(() => setFeedback(null), 1300);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <GameProgress currentStep={step} totalSteps={5} stars={stars} />

      <div className="clay-card p-6 sm:p-8 bg-gradient-to-b from-emerald-50 to-lime-50 border-4 border-emerald-200 relative">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 bg-white/90 p-4 rounded-2xl border-2 border-emerald-200">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600">
              {step === 1 && t.jungle.act1Title}
              {step === 2 && t.jungle.act2Title}
              {step === 3 && t.jungle.act3Title}
              {step === 4 && t.jungle.act4Title}
              {step === 5 && t.jungle.act5Title}
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-800 mt-1">
              {step === 1 && t.jungle.act1Q}
              {step === 2 && t.jungle.act2Q}
              {step === 3 && t.jungle.act3Q}
              {step === 4 && (act4SubStep === 1 ? t.jungle.act4Q1 : t.jungle.act4Q2)}
              {step === 5 && t.jungle.act5Q}
            </h3>
          </div>
          <button
            onClick={() => speakText(getCurrentPromptText(), language)}
            className="clay-btn bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-3 flex-shrink-0"
          >
            <Volume2 className="w-6 h-6" />
            <span>{t.listenBtn}</span>
          </button>
        </div>

        {feedback && (
          <div
            className={`mb-6 p-4 rounded-2xl text-center text-xl font-extrabold animate-pop ${
              feedback.type === "success"
                ? "bg-emerald-500 text-white"
                : "bg-rose-400 text-white animate-shake"
            }`}
          >
            {feedback.type === "success" ? "🌟 " : "🤔 "}
            {feedback.text}
          </div>
        )}

        {step === 1 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <button
              onClick={handleWrong}
              className="clay-card p-6 bg-stone-200 hover:bg-stone-300 border-4 border-stone-400 flex flex-col items-center gap-4 cursor-pointer group"
            >
              <svg viewBox="0 0 220 120" className="w-full h-36 rounded-2xl bg-amber-100 p-2">
                <path d="M10 100 Q 110 20 210 100" stroke="#78716C" strokeWidth="28" fill="none" strokeLinecap="round" />
                <polygon points="60,65 75,45 90,65" fill="#57534E" />
                <polygon points="105,50 120,30 135,50" fill="#44403C" />
                <polygon points="145,70 160,50 175,70" fill="#57534E" />
                <text x="15" y="35" fontSize="28">🐒</text>
                <text x="175" y="35" fontSize="26">⚠️</text>
              </svg>
              <span className="text-xl font-extrabold text-stone-700">
                🪨 {t.jungle.rockyPath}
              </span>
            </button>

            <button
              onClick={() =>
                handleCorrect(() => {
                  setStars((s) => s + 1);
                  setStep(2);
                })
              }
              className="clay-card p-6 bg-emerald-100 hover:bg-emerald-200 border-4 border-emerald-400 flex flex-col items-center gap-4 cursor-pointer group"
            >
              <svg viewBox="0 0 220 120" className="w-full h-36 rounded-2xl bg-sky-100 p-2">
                <path d="M10 100 Q 110 20 210 100" stroke="#FDE68A" strokeWidth="28" fill="none" strokeLinecap="round" />
                <circle cx="50" cy="30" r="14" fill="#FACC15" />
                <text x="20" y="95" fontSize="28">🐒</text>
                <text x="95" y="55" fontSize="24">🌼</text>
                <text x="170" y="95" fontSize="28">🌴</text>
              </svg>
              <span className="text-xl font-extrabold text-emerald-800">
                ✨ {t.jungle.smoothPath}
              </span>
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col items-center">
            <div className="text-8xl mb-6 animate-bounce-slow">🐒</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-xl">
              <button
                onClick={() =>
                  handleCorrect(() => {
                    setStars((s) => s + 1);
                    setStep(3);
                  })
                }
                className="clay-card p-8 bg-amber-100 hover:bg-amber-200 border-4 border-amber-400 flex flex-col items-center gap-3 cursor-pointer"
              >
                <span className="text-7xl">🍌</span>
                <span className="text-2xl font-extrabold text-amber-900">
                  {t.jungle.banana}
                </span>
              </button>

              <button
                onClick={handleWrong}
                className="clay-card p-8 bg-lime-100 hover:bg-lime-200 border-4 border-lime-400 flex flex-col items-center gap-3 cursor-pointer"
              >
                <span className="text-7xl">🌿</span>
                <span className="text-2xl font-extrabold text-lime-900">
                  {t.jungle.grass}
                </span>
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col items-center">
            <div className="bg-white rounded-3xl p-6 border-4 border-amber-300 mb-8 flex flex-wrap items-center justify-center gap-4 min-h-[140px] w-full">
              {Array.from({ length: bananaCountTarget }).map((_, idx) => (
                <div
                  key={idx}
                  className="text-6xl sm:text-7xl animate-pop hover:scale-125 transition-transform cursor-pointer"
                  onClick={() => {
                    playFeedbackTone("click");
                    speakText(String(idx + 1), language);
                  }}
                >
                  🍌
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-4 sm:gap-6 w-full max-w-md">
              {[0, 1, 2].map((i) => {
                const choices =
                  bananaCountTarget === 3 ? [2, 3, 4] : [3, 4, 5];
                const val = choices[i];
                return (
                  <button
                    key={val}
                    onClick={() => {
                      if (val === bananaCountTarget) {
                        handleCorrect(() => {
                          setStars((s) => s + 1);
                          setStep(4);
                        });
                      } else {
                        handleWrong();
                      }
                    }}
                    className="clay-btn bg-amber-400 hover:bg-amber-500 text-slate-900 py-6 text-4xl font-extrabold"
                  >
                    {val}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="flex flex-col items-center">
            {act4SubStep === 1 ? (
              <>
                <div className="text-8xl mb-6 animate-float">🪣</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-xl">
                  <button
                    onClick={() =>
                      handleCorrect(() => {
                        setAct4SubStep(2);
                      })
                    }
                    className="clay-card p-8 bg-sky-100 hover:bg-sky-200 border-4 border-sky-400 flex flex-col items-center gap-3 cursor-pointer"
                  >
                    <span className="text-7xl">💧</span>
                    <span className="text-2xl font-extrabold text-sky-900">
                      {t.jungle.water}
                    </span>
                  </button>

                  <button
                    onClick={handleWrong}
                    className="clay-card p-8 bg-amber-100 hover:bg-amber-200 border-4 border-amber-400 flex flex-col items-center gap-3 cursor-pointer"
                  >
                    <span className="text-7xl">🍌</span>
                    <span className="text-2xl font-extrabold text-amber-900">
                      {t.jungle.bananasOpt}
                    </span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="mb-6">
                  <svg viewBox="0 0 180 160" className="w-44 h-40">
                    <path d="M 40 45 L 55 140 L 125 140 L 140 45 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="4" />
                    <path d="M 40 45 Q 90 5 140 45" fill="none" stroke="#64748B" strokeWidth="5" />
                    {!isPatched ? (
                      <>
                        <circle cx="95" cy="105" r="10" fill="#1E293B" />
                        <path d="M 95 112 Q 115 130 112 150" stroke="#0EA5E9" strokeWidth="5" fill="none" strokeDasharray="4 4" />
                      </>
                    ) : (
                      <g>
                        <rect x="80" y="90" width="30" height="30" rx="6" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
                        <line x1="85" y1="95" x2="105" y2="115" stroke="#CA8A04" strokeWidth="3" />
                        <line x1="105" y1="95" x2="85" y2="115" stroke="#CA8A04" strokeWidth="3" />
                      </g>
                    )}
                  </svg>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-xl">
                  <button
                    onClick={() => {
                      setIsPatched(true);
                      handleCorrect(() => {
                        setStars((s) => s + 1);
                        setStep(5);
                      });
                    }}
                    className="clay-card p-6 bg-amber-100 hover:bg-amber-200 border-4 border-amber-400 flex flex-col items-center gap-3 cursor-pointer"
                  >
                    <span className="text-6xl">🩹</span>
                    <span className="text-xl font-extrabold text-amber-900 text-center">
                      {t.jungle.patchHole}
                    </span>
                  </button>

                  <button
                    onClick={handleWrong}
                    className="clay-card p-6 bg-slate-100 hover:bg-slate-200 border-4 border-slate-300 flex flex-col items-center gap-3 cursor-pointer"
                  >
                    <span className="text-6xl">🕳️</span>
                    <span className="text-xl font-extrabold text-slate-700 text-center">
                      {t.jungle.ignoreHole}
                    </span>
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {step === 5 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <button
              onClick={() =>
                handleCorrect(() => {
                  const finalStars = stars + 1;
                  setStars(finalStars);
                  onComplete(finalStars, 5, finalStars);
                })
              }
              className="clay-card p-8 bg-rose-100 hover:bg-rose-200 border-4 border-rose-400 flex flex-col items-center gap-3 cursor-pointer"
            >
              <span className="text-7xl">🍎</span>
              <span className="text-xl font-extrabold text-rose-800">
                {t.jungle.apple}
              </span>
            </button>

            <button
              onClick={handleWrong}
              className="clay-card p-8 bg-amber-100 hover:bg-amber-200 border-4 border-amber-300 flex flex-col items-center gap-3 cursor-pointer"
            >
              <span className="text-7xl">🍌</span>
              <span className="text-xl font-extrabold text-amber-800">
                {t.jungle.banana}
              </span>
            </button>

            <button
              onClick={handleWrong}
              className="clay-card p-8 bg-emerald-100 hover:bg-emerald-200 border-4 border-emerald-300 flex flex-col items-center gap-3 cursor-pointer"
            >
              <span className="text-7xl">🍃</span>
              <span className="text-xl font-extrabold text-emerald-800">
                {t.jungle.leaf}
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
