import { useState } from 'react';
import { AlertTriangle, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { toast } from 'sonner';
import { useAudio } from '../AudioContext';

const incidents = [
  { id: 1, type: 'Obra', location: 'Av. 10 de Agosto', date: '2026-01-08', status: 'activo' },
  { id: 2, type: 'Obstáculo', location: 'Calle García', date: '2026-01-07', status: 'resuelto' },
];

export function Incidents() {
  const { speak } = useAudio();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    type: '',
    location: '',
    description: ''
  });

  const handleReport = () => {
    speak('Incidencia reportada correctamente');
    toast.success('Gracias por reportar esta incidencia');
    setIsDialogOpen(false);
    setFormData({ type: '', location: '', description: '' });
  };

  return (
    <div className="min-h-screen p-6 pb-24">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 flex justify-between items-start"
      >
        <div>
          <h1 className="text-2xl mb-1" style={{ color: '#121212' }}>
            Incidencias
          </h1>
          <p className="text-sm" style={{ color: '#757575' }}>
            Reporta obstáculos y zonas peligrosas
          </p>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button
              className="rounded-full"
              style={{ backgroundColor: '#F9A825' }}
            >
              <Plus className="w-5 h-5 mr-2" />
              Reportar
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Reportar Incidencia</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <Input
                placeholder="Tipo de incidencia"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              />
              <Input
                placeholder="Ubicación"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              />
              <Textarea
                placeholder="Descripción"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
              <Button onClick={handleReport} className="w-full" style={{ backgroundColor: '#F9A825' }}>
                Enviar Reporte
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </motion.div>

      <div className="space-y-4">
        {incidents.map((incident, index) => (
          <motion.div
            key={incident.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-5 rounded-2xl shadow-sm"
            style={{ backgroundColor: '#fff', borderLeft: `4px solid ${incident.status === 'activo' ? '#F9A825' : '#43A047'}` }}
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5" style={{ color: incident.status === 'activo' ? '#F9A825' : '#43A047' }} />
              <div className="flex-1">
                <p style={{ color: '#424242' }}>{incident.type}</p>
                <p className="text-sm" style={{ color: '#757575' }}>{incident.location}</p>
                <p className="text-xs mt-1" style={{ color: '#757575' }}>{incident.date}</p>
              </div>
              <span 
                className="text-xs px-2 py-1 rounded-full"
                style={{ 
                  backgroundColor: incident.status === 'activo' ? '#F9A82520' : '#43A04720',
                  color: incident.status === 'activo' ? '#F9A825' : '#43A047'
                }}
              >
                {incident.status === 'activo' ? 'Activo' : 'Resuelto'}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
