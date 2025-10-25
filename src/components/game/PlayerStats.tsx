import { PlayerStats as PlayerStatsType } from '@/types/game';
import { Card } from '@/components/ui/card';
import { Coins, Zap, TrendingUp } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface PlayerStatsProps {
  stats: PlayerStatsType;
}

export const PlayerStats = ({ stats }: PlayerStatsProps) => {
  const energyPercentage = (stats.energy / stats.maxEnergy) * 100;

  return (
    <Card className="p-4 bg-card/90 backdrop-blur-sm border-2 border-border">
      <div className="space-y-4">
        {/* Money */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center shadow-glow-gold">
              <Coins className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Dinero</p>
              <p className="text-lg font-bold text-foreground">${stats.money}</p>
            </div>
          </div>
        </div>

        {/* Energy */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-accent" />
              <span className="text-sm font-medium">Energía</span>
            </div>
            <span className="text-sm font-bold">{stats.energy}/{stats.maxEnergy}</span>
          </div>
          <Progress value={energyPercentage} className="h-2" />
        </div>

        {/* Level & XP */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">Nivel</p>
              <p className="text-lg font-bold text-foreground">{stats.level}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Total minado</p>
            <p className="text-sm font-semibold">{stats.totalMined}</p>
          </div>
        </div>
      </div>
    </Card>
  );
};
