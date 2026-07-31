import React, { useState, useEffect } from 'react';
import { Talk, ReadingSession } from '../types';
import { 
  BookOpen, Users, MessageSquareCode, CalendarDays, ExternalLink, Plus, MapPin, 
  Globe, Clock, AlertCircle, Mic, MicOff, Volume2, VolumeX, Hand, ShieldAlert,
  Trash2, UserMinus, UserPlus, Radio, Sparkles, ChevronRight
} from 'lucide-react';
import { EcosDePapelLogo } from './BrandingLogos';

interface VoiceParticipant {
  id: string;
  name: string;
  role: string;
  isMuted: boolean;
  isSpeaking: boolean;
  isHandRaised: boolean;
  isModerator: boolean;
  avatarEmoji: string;
}

interface ReadingClubProps {
  talks: Talk[];
  sessions: ReadingSession[];
  onAddTalk: (talk: Omit<Talk, 'id' | 'participants'>) => void;
  onAddSession: (session: Omit<ReadingSession, 'id' | 'status'>) => void;
  userRole?: string;
}

interface ActiveBook {
  title: string;
  author: string;
  link: string;
  description: string;
}

export default function ReadingClub({ talks, sessions, onAddTalk, onAddSession, userRole }: ReadingClubProps) {
  // Fetch current user session to integrate real name
  const userSession = (() => {
    const saved = localStorage.getItem('nam_user_session');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return { name: 'Lector Invitado', username: 'lector_invitado', role: userRole || 'Lector' };
  })();

  const [inVoiceRoom, setInVoiceRoom] = useState(false);
  const [myMute, setMyMute] = useState(false);
  const [myDeaf, setMyDeaf] = useState(false);
  const [myHand, setMyHand] = useState(false);
  const [voiceVolume, setVoiceVolume] = useState(85);

  // Simulated voice participants
  const [voiceUsers, setVoiceUsers] = useState<VoiceParticipant[]>([
    { id: 'v1', name: 'Misael (Coordinador)', role: 'Administrador', isMuted: false, isSpeaking: false, isHandRaised: false, isModerator: true, avatarEmoji: '✍️' },
    { id: 'v2', name: 'Elena Poniatowska', role: 'Escritor', isMuted: false, isSpeaking: true, isHandRaised: false, isModerator: false, avatarEmoji: '👩‍💻' },
    { id: 'v3', name: 'Octavio Paz', role: 'Lector', isMuted: true, isSpeaking: false, isHandRaised: true, isModerator: false, avatarEmoji: '👨‍🎨' },
    { id: 'v4', name: 'Isabel Allende', role: 'Lector', isMuted: false, isSpeaking: false, isHandRaised: false, isModerator: false, avatarEmoji: '👩‍🏫' }
  ]);

  // Transcripts
  const [transcript, setTranscript] = useState<{user: string, text: string}[]>([
    { user: 'Misael (Coordinador)', text: '¡Bienvenidos todos a la lectura compartida de este mes!' },
    { user: 'Elena Poniatowska', text: 'Me alegra conectar por voz hoy. La narrativa de García Márquez sigue siendo sublime.' }
  ]);

  const [simMessageIndex, setSimMessageIndex] = useState(0);

  const simulationPhrases = [
    { user: 'Elena Poniatowska', text: 'La soledad de los Buendía no es solo física, es metafísica. Están condenados a repetir su propia historia.' },
    { user: 'Isabel Allende', text: 'Me encanta cómo el tiempo en Macondo no fluye en línea recta, sino que da vueltas en redondo.' },
    { user: 'Misael (Coordinador)', text: 'Exacto. Úrsula Iguarán lo nota constantemente: "Es como si el tiempo estuviera dando vueltas en redondo".' },
    { user: 'Octavio Paz', text: 'El lenguaje de la novela tiene una riqueza poética incomparable. Cada frase parece tallada a mano.' },
    { user: 'Elena Poniatowska', text: '¿Qué opinan del inicio? "Muchos años después, frente al pelotón de fusilamiento..." Es una obra de arte.' },
    { user: 'Isabel Allende', text: '¡Es una de las mejores frases iniciales de la literatura universal! Te atrapa inmediatamente.' },
    { user: 'Octavio Paz', text: 'Describe perfectamente el peso de la memoria y la anticipación de la muerte en la dinastía.' }
  ];

  // Speaking voice simulation loop
  useEffect(() => {
    if (!inVoiceRoom) return;

    const interval = setInterval(() => {
      // Pick a random participant that is NOT muted
      setVoiceUsers((prev) => {
        const eligible = prev.filter(u => !u.isMuted);
        if (eligible.length === 0) return prev;
        
        // Randomly pick one or make everyone silent if unlucky
        const speakChance = Math.random() > 0.15;
        if (!speakChance) {
          return prev.map(u => ({ ...u, isSpeaking: false }));
        }

        const Speaker = eligible[Math.floor(Math.random() * eligible.length)];
        return prev.map(u => ({
          ...u,
          isSpeaking: u.id === Speaker.id
        }));
      });

      // Update Transcript
      setSimMessageIndex((prevVal) => {
        const nextIndex = (prevVal + 1) % simulationPhrases.length;
        const phrase = simulationPhrases[prevVal];
        setTranscript(t => [...t.slice(-5), phrase]); // Keep last 6 elements
        return nextIndex;
      });

    }, 4500);

    return () => clearInterval(interval);
  }, [inVoiceRoom, simMessageIndex]);

  // Handle participant moderation
  const toggleUserMute = (id: string) => {
    setVoiceUsers(prev => prev.map(u => {
      if (u.id === id) {
        return { ...u, isMuted: !u.isMuted, isSpeaking: !u.isMuted ? false : u.isSpeaking };
      }
      return u;
    }));
  };

  const kickUser = (id: string) => {
    setVoiceUsers(prev => prev.filter(u => u.id !== id));
  };

  const lowerUserHand = (id: string) => {
    setVoiceUsers(prev => prev.map(u => u.id === id ? { ...u, isHandRaised: false } : u));
  };

  const muteAllUsers = () => {
    setVoiceUsers(prev => prev.map(u => ({ ...u, isMuted: true, isSpeaking: false })));
  };

  const grantSpeakingPrivilege = (id: string) => {
    setVoiceUsers(prev => prev.map(u => u.id === id ? { ...u, isMuted: false, isHandRaised: false } : u));
  };

  const resetParticipants = () => {
    setVoiceUsers([
      { id: 'v1', name: 'Misael (Coordinador)', role: 'Administrador', isMuted: false, isSpeaking: false, isHandRaised: false, isModerator: true, avatarEmoji: '✍️' },
      { id: 'v2', name: 'Elena Poniatowska', role: 'Escritor', isMuted: false, isSpeaking: false, isHandRaised: false, isModerator: false, avatarEmoji: '👩‍💻' },
      { id: 'v3', name: 'Octavio Paz', role: 'Lector', isMuted: true, isSpeaking: false, isHandRaised: true, isModerator: false, avatarEmoji: '👨‍🎨' },
      { id: 'v4', name: 'Isabel Allende', role: 'Lector', isMuted: false, isSpeaking: false, isHandRaised: false, isModerator: false, avatarEmoji: '👩‍🏫' }
    ]);
  };

  // Active Book state with persistence
  const [activeBook, setActiveBook] = useState<ActiveBook>(() => {
    const saved = localStorage.getItem('nam_active_book');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback
      }
    }
    return {
      title: "Cien años de soledad",
      author: "Gabriel García Márquez",
      link: "https://www.ingenieria.unam.mx/dctg/files/literatura/Cien%20anos%20de%20soledad.pdf",
      description: "La obra maestra del realismo mágico donde exploramos la dinastía Buendía en el pueblo de Macondo. Analizamos de forma colectiva el lirismo y la genealogía."
    };
  });

  const [showEditBookModal, setShowEditBookModal] = useState(false);
  const [editBookTitle, setEditBookTitle] = useState(activeBook.title);
  const [editBookAuthor, setEditBookAuthor] = useState(activeBook.author);
  const [editBookLink, setEditBookLink] = useState(activeBook.link);
  const [editBookDesc, setEditBookDesc] = useState(activeBook.description);

  const handleSaveActiveBook = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = {
      title: editBookTitle,
      author: editBookAuthor,
      link: editBookLink,
      description: editBookDesc,
    };
    setActiveBook(updated);
    localStorage.setItem('nam_active_book', JSON.stringify(updated));
    setShowEditBookModal(false);
  };

  // Talk modal / inputs
  const [showTalkModal, setShowTalkModal] = useState(false);
  const [talkTitle, setTalkTitle] = useState('');
  const [talkBookTitle, setTalkBookTitle] = useState('');
  const [talkAuthor, setTalkAuthor] = useState('');
  const [talkHost, setTalkHost] = useState('');
  const [talkDesc, setTalkDesc] = useState('');
  const [talkDate, setTalkDate] = useState('');

  // Reading Session inputs
  const [showSessionModal, setShowSessionModal] = useState(false);
  const [sessBookTitle, setSessBookTitle] = useState('');
  const [sessHost, setSessHost] = useState('');
  const [sessDiscord, setSessDiscord] = useState('https://discord.gg/ecosdepapel');
  const [sessLatam, setSessLatam] = useState('17:00 CDMX / Bogotá (GMT-5)');
  const [sessSpain, setSessSpain] = useState('24:00 Madrid (GMT+2)');
  const [sessChapter, setSessChapter] = useState('Capítulo 1');

  // Timezone converter states
  const [converterBaseHour, setConverterBaseHour] = useState(17); // Default 17:00 / 5 PM
  const [converterLatamZone, setConverterLatamZone] = useState('GMT-5'); // MX, CO, PE

  // Convert hour to Spain
  // Spain is GMT+2 in summer (June, which is 2026-06-01 is summer DST).
  // GMT-5 to GMT+2 is +7 hours difference.
  // GMT-3 (Argentina/Uruguay) to GMT+2 is +5 hours difference.
  // GMT-6 (Central America) to GMT+2 is +8 hours difference.
  const getSpainHour = (latamHour: number, zone: string) => {
    let diff = 7; // Default GMT-5 (Colombia, Mexico CDMX) -> GMT+2
    if (zone === 'GMT-3') diff = 5; // Argentina/Chile -> GMT+2
    if (zone === 'GMT-6') diff = 8; // Central America -> GMT+2
    if (zone === 'GMT-4') diff = 6; // Venezuela, Bolivia -> GMT+2

    const rawHour = (latamHour + diff) % 24;
    return rawHour;
  };

  const spainHour = getSpainHour(converterBaseHour, converterLatamZone);
  const formattedLatamTime = `${converterBaseHour.toString().padStart(2, '0')}:00`;
  const formattedSpainTime = `${spainHour.toString().padStart(2, '0')}:00`;

  const handleCreateTalk = (e: React.FormEvent) => {
    e.preventDefault();
    if (!talkTitle || !talkBookTitle || !talkDesc) return;
    onAddTalk({
      title: talkTitle,
      bookTitle: talkBookTitle,
      author: talkAuthor || 'Desconocido',
      description: talkDesc,
      host: talkHost || 'Coordinador Ecos',
      dateStr: talkDate || 'Próximamente'
    });
    // Reset
    setTalkTitle('');
    setTalkBookTitle('');
    setTalkAuthor('');
    setTalkHost('');
    setTalkDesc('');
    setTalkDate('');
    setShowTalkModal(false);
  };

  const handleCreateSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sessBookTitle || !sessHost) return;
    onAddSession({
      bookTitle: sessBookTitle,
      hostName: sessHost,
      discordLink: sessDiscord,
      timeLatam: sessLatam,
      timeSpain: sessSpain,
      currentChapter: sessChapter
    });
    setSessBookTitle('');
    setSessHost('');
    setSessDiscord('https://discord.gg/ecosdepapel');
    setSessChapter('Capítulo 1');
    setShowSessionModal(false);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto px-4 md:px-0">
      
      {/* Header intro */}
      <div className="bg-[var(--color-card-bg)] border border-[var(--color-soft-borders)]/60 rounded-2xl p-6 md:p-8 flex flex-col lg:flex-row items-center gap-8 justify-between shadow-[0_14px_36px_rgba(27,12,26,0.1)] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/5 rounded-full blur-2xl" />
        <div className="flex-1 space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-[10px] bg-[rgba(109,60,82,0.12)] text-[var(--color-gold-text)] border border-[var(--color-soft-borders)]/50 rounded-full px-3 py-1 font-mono uppercase tracking-wider font-semibold">
              Club de Lectura Oficial ✦ Ecos de Papel
            </span>
          </div>
          <h2 className="text-3xl font-serif text-[var(--color-main-text)] font-bold tracking-tight">
            Donde las páginas toman voz en común
          </h2>
          <p className="text-[var(--color-secondary-text)] text-xs leading-relaxed max-w-xl">
            Sumergirse en <strong className="text-[#B58B1B] font-serif font-semibold">Ecos de Papel</strong> es acortar distancias a través del amor por el lenguaje. Únete al grupo de lectores apasionados, asiste a las tertulias en directo o agenda sesiones co-lectivas guiadas por audio.
          </p>
          
          <div className="flex flex-wrap gap-2.5 pt-2 font-sans">
            {userRole === 'Administrador' ? (
              <>
                <button
                  onClick={() => setShowTalkModal(true)}
                  className="bg-[linear-gradient(135deg,var(--color-primary-btn),var(--color-primary-btn-hover))] text-[var(--color-main-bg)] text-xs font-semibold py-2.5 px-4 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>Crear Tertulia / Charla (Admin)</span>
                </button>
                <button
                  onClick={() => setShowSessionModal(true)}
                  className="border border-[var(--color-soft-borders)]/60 hover:bg-[rgba(109,60,82,0.08)] text-[var(--color-main-text)] text-xs font-semibold py-2.5 px-4 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <Users className="w-4 h-4 text-[#8A9C84]" />
                  <span>Programar Sesión Discord (Admin)</span>
                </button>
              </>
            ) : (
              <div className="inline-flex items-center gap-2 px-3 py-2 border border-[var(--color-soft-borders)]/60 bg-[rgba(109,60,82,0.08)] rounded-lg text-[var(--color-gold-text)] text-[11px] font-sans">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Solo el Coordinador del Club (Administrador) puede programar sesiones o tertulias.</span>
              </div>
            )}
          </div>
        </div>

        {/* Brand visual badge on the right - representing Image 2 */}
        <div className="w-[180px] sm:w-[220px] md:w-[240px] shrink-0">
          <EcosDePapelLogo layout="circular" className="w-full" />
        </div>
      </div>

      {/* 📖 LIBRO EN LECTURA ACTIVA */}
      <div className="bg-[var(--color-main-bg)] border-2 border-[var(--color-soft-borders)]/50 rounded-2xl p-6 md:p-8 space-y-4 shadow-sm relative overflow-hidden">
        {/* Decorative corner tag */}
        <div className="absolute top-0 right-0 bg-[var(--color-primary-btn)] text-[var(--color-main-bg)] text-[9px] font-mono tracking-wider uppercase px-4 py-1.5 rounded-bl-xl font-bold">
          Lectura Oficial en Vivo
        </div>

        <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-stretch">
          {/* Mock Book Cover design to represent the book beautifully */}
          <div className="w-full md:w-44 shrink-0 aspect-[3/4] bg-gradient-to-br from-[#362E25] to-[#1F1914] rounded-xl shadow-md border-2 border-[#201813] p-4 flex flex-col justify-between text-stone-100 relative overflow-hidden group">
            {/* Spine accent line */}
            <div className="absolute top-0 left-0 w-2 h-full bg-[#A27B5C]/15 border-r border-[#201813]" />
            <div className="text-[8px] font-mono tracking-widest text-[#A27B5C] uppercase pl-2">ECOS LITERARIOS</div>
            <div className="my-auto space-y-2 pl-2">
              <h4 className="font-serif text-base font-bold text-stone-100 group-hover:text-amber-400 transition-colors leading-tight line-clamp-3">
                {activeBook.title}
              </h4>
              <p className="text-[10px] text-stone-300 font-sans italic border-t border-stone-800/60 pt-1">
                {activeBook.author}
              </p>
            </div>
            <div className="flex items-center justify-between text-[7px] font-mono text-[#A27B5C] pt-2 border-t border-stone-850 pl-2">
              <span>OBRA DEL MES</span>
              <span>LIVE</span>
            </div>
          </div>

          {/* Book Details */}
          <div className="flex-1 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className="inline-block text-[10px] text-[#A27B5C] font-mono font-bold uppercase tracking-widest">
                Sesiones Co-Lectivas y Tertulias Activas
              </span>
              <h3 className="text-2.5xl font-serif font-bold text-[#362E25] tracking-tight">
                {activeBook.title}
              </h3>
              <p className="text-xs text-[#8B7355] italic font-sans">
                Por: <strong className="font-semibold text-stone-750">{activeBook.author}</strong>
              </p>
              
              <div className="text-xs text-[#54493D] leading-relaxed max-w-3xl font-sans pt-1">
                <p className="font-semibold text-[#362E25] mb-1">Acerca de la lectura:</p>
                <div className="bg-white/50 border border-[#E2D5C3]/40 p-3 rounded-lg text-[11px]">
                  {activeBook.description}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={activeBook.link}
                target="_blank"
                rel="noreferrer"
                className="bg-[#A27B5C] hover:bg-[#8C6445] text-white text-xs font-bold py-2.5 px-5 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
              >
                <BookOpen className="w-4 h-4 text-white" />
                <span>Acceder al Enlace del Libro</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>

              {userRole === 'Administrador' && (
                <button
                  type="button"
                  onClick={() => {
                    setEditBookTitle(activeBook.title);
                    setEditBookAuthor(activeBook.author);
                    setEditBookLink(activeBook.link);
                    setEditBookDesc(activeBook.description);
                    setShowEditBookModal(true);
                  }}
                  className="bg-transparent hover:bg-white/60 border border-[#A27B5C] text-[#A27B5C] text-xs font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <span>Seleccionar Otro Libro (Admin)</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 🎙️ SALA DE CONFERENCIAS ACÚSTICA */}
      <div className="bg-[#FFFDFB] border-2 border-[#E2D5C3] rounded-2xl p-6 md:p-8 space-y-6 shadow-sm relative overflow-hidden" id="sala-conferencias-acustica">
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#B8C7B6]/10 rounded-full blur-3xl -z-0" />
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-[#E2D5C3]/60 relative z-10 gap-4">
          <div className="flex items-start gap-3">
            <div className="bg-[#FAF0DE] text-[#B58B1B] border border-[#C59B27]/30 rounded-xl p-3 shrink-0">
              <Radio className={`w-6 h-6 ${(inVoiceRoom && !myDeaf) ? "animate-pulse text-[#5E6C60]" : "text-stone-550"}`} />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-xl font-serif font-bold text-[#362E25]">Sala de Conferencias: Ecos del Margen</h3>
                {inVoiceRoom ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-emerald-50 text-emerald-700 border border-emerald-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                    CONECTADO &bull; VOZ ACTIVA
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#FAF6F0] text-stone-600 border border-[#E2D5C3]">
                    DISPONIBLE EN LÍNEA
                  </span>
                )}
              </div>
              <p className="text-[#54493D] text-[11px] font-sans mt-0.5">
                Espacio de debate interactivo para lecturas conjuntas y tertulias en vivo sobre la obra activa.
              </p>
            </div>
          </div>

          <div>
            {!inVoiceRoom ? (
              <button
                onClick={() => setInVoiceRoom(true)}
                className="bg-[#5E6C60] hover:bg-[#4E5C50] text-[#F6F2EE] font-sans hover:scale-105 active:scale-95 text-xs font-bold py-3 px-6 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm w-full md:w-auto"
              >
                <Mic className="w-4 h-4 text-emerald-300 animate-pulse" />
                <span>Entrar a la Sala (Voz Activa)</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  setInVoiceRoom(false);
                  setMyHand(false);
                }}
                className="bg-red-700 hover:bg-red-850 text-white font-sans text-xs font-bold py-2.5 px-5 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm w-full md:w-auto"
              >
                <VolumeX className="w-4 h-4" />
                <span>Salir de la Sala (Desconectar)</span>
              </button>
            )}
          </div>
        </div>

        {/* Dynamic Connected Room View */}
        {inVoiceRoom ? (
          <div className="grid lg:grid-cols-3 gap-6 relative z-10 animate-in fade-in duration-300">
            
            {/* GRID 1 & 2: Participants grid (Col-span 2) */}
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-[#FAF6F0] border border-[#E2D5C3] rounded-xl p-4 md:p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider font-mono font-bold text-[#5E6C60] flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-[#5E6C60]" />
                    <span>Ponentes en Canal (Voz Activa)</span>
                  </span>
                  <span className="text-[10px] font-mono text-stone-500">
                    Latitud: 12ms &bull; Calidad: 96kbps Opus HD
                  </span>
                </div>

                {/* Animated visualizer if anyone is speaking */}
                <div className="h-8 bg-white/60 border border-[#E2D5C3]/50 rounded-lg px-4 flex items-center justify-between overflow-hidden">
                  <div className="flex items-center gap-2 text-[10px] font-mono text-[#5E6C60] shrink-0">
                    <Radio className="w-3.5 h-3.5 animate-pulse text-amber-600" />
                    <span>Canal de retorno general:</span>
                  </div>
                  {/* Bouncing audio lines */}
                  <div className="flex items-end gap-[3px] h-5 py-0.5">
                    {Array.from({ length: 24 }).map((_, i) => {
                      const randomDuration = 0.5 + Math.random() * 0.8;
                      const randomHeight = 20 + Math.random() * 80;
                      return (
                        <div
                          key={i}
                          style={{
                            height: `${(myMute || myDeaf) ? 10 : randomHeight}%`,
                            animationDuration: `${randomDuration}s`,
                          }}
                          className={`w-[3px] rounded-full bg-[#5E6C60] opacity-80 ${(!myMute && !myDeaf) ? "animate-bounce" : ""}`}
                        />
                      );
                    })}
                  </div>
                </div>

                {/* Grid layout of voice nodes */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                  
                  {/* Current Active User Node (You) */}
                  <div className={`p-3.5 rounded-xl border-2 transition-all flex items-center justify-between ${
                    myMute 
                      ? 'bg-[#FAF6F0] border-[#E2D5C3]' 
                      : 'bg-[#D7E6D8]/30 border-[#B8C7B6] ring-1 ring-[#5E6C60]/10'
                  }`}>
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="relative shrink-0">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg shadow-sm border-2 ${
                          myMute ? "bg-[#D6C2B5]/40 border-[#E2D5C3]" : "bg-[#B8C7B6] border-[#5E6C60]"
                        }`}>
                          👤
                        </div>
                        {/* Speaking ring overlay indicator */}
                        {!myMute && !myDeaf && (
                          <div className="absolute -inset-1 rounded-full border-2 border-emerald-500 animate-ping opacity-60 pointer-events-none" />
                        )}
                        {/* Hand raised absolute badge */}
                        {myHand && (
                          <span className="absolute -top-1.5 -right-1 bg-amber-500 text-white rounded-full text-[9px] p-0.5 shadow-sm animate-bounce">
                            ✋
                          </span>
                        )}
                      </div>
                      <div className="text-left overflow-hidden">
                        <div className="flex items-center gap-1.5">
                          <span className="font-sans font-bold text-[12px] text-[#2F2A26] truncate max-w-[110px]">
                            {userSession.name}
                          </span>
                          <span className="text-[8px] bg-[#5E6C60] text-[#F6F2EE] px-1.2 py-0.2 rounded font-sans font-bold">
                            Tú
                          </span>
                        </div>
                        <p className="text-[10px] text-stone-500 font-mono truncate">
                          {userSession.role} &bull; {myMute ? 'Silenciado' : 'Micrófono Abierto'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      {myHand && (
                        <span className="bg-amber-100 text-amber-800 p-1 rounded-lg" title="Mano Levantada">
                          <Hand className="w-3.5 h-3.5" />
                        </span>
                      )}
                      <button
                        onClick={() => setMyMute(!myMute)}
                        className={`p-1.5 rounded-lg hover:bg-stone-200/50 transition-colors cursor-pointer ${
                          myMute ? "text-red-650" : "text-emerald-700"
                        }`}
                        title={myMute ? "Activar Micrófono" : "Silenciar Micrófono"}
                      >
                        {myMute ? <MicOff className="w-4 h-4 text-red-600" /> : <Mic className="w-4 h-4 text-emerald-600 animate-pulse" />}
                      </button>
                    </div>
                  </div>

                  {/* Rest of active simulated readers */}
                  {voiceUsers.map((u) => (
                    <div 
                      key={u.id} 
                      className={`p-3.5 rounded-xl border-2 transition-all flex items-center justify-between ${
                        u.isSpeaking && !u.isMuted
                          ? 'bg-[#B8C7B6]/30 border-[#5E6C60] ring-1 ring-[#5E6C60]/10'
                          : 'bg-white border-[#E2D5C3]/80'
                      }`}
                    >
                      <div className="flex items-center gap-3 overflow-hidden">
                        <div className="relative shrink-0">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg shadow-sm border-2 ${
                            u.isSpeaking && !u.isMuted 
                              ? 'bg-[#D7E6D8] border-[#5E6C60]' 
                              : 'bg-[#F6F2EE] border-stone-200'
                          }`}>
                            {u.avatarEmoji}
                          </div>
                          {/* Speaking ring overlay indicator */}
                          {u.isSpeaking && !u.isMuted && (
                            <div className="absolute -inset-1 rounded-full border-2 border-[#5E6C60]/60 animate-ping pointer-events-none" />
                          )}
                          {/* Hand raised absolute badge */}
                          {u.isHandRaised && (
                            <span className="absolute -top-1.5 -right-1 bg-amber-400 text-stone-850 rounded-full text-[9px] p-0.5 shadow-sm">
                              ✋
                            </span>
                          )}
                        </div>
                        <div className="text-left overflow-hidden">
                          <div className="flex items-center gap-1.5">
                            <span className="font-sans font-bold text-[12px] text-[#2F2A26] truncate max-w-[120px]">
                              {u.name}
                            </span>
                            {u.isModerator && (
                              <span className="text-[7px] bg-red-105 text-red-800 px-1 py-0.2 rounded font-sans uppercase font-bold tracking-wider">
                                Mod
                              </span>
                            )}
                          </div>
                          <p className="text-[10px] text-stone-500 font-mono truncate">
                            {u.role} &bull; {u.isMuted ? 'Mutado' : (u.isSpeaking ? 'Hablando' : 'Silencio')}
                          </p>
                        </div>
                      </div>

                      {/* Moderator action controls OR participant status icons */}
                      <div className="flex items-center gap-1 shrink-0">
                        {u.isHandRaised && (
                          <span className="bg-amber-100 text-amber-800 p-0.5 rounded-md" title="Mano Levantada">
                            <Hand className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
                          </span>
                        )}

                        {/* Mod Panel powers inside each profile (Admins can toggle, users just see indicators) */}
                        {userSession.role === 'Administrador' ? (
                          <div className="flex items-center gap-1 border-l border-stone-200 pl-1.5 ml-1">
                            {u.isHandRaised && (
                              <button
                                type="button"
                                onClick={() => lowerUserHand(u.id)}
                                className="p-1 hover:bg-amber-150 text-amber-700 hover:text-amber-900 rounded transition-colors cursor-pointer"
                                title="Bajar Mano de Lector"
                              >
                                <Hand className="w-3.5 h-3.5 stroke-[2.5]" />
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => toggleUserMute(u.id)}
                              className={`p-1 rounded hover:bg-stone-100 transition-colors cursor-pointer ${
                                u.isMuted ? 'text-red-650 hover:text-red-800' : 'text-stone-400 hover:text-[#5E6C60]'
                              }`}
                              title={u.isMuted ? "Permitir Hablar (Habilitar)" : "Silenciar (Mute)"}
                            >
                              {u.isMuted ? <MicOff className="w-3.5 h-3.5 text-red-600" /> : <Mic className="w-3.5 h-3.5" />}
                            </button>
                            <button
                              type="button"
                              onClick={() => kickUser(u.id)}
                              className="p-1 text-stone-400 hover:text-red-700 hover:bg-red-50 rounded transition-colors cursor-pointer"
                              title="Retirar de Sala de Conferencia"
                            >
                              <UserMinus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <div className="p-1">
                            {u.isMuted ? (
                              <MicOff className="w-3.5 h-3.5 text-stone-400" />
                            ) : (
                              u.isSpeaking && <span className="text-[9px] text-[#5E6C60] font-bold font-mono">EN VIVO</span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* LIVE TRANSCRIPTS (Interactive Text-to-Speech display panel) */}
              <div className="bg-[#FAF6F0] border border-[#E2D5C3]/80 rounded-xl p-4 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-mono font-bold text-[#362E25]">
                  <span className="flex items-center gap-1.5 uppercase font-bold tracking-wider text-[11px]">
                    <MessageSquareCode className="w-4 h-4 text-stone-600" />
                    Transcripción del Debate por Audio
                  </span>
                  <span className="bg-[#5E6C60] text-[#F6F2EE] px-2 py-0.5 rounded text-[9px] uppercase tracking-wider font-semibold animate-pulse">
                    En directo
                  </span>
                </div>
                
                <div className="bg-white border border-[#E2D5C3]/40 rounded-lg p-3 min-h-[140px] max-h-[140px] overflow-y-auto space-y-2.5 font-sans">
                  {transcript.map((t, idx) => (
                    <div key={idx} className="text-xs flex gap-1.5 items-start animate-in fade-in duration-200">
                      <strong className="text-[#362E25] shrink-0 font-serif font-bold text-[11px] bg-[#FAF6F0] px-1.5 py-0.5 rounded border border-[#E2D5C3]/40">
                        {t.user}:
                      </strong>
                      <span className="text-stone-700 italic leading-relaxed text-[11px]">"{t.text}"</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* COL 3 (Right hand): Interactive Self/Control Panel (Mutes, volume, hand-raise, and MODERATOR powers) */}
            <div className="space-y-4">
              
              {/* Voice Room Actions & Volume */}
              <div className="bg-white border border-[#E2D5C3] rounded-xl p-5 space-y-4 shadow-sm">
                <span className="text-xs uppercase tracking-wider font-mono font-bold text-[#362E25] block border-b border-[#E2D5C3]/60 pb-2">
                  Tus Controles Acústicos
                </span>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setMyMute(!myMute)}
                    className={`p-3 rounded-lg flex flex-col items-center justify-center gap-1.5 font-sans font-bold text-[10px] border transition-all cursor-pointer ${
                      myMute 
                        ? 'bg-red-50 border-red-300 text-red-700' 
                        : 'bg-[#F6F2EE] border-[#B8C7B6] hover:bg-stone-100 text-[#362E25]'
                    }`}
                  >
                    {myMute ? <MicOff className="w-4.5 h-4.5" /> : <Mic className="w-4.5 h-4.5" />}
                    <span>{myMute ? 'Hablar' : 'Mute'}</span>
                  </button>

                  <button
                    onClick={() => {
                      setMyDeaf(!myDeaf);
                      if(!myDeaf) { setMyMute(true); } // Auto-mute yourself if deafened
                    }}
                    className={`p-3 rounded-lg flex flex-col items-center justify-center gap-1.5 font-sans font-bold text-[10px] border transition-all cursor-pointer ${
                      myDeaf 
                        ? 'bg-[#2F2A26] border-stone-800 text-[#F6F2EE]' 
                        : 'bg-[#F6F2EE] border-[#B8C7B6] hover:bg-stone-100 text-[#362E25]'
                    }`}
                  >
                    {myDeaf ? <VolumeX className="w-4.5 h-4.5 text-amber-500" /> : <Volume2 className="w-4.5 h-4.5" />}
                    <span>{myDeaf ? 'Escuchar' : 'Sordera'}</span>
                  </button>

                  <button
                    onClick={() => setMyHand(!myHand)}
                    className={`p-3 rounded-lg flex flex-col items-center justify-center gap-1.5 font-sans font-bold text-[10px] border transition-all cursor-pointer ${
                      myHand 
                        ? 'bg-amber-100 border-amber-300 text-amber-850 animate-pulse' 
                        : 'bg-[#F6F2EE] border-[#B8C7B6] hover:bg-stone-100 text-[#362E25]'
                    }`}
                  >
                    <Hand className="w-4.5 h-4.5" />
                    <span>{myHand ? 'Bajar Mano' : 'Aportar'}</span>
                  </button>
                </div>

                <div className="space-y-2 pt-1 border-t border-stone-100">
                  <div className="flex justify-between text-[11px] font-sans font-bold text-stone-700">
                    <span>Volumen de Retorno</span>
                    <span>{voiceVolume}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={voiceVolume}
                    onChange={(e) => setVoiceVolume(Number(e.target.value))}
                    className="w-full accent-[#5E6C60] bg-[#E2D5C3] rounded-lg cursor-pointer h-1"
                  />
                  <p className="text-[9px] text-stone-400 font-mono italic">Ajusta el audio de los ponentes para tu dispositivo.</p>
                </div>
              </div>

              {/* 🛡️ MODERATION PANEL (Admins only) */}
              <div className="bg-[#FAF6F0] border-2 border-dashed border-[#5E6C60]/40 rounded-xl p-5 space-y-4">
                <div className="flex items-center gap-2 border-b border-[#E2D5C3] pb-2">
                  <span className="bg-[#5E6C60] text-white p-1 rounded-md text-[10px]" title="Solo Administrativo">
                    👑
                  </span>
                  <div>
                    <h4 className="font-sans font-semibold text-xs text-[#362E25]">Consola de Moderación Directa</h4>
                    <p className="text-[9px] text-[#5E6C60] uppercase font-mono tracking-widest font-bold">Herramientas de Coordinador</p>
                  </div>
                </div>

                {userSession.role === 'Administrador' ? (
                  <div className="space-y-3">
                    <p className="text-[10px] text-[#54493D] leading-relaxed">
                      Como coordinador del club de lectura, posees privilegios para canalizar la discusión o silenciar participantes no autorizados.
                    </p>

                    <button
                      onClick={muteAllUsers}
                      className="w-full bg-[#362E25] hover:bg-[#4E3B2C] text-white text-xs font-bold py-2.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-sm"
                    >
                      <MicOff className="w-4 h-4 text-amber-400" />
                      <span>Silenciar Sala (Mute All)</span>
                    </button>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={resetParticipants}
                        className="p-2 border border-[#B8C7B6] hover:bg-white text-stone-800 text-[10px] font-bold rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1"
                        title="Restaurar a todos los participantes e invitados"
                      >
                        <UserPlus className="w-3.5 h-3.5 text-[#5E6C60]" />
                        <span>Restablecer</span>
                      </button>
                      <button
                        onClick={() => {
                          // Dynamic simulation: Grant speaking to everyone
                          setVoiceUsers(prev => prev.map(u => ({ ...u, isMuted: false })));
                        }}
                        className="p-2 border border-[#B8C7B6] hover:bg-white text-stone-800 text-[10px] font-bold rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1"
                        title="Habilita libre participación instantanea"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                        <span>Voz Abierta</span>
                      </button>
                    </div>

                    {voiceUsers.filter(u => u.isHandRaised).length > 0 && (
                      <div className="bg-amber-50 border border-amber-200 rounded-lg p-2.5 space-y-1.5 animate-pulse">
                        <span className="text-[9px] font-mono font-bold text-amber-800 uppercase tracking-wider block">Lectores pidiendo palabra:</span>
                        <div className="space-y-1">
                          {voiceUsers.filter(u => u.isHandRaised).map(u => (
                            <div key={u.id} className="flex justify-between items-center text-[10px] text-stone-800 bg-white/80 p-1.5 rounded border border-amber-200">
                              <span className="font-bold shrink-0 truncate max-w-[100px]">{u.name}</span>
                              <button
                                onClick={() => grantSpeakingPrivilege(u.id)}
                                className="bg-emerald-600 hover:bg-emerald-700 text-white text-[9px] py-0.5 px-1.5 rounded transition-all font-sans cursor-pointer font-bold"
                              >
                                Otorgar Voz
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-2 bg-[#FAF6F0] p-3 rounded-lg border border-[#E2D5C3]/40 text-center text-stone-600">
                    <ShieldAlert className="w-5 h-5 text-[#5E6C60]/60 mx-auto" />
                    <p className="text-[10px] text-[#2F2A26]/75 leading-normal">
                      Voz de Moderador reservada para el cargo de <strong className="text-[#5E6C60] font-bold">Administrador</strong>. 
                    </p>
                    <p className="text-[9px] text-[#2F2A26]/60 leading-normal">
                      Podrás usar el botón de pedir palabra para que el Coordinador te asigne voz activa.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="py-6 flex flex-col items-center text-center space-y-3 relative z-10 font-sans">
            <Radio className="w-12 h-12 text-[#B8C7B6] animate-pulse" />
            <div className="max-w-md">
              <h4 className="font-serif font-bold text-[#362E25] text-sm">¿Deseas debatir esta lectura en vivo?</h4>
              <p className="text-xs text-stone-500 leading-normal mt-1">
                Conéctate al debate por voz virtual en directo. Podrás interactuar activamente con otros lectores, levantar la mano para dar tu opinión, o moderar a la comunidad con el rol administrativo.
              </p>
            </div>
            <button
              onClick={() => setInVoiceRoom(true)}
              className="bg-[#5E6C60] hover:bg-[#4E5C50] text-[#F6F2EE] font-sans font-bold py-2.5 px-5 rounded-lg text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5 hover:scale-103 active:scale-97"
            >
              <Mic className="w-4 h-4 text-emerald-300 animate-pulse" />
              <span>Unirse a la Sala de Voz</span>
            </button>
          </div>
        )}
      </div>

      {/* Timezone Syncer Widget */}
      <div className="bg-stone-900 border border-stone-800 rounded-xl p-5 md:p-6 space-y-4">
        <div className="flex items-center gap-2.5 pb-3 border-b border-stone-800/60">
          <Globe className="w-5 h-5 text-amber-500" />
          <div>
            <h3 className="font-sans font-bold text-sm text-stone-200">Sincronizador Horario de Lectura (LATAM - España)</h3>
            <p className="text-[11px] text-stone-500">Coordina la hora exacta de tu debate literario para evitar desajustes geográficos.</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5 items-center">
          {/* Form Side */}
          <div className="space-y-3 bg-stone-950 p-4 rounded-lg border border-stone-800/40">
            <label className="block text-xs font-medium text-stone-400">1. Selecciona Hora de LATAM</label>
            <select
              value={converterBaseHour}
              onChange={(e) => setConverterBaseHour(Number(e.target.value))}
              className="w-full bg-stone-900 border border-stone-800 rounded px-2.5 py-1.5 text-xs text-stone-100 outline-none"
            >
              {Array.from({ length: 24 }).map((_, i) => (
                <option key={i} value={i}>
                  {i.toString().padStart(2, '0')}:00 ({i < 12 ? 'AM' : 'PM'})
                </option>
              ))}
            </select>

            <label className="block text-xs font-medium text-stone-400 pt-1">2. Zona Horaria de Referencia</label>
            <select
              value={converterLatamZone}
              onChange={(e) => setConverterLatamZone(e.target.value)}
              className="w-full bg-stone-900 border border-stone-800 rounded px-2.5 py-1.5 text-xs text-stone-100 outline-none"
            >
              <option value="GMT-5">CDMX / Bogotá / Lima / Quito (GMT-5)</option>
              <option value="GMT-6">San José / Salvador / Tegucigalpa (GMT-6)</option>
              <option value="GMT-4">Caracas / La Paz / Asunción (GMT-4)</option>
              <option value="GMT-3">Buenos Aires / Santiago / Montevideo (GMT-3)</option>
            </select>
          </div>

          {/* Results Side */}
          <div className="md:col-span-2 grid grid-cols-2 gap-4 text-center">
            {/* LATAM result */}
            <div className="bg-stone-950 border border-stone-800/50 rounded-lg p-4">
              <span className="text-[10px] text-stone-500 font-mono uppercase tracking-wider block mb-1">Hora Local en LATAM</span>
              <span className="font-mono text-2xl font-bold text-amber-500 block mb-1">{formattedLatamTime}</span>
              <span className="text-[11px] text-stone-400 font-sans flex items-center justify-center gap-1">
                <MapPin className="w-3 h-3 text-stone-500" />
                {converterLatamZone === 'GMT-5' && 'Colombia/México/Perú'}
                {converterLatamZone === 'GMT-6' && 'América Central'}
                {converterLatamZone === 'GMT-4' && 'Venezuela/Bolivia'}
                {converterLatamZone === 'GMT-3' && 'Argentina/Chile/Uru'}
              </span>
            </div>

            {/* SPAIN equivalent */}
            <div className="bg-stone-950 border border-amber-900/30 rounded-lg p-4">
              <span className="text-[10px] text-amber-600 font-mono uppercase tracking-wider block mb-1">Hora Local en España</span>
              <span className="font-mono text-2xl font-bold text-amber-500 block mb-1">{formattedSpainTime}</span>
              <span className="text-[11px] text-stone-400 font-sans flex items-center justify-center gap-1">
                <Clock className="w-3 h-3 text-stone-500" />
                Península (GMT+2 Madrid)
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 pt-2">
        {/* Talks Column */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg text-stone-100 flex items-center gap-2">
              <MessageSquareCode className="w-5 h-5 text-amber-550" />
              <span>Tertulias de Libros Activadas</span>
            </h3>
            <span className="text-xs text-stone-500 bg-stone-950 px-2 py-0.5 rounded font-mono">
              {talks.length} temas
            </span>
          </div>

          <div className="space-y-4">
            {talks.map((talk) => (
              <div key={talk.id} className="bg-stone-900/80 border border-stone-800/60 p-5 rounded-xl space-y-3">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <h4 className="font-sans font-bold text-sm text-stone-200 hover:text-amber-500 transition-colors">
                      {talk.title}
                    </h4>
                    <p className="text-xs text-stone-400 italic mt-0.5">
                      Lectura: &ldquo;{talk.bookTitle}&rdquo; &ndash; {talk.author}
                    </p>
                  </div>
                  <span className="text-[10px] border border-stone-700 bg-stone-950 text-stone-400 px-2 py-0.5 rounded shrink-0 font-mono">
                    {talk.dateStr}
                  </span>
                </div>

                <p className="text-xs text-stone-400 leading-relaxed font-sans line-clamp-3">
                  {talk.description}
                </p>

                <div className="flex justify-between items-center pt-3 border-t border-stone-800/50 text-[11px] text-stone-500 font-mono">
                  <span>Modera: <strong className="text-stone-300 font-sans">{talk.host}</strong></span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-stone-605" />
                    {talk.participants} lectores asisten
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sessions Column */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg text-stone-100 flex items-center gap-2">
              <CalendarDays className="w-5 h-5 text-amber-550" />
              <span>Canales de Lectura Ecos de Papel (Discord)</span>
            </h3>
            <span className="text-xs text-stone-500 bg-stone-950 px-2 py-0.5 rounded font-mono">
              {sessions.length} activas
            </span>
          </div>

          <div className="space-y-4">
            {sessions.map((sess) => (
              <div
                key={sess.id}
                className={`border rounded-xl p-5 space-y-3 transition-colors ${
                  sess.status === 'En Vivo'
                    ? 'bg-amber-950/20 border-amber-600/30'
                    : 'bg-stone-900/80 border-stone-800/60'
                }`}
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="font-sans font-bold text-sm text-stone-250">
                      Voz grupal: {sess.bookTitle}
                    </span>
                    {sess.status === 'En Vivo' && (
                      <span className="inline-flex h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                    )}
                  </div>
                  <span
                    className={`text-[9px] font-bold font-mono uppercase tracking-wider px-2 py-0.5 rounded ${
                      sess.status === 'En Vivo'
                        ? 'bg-red-950 text-red-400 border border-red-900/40'
                        : 'bg-stone-950 text-stone-400 border border-stone-800/40'
                    }`}
                  >
                    {sess.status}
                  </span>
                </div>

                <div className="space-y-1.5 text-xs">
                  <p className="text-stone-400"><strong className="text-stone-300">Capítulo de hoy:</strong> {sess.currentChapter}</p>
                  <p className="text-stone-400"><strong className="text-stone-300">Anfitrión:</strong> {sess.hostName}</p>
                  
                  <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-stone-800/40 text-[11px] font-mono text-stone-500">
                    <div>
                      <span className="block text-[9px] uppercase tracking-wider text-stone-500">Módulo LATAM</span>
                      <strong className="text-stone-300">{sess.timeLatam}</strong>
                    </div>
                    <div>
                      <span className="block text-[9px] uppercase tracking-wider text-stone-500">Módulo España</span>
                      <strong className="text-amber-500">{sess.timeSpain}</strong>
                    </div>
                  </div>
                </div>

                {sess.status === 'En Vivo' || sess.status === 'Programada' ? (
                  <a
                    href={sess.discordLink}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full mt-2 font-sans font-bold text-xs bg-[#5865F2] hover:bg-[#4752C4] text-white py-2 px-3 rounded-lg text-center flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Unirse al Canal de Discord</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CREATE TALK MODAL */}
      {showTalkModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-stone-900 border border-stone-800 rounded-xl p-6 max-w-md w-full space-y-4">
            <h3 className="font-serif text-lg text-stone-100 border-b border-stone-800 pb-2">Crear Tertulia Literaria</h3>
            <form onSubmit={handleCreateTalk} className="space-y-3 font-sans text-xs">
              <div className="space-y-1">
                <label className="block text-stone-400">Título de la Charla *</label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Realismo Sucio y minimalismo estilístico"
                  value={talkTitle}
                  onChange={(e) => setTalkTitle(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="block text-stone-400">Libro Temático *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Catedral"
                    value={talkBookTitle}
                    onChange={(e) => setTalkBookTitle(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-stone-400">Autor de la obra</label>
                  <input
                    type="text"
                    placeholder="Ej. Raymond Carver"
                    value={talkAuthor}
                    onChange={(e) => setTalkAuthor(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="block text-stone-400">Moderador / Host</label>
                  <input
                    type="text"
                    placeholder="Ej. Tu nombre"
                    value={talkHost}
                    onChange={(e) => setTalkHost(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-stone-400">Fecha del Encuentro</label>
                  <input
                    type="text"
                    placeholder="Ej. Jueves, 4 de Junio"
                    value={talkDate}
                    onChange={(e) => setTalkDate(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-stone-400">Breve descripción / Preguntas disparadoras *</label>
                <textarea
                  required
                  placeholder="Detalla de qué hablarán los lectores interesados..."
                  value={talkDesc}
                  onChange={(e) => setTalkDesc(e.target.value)}
                  className="w-full min-h-[80px] bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 outline-none resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowTalkModal(false)}
                  className="bg-stone-800 hover:bg-stone-700 text-stone-300 py-2 px-4 rounded transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold py-2 px-4 rounded transition-colors cursor-pointer"
                >
                  Agendar Tertulia
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CREATE SESSION MODAL */}
      {showSessionModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-stone-900 border border-stone-800 rounded-xl p-6 max-w-md w-full space-y-4">
            <h3 className="font-serif text-lg text-stone-100 border-b border-stone-800 pb-2">Programar Sesión de Lectura</h3>
            <form onSubmit={handleCreateSession} className="space-y-3 font-sans text-xs">
              <div className="space-y-1">
                <label className="block text-stone-400">Título del Libro de Lectura Colectiva *</label>
                <input
                  type="text"
                  required
                  placeholder="Ej. La sombra del viento"
                  value={sessBookTitle}
                  onChange={(e) => setSessBookTitle(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="block text-stone-400">Moderador Ecos de Papel *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Carlos Clavel"
                    value={sessHost}
                    onChange={(e) => setSessHost(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-stone-400">Capítulo Inicial</label>
                  <input
                    type="text"
                    placeholder="Ej. Páginas 1-50 (Capítulo 2)"
                    value={sessChapter}
                    onChange={(e) => setSessChapter(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-stone-400">Canal de Discord (Enlace de Invitación)</label>
                <input
                  type="text"
                  placeholder="https://discord.gg/ecosdepapel..."
                  value={sessDiscord}
                  onChange={(e) => setSessDiscord(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 font-mono outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="block text-stone-400">Horario LATAM coordinado *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. 17:00 CDMX (GMT-5)"
                    value={sessLatam}
                    onChange={(e) => setSessLatam(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-stone-400">Horario España coordinado *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. 24:00 Madrid (GMT+2)"
                    value={sessSpain}
                    onChange={(e) => setSessSpain(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSessionModal(false)}
                  className="bg-stone-800 hover:bg-stone-700 text-stone-300 py-2 px-4 rounded transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold py-2 px-4 rounded transition-colors"
                >
                  Programar Sesión
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT ACTIVE BOOK MODAL */}
      {showEditBookModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-stone-900 border border-stone-800 rounded-xl p-6 max-w-md w-full space-y-4">
            <h3 className="font-serif text-lg text-stone-100 border-b border-stone-800 pb-2 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-amber-500" />
              <span>Configurar Libro en Lectura Virtual</span>
            </h3>
            <form onSubmit={handleSaveActiveBook} className="space-y-3 font-sans text-xs">
              <div className="space-y-1">
                <label className="block text-stone-400">Título de la Obra *</label>
                <input
                  type="text"
                  required
                  placeholder="Ej. El Aleph"
                  value={editBookTitle}
                  onChange={(e) => setEditBookTitle(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-stone-400">Autor de la Obra *</label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Jorge Luis Borges"
                  value={editBookAuthor}
                  onChange={(e) => setEditBookAuthor(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-stone-400">Enlace de Lectura (PDF / Web) *</label>
                <input
                  type="url"
                  required
                  placeholder="https://..."
                  value={editBookLink}
                  onChange={(e) => setEditBookLink(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 font-mono outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-stone-400">Breve Resumen / Dinámica de Debate *</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Explica a la comunidad de lectores qué capítulos o dinámicas de debate vamos a seguir..."
                  value={editBookDesc}
                  onChange={(e) => setEditBookDesc(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 outline-none resize-none leading-relaxed"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowEditBookModal(false)}
                  className="bg-stone-800 hover:bg-stone-700 text-stone-300 py-2 px-4 rounded transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold py-2 px-4 rounded transition-colors cursor-pointer"
                >
                  Guardar Cambios
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
