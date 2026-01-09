import { Mic, MapPin, Heart, PhoneCall, CreditCard, Settings, Shield } from 'lucide-react';
import { motion } from 'motion/react';
import type { Screen } from '../../App';
import { useAudio } from '../AudioContext';

interface HomeProps {
  setScreen: (screen: Screen) => void;
  setIsAdmin: (isAdmin: boolean) => void;
}

export function Home({ setScreen, setIsAdmin }: HomeProps) {
  const { speak } = useAudio();

  const quickActions = [
    { id: 'navigation' as Screen, icon: MapPin, label: 'Guía', color: '#3F51B5' },
    { id: 'places' as Screen, icon: Heart, label: 'Lugares Favoritos', color: '#00838F' },
    { id: 'contacts' as Screen, icon: PhoneCall, label: 'Contactos', color: '#D32F2F' },
    { id: 'card' as Screen, icon: CreditCard, label: 'Mi Tarjeta', color: '#F9A825' },
  ];

  const handleVoiceCommand = () => {
    speak('Comando de voz activado. Escuchando...');
  };

  const handleGoToAdmin = () => {
    setIsAdmin(true);
    setScreen('admin');
  };

  return (
    <div className="min-h-screen p-6 pb-24">
      {/* Header */}
      <div className="mb-8 pt-4">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h1 className="text-3xl mb-1" style={{ color: '#121212' }}>
              Bienvenido a <strong style={{ color: '#3F51B5' }}>OpenBlid</strong>
            </h1>
            <p className="text-base" style={{ color: '#757575' }}>
              Tu asistente de navegación accesible
            </p>
          </div>
          <button
            onClick={() => setScreen('profile')}
            className="p-3 rounded-full transition-colors"
            style={{ backgroundColor: '#ECEFF1' }}
          >
            <Settings className="w-6 h-6" style={{ color: '#303F9F' }} />
          </button>
        </div>

        {/* Admin Access */}
        <button
          onClick={handleGoToAdmin}
          className="mt-2 px-3 py-1 rounded-full text-xs flex items-center gap-1"
          style={{ backgroundColor: '#F9A825', color: '#fff' }}
        >
          <Shield className="w-3 h-3" />
          Acceso Admin
        </button>
      </div>

      {/* Voice Command Button */}
      <motion.button
        onClick={handleVoiceCommand}
        whileTap={{ scale: 0.95 }}
        className="w-full rounded-3xl p-8 mb-8 shadow-lg relative overflow-hidden"
        style={{ backgroundColor: '#3F51B5' }}
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute inset-0 rounded-full opacity-20"
          style={{ backgroundColor: '#fff' }}
        />
        
        <div className="flex flex-col items-center relative z-10">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <Mic className="w-16 h-16 mb-3" style={{ color: '#fff' }} />
          </motion.div>
          <span className="text-xl" style={{ color: '#fff' }}>
            Activar Comando de Voz
          </span>
          <span className="text-sm opacity-80 mt-1" style={{ color: '#fff' }}>
            Mantén presionado para hablar
          </span>
        </div>
      </motion.button>

      {/* Quick Actions */}
      <div className="mb-6">
        <h2 className="text-lg mb-4" style={{ color: '#424242' }}>
          Accesos Rápidos
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <motion.button
                key={action.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => {
                  speak(`Abriendo ${action.label}`);
                  setScreen(action.id);
                }}
                whileTap={{ scale: 0.95 }}
                className="p-6 rounded-2xl shadow-md"
                style={{ backgroundColor: '#fff', borderLeft: `4px solid ${action.color}` }}
              >
                <Icon className="w-8 h-8 mb-2" style={{ color: action.color }} />
                <span className="text-sm block" style={{ color: '#424242' }}>
                  {action.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-lg mb-4" style={{ color: '#424242' }}>
          Actividad Reciente
        </h2>
        <div className="space-y-3">
          {[
            { label: 'Última ruta navegada', value: 'Casa → Trabajo', time: 'Hace 2 horas' },
            { label: 'Lugares guardados', value: '5 lugares', time: 'Hoy' },
            { label: 'Contactos de emergencia', value: '3 contactos', time: 'Configurado' },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 + 0.4 }}
              className="p-4 rounded-xl flex justify-between items-center"
              style={{ backgroundColor: '#fff', borderLeft: '3px solid #00838F' }}
            >
              <div>
                <p className="text-sm mb-1" style={{ color: '#757575' }}>
                  {item.label}
                </p>
                <p className="text-base" style={{ color: '#424242' }}>
                  {item.value}
                </p>
              </div>
              <span className="text-xs" style={{ color: '#757575' }}>
                {item.time}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
