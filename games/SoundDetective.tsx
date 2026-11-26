"use client";

import React, { useState, useEffect } from "react";
import { Volume2 } from "lucide-react";
import { SOUND_QUESTIONS, SoundQuestion } from "@/data/questions";
import { TranslationSchema } from "@/data/translations";
import { LanguageCode, speakText, playFeedbackTone } from "@/utils/speech";
import GameProgress from "@/components/GameProgress";

interface SoundDetectiveProps {
  t: TranslationSchema;
  language: LanguageCode;
  onComplete: (score: number, maxScore: number, stars: number) => void;
}

function playSynthesizedClue(type: SoundQuestion["soundType"]) {
  if (typeof window === "undefined") return;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;

  const ctx = new AudioCtx();
  const now = ctx.currentTime;

  if (type === "bell") {
    [880, 1320].forEach((freq) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.1);
    });
  } else if (type === "horn") {
    [0, 0.32].forEach((offset) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(340, now + offset);
      gain.gain.setValueAtTime(0.22, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.22);
    });
  } else if (type === "bird") {
    [0, 0.25].forEach((offset) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(1400, now + offset);
      osc.frequency.exponentialRampToValueAtTime(2200, now + offset + 0.14);
      gain.gain.setValueAtTime(0.2, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.16);
    });
  } else if (type === "train") {
    [0, 0.45].forEach((offset) => {
      [220, 277].forEach((freq) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now + offset);
        gain.gain.setValueAtTime(0.25, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.35);
      });
    });
  } else if (type === "dog") {
    [0, 0.3].forEach((offset) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(320, now + offset);
      osc.frequency.exponentialRampToValueAtTime(130, now + offset + 0.18);
      gain.gain.setValueAtTime(0.25, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.2);
    });
  } else if (type === "duck") {
    [0, 0.28].forEach((offset) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(420, now + offset);
      osc.frequency.linearRampToValueAtTime(260, now + offset + 0.2);
      gain.gain.setValueAtTime(0.18, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.22);
    });
  }
}

export default function SoundDetective({
  t,
  language,
  onComplete,
}: SoundDetectiveProps) {
  const [qIdx, setQIdx] = useState<number>(0);
  const [stars, setStars] = useState<number>(0);
  const [isPlayingSound, setIsPlayingSound] = useState<boolean>(false);
  const [wrongIdx, setWrongIdx] = useState<number | null>(null);

  const currentQ = SOUND_QUESTIONS[qIdx];

  const triggerClue = () => {
    setIsPlayingSound(true);
    playSynthesizedClue(currentQ.soundType);
    setTimeout(() => setIsPlayingSound(false), 900);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      triggerClue();
    }, 350);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qIdx]);

  const handleGuess = (isCorrect: boolean, idx: number) => {
    if (isCorrect) {
      playFeedbackTone("success");
      const nextStars = stars + 1;
      setStars(nextStars);
      setTimeout(() => {
        if (qIdx + 1 < SOUND_QUESTIONS.length) {
          setQIdx(qIdx + 1);
        } else {
          onComplete(nextStars, SOUND_QUESTIONS.length, nextStars);
        }
      }, 700);
    } else {
      playFeedbackTone("error");
      setWrongIdx(idx);
      speakText(t.tryAgainFeedback, language);
      setTimeout(() => setWrongIdx(null), 500);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <GameProgress
        currentStep={qIdx + 1}
        totalSteps={SOUND_QUESTIONS.length}
        stars={stars}
      />

      <div className="clay-card p-6 sm:p-8 bg-gradient-to-br from-orange-50 to-amber-50 border-4 border-orange-200 text-center">
        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-800 mb-6">
          {t.sound.instruction}
        </h3>

        <button
          onClick={triggerClue}
          className={`mx-auto mb-8 w-44 h-44 rounded-full bg-gradient-to-br from-orange-400 to-amber-500 border-8 border-white shadow-clay flex flex-col items-center justify-center text-white cursor-pointer hover:scale-105 transition-transform ${
            isPlayingSound ? "scale-110 ring-8 ring-orange-200" : ""
          }`}
        >
          <Volume2 className={`w-20 h-20 ${isPlayingSound ? "animate-bounce" : ""}`} />
          <span className="text-sm font-extrabold mt-1">{t.sound.playSoundBtn}</span>
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-3xl mx-auto">
          {currentQ.options.map((opt, idx) => (
            <button
              key={opt.labelKey}
              onClick={() => handleGuess(opt.isCorrect, idx)}
              className={`clay-card p-6 bg-white hover:bg-orange-50 border-4 border-orange-200 flex flex-col items-center gap-3 cursor-pointer hover:scale-105 ${
                wrongIdx === idx ? "animate-shake border-rose-400 bg-rose-50" : ""
              }`}
            >
              <span className="text-7xl">{opt.emoji}</span>
              <span className="text-xl font-extrabold text-slate-800">
                {t.sound[opt.labelKey]}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
