import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Toaster } from './components/ui/sonner';
import { Home } from './components/screens/Home';
import { Profile } from './components/screens/Profile';
import { FavoritePlaces } from './components/screens/FavoritePlaces';
import { EmergencyContacts } from './components/screens/EmergencyContacts';
import { Navigation } from './components/screens/Navigation';
import { IdentificationCard } from './components/screens/IdentificationCard';
import { RouteHistory } from './components/screens/RouteHistory';
import { Incidents } from './components/screens/Incidents';
import { Support } from './components/screens/Support';
import { AdminDashboard } from './components/screens/AdminDashboard';
import { BottomNav } from './components/BottomNav';
import { AudioProvider } from './components/AudioContext';

export type Screen = 
  | 'home'
  | 'profile'
  | 'places'
  | 'contacts'
  | 'navigation'
  | 'card'
  | 'history'
  | 'incidents'
  | 'support'
  | 'admin';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [isAdmin, setIsAdmin] = useState(false);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <Home setScreen={setCurrentScreen} setIsAdmin={setIsAdmin} />;
      case 'profile':
        return <Profile />;
      case 'places':
        return <FavoritePlaces />;
      case 'contacts':
        return <EmergencyContacts />;
      case 'navigation':
        return <Navigation />;
      case 'card':
        return <IdentificationCard />;
      case 'history':
        return <RouteHistory />;
      case 'incidents':
        return <Incidents />;
      case 'support':
        return <Support />;
      case 'admin':
        return <AdminDashboard setScreen={setCurrentScreen} />;
      default:
        return <Home setScreen={setCurrentScreen} setIsAdmin={setIsAdmin} />;
    }
  };

  return (
    <AudioProvider>
      <div 
        className="min-h-screen flex flex-col"
        style={{ backgroundColor: '#FAFAFA' }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="flex-1 overflow-auto pb-20"
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>

        {!isAdmin && (
          <BottomNav currentScreen={currentScreen} setScreen={setCurrentScreen} />
        )}

        <Toaster />
      </div>
    </AudioProvider>
  );
}
