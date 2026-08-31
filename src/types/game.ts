export type GameStatus = 'menu' | 'playing' | 'paused' | 'gameover';

export interface Position {
  x: number;
  y: number;
}

export interface PlayerBike {
  lane: number;
  x: number;
  targetX: number;
  y: number;
  width: number;
  height: number;
  speed: number;
}

export interface Obstacle {
  id: number;
  lane: number;
  x: number;
  y: number;
  width: number;
  height: number;
  speed: number;
  type: 'Car' | 'Rock' | 'Cone' | 'Barrier';
}

export interface Coin {
  id: number;
  lane: number;
  x: number;
  y: number;
  width: number;
  height: number;
  speed: number;
}

export interface GameSettings {
  difficulty: 'Easy' | 'Normal' | 'Hard';
  soundEnabled: boolean;
  hapticsEnabled: boolean;
}

export interface GameStatistics {
  gamesPlayed: number;
  highScore: number;
  bestDistance: number;
  coinsCollected: number;
  obstaclesAvoided: number;
  closePasses: number;
}
