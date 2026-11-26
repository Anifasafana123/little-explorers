export interface PuzzleLevel {
  id: number;
  title: string;
  bgGradient: string;
  sceneEmoji: string;
  missingShape: "circle" | "triangle" | "square" | "star";
  missingColor: string;
  options: Array<{
    id: string;
    shape: "circle" | "triangle" | "square" | "star";
    color: string;
    isCorrect: boolean;
  }>;
}

export const PUZZLE_LEVELS: PuzzleLevel[] = [
  {
    id: 1,
    title: "Sunny House Roof",
    bgGradient: "from-sky-100 to-emerald-100",
    sceneEmoji: "🏠",
    missingShape: "triangle",
    missingColor: "#F43F5E",
    options: [
      { id: "opt1", shape: "circle", color: "#38BDF8", isCorrect: false },
      { id: "opt2", shape: "triangle", color: "#F43F5E", isCorrect: true },
      { id: "opt3", shape: "square", color: "#FACC15", isCorrect: false },
    ],
  },
  {
    id: 2,
    title: "Bright Morning Sun",
    bgGradient: "from-amber-100 to-sky-100",
    sceneEmoji: "🌻",
    missingShape: "circle",
    missingColor: "#FACC15",
    options: [
      { id: "opt1", shape: "circle", color: "#FACC15", isCorrect: true },
      { id: "opt2", shape: "square", color: "#A855F7", isCorrect: false },
      { id: "opt3", shape: "triangle", color: "#10B981", isCorrect: false },
    ],
  },
  {
    id: 3,
    title: "Toy Gift Box",
    bgGradient: "from-pink-100 to-purple-100",
    sceneEmoji: "🎁",
    missingShape: "square",
    missingColor: "#38BDF8",
    options: [
      { id: "opt1", shape: "star", color: "#F59E0B", isCorrect: false },
      { id: "opt2", shape: "circle", color: "#FB7185", isCorrect: false },
      { id: "opt3", shape: "square", color: "#38BDF8", isCorrect: true },
    ],
  },
  {
    id: 4,
    title: "Magic Night Sky",
    bgGradient: "from-indigo-100 to-purple-100",
    sceneEmoji: "🌙",
    missingShape: "star",
    missingColor: "#F59E0B",
    options: [
      { id: "opt1", shape: "star", color: "#F59E0B", isCorrect: true },
      { id: "opt2", shape: "triangle", color: "#14B8A6", isCorrect: false },
      { id: "opt3", shape: "circle", color: "#F43F5E", isCorrect: false },
    ],
  },
];

export interface MemoryItem {
  pairId: string;
  emoji: string;
  bg: string;
}

export const MEMORY_PAIRS: MemoryItem[] = [
  { pairId: "lion", emoji: "🦁", bg: "bg-amber-100" },
  { pairId: "elephant", emoji: "🐘", bg: "bg-sky-100" },
  { pairId: "strawberry", emoji: "🍓", bg: "bg-rose-100" },
  { pairId: "rocket", emoji: "🚀", bg: "bg-indigo-100" },
  { pairId: "butterfly", emoji: "🦋", bg: "bg-purple-100" },
  { pairId: "turtle", emoji: "🐢", bg: "bg-emerald-100" },
];

export type SortCategory = "fruits" | "animals" | "shapes" | "vehicles";

export interface SortableItem {
  id: string;
  emoji: string;
  category: SortCategory;
}

export const SORTING_ITEMS: SortableItem[] = [
  { id: "s1", emoji: "🍎", category: "fruits" },
  { id: "s2", emoji: "🐶", category: "animals" },
  { id: "s3", emoji: "🔺", category: "shapes" },
  { id: "s4", emoji: "🚗", category: "vehicles" },
  { id: "s5", emoji: "🍌", category: "fruits" },
  { id: "s6", emoji: "🐱", category: "animals" },
  { id: "s7", emoji: "🟦", category: "shapes" },
  { id: "s8", emoji: "🚌", category: "vehicles" },
];

export interface SoundQuestion {
  id: string;
  soundType: "dog" | "bell" | "train" | "bird" | "horn" | "duck";
  correctEmoji: string;
  correctKey: "optDog" | "optBell" | "optTrain" | "optBird" | "optCarHorn" | "optDuck";
  options: Array<{
    emoji: string;
    labelKey: "optDog" | "optBell" | "optTrain" | "optBird" | "optCarHorn" | "optDuck";
    isCorrect: boolean;
  }>;
}

export const SOUND_QUESTIONS: SoundQuestion[] = [
  {
    id: "sq1",
    soundType: "dog",
    correctEmoji: "🐶",
    correctKey: "optDog",
    options: [
      { emoji: "🐶", labelKey: "optDog", isCorrect: true },
      { emoji: "🔔", labelKey: "optBell", isCorrect: false },
      { emoji: "🚂", labelKey: "optTrain", isCorrect: false },
    ],
  },
  {
    id: "sq2",
    soundType: "bell",
    correctEmoji: "🔔",
    correctKey: "optBell",
    options: [
      { emoji: "🦆", labelKey: "optDuck", isCorrect: false },
      { emoji: "🔔", labelKey: "optBell", isCorrect: true },
      { emoji: "🚗", labelKey: "optCarHorn", isCorrect: false },
    ],
  },
  {
    id: "sq3",
    soundType: "bird",
    correctEmoji: "🐦",
    correctKey: "optBird",
    options: [
      { emoji: "🚂", labelKey: "optTrain", isCorrect: false },
      { emoji: "🐦", labelKey: "optBird", isCorrect: true },
      { emoji: "🐶", labelKey: "optDog", isCorrect: false },
    ],
  },
  {
    id: "sq4",
    soundType: "horn",
    correctEmoji: "🚗",
    correctKey: "optCarHorn",
    options: [
      { emoji: "🚗", labelKey: "optCarHorn", isCorrect: true },
      { emoji: "🐦", labelKey: "optBird", isCorrect: false },
      { emoji: "🔔", labelKey: "optBell", isCorrect: false },
    ],
  },
  {
    id: "sq5",
    soundType: "train",
    correctEmoji: "🚂",
    correctKey: "optTrain",
    options: [
      { emoji: "🦆", labelKey: "optDuck", isCorrect: false },
      { emoji: "🐶", labelKey: "optDog", isCorrect: false },
      { emoji: "🚂", labelKey: "optTrain", isCorrect: true },
    ],
  },
  {
    id: "sq6",
    soundType: "duck",
    correctEmoji: "🦆",
    correctKey: "optDuck",
    options: [
      { emoji: "🦆", labelKey: "optDuck", isCorrect: true },
      { emoji: "🚗", labelKey: "optCarHorn", isCorrect: false },
      { emoji: "🔔", labelKey: "optBell", isCorrect: false },
    ],
  },
];
