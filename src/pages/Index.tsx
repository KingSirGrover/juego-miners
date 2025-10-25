import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import { Play, Trophy, ShoppingCart, Info } from 'lucide-react';
import cerroRico from '@/assets/cerro-rico-background.jpg';
import minerCharacter from '@/assets/miner-character.png';

const Index = () => {
  const navigate = useNavigate();

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-fixed"
      style={{ backgroundImage: `url(${cerroRico})` }}
    >
      {/* Gradient Overlay */}
      <div className="min-h-screen bg-gradient-to-b from-background/60 via-background/80 to-background/90 flex items-center justify-center px-4">
        <div className="max-w-4xl w-full">
          {/* Hero Section */}
          <div className="text-center mb-8 animate-fade-in">
            <img
              src={minerCharacter}
              alt="Minero del Altiplano"
              className="w-48 h-48 mx-auto mb-6 animate-float"
            />
            <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-gold bg-clip-text text-transparent drop-shadow-lg">
              Mineros del Altiplano
            </h1>
            <p className="text-xl md:text-2xl text-foreground font-semibold mb-2">
              Estrategia Minera del Cerro Rico
            </p>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explora las profundidades del legendario Cerro Rico de Potosí, extrae minerales preciosos 
              y construye tu imperio minero en el altiplano boliviano.
            </p>
          </div>

          {/* Main Menu Card */}
          <Card className="p-8 bg-card/90 backdrop-blur-sm border-2 border-border shadow-elevation">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button
                size="lg"
                className="h-20 text-lg font-bold"
                onClick={() => navigate('/game')}
              >
                <Play className="w-6 h-6 mr-2" />
                Jugar Ahora
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="h-20 text-lg font-bold"
                disabled
              >
                <Trophy className="w-6 h-6 mr-2" />
                Ranking
                <span className="ml-2 text-xs">(Próximamente)</span>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="h-20 text-lg font-bold"
                disabled
              >
                <ShoppingCart className="w-6 h-6 mr-2" />
                Mercado
                <span className="ml-2 text-xs">(Próximamente)</span>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="h-20 text-lg font-bold"
                disabled
              >
                <Info className="w-6 h-6 mr-2" />
                Créditos
                <span className="ml-2 text-xs">(Próximamente)</span>
              </Button>
            </div>

            {/* Features */}
            <div className="mt-8 pt-8 border-t border-border">
              <h3 className="text-lg font-bold mb-4 text-center">Características del Juego</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-copper mx-auto mb-2 flex items-center justify-center shadow-md">
                    <span className="text-2xl">⛏️</span>
                  </div>
                  <p className="font-semibold">Extracción Minera</p>
                  <p className="text-muted-foreground text-xs">5 tipos de minerales</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-gold mx-auto mb-2 flex items-center justify-center shadow-glow-gold">
                    <span className="text-2xl">💰</span>
                  </div>
                  <p className="font-semibold">Economía Dinámica</p>
                  <p className="text-muted-foreground text-xs">Mercado realista</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-accent mx-auto mb-2 flex items-center justify-center shadow-md">
                    <span className="text-2xl">🏔️</span>
                  </div>
                  <p className="font-semibold">Cultura Boliviana</p>
                  <p className="text-muted-foreground text-xs">Arte andino auténtico</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Footer */}
          <div className="text-center mt-6 text-sm text-muted-foreground">
            <p>© 2025 Mineros del Altiplano - Hecho con ❤️ en Bolivia</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
