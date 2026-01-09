import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { CreditCard, User, Phone, AlertCircle, Download } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { useAudio } from '../AudioContext';
import { toast } from 'sonner';

export function IdentificationCard() {
  const { speak } = useAudio();
  const [cardData] = useState({
    fullName: 'Usuario OpenBlid Ejemplo',
    id: 'EC-1234567890',
    phone: '+593 99 999 9999',
    emergencyContact: 'María García: +593 99 123 4567',
    medicalInfo: 'Tipo de Sangre: O+, Alergias: Ninguna',
    photo: null
  });

  const qrData = JSON.stringify({
    name: cardData.fullName,
    id: cardData.id,
    emergency: cardData.emergencyContact,
    medical: cardData.medicalInfo
  });

  const handleShowQR = () => {
    speak('Código QR mostrado en pantalla');
    toast.success('Muestra este código QR a conductores o personal de ayuda');
  };

  return (
    <div className="min-h-screen p-6 pb-24">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl mb-1" style={{ color: '#121212' }}>
          Tarjeta de Identificación
        </h1>
        <p className="text-sm" style={{ color: '#757575' }}>
          Información de identificación y emergencia
        </p>
      </motion.div>

      <div className="space-y-6">
        {/* Card Display */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-3xl overflow-hidden shadow-lg"
          style={{ background: 'linear-gradient(135deg, #3F51B5 0%, #283593 100%)' }}
        >
          <div className="p-6">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-3">
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}
                >
                  <User className="w-8 h-8" style={{ color: '#fff' }} />
                </div>
                <div>
                  <p className="text-sm opacity-80" style={{ color: '#fff' }}>
                    OpenBlid
                  </p>
                  <p className="text-xs opacity-60" style={{ color: '#fff' }}>
                    Tarjeta de Identificación
                  </p>
                </div>
              </div>
              <CreditCard className="w-8 h-8 opacity-50" style={{ color: '#fff' }} />
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-xs opacity-70 mb-1" style={{ color: '#fff' }}>
                  Nombre Completo
                </p>
                <p className="text-lg" style={{ color: '#fff' }}>
                  {cardData.fullName}
                </p>
              </div>

              <div>
                <p className="text-xs opacity-70 mb-1" style={{ color: '#fff' }}>
                  ID
                </p>
                <p style={{ color: '#fff' }}>
                  {cardData.id}
                </p>
              </div>

              <div>
                <p className="text-xs opacity-70 mb-1" style={{ color: '#fff' }}>
                  Teléfono
                </p>
                <p style={{ color: '#fff' }}>
                  {cardData.phone}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* QR Code Section */}
        <div 
          className="p-6 rounded-2xl"
          style={{ backgroundColor: '#fff' }}
        >
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="w-5 h-5" style={{ color: '#F9A825' }} />
            <h3 className="text-lg" style={{ color: '#424242' }}>
              Código QR de Emergencia
            </h3>
          </div>

          <div className="flex justify-center p-6 mb-4 rounded-xl" style={{ backgroundColor: '#ECEFF1' }}>
            <QRCodeSVG
              value={qrData}
              size={200}
              level="H"
              includeMargin
            />
          </div>

          <Button
            onClick={handleShowQR}
            className="w-full"
            style={{ backgroundColor: '#F9A825' }}
          >
            <Download className="w-4 h-4 mr-2" />
            Mostrar a Conductor
          </Button>

          <p className="text-xs text-center mt-3" style={{ color: '#757575' }}>
            Este código QR contiene tu información de emergencia y contactos
          </p>
        </div>

        {/* Medical Info */}
        <div 
          className="p-6 rounded-2xl"
          style={{ backgroundColor: '#fff' }}
        >
          <h3 className="text-lg mb-4" style={{ color: '#D32F2F' }}>
            Información Médica
          </h3>

          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 mt-1" style={{ color: '#D32F2F' }} />
              <div>
                <p className="text-sm mb-1" style={{ color: '#757575' }}>
                  Contacto de Emergencia
                </p>
                <p style={{ color: '#424242' }}>
                  {cardData.emergencyContact}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 mt-1" style={{ color: '#D32F2F' }} />
              <div>
                <p className="text-sm mb-1" style={{ color: '#757575' }}>
                  Información Médica
                </p>
                <p style={{ color: '#424242' }}>
                  {cardData.medicalInfo}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
