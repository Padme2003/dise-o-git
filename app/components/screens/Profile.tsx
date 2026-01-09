import { useState } from 'react';
import { User, Mail, Phone, Lock, Volume2, Globe, Save } from 'lucide-react';
import { motion } from 'motion/react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { Slider } from '../ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Switch } from '../ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { toast } from 'sonner';
import { useAudio } from '../AudioContext';

export function Profile() {
  const { speak } = useAudio();
  const [profile, setProfile] = useState({
    name: 'Usuario OpenBlid',
    email: 'usuario@openblid.com',
    phone: '+593 99 999 9999'
  });

  const [preferences, setPreferences] = useState({
    voiceSpeed: [1],
    volume: [80],
    language: 'es',
    hapticFeedback: true,
    detailLevel: 'medium'
  });

  const handleSaveProfile = () => {
    speak('Perfil guardado correctamente');
    toast.success('Perfil actualizado correctamente');
  };

  const handleSavePreferences = () => {
    speak('Preferencias guardadas correctamente');
    toast.success('Preferencias actualizadas correctamente');
  };

  return (
    <div className="min-h-screen p-6 pb-24">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl mb-1" style={{ color: '#121212' }}>
          Perfil y Configuración
        </h1>
        <p className="text-sm" style={{ color: '#757575' }}>
          Gestiona tu información personal y preferencias
        </p>
      </motion.div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="profile">Perfil</TabsTrigger>
          <TabsTrigger value="preferences">Preferencias</TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div 
              className="p-6 rounded-2xl"
              style={{ backgroundColor: '#fff' }}
            >
              <h3 className="text-lg mb-4" style={{ color: '#3F51B5' }}>
                Información Personal
              </h3>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="name" className="flex items-center gap-2 mb-2">
                    <User className="w-4 h-4" style={{ color: '#3F51B5' }} />
                    Nombre Completo
                  </Label>
                  <Input
                    id="name"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    className="text-base"
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="flex items-center gap-2 mb-2">
                    <Mail className="w-4 h-4" style={{ color: '#3F51B5' }} />
                    Correo Electrónico
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    className="text-base"
                  />
                </div>

                <div>
                  <Label htmlFor="phone" className="flex items-center gap-2 mb-2">
                    <Phone className="w-4 h-4" style={{ color: '#3F51B5' }} />
                    Teléfono
                  </Label>
                  <Input
                    id="phone"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    className="text-base"
                  />
                </div>

                <div>
                  <Label htmlFor="password" className="flex items-center gap-2 mb-2">
                    <Lock className="w-4 h-4" style={{ color: '#3F51B5' }} />
                    Cambiar Contraseña
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Nueva contraseña"
                    className="text-base"
                  />
                </div>
              </div>

              <Button 
                onClick={handleSaveProfile}
                className="w-full mt-6"
                style={{ backgroundColor: '#3F51B5' }}
              >
                <Save className="w-4 h-4 mr-2" />
                Guardar Cambios
              </Button>
            </div>
          </motion.div>
        </TabsContent>

        {/* Preferences Tab */}
        <TabsContent value="preferences">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div 
              className="p-6 rounded-2xl"
              style={{ backgroundColor: '#fff' }}
            >
              <h3 className="text-lg mb-4" style={{ color: '#00838F' }}>
                Configuración de Accesibilidad
              </h3>

              <div className="space-y-6">
                {/* Voice Speed */}
                <div>
                  <Label className="flex items-center gap-2 mb-3">
                    <Volume2 className="w-4 h-4" style={{ color: '#00838F' }} />
                    Velocidad de Voz: {preferences.voiceSpeed[0]}x
                  </Label>
                  <Slider
                    value={preferences.voiceSpeed}
                    onValueChange={(value) => setPreferences({ ...preferences, voiceSpeed: value })}
                    min={0.5}
                    max={2}
                    step={0.1}
                    className="mb-2"
                  />
                  <p className="text-xs" style={{ color: '#757575' }}>
                    Ajusta la velocidad de reproducción de las instrucciones de voz
                  </p>
                </div>

                {/* Volume */}
                <div>
                  <Label className="flex items-center gap-2 mb-3">
                    <Volume2 className="w-4 h-4" style={{ color: '#00838F' }} />
                    Volumen: {preferences.volume[0]}%
                  </Label>
                  <Slider
                    value={preferences.volume}
                    onValueChange={(value) => setPreferences({ ...preferences, volume: value })}
                    min={0}
                    max={100}
                    step={5}
                  />
                </div>

                {/* Language */}
                <div>
                  <Label className="flex items-center gap-2 mb-2">
                    <Globe className="w-4 h-4" style={{ color: '#00838F' }} />
                    Idioma
                  </Label>
                  <Select 
                    value={preferences.language} 
                    onValueChange={(value) => setPreferences({ ...preferences, language: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="es">Español</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="fr">Français</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Detail Level */}
                <div>
                  <Label className="mb-2 block">
                    Nivel de Detalle de Instrucciones
                  </Label>
                  <Select 
                    value={preferences.detailLevel} 
                    onValueChange={(value) => setPreferences({ ...preferences, detailLevel: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Básico</SelectItem>
                      <SelectItem value="medium">Medio</SelectItem>
                      <SelectItem value="high">Detallado</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Haptic Feedback */}
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="mb-1 block">
                      Feedback Háptico
                    </Label>
                    <p className="text-xs" style={{ color: '#757575' }}>
                      Vibraciones al interactuar con la app
                    </p>
                  </div>
                  <Switch
                    checked={preferences.hapticFeedback}
                    onCheckedChange={(checked) => setPreferences({ ...preferences, hapticFeedback: checked })}
                  />
                </div>
              </div>

              <Button 
                onClick={handleSavePreferences}
                className="w-full mt-6"
                style={{ backgroundColor: '#00838F' }}
              >
                <Save className="w-4 h-4 mr-2" />
                Guardar Preferencias
              </Button>
            </div>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
