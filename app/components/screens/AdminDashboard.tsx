import { Users, MapPin, AlertTriangle, MessageSquare, ArrowLeft, BarChart3, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import type { Screen } from '../../App';

interface AdminDashboardProps {
  setScreen: (screen: Screen) => void;
}

export function AdminDashboard({ setScreen }: AdminDashboardProps) {
  const stats = [
    { label: 'Usuarios Activos', value: '1,234', icon: Users, color: '#3F51B5', change: '+12%' },
    { label: 'Rutas Generadas Hoy', value: '567', icon: MapPin, color: '#00838F', change: '+8%' },
    { label: 'Incidencias Reportadas', value: '23', icon: AlertTriangle, color: '#F9A825', change: '-5%' },
    { label: 'Tickets de Soporte', value: '45', icon: MessageSquare, color: '#D32F2F', change: '+3%' },
  ];

  const recentActivity = [
    { type: 'user', message: 'Nuevo usuario registrado: Juan Pérez', time: 'Hace 5 min' },
    { type: 'route', message: 'Ruta completada: Centro → Norte', time: 'Hace 12 min' },
    { type: 'incident', message: 'Nueva incidencia reportada en Av. Principal', time: 'Hace 1 hora' },
    { type: 'support', message: 'Ticket resuelto: #1234', time: 'Hace 2 horas' },
  ];

  return (
    <div className="min-h-screen p-6 pb-8" style={{ backgroundColor: '#ECEFF1' }}>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <Button
            onClick={() => setScreen('home')}
            variant="outline"
            size="sm"
            className="rounded-full"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Volver
          </Button>
        </div>

        <h1 className="text-3xl mb-1" style={{ color: '#121212' }}>
          Panel de Administración
        </h1>
        <p className="text-sm" style={{ color: '#757575' }}>
          OpenBlid Backoffice - Métricas y Gestión
        </p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div 
                      className="p-2 rounded-xl"
                      style={{ backgroundColor: `${stat.color}20` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: stat.color }} />
                    </div>
                    <span 
                      className="text-xs px-2 py-1 rounded-full"
                      style={{ 
                        backgroundColor: stat.change.startsWith('+') ? '#43A04720' : '#D32F2F20',
                        color: stat.change.startsWith('+') ? '#43A047' : '#D32F2F'
                      }}
                    >
                      {stat.change}
                    </span>
                  </div>
                  <p className="text-sm mb-1" style={{ color: '#757575' }}>
                    {stat.label}
                  </p>
                  <p className="text-2xl" style={{ color: '#121212' }}>
                    {stat.value}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" style={{ color: '#3F51B5' }} />
                Uso de Módulos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { name: 'Navegación', value: 85, color: '#3F51B5' },
                  { name: 'Lugares Favoritos', value: 72, color: '#00838F' },
                  { name: 'Tarjeta ID', value: 68, color: '#F9A825' },
                  { name: 'Contactos', value: 55, color: '#D32F2F' },
                ].map((module, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-1">
                      <span style={{ color: '#424242' }}>{module.name}</span>
                      <span style={{ color: '#757575' }}>{module.value}%</span>
                    </div>
                    <div 
                      className="h-2 rounded-full overflow-hidden"
                      style={{ backgroundColor: '#ECEFF1' }}
                    >
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${module.value}%` }}
                        transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: module.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" style={{ color: '#43A047' }} />
                Actividad Reciente
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentActivity.map((activity, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                    className="flex items-start gap-3 p-3 rounded-lg"
                    style={{ backgroundColor: '#ECEFF1' }}
                  >
                    <div className="flex-1">
                      <p className="text-sm" style={{ color: '#424242' }}>
                        {activity.message}
                      </p>
                      <p className="text-xs mt-1" style={{ color: '#757575' }}>
                        {activity.time}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Acciones Rápidas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: 'Gestionar Usuarios', color: '#3F51B5' },
                { label: 'Revisar Incidencias', color: '#F9A825' },
                { label: 'Responder Soporte', color: '#D32F2F' },
                { label: 'Ver Reportes', color: '#00838F' },
              ].map((action, i) => (
                <Button
                  key={i}
                  variant="outline"
                  className="h-auto py-4 flex-col gap-2"
                  style={{ borderColor: action.color, color: action.color }}
                >
                  <span className="text-sm">{action.label}</span>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
