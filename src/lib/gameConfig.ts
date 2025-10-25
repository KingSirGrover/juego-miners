import { Mineral } from '@/types/game';

export const MINERALS: Record<string, Mineral> = {
  copper: {
    type: 'copper',
    name: 'Cobre',
    baseValue: 10,
    color: 'copper',
    rarity: 0.4,
  },
  tin: {
    type: 'tin',
    name: 'Estaño',
    baseValue: 15,
    color: 'tin',
    rarity: 0.3,
  },
  silver: {
    type: 'silver',
    name: 'Plata',
    baseValue: 50,
    color: 'silver',
    rarity: 0.15,
  },
  gold: {
    type: 'gold',
    name: 'Oro',
    baseValue: 100,
    color: 'gold',
    rarity: 0.05,
  },
  zinc: {
    type: 'zinc',
    name: 'Zinc',
    baseValue: 20,
    color: 'zinc',
    rarity: 0.25,
  },
};

export const INITIAL_PLAYER_STATS = {
  money: 100,
  energy: 100,
  maxEnergy: 100,
  level: 1,
  experience: 0,
  totalMined: 0,
};

export const ENERGY_COST_PER_MINE = 5;
export const ENERGY_RECOVERY_RATE = 1; // per second
export const BASE_CLICK_POWER = 1;
