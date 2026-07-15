export interface Game {
  id: string;
  title: string;
  category: 'Arcade' | 'Puzzle' | 'Action' | 'RPG' | 'Racing' | 'Sports' | 'Shooter' | 'Simulation' | 'Adventure' | 'Strategy';
  description: string;
  isFree: boolean;
  price: number; // in INR (₹)
  coinCost: number; // in Rehan Coins (RC)
  rating: number;
  graphicsLevel: 'Low' | 'Medium' | 'High' | 'Ultra AAA';
  image: string;
  size: string; // e.g., "15 MB", "75 GB"
  playableId?: string; // identifier of playable game engine
  downloads: string;
  features: string[];
  requirements?: {
    os: string;
    processor: string;
    memory: string;
    graphics: string;
  };
}

export interface GamePin {
  pin: string;
  gameId: string;
  gameTitle: string;
  durationDays: number;
  createdAt: number;
  expiresAt?: number;
  isUsed: boolean;
  usedBy?: string;
}

export interface UserAccount {
  username: string;
  passwordHash: string; // Simple client password
  coins: number;
  unlockedGames: string[];
  pinUnlocks: Record<string, number>; // gameId -> expiration timestamp
  highScores: Record<string, number>;
  playCount: Record<string, number>;
}

export interface UserState {
  coins: number;
  unlockedGames: string[]; // IDs of unlocked premium games
  pinUnlocks: Record<string, number>; // gameId -> expiration timestamp
  highScores: Record<string, number>; // gameId -> score
  playCount: Record<string, number>; // gameId -> count
}

