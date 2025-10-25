import { useState, useEffect, useCallback } from 'react';
import { GameState, MineralType } from '@/types/game';
import { MINERALS, INITIAL_PLAYER_STATS, ENERGY_COST_PER_MINE, BASE_CLICK_POWER } from '@/lib/gameConfig';
import { toast } from 'sonner';

const STORAGE_KEY = 'mineros-altiplano-save';

const getInitialState = (): GameState => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error('Error loading save:', e);
    }
  }
  
  return {
    player: { ...INITIAL_PLAYER_STATS },
    inventory: {},
    marketPrices: {
      copper: MINERALS.copper.baseValue,
      tin: MINERALS.tin.baseValue,
      silver: MINERALS.silver.baseValue,
      gold: MINERALS.gold.baseValue,
      zinc: MINERALS.zinc.baseValue,
    },
    clickPower: BASE_CLICK_POWER,
    autoMineRate: 0,
  };
};

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>(getInitialState);

  // Auto-save
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
  }, [gameState]);

  // Energy recovery
  useEffect(() => {
    const interval = setInterval(() => {
      setGameState(prev => {
        if (prev.player.energy < prev.player.maxEnergy) {
          return {
            ...prev,
            player: {
              ...prev.player,
              energy: Math.min(prev.player.maxEnergy, prev.player.energy + 1),
            },
          };
        }
        return prev;
      });
    }, 3000); // Recover 1 energy every 3 seconds

    return () => clearInterval(interval);
  }, []);

  const mine = useCallback(() => {
    setGameState(prev => {
      if (prev.player.energy < ENERGY_COST_PER_MINE) {
        toast.error('¡No tienes suficiente energía!');
        return prev;
      }

      // Determine what mineral was found
      const roll = Math.random();
      let foundMineral: MineralType | null = null;
      let cumulative = 0;

      // Sort by rarity (rarest first for excitement)
      const sortedMinerals = Object.values(MINERALS).sort((a, b) => a.rarity - b.rarity);
      
      for (const mineral of sortedMinerals) {
        cumulative += mineral.rarity;
        if (roll <= cumulative) {
          foundMineral = mineral.type;
          break;
        }
      }

      if (!foundMineral) foundMineral = 'copper'; // Fallback

      const amount = prev.clickPower;
      
      toast.success(`¡Encontraste ${amount} ${MINERALS[foundMineral].name}!`, {
        description: `+${amount} mineral`,
      });

      return {
        ...prev,
        player: {
          ...prev.player,
          energy: prev.player.energy - ENERGY_COST_PER_MINE,
          totalMined: prev.player.totalMined + amount,
          experience: prev.player.experience + 1,
        },
        inventory: {
          ...prev.inventory,
          [foundMineral]: (prev.inventory[foundMineral] || 0) + amount,
        },
      };
    });
  }, []);

  const sellMineral = useCallback((mineralType: MineralType, amount: number) => {
    setGameState(prev => {
      const available = prev.inventory[mineralType] || 0;
      if (available < amount) {
        toast.error('No tienes suficiente mineral para vender');
        return prev;
      }

      const earnings = amount * prev.marketPrices[mineralType];
      
      toast.success(`Vendiste ${amount} ${MINERALS[mineralType].name} por $${earnings}`, {
        description: 'Dinero añadido a tu billetera',
      });

      return {
        ...prev,
        player: {
          ...prev.player,
          money: prev.player.money + earnings,
        },
        inventory: {
          ...prev.inventory,
          [mineralType]: available - amount,
        },
      };
    });
  }, []);

  const resetGame = useCallback(() => {
    setGameState(getInitialState());
    localStorage.removeItem(STORAGE_KEY);
    toast.info('Juego reiniciado');
  }, []);

  return {
    gameState,
    mine,
    sellMineral,
    resetGame,
  };
};
