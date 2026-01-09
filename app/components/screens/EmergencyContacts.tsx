import { useState } from 'react';
import { PhoneCall, Plus, Edit, Trash2, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { toast } from 'sonner';
import { useAudio } from '../AudioContext';

interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  relationship: string;
}

export function EmergencyContacts() {
  const { speak } = useAudio();
  const [contacts, setContacts] = useState<Contact[]>([
    {
      id: '1',
      firstName: 'María',
      lastName: 'García',
      phone: '+593 99 123 4567',
      relationship: 'Madre'
    },
    {
      id: '2',
      firstName: 'Juan',
      lastName: 'Pérez',
      phone: '+593 98 765 4321',
      relationship: 'Hermano'
    }
  ]);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    relationship: ''
  });

  const handleAdd = () => {
    if (!formData.firstName || !formData.lastName || !formData.phone) {
      toast.error('Por favor completa todos los campos requeridos');
      return;
    }

    const newContact: Contact = {
      id: Date.now().toString(),
      ...formData
    };

    setContacts([...contacts, newContact]);
    speak(`Contacto ${formData.firstName} agregado`);
    toast.success('Contacto agregado correctamente');
    setIsDialogOpen(false);
    resetForm();
  };

  const handleEdit = (contact: Contact) => {
    setEditingContact(contact);
    setFormData(contact);
    setIsDialogOpen(true);
  };

  const handleUpdate = () => {
    if (!editingContact) return;

    setContacts(contacts.map(c => 
      c.id === editingContact.id ? { ...c, ...formData } : c
    ));

    speak(`Contacto ${formData.firstName} actualizado`);
    toast.success('Contacto actualizado correctamente');
    setIsDialogOpen(false);
    resetForm();
  };

  const handleDelete = (id: string) => {
    const contact = contacts.find(c => c.id === id);
    setContacts(contacts.filter(c => c.id !== id));
    speak(`Contacto ${contact?.firstName} eliminado`);
    toast.success('Contacto eliminado correctamente');
  };

  const resetForm = () => {
    setFormData({
      firstName: '',
      lastName: '',
      phone: '',
      relationship: ''
    });
    setEditingContact(null);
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
            Contactos de Emergencia
          </h1>
          <p className="text-sm" style={{ color: '#757575' }}>
            {contacts.length} {contacts.length === 1 ? 'contacto registrado' : 'contactos registrados'}
          </p>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={(open) => {
          setIsDialogOpen(open);
          if (!open) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button
              className="rounded-full"
              style={{ backgroundColor: '#D32F2F' }}
            >
              <Plus className="w-5 h-5 mr-2" />
              Agregar
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingContact ? 'Editar Contacto' : 'Nuevo Contacto'}
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-4 pt-4">
              <div>
                <Label htmlFor="firstName">Nombre *</Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="lastName">Apellido *</Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="phone">Teléfono *</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+593 99 999 9999"
                />
              </div>

              <div>
                <Label htmlFor="relationship">Parentesco</Label>
                <Input
                  id="relationship"
                  value={formData.relationship}
                  onChange={(e) => setFormData({ ...formData, relationship: e.target.value })}
                  placeholder="Ej: Madre, Hermano, Amigo"
                />
              </div>

              <Button
                onClick={editingContact ? handleUpdate : handleAdd}
                className="w-full"
                style={{ backgroundColor: '#D32F2F' }}
              >
                {editingContact ? 'Actualizar' : 'Guardar'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </motion.div>

      <div className="space-y-4">
        <AnimatePresence>
          {contacts.map((contact, index) => (
            <motion.div
              key={contact.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ delay: index * 0.1 }}
              className="p-5 rounded-2xl shadow-sm"
              style={{ backgroundColor: '#fff', borderLeft: '4px solid #D32F2F' }}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1">
                  <div 
                    className="p-2 rounded-xl"
                    style={{ backgroundColor: '#D32F2F20' }}
                  >
                    <PhoneCall className="w-5 h-5" style={{ color: '#D32F2F' }} />
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-1" style={{ color: '#121212' }}>
                      {contact.firstName} {contact.lastName}
                    </h3>
                    <p className="text-sm mb-1" style={{ color: '#757575' }}>
                      📞 {contact.phone}
                    </p>
                    {contact.relationship && (
                      <span 
                        className="text-xs px-2 py-1 rounded-full inline-block"
                        style={{ 
                          backgroundColor: '#D32F2F20',
                          color: '#D32F2F'
                        }}
                      >
                        {contact.relationship}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(contact)}
                    className="p-2 rounded-lg transition-colors"
                    style={{ backgroundColor: '#ECEFF1' }}
                  >
                    <Edit className="w-4 h-4" style={{ color: '#3F51B5' }} />
                  </button>
                  <button
                    onClick={() => handleDelete(contact.id)}
                    className="p-2 rounded-lg transition-colors"
                    style={{ backgroundColor: '#ECEFF1' }}
                  >
                    <Trash2 className="w-4 h-4" style={{ color: '#D32F2F' }} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {contacts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <Heart className="w-16 h-16 mx-auto mb-4 opacity-20" style={{ color: '#757575' }} />
            <p style={{ color: '#757575' }}>
              No hay contactos de emergencia registrados
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
