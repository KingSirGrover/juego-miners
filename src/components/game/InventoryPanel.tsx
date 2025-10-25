import { Inventory, MineralType } from '@/types/game';
import { MINERALS } from '@/lib/gameConfig';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Package, TrendingUp } from 'lucide-react';
import { useState } from 'react';

interface InventoryPanelProps {
  inventory: Inventory;
  marketPrices: { [key in MineralType]: number };
  onSell: (mineralType: MineralType, amount: number) => void;
}

export const InventoryPanel = ({ inventory, marketPrices, onSell }: InventoryPanelProps) => {
  const [selectedMineral, setSelectedMineral] = useState<MineralType | null>(null);

  const getMineralColor = (type: MineralType) => {
    const colors = {
      copper: 'bg-copper',
      tin: 'bg-tin',
      silver: 'bg-silver',
      gold: 'bg-gold',
      zinc: 'bg-zinc',
    };
    return colors[type];
  };

  return (
    <Card className="p-4 bg-card/90 backdrop-blur-sm border-2 border-border">
      <div className="flex items-center gap-2 mb-4">
        <Package className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-bold">Inventario</h3>
      </div>

      <div className="space-y-2">
        {Object.entries(MINERALS).map(([key, mineral]) => {
          const amount = inventory[key] || 0;
          const price = marketPrices[mineral.type];
          const totalValue = amount * price;

          return (
            <div
              key={key}
              className="p-3 rounded-lg border border-border bg-background/50 hover:bg-background/80 transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className={`w-6 h-6 rounded ${getMineralColor(mineral.type)} shadow-sm`} />
                  <span className="font-semibold">{mineral.name}</span>
                </div>
                <span className="text-sm font-bold">{amount}</span>
              </div>

              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  <span>${price}/u</span>
                </div>
                {amount > 0 && (
                  <span className="text-primary font-semibold">Total: ${totalValue}</span>
                )}
              </div>

              {amount > 0 && (
                <div className="mt-2 flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1"
                    onClick={() => onSell(mineral.type, 1)}
                  >
                    Vender 1
                  </Button>
                  <Button
                    size="sm"
                    variant="default"
                    className="flex-1"
                    onClick={() => onSell(mineral.type, amount)}
                  >
                    Vender Todo
                  </Button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
};
