import React, { useState, useEffect } from 'react';
import { Mail, Lock, User, UserPlus, LogIn, Sparkles, ShieldAlert, Heart, Sun, Moon } from 'lucide-react';
import { LogoNotasAlMargen } from './BrandingLogos';

interface AuthScreenProps {
  rememberedEmail: string;
  rememberMe: boolean;
  theme: 'cozy' | 'dark';
  onThemeToggle: () => void;
  onLoginSuccess: (name: string, username: string, role: 'Escritor' | 'Lector') => void;
}

export default function AuthScreen({
  rememberedEmail,
  rememberMe,
  theme,
  onThemeToggle,
  onLoginSuccess
}: AuthScreenProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  
  // Input states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(rememberMe);
  
  // Registration specific states
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [selectedRole, setSelectedRole] = useState<'Escritor' | 'Lector'>('Escritor');
  
  // Feedback states
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [resetSent, setResetSent] = useState(false);

  // Pre-populate remembered email
  useEffect(() => {
    if (rememberMe && rememberedEmail) {
      setEmail(rememberedEmail);
    }
  }, [rememberMe, rememberedEmail]);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    
    if (!email || !password) {
      setErrorMessage('Por favor, ingresa tu correo electrónico y contraseña.');
      return;
    }
    
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Save credentials if remember option is checked
      if (remember) {
        localStorage.setItem('nam_remember_me', 'true');
        localStorage.setItem('nam_remembered_email', email);
      } else {
        localStorage.setItem('nam_remember_me', 'false');
        localStorage.removeItem('nam_remembered_email');
      }
      
      // Auto-derive a display name from email
      const parts = email.split('@');
      const standardUser = parts[0] || 'autor_anonimo';
      const cleanName = standardUser.charAt(0).toUpperCase() + standardUser.slice(1);
      
      onLoginSuccess(cleanName, standardUser, 'Escritor');
    }, 850);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    
    if (!email || !password || !fullName || !username) {
      setErrorMessage('Por favor, completa todos los campos del formulario.');
      return;
    }
    
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      if (remember) {
        localStorage.setItem('nam_remember_me', 'true');
        localStorage.setItem('nam_remembered_email', email);
      }
      
      onLoginSuccess(fullName, username.replace('@', ''), selectedRole);
    }, 950);
  };

  const handleForgotPassword = () => {
    if (!email) {
      setErrorMessage('Ingresa tu dirección de correo electrónico arriba para restaurar tu clave medieval.');
      return;
    }
    setErrorMessage('');
    setResetSent(true);
    
    setTimeout(() => {
      setResetSent(false);
    }, 5000);
  };

  const handleSocialLogin = (platform: string) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess(`Lector de ${platform}`, `invitado_${platform.toLowerCase()}`, 'Lector');
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] dark:bg-[#0c0d10] text-[#3D3023] dark:text-slate-300 font-sans flex flex-col justify-center items-center p-4 relative overflow-hidden transition-all duration-300">
      
      {/* Background watercolor lights */}
      <div className="absolute top-[-20%] left-[-10%] w-[350px] h-[350px] bg-rose-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[450px] h-[450px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Floating Theme Switcher inside Login screen */}
      <div className="absolute top-4 right-4 z-50">
        <button
          onClick={onThemeToggle}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E2D5C3] dark:border-white/10 bg-[#FFFDFB] dark:bg-[#161a21]/90 shadow-sm text-xs text-[#54493D] dark:text-[#cbd5e1] hover:scale-105 active:scale-95 transition-all cursor-pointer"
        >
          {theme === 'cozy' ? (
            <>
              <Moon className="w-3.5 h-3.5 text-amber-500" />
              <span>Modo Oscuro</span>
            </>
          ) : (
            <>
              <Sun className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
              <span>Modo Normal</span>
            </>
          )}
        </button>
      </div>

      <div className="login-wrapper z-20">
        
        {/* Brand visual header inside card */}
        <div className="flex flex-col items-center text-center space-y-1 pb-4 border-b border-[#2F2A26]/10">
          <div className="w-14 h-14 bg-[#F6F2EE] border border-[#B8C7B6] rounded-xl flex items-center justify-center shadow-sm select-none p-1 overflow-hidden">
            <LogoNotasAlMargen className="w-[110%] h-[110%] p-0 shrink-0 text-[#5E6C60]" />
          </div>
          <h1 className="login-title font-serif font-black mt-2">
            Notas al Margen
          </h1>
          <p className="text-[10px] uppercase font-mono tracking-widest text-[#5E6C60] font-bold">
            Ecosistema Literario & Creativo
          </p>
        </div>

        {/* Custom Tab Selector */}
        <div className="flex bg-[#F6F2EE]/70 rounded-lg p-1 border border-[#B8C7B6]">
          <button
            onClick={() => { setActiveTab('login'); setErrorMessage(''); }}
            className={`flex-1 py-1.5 text-xs font-semibold rounded cursor-pointer transition-all ${
              activeTab === 'login'
                ? 'bg-[#5E6C60] text-white shadow-sm font-bold'
                : 'text-[#2F2A26]/70 hover:text-[#2F2A26]'
            }`}
          >
            Iniciar Sesión
          </button>
          <button
            onClick={() => { setActiveTab('register'); setErrorMessage(''); }}
            className={`flex-1 py-1.5 text-xs font-semibold rounded cursor-pointer transition-all ${
              activeTab === 'register'
                ? 'bg-[#5E6C60] text-white shadow-sm font-bold'
                : 'text-[#2F2A26]/70 hover:text-[#2F2A26]'
            }`}
          >
            Registrarse
          </button>
        </div>

        {/* Feedback Alert banners */}
        {errorMessage && (
          <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
            <span className="text-[11px] text-red-900 font-medium leading-normal">{errorMessage}</span>
          </div>
        )}

        {resetSent && (
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            <span className="text-[11px] text-emerald-900 font-semibold leading-normal">
              ✉️ ¡Clave enviada! Revisa tu bandeja de correo electrónico.
            </span>
          </div>
        )}

        {/* TAB 1: LOGIN FORM */}
        {activeTab === 'login' && (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div className="input-group">
              <label className="text-[10px] uppercase tracking-wider text-[#2F2A26]/80 font-bold block">
                Correo Electrónico
              </label>
              <div className="relative">
                <span className="absolute left-3 top-3 text-[#5E6C60]">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  required
                  placeholder="ejemplo@ecosistema.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field pl-10"
                />
              </div>
            </div>

            <div className="input-group">
              <div className="flex justify-between items-center">
                <label className="text-[10px] uppercase tracking-wider text-[#2F2A26]/80 font-bold block">
                  Contraseña
                </label>
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-[10px] text-[#5E6C60] font-bold hover:underline cursor-pointer"
                >
                  ¿Olvidaste tu contraseña?
                </button>
              </div>
              <div className="relative">
                <span className="absolute left-3 top-3 text-[#5E6C60]">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type="password"
                  required
                  placeholder="******"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pl-10"
                />
              </div>
            </div>

            {/* Remember Me Toggle */}
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="w-4 h-4 rounded border-[#B8C7B6] accent-[#5E6C60]"
                />
                <span className="text-[11px] text-[#2F2A26]/80">Recordar este usuario</span>
              </label>
            </div>

            {/* Submit logic */}
            <button
              type="submit"
              disabled={isLoading}
              className="btn-submit cursor-pointer flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  <span>Ingresar de Inmediato</span>
                </>
              )}
            </button>
          </form>
        )}

        {/* TAB 2: REGISTER FORM */}
        {activeTab === 'register' && (
          <form onSubmit={handleRegisterSubmit} className="space-y-4">
            <div className="input-group">
              <label className="text-[10px] uppercase tracking-wider text-[#2F2A26]/80 font-bold block">
                Nombre Completo
              </label>
              <div className="relative">
                <span className="absolute left-3 top-3 text-[#5E6C60]">
                  <User className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  required
                  placeholder="Por ejemplo: Ana María Polo"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="input-field pl-10"
                />
              </div>
            </div>

            <div className="input-group">
              <label className="text-[10px] uppercase tracking-wider text-[#2F2A26]/80 font-bold block">
                Nombre de Usuario (Handle)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-[#5E6C60] font-mono font-bold text-sm">
                  @
                </span>
                <input
                  type="text"
                  required
                  placeholder="ana_lectura (sin espacios)"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="input-field pl-8"
                />
              </div>
            </div>

            <div className="input-group">
              <label className="text-[10px] uppercase tracking-wider text-[#2F2A26]/80 font-bold block">
                Por Correo Electrónico
              </label>
              <div className="relative">
                <span className="absolute left-3 top-3 text-[#5E6C60]">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  required
                  placeholder="ana@correo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field pl-10"
                />
              </div>
            </div>

            <div className="input-group">
              <label className="text-[10px] uppercase tracking-wider text-[#2F2A26]/80 font-bold block">
                Crea tu Contraseña
              </label>
              <div className="relative">
                <span className="absolute left-3 top-3 text-[#5E6C60]">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type="password"
                  required
                  placeholder="Mínimo 6 caracteres"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pl-10"
                />
              </div>
            </div>

            {/* Mandatory Requirement 1: "Al registrarse un usuario debe poder elegir su rol. Escritor y Lector" */}
            <div className="space-y-1.5 pt-1">
              <label className="text-[10px] uppercase tracking-wider text-[#2F2A26]/80 font-bold block">
                Selecciona tu Rol Principal
              </label>
              <div className="grid grid-cols-2 gap-3">
                <div
                  onClick={() => setSelectedRole('Escritor')}
                  className={`border-2 p-2.5 rounded-xl text-center cursor-pointer transition-all ${
                    selectedRole === 'Escritor'
                      ? 'border-[#5E6C60] bg-[#5E6C60]/10 text-[#2F2A26]'
                      : 'border-[#B8C7B6] hover:border-[#5E6C60]/40 bg-[#F6F2EE]'
                  }`}
                >
                  <p className="text-sm">✍️</p>
                  <p className="text-[11px] font-bold mt-1">Escritor</p>
                  <p className="text-[8px] text-[#2F2A26]/70 mt-0.5">Publica y redacta obras</p>
                </div>

                <div
                  onClick={() => setSelectedRole('Lector')}
                  className={`border-2 p-2.5 rounded-xl text-center cursor-pointer transition-all ${
                    selectedRole === 'Lector'
                      ? 'border-[#5E6C60] bg-[#5E6C60]/10 text-[#2F2A26]'
                      : 'border-[#B8C7B6] hover:border-[#5E6C60]/40 bg-[#F6F2EE]'
                  }`}
                >
                  <p className="text-sm">📖</p>
                  <p className="text-[11px] font-bold mt-1">Lector</p>
                  <p className="text-[8px] text-[#2F2A26]/70 mt-0.5">Accede y comenta libros</p>
                </div>
              </div>
            </div>

            {/* Checkbox remember for register */}
            <label className="flex items-center gap-2 cursor-pointer select-none py-1">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="w-4 h-4 rounded border-[#B8C7B6] accent-[#5E6C60]"
              />
              <span className="text-[11px] text-[#2F2A26]/80">Recordar este usuario</span>
            </label>

            {/* Create account button */}
            <button
              type="submit"
              disabled={isLoading}
              className="btn-submit cursor-pointer flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  <span>Forjar Cuenta Literaria</span>
                </>
              )}
            </button>
          </form>
        )}

        {/* SOCIAL NETWORKS (Social Login Option) */}
        <div className="pt-4 border-t border-[#B8C7B6]/40 text-center">
          <p className="text-[10px] text-[#2F2A26]/70 font-medium">O ingresa unificado por Red Social</p>
          <div className="grid grid-cols-4 gap-2 mt-3">
            {[
              { label: 'Google', icon: '🔴', color: 'hover:bg-red-500/5' },
              { label: 'Twitter', icon: '🐦', color: 'hover:bg-blue-500/5' },
              { label: 'Discord', icon: '👾', color: 'hover:bg-indigo-500/5' },
              { label: 'Apple', icon: '🍎', color: 'hover:bg-slate-400/5' }
            ].map((soc) => (
              <button
                key={soc.label}
                type="button"
                onClick={() => handleSocialLogin(soc.label)}
                className={`py-1.5 text-base px-1.5 border border-[#B8C7B6]/60 bg-[#F6F2EE] rounded-lg cursor-pointer ${soc.color} hover:scale-105 active:scale-95 transition-all`}
                title={`Ingresar con ${soc.label}`}
              >
                {soc.icon}
              </button>
            ))}
          </div>
        </div>

        {/* Creative Disclaimer */}
        <div className="text-center text-[9px] text-[#2F2A26]/70 flex justify-center items-center gap-1 font-mono">
          <span>Hecho con amor</span> <Heart className="w-2.5 h-2.5 text-red-700 fill-red-700" /> <span>por Marginalistas.</span>
        </div>

      </div>
    </div>
  );
}
