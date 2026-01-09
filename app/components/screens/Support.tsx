import { useState } from 'react';
import { MessageSquare, Plus, CheckCircle, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { toast } from 'sonner';
import { useAudio } from '../AudioContext';

const tickets = [
  { id: 1, subject: 'Problema con la navegación', status: 'abierto', date: '2026-01-08' },
  { id: 2, subject: 'Sugerencia de mejora', status: 'resuelto', date: '2026-01-05' },
];

export function Support() {
  const { speak } = useAudio();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    subject: '',
    message: ''
  });

  const handleSubmit = () => {
    speak('Ticket de soporte enviado correctamente');
    toast.success('Tu solicitud ha sido enviada. Te responderemos pronto.');
    setIsDialogOpen(false);
    setFormData({ subject: '', message: '' });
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
            Soporte y Ayuda
          </h1>
          <p className="text-sm" style={{ color: '#757575' }}>
            Envía tus consultas o sugerencias
          </p>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button
              className="rounded-full"
              style={{ backgroundColor: '#3F51B5' }}
            >
              <Plus className="w-5 h-5 mr-2" />
              Nuevo Ticket
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Nuevo Ticket de Soporte</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <Input
                placeholder="Asunto"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              />
              <Textarea
                placeholder="Describe tu consulta o problema"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={5}
              />
              <Button onClick={handleSubmit} className="w-full" style={{ backgroundColor: '#3F51B5' }}>
                Enviar Ticket
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </motion.div>

      <div className="space-y-4">
        {tickets.map((ticket, index) => (
          <motion.div
            key={ticket.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-5 rounded-2xl shadow-sm"
            style={{ backgroundColor: '#fff', borderLeft: `4px solid ${ticket.status === 'abierto' ? '#3F51B5' : '#43A047'}` }}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3 flex-1">
                <MessageSquare className="w-5 h-5" style={{ color: ticket.status === 'abierto' ? '#3F51B5' : '#43A047' }} />
                <div className="flex-1">
                  <p style={{ color: '#424242' }}>{ticket.subject}</p>
                  <p className="text-xs mt-1" style={{ color: '#757575' }}>{ticket.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {ticket.status === 'abierto' ? (
                  <Clock className="w-5 h-5" style={{ color: '#3F51B5' }} />
                ) : (
                  <CheckCircle className="w-5 h-5" style={{ color: '#43A047' }} />
                )}
                <span 
                  className="text-xs px-2 py-1 rounded-full"
                  style={{ 
                    backgroundColor: ticket.status === 'abierto' ? '#3F51B520' : '#43A04720',
                    color: ticket.status === 'abierto' ? '#3F51B5' : '#43A047'
                  }}
                >
                  {ticket.status === 'abierto' ? 'Abierto' : 'Resuelto'}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
