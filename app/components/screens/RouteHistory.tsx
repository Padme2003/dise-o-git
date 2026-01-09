import { Clock, MapPin, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { useAudio } from '../AudioContext';

const routes = [
  { id: 1, from: 'Casa', to: 'Trabajo', date: '2026-01-08', duration: '25 min', favorite: true },
  { id: 2, from: 'Trabajo', to: 'Parada Norte', date: '2026-01-07', duration: '15 min', favorite: false },
  { id: 3, from: 'Centro', to: 'Casa', date: '2026-01-06', duration: '30 min', favorite: true },
];

export function RouteHistory() {
  const { speak } = useAudio();

  return (
    <div className="min-h-screen p-6 pb-24">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl mb-1" style={{ color: '#121212' }}>
          Historial de Rutas
        </h1>
        <p className="text-sm" style={{ color: '#757575' }}>
          {routes.length} rutas completadas
        </p>
      </motion.div>

      <div className="space-y-4">
        {routes.map((route, index) => (
          <motion.div
            key={route.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-5 rounded-2xl shadow-sm"
            style={{ backgroundColor: '#fff', borderLeft: '4px solid #00838F' }}
            onClick={() => speak(`Ruta desde ${route.from} hasta ${route.to}`)}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5" style={{ color: '#00838F' }} />
                <div>
                  <p style={{ color: '#424242' }}>
                    {route.from} → {route.to}
                  </p>
                  <p className="text-sm" style={{ color: '#757575' }}>
                    {route.date}
                  </p>
                </div>
              </div>
              {route.favorite && (
                <Star className="w-5 h-5" style={{ color: '#F9A825', fill: '#F9A825' }} />
              )}
            </div>
            <div className="flex items-center gap-2 text-sm" style={{ color: '#757575' }}>
              <Clock className="w-4 h-4" />
              {route.duration}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
