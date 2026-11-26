export type GameId =
  | "jungle"
  | "puzzle"
  | "memory"
  | "sorting"
  | "drawing"
  | "maze"
  | "sound"
  | "routine";

export interface GameConfig {
  id: GameId;
  emoji: string;
  accentBg: string;
  accentBorder: string;
  badgeColor: string;
  maxStars: number;
}

export const GAMES_LIST: GameConfig[] = [
  {
    id: "jungle",
    emoji: "🐒",
    accentBg: "bg-emerald-100",
    accentBorder: "border-emerald-300",
    badgeColor: "bg-emerald-500 text-white",
    maxStars: 5,
  },
  {
    id: "puzzle",
    emoji: "🧩",
    accentBg: "bg-amber-100",
    accentBorder: "border-amber-300",
    badgeColor: "bg-amber-500 text-white",
    maxStars: 4,
  },
  {
    id: "memory",
    emoji: "🃏",
    accentBg: "bg-pink-100",
    accentBorder: "border-pink-300",
    badgeColor: "bg-pink-500 text-white",
    maxStars: 6,
  },
  {
    id: "sorting",
    emoji: "🧺",
    accentBg: "bg-sky-100",
    accentBorder: "border-sky-300",
    badgeColor: "bg-sky-500 text-white",
    maxStars: 8,
  },
  {
    id: "drawing",
    emoji: "🎨",
    accentBg: "bg-purple-100",
    accentBorder: "border-purple-300",
    badgeColor: "bg-purple-500 text-white",
    maxStars: 4,
  },
  {
    id: "maze",
    emoji: "🐰",
    accentBg: "bg-lime-100",
    accentBorder: "border-lime-300",
    badgeColor: "bg-lime-600 text-white",
    maxStars: 3,
  },
  {
    id: "sound",
    emoji: "🔊",
    accentBg: "bg-orange-100",
    accentBorder: "border-orange-300",
    badgeColor: "bg-orange-500 text-white",
    maxStars: 6,
  },
  {
    id: "routine",
    emoji: "🌞",
    accentBg: "bg-teal-100",
    accentBorder: "border-teal-300",
    badgeColor: "bg-teal-500 text-white",
    maxStars: 5,
  },
];
