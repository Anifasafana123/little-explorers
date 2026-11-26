export interface GameRecord {
  gameId: string;
  bestScore: number;
  starsEarned: number;
  completedCount: number;
  lastPlayed: string;
}

export interface ExplorerProgress {
  totalStars: number;
  games: Record<string, GameRecord>;
}

const STORAGE_KEY = "little_explorers_progress_v1";

export function getProgress(): ExplorerProgress {
  if (typeof window === "undefined") return { totalStars: 0, games: {} };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ExplorerProgress) : { totalStars: 0, games: {} };
  } catch {
    return { totalStars: 0, games: {} };
  }
}

export function saveGameResult(gameId: string, score: number, stars: number): ExplorerProgress {
  const current = getProgress();
  const prev = current.games[gameId];

  const updated: ExplorerProgress = {
    totalStars: current.totalStars + stars,
    games: {
      ...current.games,
      [gameId]: {
        gameId,
        bestScore: prev ? Math.max(prev.bestScore, score) : score,
        starsEarned: (prev?.starsEarned || 0) + stars,
        completedCount: (prev?.completedCount || 0) + 1,
        lastPlayed: new Date().toISOString(),
      },
    },
  };

  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }
  return updated;
}

export function resetProgress(): ExplorerProgress {
  const empty: ExplorerProgress = { totalStars: 0, games: {} };
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(empty));
  }
  return empty;
}
