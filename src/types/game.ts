export type MineralType = 'copper' | 'tin' | 'silver' | 'gold' | 'zinc';

export interface Mineral {
  type: MineralType;
  name: string;
  baseValue: number;
  color: string;
  rarity: number; // 0-1, chance to find
}

export interface PlayerStats {
  money: number;
  energy: number;
  maxEnergy: number;
  level: number;
  experience: number;
  totalMined: number;
}

export interface Inventory {
  [key: string]: number;
}

export interface GameState {
  player: PlayerStats;
  inventory: Inventory;
  marketPrices: { [key in MineralType]: number };
  clickPower: number;
  autoMineRate: number;
}
