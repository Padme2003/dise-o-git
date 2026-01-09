import { useState } from 'react';
import { Heart, Plus, Edit, Trash2, MapPin, Home, Briefcase, Bus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { toast } from 'sonner';
import { useAudio } from '../AudioContext';

interface Place {
  id: string;
  name: string;
  address: string;
  type: 'home' | 'work' | 'stop' | 'frequent';
  description: string;
}

const typeIcons = {
  home: Home,
  work: Briefcase,
  stop: Bus,
  frequent: MapPin
};

const typeLabels = {
  home: 'Casa',
  work: 'Trabajo',
  stop: 'Parada Segura',
  frequent: 'Destino Frecuente'
};

const typeColors = {
  home: '#43A047',
  work: '#3F51B5',
  stop: '#F9A825',
  frequent: '#00838F'
};

export function FavoritePlaces() {
  const { speak } = useAudio();
  const [places, setPlaces] = useState<Place[]>([
    {
      id: '1',
      name: 'Mi Casa',
      address: 'Av. Principal 123, Quito',
      type: 'home',
      description: 'Residencia principal'
    },
    {
      id: '2',
      name: 'Oficina Central',
      address: 'Calle Comercio 456, Quito',
      type: 'work',
      description: 'Lugar de trabajo'
    },
    {
      id: '3',
      name: 'Parada Norte',
      address: 'Av. 6 de Diciembre y Naciones Unidas',
      type: 'stop',
      description: 'Parada de bus segura con rampa'
    }
  ]);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingPlace, setEditingPlace] = useState<Place | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    type: 'frequent' as Place['type'],
    description: ''
  });

  const handleAdd = () => {
    if (!formData.name || !formData.address) {
      toast.error('Por favor completa todos los campos requeridos');
      return;
    }

    const newPlace: Place = {
      id: Date.now().toString(),
      ...formData
    };

    setPlaces([...places, newPlace]);
    speak(`Lugar ${formData.name} agregado correctamente`);
    toast.success('Lugar agregado correctamente');
    setIsDialogOpen(false);
    resetForm();
  };

  const handleEdit = (place: Place) => {
    setEditingPlace(place);
    setFormData({
      name: place.name,
      address: place.address,
      type: place.type,
      description: place.description
    });
    setIsDialogOpen(true);
  };

  const handleUpdate = () => {
    if (!editingPlace) return;

    setPlaces(places.map(p => 
      p.id === editingPlace.id 
        ? { ...p, ...formData }
        : p
    ));

    speak(`Lugar ${formData.name} actualizado correctamente`);
    toast.success('Lugar actualizado correctamente');
    setIsDialogOpen(false);
    resetForm();
  };

  const handleDelete = (id: string) => {
    const place = places.find(p => p.id === id);
    setPlaces(places.filter(p => p.id !== id));
    speak(`Lugar ${place?.name} eliminado`);
    toast.success('Lugar eliminado correctamente');
  };

  const resetForm = () => {
    setFormData({
      name: '',
      address: '',
      type: 'frequent',
      description: ''
    });
    setEditingPlace(null);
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
            Lugares Favoritos
          </h1>
          <p className="text-sm" style={{ color: '#757575' }}>
            {places.length} {places.length === 1 ? 'lugar guardado' : 'lugares guardados'}
          </p>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={(open) => {
          setIsDialogOpen(open);
          if (!open) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button
              className="rounded-full"
              style={{ backgroundColor: '#3F51B5' }}
            >
              <Plus className="w-5 h-5 mr-2" />
              Agregar
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingPlace ? 'Editar Lugar' : 'Nuevo Lugar'}
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-4 pt-4">
              <div>
                <Label htmlFor="name">Nombre *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ej: Mi Casa"
                />
              </div>

              <div>
                <Label htmlFor="address">Dirección *</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Ej: Av. Principal 123"
                />
              </div>

              <div>
                <Label htmlFor="type">Tipo de Lugar</Label>
                <Select 
                  value={formData.type} 
                  onValueChange={(value: Place['type']) => setFormData({ ...formData, type: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="home">🏠 Casa</SelectItem>
                    <SelectItem value="work">💼 Trabajo</SelectItem>
                    <SelectItem value="stop">🚌 Parada Segura</SelectItem>
                    <SelectItem value="frequent">📍 Destino Frecuente</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="description">Descripción</Label>
                <Input
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Ej: Entrada por la puerta principal"
                />
              </div>

              <Button
                onClick={editingPlace ? handleUpdate : handleAdd}
                className="w-full"
                style={{ backgroundColor: '#3F51B5' }}
              >
                {editingPlace ? 'Actualizar' : 'Guardar'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </motion.div>

      <div className="space-y-4">
        <AnimatePresence>
          {places.map((place, index) => {
            const Icon = typeIcons[place.type];
            const color = typeColors[place.type];

            return (
              <motion.div
                key={place.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.1 }}
                className="p-5 rounded-2xl shadow-sm"
                style={{ backgroundColor: '#fff', borderLeft: `4px solid ${color}` }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3 flex-1">
                    <div 
                      className="p-2 rounded-xl"
                      style={{ backgroundColor: `${color}20` }}
                    >
                      <Icon className="w-5 h-5" style={{ color }} />
                    </div>
                    <div className="flex-1">
                      <h3 className="mb-1" style={{ color: '#121212' }}>
                        {place.name}
                      </h3>
                      <p className="text-sm mb-1" style={{ color: '#757575' }}>
                        {place.address}
                      </p>
                      <span 
                        className="text-xs px-2 py-1 rounded-full inline-block"
                        style={{ 
                          backgroundColor: `${color}20`,
                          color: color
                        }}
                      >
                        {typeLabels[place.type]}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(place)}
                      className="p-2 rounded-lg transition-colors"
                      style={{ backgroundColor: '#ECEFF1' }}
                    >
                      <Edit className="w-4 h-4" style={{ color: '#3F51B5' }} />
                    </button>
                    <button
                      onClick={() => handleDelete(place.id)}
                      className="p-2 rounded-lg transition-colors"
                      style={{ backgroundColor: '#ECEFF1' }}
                    >
                      <Trash2 className="w-4 h-4" style={{ color: '#D32F2F' }} />
                    </button>
                  </div>
                </div>

                {place.description && (
                  <p className="text-sm pl-11" style={{ color: '#757575' }}>
                    💬 {place.description}
                  </p>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>

        {places.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <Heart className="w-16 h-16 mx-auto mb-4 opacity-20" style={{ color: '#757575' }} />
            <p style={{ color: '#757575' }}>
              No hay lugares guardados aún
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
