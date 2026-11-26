"use client";

import { useState, useEffect, useRef } from "react";

interface UseGameTimerProps {
  maxSeconds?: number;
  isActive: boolean;
  onTimeUp: () => void;
}

export function useGameTimer({
  maxSeconds = 600,
  isActive,
  onTimeUp,
}: UseGameTimerProps) {
  const [secondsLeft, setSecondsLeft] = useState<number>(maxSeconds);
  const onTimeUpRef = useRef(onTimeUp);

  useEffect(() => {
    onTimeUpRef.current = onTimeUp;
  }, [onTimeUp]);

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          onTimeUpRef.current();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive]);

  const resetTimer = () => setSecondsLeft(maxSeconds);

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  return {
    secondsLeft,
    formattedTime,
    resetTimer,
    isLowTime: secondsLeft <= 60,
  };
}
