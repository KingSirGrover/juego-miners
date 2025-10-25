import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Pickaxe } from 'lucide-react';
import mineEntrance from '@/assets/mine-entrance.png';
import minerCharacter from '@/assets/miner-character.png';

interface MiningAreaProps {
  onMine: () => void;
  energy: number;
  energyCost: number;
}

export const MiningArea = ({ onMine, energy, energyCost }: MiningAreaProps) => {
  const [isMining, setIsMining] = useState(false);

  const handleMineClick = () => {
    if (energy < energyCost) return;
    
    setIsMining(true);
    onMine();
    
    setTimeout(() => {
      setIsMining(false);
    }, 500);
  };

  const canMine = energy >= energyCost;

  return (
    <div className="relative w-full h-[500px] rounded-xl overflow-hidden border-4 border-border shadow-elevation bg-gradient-mountain">
      {/* Background - Mine Entrance */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${mineEntrance})` }}
      />

      {/* Mining Area Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40" />

      {/* Miner Character */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2">
        <img
          src={minerCharacter}
          alt="Minero"
          className={`w-40 h-40 object-contain transition-transform duration-300 ${
            isMining ? 'animate-shake' : 'animate-float'
          }`}
        />
      </div>

      {/* Mining Button */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <Button
          size="lg"
          onClick={handleMineClick}
          disabled={!canMine || isMining}
          className={`text-lg font-bold px-8 py-6 shadow-elevation ${
            canMine && !isMining ? 'animate-pulse' : ''
          }`}
        >
          <Pickaxe className="w-6 h-6 mr-2" />
          {isMining ? '¡Minando!' : canMine ? '¡Minar!' : 'Sin energía'}
        </Button>
      </div>

      {/* Energy Cost Indicator */}
      {canMine && !isMining && (
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full border border-border">
          <p className="text-xs font-semibold">Costo: {energyCost} energía</p>
        </div>
      )}
    </div>
  );
};
