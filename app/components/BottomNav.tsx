import { Home, MapPin, Heart, PhoneCall, Map } from 'lucide-react';
import { motion } from 'motion/react';
import type { Screen } from '../App';

const navItems = [
  { id: 'home' as Screen, icon: Home, label: 'Inicio' },
  { id: 'navigation' as Screen, icon: Map, label: 'Guía' },
  { id: 'places' as Screen, icon: MapPin, label: 'Lugares' },
  { id: 'contacts' as Screen, icon: PhoneCall, label: 'Contactos' },
  { id: 'card' as Screen, icon: Heart, label: 'Tarjeta' },
];

interface BottomNavProps {
  currentScreen: Screen;
  setScreen: (screen: Screen) => void;
}

export function BottomNav({ currentScreen, setScreen }: BottomNavProps) {
  return (
    <nav 
      className="fixed bottom-0 left-0 right-0 border-t shadow-lg z-50"
      style={{ 
        backgroundColor: '#FFFFFF',
        borderTopColor: '#CFD8DC'
      }}
    >
      <div className="flex justify-around items-center h-16 max-w-screen-xl mx-auto px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentScreen === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setScreen(item.id)}
              className="flex flex-col items-center justify-center flex-1 h-full relative"
              style={{ 
                color: isActive ? '#3F51B5' : '#757575',
              }}
            >
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 rounded-full"
                  style={{ backgroundColor: '#3F51B5' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              
              <motion.div
                animate={{ scale: isActive ? 1.1 : 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <Icon className="w-6 h-6 mb-1" strokeWidth={isActive ? 2.5 : 2} />
              </motion.div>
              
              <span 
                className="text-xs"
                style={{ fontWeight: isActive ? 600 : 400 }}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
