import { useState } from 'react';
import { Navigation as NavigationIcon, MapPin, Play, Square, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Progress } from '../ui/progress';
import { useAudio } from '../AudioContext';

export function Navigation() {
  const { speak } = useAudio();
  const [isNavigating, setIsNavigating] = useState(false);
  const [destination, setDestination] = useState('');
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    'Gire a la derecha en 50 metros',
    'Continúe recto por 200 metros',
    'Gire a la izquierda en la próxima esquina',
    'Ha llegado a su destino'
  ];

  const handleStartNavigation = () => {
    if (!destination) return;
    setIsNavigating(true);
    setProgress(0);
    setCurrentStep(0);
    speak(`Iniciando navegación hacia ${destination}`);
    
    // Simular progreso
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
      
      setCurrentStep(prev => {
        const next = Math.min(prev + 1, steps.length - 1);
        if (next !== prev) speak(steps[next]);
        return next;
      });
    }, 2000);
  };

  const handleStopNavigation = () => {
    setIsNavigating(false);
    setProgress(0);
    setCurrentStep(0);
    speak('Navegación cancelada');
  };

  return (
    <div className="min-h-screen p-6 pb-24">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl mb-1" style={{ color: '#121212' }}>
          Navegación Guiada
        </h1>
        <p className="text-sm" style={{ color: '#757575' }}>
          Instrucciones de voz paso a paso
        </p>
      </motion.div>

      {!isNavigating ? (
        <div className="space-y-6">
          <div 
            className="p-6 rounded-2xl"
            style={{ backgroundColor: '#fff' }}
          >
            <h3 className="text-lg mb-4" style={{ color: '#3F51B5' }}>
              Iniciar Navegación
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-2" style={{ color: '#424242' }}>
                  Destino
                </label>
                <div className="flex gap-2">
                  <Input
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="Ingresa tu destino"
                    className="flex-1"
                  />
                  <Button
                    onClick={handleStartNavigation}
                    disabled={!destination}
                    className="px-6"
                    style={{ backgroundColor: '#3F51B5' }}
                  >
                    <Play className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {['Casa', 'Trabajo', 'Parada Norte', 'Centro'].map((place) => (
              <button
                key={place}
                onClick={() => setDestination(place)}
                className="p-4 rounded-xl text-left"
                style={{ backgroundColor: '#fff', borderLeft: '3px solid #00838F' }}
              >
                <MapPin className="w-5 h-5 mb-2" style={{ color: '#00838F' }} />
                <span className="text-sm" style={{ color: '#424242' }}>
                  {place}
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div 
            className="p-6 rounded-2xl"
            style={{ backgroundColor: '#3F51B5' }}
          >
            <div className="flex items-center gap-3 mb-4">
              <NavigationIcon className="w-6 h-6" style={{ color: '#fff' }} />
              <div className="flex-1">
                <p className="text-sm opacity-80" style={{ color: '#fff' }}>
                  Navegando hacia
                </p>
                <p className="text-lg" style={{ color: '#fff' }}>
                  {destination}
                </p>
              </div>
            </div>

            <Progress value={progress} className="mb-4" />

            <div className="flex justify-between items-center text-sm" style={{ color: '#fff' }}>
              <span>{progress}% completado</span>
              <span>~{Math.ceil((100 - progress) / 10)} min restantes</span>
            </div>
          </div>

          <div 
            className="p-6 rounded-2xl"
            style={{ backgroundColor: '#fff' }}
          >
            <h3 className="text-lg mb-4" style={{ color: '#424242' }}>
              Próxima Instrucción
            </h3>
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-3 p-4 rounded-xl mb-4"
              style={{ backgroundColor: '#ECEFF1' }}
            >
              <NavigationIcon className="w-6 h-6" style={{ color: '#3F51B5' }} />
              <p style={{ color: '#424242' }}>
                {steps[currentStep]}
              </p>
            </motion.div>

            <div className="flex gap-2">
              <Button
                onClick={() => speak(steps[currentStep])}
                variant="outline"
                className="flex-1"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Repetir
              </Button>
              <Button
                onClick={handleStopNavigation}
                variant="outline"
                style={{ color: '#D32F2F', borderColor: '#D32F2F' }}
              >
                <Square className="w-4 h-4 mr-2" />
                Detener
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
