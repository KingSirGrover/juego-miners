import { PlayerStats } from '@/components/game/PlayerStats';
import { InventoryPanel } from '@/components/game/InventoryPanel';
import { MiningArea } from '@/components/game/MiningArea';
import { useGameState } from '@/hooks/useGameState';
import { ENERGY_COST_PER_MINE } from '@/lib/gameConfig';
import { Button } from '@/components/ui/button';
import { Home, RotateCcw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import cerroRico from '@/assets/cerro-rico-background.jpg';

const Game = () => {
  const { gameState, mine, sellMineral, resetGame } = useGameState();
  const navigate = useNavigate();

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-fixed"
      style={{ backgroundImage: `url(${cerroRico})` }}
    >
      {/* Overlay */}
      <div className="min-h-screen bg-gradient-to-b from-background/80 via-background/70 to-background/80">
        {/* Header */}
        <header className="border-b border-border bg-background/90 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold bg-gradient-gold bg-clip-text text-transparent">
                  Mineros del Altiplano
                </h1>
                <p className="text-sm text-muted-foreground">Cerro Rico de Potosí</p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate('/')}
                >
                  <Home className="w-4 h-4 mr-2" />
                  Inicio
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={resetGame}
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reiniciar
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Game Area */}
        <main className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Stats & Inventory */}
            <div className="space-y-6">
              <PlayerStats stats={gameState.player} />
              <InventoryPanel
                inventory={gameState.inventory}
                marketPrices={gameState.marketPrices}
                onSell={sellMineral}
              />
            </div>

            {/* Center Column - Mining Area */}
            <div className="lg:col-span-2">
              <MiningArea
                onMine={mine}
                energy={gameState.player.energy}
                energyCost={ENERGY_COST_PER_MINE}
              />

              {/* Game Info */}
              <div className="mt-6 p-4 bg-card/90 backdrop-blur-sm rounded-lg border border-border">
                <h3 className="font-bold mb-2">Instrucciones:</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Haz clic en "¡Minar!" para extraer minerales del Cerro Rico</li>
                  <li>• Cada minería consume 5 puntos de energía</li>
                  <li>• La energía se recupera automáticamente con el tiempo</li>
                  <li>• Vende tus minerales en el inventario para ganar dinero</li>
                  <li>• Los precios del mercado varían según la rareza del mineral</li>
                </ul>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Game;
