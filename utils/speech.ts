export type LanguageCode = "en" | "ta" | "si";

const LANG_LOCALES: Record<LanguageCode, string> = {
  en: "en-US",
  ta: "ta-IN",
  si: "si-LK",
};

export function speakText(text: string, lang: LanguageCode = "en"): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = LANG_LOCALES[lang];
    utterance.rate = 0.9;
    utterance.pitch = 1.15;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Ignore speech synthesis errors on unsupported devices
  }
}

export function playFeedbackTone(type: "success" | "error" | "click" | "win"): void {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const tones: Record<"click" | "success" | "error" | "win", number[]> = {
      click: [520, 680],
      success: [523.25, 659.25, 783.99],
      error: [220, 160],
      win: [523.25, 659.25, 783.99, 1046.5],
    };

    const freqs = tones[type];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type === "error" ? "sawtooth" : "triangle";
      osc.frequency.setValueAtTime(freq, now + idx * 0.09);
      gain.gain.setValueAtTime(0.2, now + idx * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.09);
      osc.stop(now + idx * 0.09 + 0.25);
    });
  } catch {
    // Ignore audio context restrictions
  }
}
