import React, { useState, useEffect } from 'react';
import { User, BookOpen, Crown, ShieldAlert, Check, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';

export interface UserSession {
  role: 'Escritor' | 'Lector' | 'Administrador';
  tier: 'Free' | 'Bronce' | 'Plata' | 'Oro';
  username: string;
  name: string;
  coins: number;
}

interface OnboardingRoleSelectorProps {
  onSessionChange: (session: UserSession) => void;
  currentSession: UserSession;
}

export default function OnboardingRoleSelector({ onSessionChange, currentSession }: OnboardingRoleSelectorProps) {
  const [role, setRole] = useState<'Escritor' | 'Lector' | 'Administrador'>(currentSession.role);
  const [tier, setTier] = useState<'Free' | 'Bronce' | 'Plata' | 'Oro'>(currentSession.tier);
  const [name, setName] = useState(currentSession.name);
  const [username, setUsername] = useState(currentSession.username);
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    setRole(currentSession.role);
    setTier(currentSession.tier);
    setName(currentSession.name);
    setUsername(currentSession.username);
  }, [currentSession]);

  const handleUpdate = () => {
    const updated: UserSession = {
      role,
      tier,
      name: name || 'Autor Al Margen',
      username: username || 'autor_al_margen',
      coins: currentSession.coins
    };
    onSessionChange(updated);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const tiersConfig = [
    {
      id: 'Free' as const,
      name: 'Lector Libre (Free)',
      price: 'Gratis',
      desc: 'Acceso básico al ecosistema con limitación diaria de lectura.',
      color: 'border-slate-800 text-slate-400 bg-black/40',
      badge: 'Básico',
      features: ['Límite de 5 capítulos diarios', 'Ajuste de tamaño de fuente sencillo', 'Anuncios editoriales de patrocinio']
    },
    {
      id: 'Bronce' as const,
      name: 'Bronce Termoplástico',
      price: '$2.00 / mes',
      desc: 'Ideal para amantes constantes de la lectura y creadores iniciales.',
      color: 'border-amber-805 text-amber-500 bg-amber-950/10 hover:bg-amber-950/20',
      badge: 'Recomendado',
      features: ['Sin anuncios editoriales', 'Lecturas ilimitadas', 'Fuentes premium (Garamond/Baskerville)', 'Acceso a guías de autoedición']
    },
    {
      id: 'Plata' as const,
      name: 'Plata Fluida',
      price: '$5.00 / mes',
      desc: 'Para críticos ávidos y escritores buscando perfeccionar su arte.',
      color: 'border-slate-300 text-slate-100 bg-slate-900/40 hover:bg-slate-900/50',
      badge: 'Crítica Avanzada',
      features: ['Todo lo de Bronce', 'Simulador de Narrador por Voz (IA TTS)', 'Notas y marcadores ilimitados (hasta 50)', 'Descarga libre de maquetas editoriales KDP']
    },
    {
      id: 'Oro' as const,
      name: 'Oro Alquímico',
      price: '$10.00 / mes',
      desc: 'El pináculo del resguardo de obras y disfrute de los sentidos.',
      color: 'border-amber-400 text-amber-300 bg-amber-950/30 hover:bg-amber-951/40 shadow-[0_0_15px_rgba(245,158,11,0.15)]',
      badge: 'Socio Diamante',
      features: ['Todo lo de Plata', 'Modo Ultra-Focus (spotlight sensorial + música de fondo)', 'Multiplicador de Monedas del +50%', 'Badge oficial de Oro Alquímico', 'Certificaciones del Convenio de Berna gratis']
    }
  ];

  return (
    <div className="bg-[#111419] border border-white/5 p-6 md:p-8 rounded-2xl shadow-2xl relative overflow-hidden">
      
      {/* Decorative background flare */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-tr from-amber-600/5 to-teal-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-white/5">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded text-[10px] font-mono text-amber-450 uppercase">
            <Crown className="w-3 h-3" />
            <span>Oficina de Acreditación</span>
          </div>
          <h3 className="font-serif text-xl font-bold text-slate-100">Registro de Huella y Membresía</h3>
          <p className="text-slate-400 text-xs font-sans">
            Configura el perfil de tu cuenta, declara tu rol de participación activa en Notas al Margen y elige tu nivel de suscripción sensorial.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {['Escritor', 'Lector', 'Administrador'].map((r) => (
            <button
              key={r}
              onClick={() => setRole(r as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all flex items-center gap-1.5 cursor-pointer ${
                role === r
                  ? 'bg-gradient-to-tr from-amber-600 to-orange-600 text-white shadow-lg shadow-orange-950/20'
                  : 'bg-black/40 hover:bg-black/60 text-slate-400 border border-white/5'
              }`}
            >
              {r === 'Escritor' ? (
                <User className="w-3.5 h-3.5" />
              ) : r === 'Lector' ? (
                <BookOpen className="w-3.5 h-3.5" />
              ) : (
                <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
              )}
              <span>{r}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 pt-6">
        
        {/* User identification info */}
        <div className="md:col-span-1 space-y-4">
          <h4 className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-500">Credenciales de Usuario</h4>
          
          <div className="space-y-3.5 bg-black/20 p-4 rounded-xl border border-white/5 text-xs">
            <div>
              <label className="text-slate-500 font-mono block mb-1">Firma de Registro (Nombre)</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej. Virginia Woolf"
                className="w-full bg-[#0c0d10] border border-white/5 rounded-xl px-3.5 py-2 text-slate-200 outline-none focus:border-orange-500 transition-colors"
              />
            </div>

            <div>
              <label className="text-slate-500 font-mono block mb-1">Alias Único (@handle)</label>
              <div className="relative">
                <span className="absolute left-3.5 top-2 text-slate-600 font-mono select-none">@</span>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value.replace(/[^a-zA-Z0-9_]/g, ''))}
                  placeholder="virginia_margarita"
                  className="w-full bg-[#0c0d10] border border-white/5 rounded-xl pl-8 pr-3.5 py-2 text-slate-200 outline-none focus:border-orange-500 transition-colors font-mono"
                />
              </div>
            </div>

            <div className="pt-2">
              <span className="text-[10px] text-slate-500 font-mono block mb-1">Capacidades del Rol:</span>
              <div className="bg-black/30 p-2.5 rounded border border-white/5 text-[11px] text-slate-400 space-y-1">
                {role === 'Escritor' ? (
                  <>
                    <p className="text-amber-450 font-bold">✒️ Rol de Escritor Activo</p>
                    <p>&bull; Portafolio de obras públicas habilitado.</p>
                    <p>&bull; Solicitudes de propiedad literaria (Berna).</p>
                    <p>&bull; Participación en laboratorios y retos.</p>
                  </>
                ) : role === 'Lector' ? (
                  <>
                    <p className="text-emerald-400 font-bold">📖 Rol de Lector Devoto</p>
                    <p>&bull; Espacio de lectura y confort optimizado.</p>
                    <p>&bull; Crítica en el Club de Lectura activa.</p>
                    <p>&bull; Biblioteca de citas y notas al margen.</p>
                  </>
                ) : (
                  <>
                    <p className="text-red-400 font-bold">👑 Rol de Administrador General</p>
                    <p>&bull; Capacidad exclusiva de redactar y programar columnas en el Blog.</p>
                    <p>&bull; Control del club, bitácora y museos del margen.</p>
                  </>
                )}
              </div>
            </div>
          </div>

          <button
            onClick={handleUpdate}
            className="w-full py-3 bg-gradient-to-tr from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-bold text-xs rounded-xl transition-all shadow-lg shadow-orange-950/20 cursor-pointer flex items-center justify-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Confirmar Configuración</span>
          </button>

          {showNotification && (
            <div className="bg-emerald-950/20 border border-emerald-500/20 text-emerald-400 text-xs p-3 rounded-lg flex items-center gap-2 font-mono">
              <Check className="w-4 h-4 text-emerald-500" />
              <span>¡Cambios registrados con éxito!</span>
            </div>
          )}
        </div>

        {/* Subscription level block */}
        <div className="md:col-span-2 space-y-4">
          <h4 className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-500">Membresía Sensorial Seleccionada</h4>
          
          <div className="grid sm:grid-cols-2 gap-4">
            {tiersConfig.map((t) => {
              const worksAsTab = tier === t.id;
              return (
                <div
                  key={t.id}
                  onClick={() => setTier(t.id)}
                  className={`border rounded-2xl p-4 cursor-pointer transition-all flex flex-col justify-between ${t.color} ${
                    worksAsTab 
                      ? 'ring-2 ring-orange-500 scale-[1.02] shadow-xl' 
                      : 'opacity-70 hover:opacity-100 hover:transform hover:translate-y-[-2px]'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <span className="text-[9px] bg-white/5 px-2 py-0.5 rounded border border-white/5 font-mono capitalize">
                        {t.badge}
                      </span>
                      {worksAsTab && (
                        <span className="w-4 h-4 bg-orange-600 rounded-full flex items-center justify-center text-white text-[10px] font-bold">✓</span>
                      )}
                    </div>
                    
                    <div className="space-y-0.5">
                      <h5 className="font-serif text-sm font-bold">{t.name}</h5>
                      <span className="font-mono text-[11px] text-amber-500 font-semibold">{t.price}</span>
                    </div>

                    <p className="text-[11px] leading-relaxed text-slate-400 font-sans">{t.desc}</p>
                  </div>

                  <div className="pt-3 border-t border-white/5 mt-3 space-y-1">
                    {t.features.map((f, i) => (
                      <div key={i} className="flex gap-1.5 items-start text-[10px] text-slate-350">
                        <span className="text-orange-500 font-bold shrink-0">&bull;</span>
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}
