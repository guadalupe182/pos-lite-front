'use client';

import { useEffect, useState } from 'react';

/**
 * Banner de modo de contingencia (offline), replicado del entorno de
 * producción de GDEV para el entorno de tesis SIPOVAD.
 * Se muestra cuando el navegador pierde la conexión y se oculta al
 * recuperarla, avisando que la aplicación opera con la caché local
 * del service worker mientras se restablece la red.
 */
export default function OfflineBanner() {
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    const updateStatus = () => setIsOffline(!navigator.onLine);
    updateStatus();
    window.addEventListener('online', updateStatus);
    window.addEventListener('offline', updateStatus);
    return () => {
      window.removeEventListener('online', updateStatus);
      window.removeEventListener('offline', updateStatus);
    };
  }, []);

  if (!isOffline) return null;

  return (
    <div
      role="alert"
      className="bg-slate-800 text-amber-300 text-center text-sm font-medium px-4 py-2"
    >
      ⚠️ Modo de contingencia activo. Operando bajo caché local y colas offline sincronizables.
    </div>
  );
}
