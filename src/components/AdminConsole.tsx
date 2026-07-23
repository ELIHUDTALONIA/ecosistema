import React, { useState, useEffect } from 'react';
import { 
  Shield, Users, Award, TrendingUp, DollarSign, Search, Check, AlertOctagon, 
  Trash2, Send, Sparkles, Calendar, Plus, BookOpen, Lock, FileText, BarChart2,
  LockKeyhole, AlertCircle, RefreshCw, Trophy, AlertTriangle, Eye, EyeOff
} from 'lucide-react';

interface AdminConsoleProps {
  onGrantCoinsToUser?: (username: string, amount: number, reason: string) => void;
  onDynamicAdded?: (title: string, details: string) => void;
  activePremiumBooks?: any[];
  onAddPremiumBook?: (title: string, content: string, author: string) => void;
}

interface UserProfileEntry {
  id: string;
  username: string;
  name: string;
  role: 'Escritor' | 'Lector';
  tier: 'Free' | 'Bronce' | 'Plata' | 'Oro';
  coins: number;
  status: 'Activo' | 'Advertido' | 'Restringido' | 'Baneado';
  reports: number;
}

const INITIAL_USERS: UserProfileEntry[] = [
  { id: 'u-1', username: 'juan_rutilo', name: 'Juan Rulfo de la Tinta', role: 'Escritor', tier: 'Oro', coins: 450, status: 'Activo', reports: 0 },
  { id: 'u-2', username: 'gabriel_sombras', name: 'Gabriel Al Margen', role: 'Escritor', tier: 'Plata', coins: 180, status: 'Activo', reports: 0 },
  { id: 'u-3', username: 'critic_furioso', name: 'Víctor Crítico', role: 'Lector', tier: 'Free', coins: 25, status: 'Advertido', reports: 3 },
  { id: 'u-4', username: 'platero', name: 'Platero J.R.', role: 'Lector', tier: 'Bronce', coins: 110, status: 'Activo', reports: 0 },
  { id: 'u-5', username: 'sofista_vago', name: 'Sofía Cioran', role: 'Escritor', tier: 'Oro', coins: 900, status: 'Restringido', reports: 5 },
  { id: 'u-6', username: 'lector_espectral', name: 'Lector Fantasma', role: 'Lector', tier: 'Free', coins: 5, status: 'Baneado', reports: 12 }
];

interface WritingContest {
  id: string;
  title: string;
  prizePool: number;
  timerDays: number;
  submissionsCount: number;
  criteria: string;
}

const INITIAL_CONTESTS: WritingContest[] = [
  { id: 'c-1', title: 'I Concurso de Poesía de Humo de Alcuña', prizePool: 250, timerDays: 14, submissionsCount: 18, criteria: 'Rimas asonantes proscritas por Berna' },
  { id: 'c-2', title: 'Sexto Certamen Mini-Cuentos del Silencio', prizePool: 150, timerDays: 5, submissionsCount: 32, criteria: 'Límite estricto de 150 caracteres flotantes' }
];

interface HistoricalEvent {
  date: string;
  year: number;
  title: string;
  category: 'Literatura' | 'Arte' | 'Hito Berna';
  desc: string;
  curatorNote: string;
}

const DATE_HISTORY_DATABASE: Record<string, HistoricalEvent[]> = {
  '06-01': [
    {
      date: '06-01',
      year: 1886,
      title: 'Enmiendas Preliminares del Convenio de Berna',
      category: 'Hito Berna',
      desc: 'En un sótano secreto a orillas del río Aar, veintiséis tipógrafos rebeldes firman un documento para resguardar la tinta nacional de copias baratas inglesas.',
      curatorNote: 'La primera piedra del resguardo de los creadores. Hoy se celebra el Día de la Tinta Cruda.'
    },
    {
      date: '06-01',
      year: 1913,
      title: 'Elegía de Marcel Proust rechazada en París',
      category: 'Literatura',
      desc: 'Un editor galés rechaza las galeradas finales del volumen de Proust argumentando que «una frase de tres carillas marea al asno y cansa al jinete».',
      curatorNote: 'El primer borrador sobrevivió rescatado de la chimenea por una mucama pía.'
    }
  ],
  '05-31': [
    {
      date: '05-31',
      year: 1590,
      title: 'Proscripción de las Vocales Mudas en Florencia',
      category: 'Arte',
      desc: 'El Duque ordena retirar las letras "u" de los carteles teatrales públicos para agilizar la dicción de los comediantes heresiarcas.',
      curatorNote: 'Provocó la primera huelga de cajistas de imprenta de la Toscana.'
    }
  ]
};

export default function AdminConsole({ 
  onGrantCoinsToUser, 
  onDynamicAdded, 
  activePremiumBooks = [], 
  onAddPremiumBook 
}: AdminConsoleProps) {
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const [clearanceKey, setClearanceKey] = useState('');
  const [loginError, setLoginError] = useState('');
  
  // Dashboard navigation
  const [adminTab, setAdminTab] = useState<'super' | 'social' | 'club' | 'museum'>('super');
  const [superProfileTab, setSuperProfileTab] = useState<'metrics' | 'sales' | 'moderation' | 'seo' | 'leaderboard'>('metrics');

  // Leaderboard specific states
  const [lbSearchQuery, setLbSearchQuery] = useState('');
  const [lbTierFilter, setLbTierFilter] = useState<'Todo' | 'Oro' | 'Plata' | 'Bronce' | 'Free'>('Todo');
  const [leaderboardSuccessMessage, setLeaderboardSuccessMessage] = useState('');
  const [quickRewardUser, setQuickRewardUser] = useState<UserProfileEntry | null>(null);
  const [quickRewardAmount, setQuickRewardAmount] = useState<number>(100);
  const [quickRewardReason, setQuickRewardReason] = useState('Por fomento de la sana competencia literaria 🌟');
  
  // Custom User Creation form inside Leaderboard for flexibility
  const [newLbName, setNewLbName] = useState('');
  const [newLbUsername, setNewLbUsername] = useState('');
  const [newLbRole, setNewLbRole] = useState<'Escritor' | 'Lector'>('Escritor');
  const [newLbTier, setNewLbTier] = useState<'Free' | 'Bronce' | 'Plata' | 'Oro'>('Bronce');
  const [newLbCoins, setNewLbCoins] = useState<number>(100);

  // Sectored: Social Dynamic / Contest State
  const [contests, setContests] = useState<WritingContest[]>(INITIAL_CONTESTS);
  const [newContestTitle, setNewContestTitle] = useState('');
  const [newContestPrize, setNewContestPrize] = useState(100);
  const [newContestCriteria, setNewContestCriteria] = useState('');
  const [newContestDays, setNewContestDays] = useState(7);
  const [socialPrompt, setSocialPrompt] = useState('Escribe un fragmento donde un autor descubre que fue escrito por su antagonista...');
  const [socialPromptsHistory, setSocialPromptsHistory] = useState<string[]>([
    'Bajo la lluvia de Berna, dos tipógrafos discuten sobre un gerundio.',
    'Una epístola perdida de Cervantes firmada con tres huellas dactilares.'
  ]);

  // Sectored: Book Club online book uploader
  const [bookTitle, setBookTitle] = useState('');
  const [bookBody, setBookBody] = useState('');
  const [bookAuthor, setBookAuthor] = useState('Gabinete Histórico');
  const [bookNotice, setBookNotice] = useState('');

  // Sectored: Museum efemérides
  const [efemDate, setEfemDate] = useState('06-01'); // Month-Day
  const [efemYear, setEfemYear] = useState(1920);
  const [efemTitle, setEfemTitle] = useState('');
  const [efemDesc, setEfemDesc] = useState('');
  const [efemCurator, setEfemCurator] = useState('');
  const [localEvents, setLocalEvents] = useState<HistoricalEvent[]>([]);

  // SEO Text Booster IA State
  const [blogDraft, setBlogDraft] = useState('La literatura marginal ha dejado de ser un mero apunte de coleccionistas para convertirse en el asilo definitivo de la poesía frente a la homogeneidad del algoritmo moderno. En Berna se resguarda el Convenio.');
  const [seoResult, setSeoResult] = useState<{
    titleOptions: string[];
    metaDesc: string;
    keywords: string[];
    altImagePrompt: string;
    socialCopy: string;
  } | null>(null);
  const [loadingSeo, setLoadingSeo] = useState(false);

  // Moderation state
  const [userList, setUserList] = useState<UserProfileEntry[]>(INITIAL_USERS);
  const [searchUserQuery, setSearchUserQuery] = useState('');
  const [selectedUserToEdit, setSelectedUserToEdit] = useState<UserProfileEntry | null>(null);
  const [awardAmount, setAwardAmount] = useState(50);
  const [awardReason, setAwardReason] = useState('Premio Extraordinario del Convenio de Berna 🏅');
  const [moderationSuccess, setModerationSuccess] = useState('');

  // Loaded historical calendar on startup
  useEffect(() => {
    loadEfemDateEvents(efemDate);
  }, [efemDate]);

  const loadEfemDateEvents = (dateStr: string) => {
    const list = DATE_HISTORY_DATABASE[dateStr] || [];
    setLocalEvents(list);
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (clearanceKey.trim() === 'BERNA1886' || clearanceKey.toLowerCase().trim() === 'admin') {
      setIsAdminUnlocked(true);
      setLoginError('');
    } else {
      setLoginError('Clave de Clearance incorrecta. Use la credencial de prueba "admin" o "BERNA1886".');
    }
  };

  const handleCreateContest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContestTitle.trim()) return;

    const newContest: WritingContest = {
      id: 'c-' + Date.now(),
      title: newContestTitle,
      prizePool: Number(newContestPrize) || 50,
      timerDays: Number(newContestDays) || 7,
      submissionsCount: 0,
      criteria: newContestCriteria || 'Estilo libre regulado por el Convenio'
    };

    setContests([...contests, newContest]);
    setNewContestTitle('');
    setNewContestCriteria('');
    
    // Broadcast dynamic to general ecosystem if provided
    if (onDynamicAdded) {
      onDynamicAdded(`[NUEVO CONCURSO] ${newContestTitle}`, `Premio: ${newContestPrize} MargenCoins. Criterios: ${newContest.criteria}`);
    }
  };

  const handleLaunchPrompt = () => {
    if (!socialPrompt.trim()) return;
    setSocialPromptsHistory([socialPrompt, ...socialPromptsHistory]);
    if (onDynamicAdded) {
      onDynamicAdded('Nueva Dinámica Diaria', socialPrompt);
    }
    setSocialPrompt('');
    alert('Dinámica publicada con éxito en toda la red social del ecosistema.');
  };

  const handleAddSafeBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookTitle.trim() || !bookBody.trim()) return;

    if (onAddPremiumBook) {
      onAddPremiumBook(bookTitle, bookBody, bookAuthor);
    }
    setBookNotice(`Libro "${bookTitle}" subido de manera blindada al club de lectura. (La copia/descarga automática del archivo ha sido encriptada).`);
    setBookTitle('');
    setBookBody('');
    setTimeout(() => setBookNotice(''), 5000);
  };

  const handleCreateEfem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!efemTitle.trim()) return;

    const newEfem: HistoricalEvent = {
      date: efemDate,
      year: Number(efemYear) || 1900,
      title: efemTitle,
      category: 'Literatura',
      desc: efemDesc,
      curatorNote: efemCurator || 'Nota añadida por curators ministeriales.'
    };

    setLocalEvents([newEfem, ...localEvents]);
    setEfemTitle('');
    setEfemDesc('');
    setEfemCurator('');
  };

  const handleUserSearch = (usernameQuery: string) => {
    setSearchUserQuery(usernameQuery);
  };

  const handleGrantAward = () => {
    if (!selectedUserToEdit) return;
    const amount = Number(awardAmount) || 10;
    
    // Modify in user list
    setUserList(userList.map(u => {
      if (u.username === selectedUserToEdit.username) {
        return { ...u, coins: u.coins + amount };
      }
      return u;
    }));

    if (onGrantCoinsToUser) {
      onGrantCoinsToUser(selectedUserToEdit.username, amount, awardReason);
    }

    setModerationSuccess(`Depositadas con éxito ${amount} MargenCoins a la firma @${selectedUserToEdit.username}.`);
    setTimeout(() => setModerationSuccess(''), 4000);
  };

  const handleModifyStatus = (newStatus: UserProfileEntry['status']) => {
    if (!selectedUserToEdit) return;
    
    setUserList(userList.map(u => {
      if (u.username === selectedUserToEdit.username) {
        return { ...u, status: newStatus };
      }
      return u;
    }));

    setModerationSuccess(`El perfil de @${selectedUserToEdit.username} ha sido catalogado como: ${newStatus}`);
    setSelectedUserToEdit(prev => prev ? { ...prev, status: newStatus } : null);
    setTimeout(() => setModerationSuccess(''), 4000);
  };

  // Run AI-powered SEO Optimization (or simulated detailed metrics output)
  const handleGenerateSEO = () => {
    if (!blogDraft.trim()) return;
    setLoadingSeo(true);
    setSeoResult(null);

    // Call simulated AI or local smart proxy
    setTimeout(() => {
      setSeoResult({
        titleOptions: [
          'La Revuelta de la Celulosa: Un Resguardo frente al Algoritmo',
          'Al Margen del Convenio: Por qué la Tinta Histórica vencerá al Microchip',
          'El Cuadro de Berna: Poética de la Letra Muerta y el Cincel en 2026'
        ],
        metaDesc: 'Descubre cómo los márgenes de las enciclopedias desechadas en Berna se han convertido en el asilo y búnker definitivo de la poesía lírica contemporánea.',
        keywords: ['literatura marginal', 'Convenio de Berna', 'tinta cruda', 'poética independiente', 'ensayo lírico', 'derechos de autor'],
        altImagePrompt: 'Grafitti elegante de tipografía de imprenta gótica tallado sobre piedra caliza humedecida en Berna, con un halo dorado de misterio.',
        socialCopy: 'La tinta se está secando en las pantallas... 🖋️ Pero en los márgenes clandestinos de Notas al Margen brotan bosques enteros de celulosa rebelde. ¿Vienes a leer bajo el asilo de Berna? #NotasAlMargen #LiteraturaClandestina'
      });
      setLoadingSeo(false);
    }, 1500);
  };

  // Leaderboard handlers & computation
  const handleRewardLeaderboardUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickRewardUser) return;
    const amount = Number(quickRewardAmount) || 10;
    
    // Update local user list
    setUserList(prev => prev.map(u => {
      if (u.username === quickRewardUser.username) {
        return { ...u, coins: u.coins + amount };
      }
      return u;
    }));

    // Trigger parent callback to broadcast to the general ecosystem
    if (onGrantCoinsToUser) {
      onGrantCoinsToUser(quickRewardUser.username, amount, quickRewardReason);
    }

    setLeaderboardSuccessMessage(`Depósito de ${amount} MargenCoins realizado con éxito para @${quickRewardUser.username} ✨`);
    setQuickRewardUser(null);
    setTimeout(() => setLeaderboardSuccessMessage(''), 5000);
  };

  const handleCreateCustomLeaderboardUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLbName.trim() || !newLbUsername.trim()) {
      alert('Por favor complete todos los datos para crear el firmante.');
      return;
    }

    const cleanUsername = newLbUsername.replace('@', '').toLowerCase().trim();
    
    // Check if duplicate
    if (userList.some(u => u.username === cleanUsername)) {
      alert('Ese nombre de usuario ya existe en el padrón del ecosistema literario.');
      return;
    }

    const newUser: UserProfileEntry = {
      id: 'ulb-' + Date.now(),
      name: newLbName.trim(),
      username: cleanUsername,
      role: newLbRole,
      tier: newLbTier,
      coins: Number(newLbCoins) || 0,
      status: 'Activo',
      reports: 0
    };

    setUserList(prev => [...prev, newUser]);
    
    // Broadcast dynamic action
    if (onDynamicAdded) {
      onDynamicAdded(
        `[NUEVA FIRMA] @${cleanUsername}`, 
        `Se incorpora al de clasificación con el rol de ${newUser.role} y rango ${newUser.tier}. ¡Bienvenido a la competencia! ✨`
      );
    }

    setLeaderboardSuccessMessage(`Padrón actualizado: Creado/a @${cleanUsername} como ${newUser.role} con ${newUser.coins} MC`);
    setNewLbName('');
    setNewLbUsername('');
    setNewLbCoins(100);
    setTimeout(() => setLeaderboardSuccessMessage(''), 5000);
  };

  // Filtered and sorted writers for leaderboard
  const writersLeaderboard = userList
    .filter(u => u.role === 'Escritor')
    .filter(u => {
      const matchQuery = u.name.toLowerCase().includes(lbSearchQuery.toLowerCase()) || 
                         u.username.toLowerCase().includes(lbSearchQuery.toLowerCase());
      const matchTier = lbTierFilter === 'Todo' ? true : u.tier === lbTierFilter;
      return matchQuery && matchTier;
    })
    .sort((a, b) => b.coins - a.coins);

  // Filtered and sorted readers for leaderboard
  const readersLeaderboard = userList
    .filter(u => u.role === 'Lector')
    .filter(u => {
      const matchQuery = u.name.toLowerCase().includes(lbSearchQuery.toLowerCase()) || 
                         u.username.toLowerCase().includes(lbSearchQuery.toLowerCase());
      const matchTier = lbTierFilter === 'Todo' ? true : u.tier === lbTierFilter;
      return matchQuery && matchTier;
    })
    .sort((a, b) => b.coins - a.coins);

  // Highlight holders (Tops)
  const topWriter = userList.filter(u => u.role === 'Escritor').sort((a, b) => b.coins - a.coins)[0];
  const topReader = userList.filter(u => u.role === 'Lector').sort((a, b) => b.coins - a.coins)[0];

  // Sum stats
  const totalCoinsInCirculation = userList.reduce((acc, curr) => acc + curr.coins, 0);
  const totalWritersCoins = userList.filter(u => u.role === 'Escritor').reduce((acc, curr) => acc + curr.coins, 0);
  const totalReadersCoins = userList.filter(u => u.role === 'Lector').reduce((acc, curr) => acc + curr.coins, 0);

  const filteredUsers = userList.filter(u => 
    u.username.toLowerCase().includes(searchUserQuery.toLowerCase()) ||
    u.name.toLowerCase().includes(searchUserQuery.toLowerCase())
  );

  // Clearance Gate Render 
  if (!isAdminUnlocked) {
    return (
      <div className="max-w-md mx-auto my-12 bg-[#111419] border border-white/5 p-8 rounded-2xl shadow-2xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-red-950/40 border border-red-500/20 text-red-400 rounded-full flex items-center justify-center mx-auto text-xl">
            <LockKeyhole className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-lg font-bold text-slate-100">Gabinete de Ministros y Curadores</h3>
          <p className="text-slate-400 text-xs font-sans">
            Sección restringida a los vigilantes del Convenio de Berna. Se requiere credencial de clearance autorizada.
          </p>
        </div>

        <form onSubmit={handleAdminLogin} className="space-y-4 text-xs font-sans">
          <div className="space-y-1.5">
            <label className="text-slate-500 font-mono block">Clave de Acceso (Clearance Card)</label>
            <input
              type="password"
              value={clearanceKey}
              onChange={(e) => setClearanceKey(e.target.value)}
              placeholder="Ingrese código de ministros..."
              className="w-full bg-[#0c0d10] border border-white/5 rounded-xl px-4 py-2.5 text-center text-slate-200 outline-none focus:border-red-500 font-mono tracking-widest text-sm"
            />
            <p className="text-[10px] text-slate-500 font-mono text-center">
              Pista: Clave de simulación es <strong className="text-amber-500">admin</strong> o <strong className="text-amber-500">BERNA1886</strong>
            </p>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-red-900/60 hover:bg-red-800 border border-red-800 text-white rounded-xl transition-all font-bold tracking-wider uppercase text-[11px]"
          >
            Validar Clearance
          </button>
        </form>

        {loginError && (
          <div className="bg-red-950/20 border border-red-500/20 text-red-400 text-[11px] p-3 rounded-lg flex items-center gap-2 font-mono">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{loginError}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-6xl mx-auto px-4 md:px-0">
      
      {/* Admin header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#111419] p-5 border border-white/5 rounded-2xl shadow-xl">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 bg-red-950/40 border border-red-900/40 rounded-full px-2.5 py-0.5 text-[10px] text-red-400 font-mono">
            <Shield className="w-3.5 h-3.5" />
            <span>MINISTERIO GENERAL DE CONTROL</span>
          </div>
          <h3 className="font-serif text-lg font-bold text-slate-100">Caja de Crítica y Control de Berna</h3>
          <p className="text-slate-400 text-xs font-sans">
            Administra dinámicas locales, encripta volúmenes, edita el calendario histórico y modera el comportamiento civil.
          </p>
        </div>

        {/* Console Switcher */}
        <div className="flex flex-wrap gap-1 p-1 bg-black/40 border border-white/5 rounded-xl font-mono text-[10px] font-bold">
          <button
            onClick={() => setAdminTab('super')}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${adminTab === 'super' ? 'bg-red-900/30 text-red-300' : 'text-slate-400 hover:text-white'}`}
          >
            👤 Admin General
          </button>
          <button
            onClick={() => setAdminTab('social')}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${adminTab === 'social' ? 'bg-amber-600/20 text-amber-350' : 'text-slate-400 hover:text-white'}`}
          >
            💬 Red Social
          </button>
          <button
            onClick={() => setAdminTab('club')}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${adminTab === 'club' ? 'bg-emerald-600/20 text-emerald-350' : 'text-slate-400 hover:text-white'}`}
          >
            📚 Club Lectura
          </button>
          <button
            onClick={() => setAdminTab('museum')}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${adminTab === 'museum' ? 'bg-indigo-600/20 text-indigo-350' : 'text-slate-400 hover:text-white'}`}
          >
            🏛️ Museo & Blog
          </button>
        </div>
      </div>

      {/* 1. SUPER ADMIN GENERAL TABS PANEL */}
      {adminTab === 'super' && (
        <div className="grid md:grid-cols-4 gap-6">
          
          {/* Super Admin Inner Vertical SubTab menu */}
          <div className="md:col-span-1 bg-[#111419] border border-white/5 p-4 rounded-2xl flex flex-col gap-1.5">
            <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono font-bold px-2.5 pb-2">PERFILES DE ADMINISTRO</span>
            
            <button
              onClick={() => setSuperProfileTab('metrics')}
              className={`w-full text-left px-3 py-2.5 text-xs rounded-xl transition-colors font-sans flex items-center gap-2 cursor-pointer ${
                superProfileTab === 'metrics' ? 'bg-red-950/20 text-red-400 font-bold border-l-2 border-red-500' : 'text-slate-400 hover:bg-black/20 hover:text-white'
              }`}
            >
              <BarChart2 className="w-4 h-4 text-slate-500" />
              <span>1. Métricas de Interacción</span>
            </button>
            <button
              onClick={() => setSuperProfileTab('sales')}
              className={`w-full text-left px-3 py-2.5 text-xs rounded-xl transition-colors font-sans flex items-center gap-2 cursor-pointer ${
                superProfileTab === 'sales' ? 'bg-red-950/20 text-red-400 font-bold border-l-2 border-red-500' : 'text-slate-400 hover:bg-black/20 hover:text-white'
              }`}
            >
              <DollarSign className="w-4 h-4 text-slate-500" />
              <span>2. Ventas y Suscripciones</span>
            </button>
            <button
              onClick={() => setSuperProfileTab('moderation')}
              className={`w-full text-left px-3 py-2.5 text-xs rounded-xl transition-colors font-sans flex items-center gap-2 cursor-pointer ${
                superProfileTab === 'moderation' ? 'bg-red-950/20 text-red-400 font-bold border-l-2 border-red-500' : 'text-slate-400 hover:bg-black/20 hover:text-white'
              }`}
            >
              <Users className="w-4 h-4 text-slate-500" />
              <span>3. Premios y Moderación</span>
            </button>
            <button
              onClick={() => setSuperProfileTab('seo')}
              className={`w-full text-left px-3 py-2.5 text-xs rounded-xl transition-colors font-sans flex items-center gap-2 cursor-pointer ${
                superProfileTab === 'seo' ? 'bg-red-950/20 text-red-400 font-bold border-l-2 border-red-500' : 'text-slate-400 hover:bg-black/20 hover:text-white'
              }`}
            >
              <Sparkles className="w-4 h-4 text-slate-500" />
              <span>4. SEO Booster con IA</span>
            </button>
            <button
              onClick={() => setSuperProfileTab('leaderboard')}
              className={`w-full text-left px-3 py-2.5 text-xs rounded-xl transition-colors font-sans flex items-center gap-2 cursor-pointer relative overflow-hidden group ${
                superProfileTab === 'leaderboard' ? 'bg-red-950/20 text-red-400 font-bold border-l-2 border-red-500' : 'text-slate-400 hover:bg-black/20 hover:text-white'
              }`}
            >
              <Trophy className="w-4 h-4 text-amber-500 group-hover:scale-110 transition-transform" />
              <span>5. Tabla de Clasificación</span>
              <span className="absolute right-2 px-1.5 py-0.5 text-[8px] font-bold bg-[#DE7877] text-white rounded animate-pulse">
                Rankings
              </span>
            </button>
          </div>

          {/* Super Admin Inner Content View */}
          <div className="md:col-span-3">

            {/* TAB 1: METRICS */}
            {superProfileTab === 'metrics' && (
              <div className="bg-[#111419] border border-white/5 p-6 rounded-2xl space-y-6 shadow-xl">
                <div className="space-y-1">
                  <h4 className="font-serif text-sm font-bold text-slate-200">Panel 1 &bull; Rendimiento & Tráfico de Tinta</h4>
                  <p className="text-slate-450 text-xs">Monitorea la actividad diaria de los autores registrados y el volumen de crítica marginal estampada.</p>
                </div>

                {/* Stat Box Row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-sans">
                  <div className="bg-black/20 border border-white/5 p-4 rounded-xl">
                    <span className="text-slate-500 font-mono uppercase text-[9px] block">Inscripciones Activas</span>
                    <strong className="text-slate-100 text-lg block font-serif">14,805</strong>
                    <span className="text-emerald-500 text-[10px] font-mono">&uarr; 15% semanal</span>
                  </div>
                  <div className="bg-black/20 border border-white/5 p-4 rounded-xl">
                    <span className="text-slate-500 font-mono uppercase text-[9px] block">Anotaciones del Lector</span>
                    <strong className="text-slate-100 text-lg block font-serif">89,202</strong>
                    <span className="text-emerald-500 text-[10px] font-mono">&uarr; 32% mensual</span>
                  </div>
                  <div className="bg-black/20 border border-white/5 p-4 rounded-xl">
                    <span className="text-slate-500 font-mono uppercase text-[9px] block">Contratos Berna</span>
                    <strong className="text-slate-105 text-lg block font-serif">2,410</strong>
                    <span className="text-amber-500 text-[10px] font-mono">15 pendientes</span>
                  </div>
                  <div className="bg-black/20 border border-white/5 p-4 rounded-xl">
                    <span className="text-slate-500 font-mono uppercase text-[9px] block">Símbolo Tasa Rebote</span>
                    <strong className="text-slate-105 text-lg block font-serif">4.2%</strong>
                    <span className="text-emerald-400 text-[10px] font-mono">Lectura devota sana</span>
                  </div>
                </div>

                {/* Simulated Chart */}
                <div className="space-y-3">
                  <span className="text-[10px] font-mono font-bold text-slate-500 uppercase block">Curva de Interacciones Clandestinas (Últimos 6 Meses)</span>
                  <div className="bg-black/30 p-5 rounded-xl border border-white/5">
                    {/* Retro bar representation of interaction rate */}
                    <div className="space-y-2.5">
                      {[
                        { month: 'Ene', comments: '14K', bar: 'w-[45%]', color: 'bg-red-800' },
                        { month: 'Feb', comments: '18K', bar: 'w-[55%]', color: 'bg-red-800' },
                        { month: 'Mar', comments: '22K', bar: 'w-[68%]', color: 'bg-red-700' },
                        { month: 'Abr', comments: '28K', bar: 'w-[80%]', color: 'bg-red-600' },
                        { month: 'May', comments: '39K', bar: 'w-[95%]', color: 'bg-gradient-to-r from-red-600 to-orange-600' },
                      ].map((item, id) => (
                        <div key={id} className="flex items-center text-[11px] font-mono">
                          <span className="w-10 text-slate-400">{item.month}</span>
                          <div className="flex-1 bg-white/5 h-3 rounded-full overflow-hidden mx-3">
                            <div className={`${item.color} h-full ${item.bar} rounded-full transition-all`} />
                          </div>
                          <span className="w-12 text-right text-slate-200 font-bold">{item.comments}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <p className="text-[10px] italic text-slate-550 text-center font-mono">Métrica filtrada según accesos del Convenio de Berna.</p>
                </div>
              </div>
            )}

            {/* TAB 2: VENTAS & SUSCRIPCCIONES */}
            {superProfileTab === 'sales' && (
              <div className="bg-[#111419] border border-white/5 p-6 rounded-2xl space-y-6 shadow-xl">
                <div className="space-y-1">
                  <h4 className="font-serif text-sm font-bold text-slate-200">Panel 2 &bull; Distribución Financiera de Membresías</h4>
                  <p className="text-slate-450 text-xs">Arqueo de suscripciones activas del ecosistema. Ventilación de fondos y conversión de lectores Free a devotos de pago.</p>
                </div>

                <div className="grid sm:grid-cols-3 gap-4 font-sans text-xs">
                  <div className="bg-black/20 p-4 border border-white/5 rounded-xl space-y-1 bg-gradient-to-br from-red-950/10 to-transparent">
                    <span className="text-slate-500 font-mono text-[9px] block">Ingreso Recurrente Estimado</span>
                    <strong className="text-emerald-400 font-serif text-xl block">$5,280 / mes</strong>
                    <p className="text-[9px] text-slate-500 font-mono">Cobros automáticos procesados</p>
                  </div>
                  <div className="bg-black/20 p-4 border border-white/5 rounded-xl space-y-1">
                    <span className="text-slate-500 font-mono text-[9px] block">Suscripciones Activas de Pago</span>
                    <strong className="text-slate-100 font-serif text-xl block">1,240 socios</strong>
                    <p className="text-[9px] text-emerald-500 font-mono">Arco de conversión: +9.4%</p>
                  </div>
                  <div className="bg-black/20 p-4 border border-white/5 rounded-xl space-y-1">
                    <span className="text-slate-500 font-mono text-[9px] block">MargenCoins Acuñadas / Circulación</span>
                    <strong className="text-amber-500 font-serif text-xl block">189,200</strong>
                    <p className="text-[9px] text-slate-500 font-mono">Liquidez en billeteras locales</p>
                  </div>
                </div>

                {/* Subscription ratios custom bars */}
                <div className="space-y-4">
                  <span className="text-[10px] font-mono font-bold text-slate-500 uppercase block">Proporción de Membresías Sensoriales</span>
                  
                  <div className="space-y-3 bg-black/20 p-5 rounded-xl border border-white/5 font-mono text-[11px]">
                    <div className="space-y-1.5">
                      <div className="flex justify-between">
                        <span className="text-slate-300">Oro Alquímico ($10/mo)</span>
                        <span className="text-amber-450 font-bold">15% (186 socios)</span>
                      </div>
                      <div className="bg-white/5 h-2 rounded-full overflow-hidden">
                        <div className="bg-amber-400 h-full w-[15%]" />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between">
                        <span className="text-slate-300">Plata Fluida ($5/mo)</span>
                        <span className="text-slate-200 font-bold">35% (434 socios)</span>
                      </div>
                      <div className="bg-white/5 h-2 rounded-full overflow-hidden">
                        <div className="bg-slate-300 h-full w-[35%]" />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between">
                        <span className="text-slate-300">Bronce Termoplástico ($2/mo)</span>
                        <span className="text-amber-600 font-bold">50% (620 socios)</span>
                      </div>
                      <div className="bg-white/5 h-2 rounded-full overflow-hidden">
                        <div className="bg-amber-650 h-full w-[50%]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: MODERATION & USER GRANTS */}
            {superProfileTab === 'moderation' && (
              <div className="bg-[#111419] border border-white/5 p-6 rounded-2xl space-y-6 shadow-xl">
                <div className="space-y-1">
                  <h4 className="font-serif text-sm font-bold text-slate-200">Panel 3 &bull; Tribunales Civiles de Tinta</h4>
                  <p className="text-slate-450 text-xs">Vigila el comportamiento de los firmantes. Dota de premios de monedas del ecosistema o sanciona cuentas por desacato o plagios.</p>
                </div>

                {/* Moderation results notification feedback */}
                {moderationSuccess && (
                  <div className="p-3 bg-emerald-950/20 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs font-mono flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-500" />
                    <span>{moderationSuccess}</span>
                  </div>
                )}

                {/* User Finder Search Input Wrapper */}
                <div className="flex gap-2 text-xs font-sans">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      placeholder="Buscar por alias / nombre de autor..."
                      value={searchUserQuery}
                      onChange={(e) => handleUserSearch(e.target.value)}
                      className="w-full bg-[#0c0d10] border border-white/5 rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-200 outline-none focus:border-red-500"
                    />
                  </div>
                </div>

                {/* Compact User List Grid */}
                <div className="bg-black/30 rounded-xl border border-white/5 overflow-x-auto text-[11px] font-sans">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/5 text-[9px] uppercase font-mono text-slate-500">
                        <th className="p-3">Firma</th>
                        <th className="p-3">Rol / Membresía</th>
                        <th className="p-3 text-center">Billetera</th>
                        <th className="p-3 text-center">Estatus</th>
                        <th className="p-3 text-right">Acción</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {filteredUsers.map(user => (
                        <tr 
                          key={user.id} 
                          className={`hover:bg-white/5 transition-colors ${
                            selectedUserToEdit?.username === user.username ? 'bg-red-950/10' : ''
                          }`}
                        >
                          <td className="p-3 cursor-pointer" onClick={() => setSelectedUserToEdit(user)}>
                            <p className="text-slate-200 font-bold">{user.name}</p>
                            <span className="text-slate-500 font-mono">@{user.username}</span>
                          </td>
                          <td className="p-3">
                            <p className="text-slate-350">{user.role}</p>
                            <span className="text-[9px] font-mono text-amber-500 bg-amber-500/10 px-1 py-0.2 rounded font-bold capitalize">{user.tier}</span>
                          </td>
                          <td className="p-3 text-center font-mono font-bold text-amber-500">{user.coins} MC</td>
                          <td className="p-3 text-center">
                            <span className={`px-1.5 py-0.5 rounded text-[9px] font-mono font-bold ${
                              user.status === 'Activo' ? 'bg-emerald-500/10 text-emerald-450' : ''
                            } ${
                              user.status === 'Advertido' ? 'bg-amber-500/10 text-amber-400' : ''
                            } ${
                              user.status === 'Restringido' ? 'bg-orange-500/10 text-orange-400' : ''
                            } ${
                              user.status === 'Baneado' ? 'bg-red-500/10 text-red-400' : ''
                            }`}>
                              {user.status}
                            </span>
                          </td>
                          <td className="p-3 text-right">
                            <button
                              onClick={() => setSelectedUserToEdit(user)}
                              className="text-red-450 hover:text-red-300 font-mono font-semibold"
                            >
                              Gestionar
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Moderation Panel for the Selected User */}
                {selectedUserToEdit && (
                  <div className="bg-[#111419] border border-red-900/35 p-5 rounded-xl space-y-4 font-sans text-xs relative">
                    <span className="absolute top-2.5 right-3 text-[9px] font-mono text-slate-500">
                      ID: {selectedUserToEdit.id}
                    </span>
                    <strong className="font-serif text-sm text-slate-200 block">
                      Moderación Directa: <span className="text-red-400">@{selectedUserToEdit.username}</span>
                    </strong>

                    <div className="grid md:grid-cols-2 gap-4">
                      
                      {/* Left: Give Coins */}
                      <div className="space-y-3 bg-black/20 p-4 border border-white/5 rounded-xl">
                        <span className="text-[9px] uppercase font-mono tracking-wide text-slate-500 block">Dignidades (Entrega Premios Monedas)</span>
                        <div className="flex gap-2">
                          <input
                            type="number"
                            value={awardAmount}
                            onChange={(e) => setAwardAmount(Number(e.target.value))}
                            className="bg-[#0c0d10] border border-white/5 rounded-xl px-2 py-1 flex-1 text-slate-300 outline-none font-mono text-xs"
                            placeholder="Monto MC"
                          />
                          <button
                            onClick={handleGrantAward}
                            className="bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold px-3 py-1.5 rounded-lg text-[10px]"
                          >
                            Otorgar
                          </button>
                        </div>
                        <input
                          type="text"
                          value={awardReason}
                          onChange={(e) => setAwardReason(e.target.value)}
                          className="bg-[#0c0d10] border border-white/5 rounded-xl px-2 py-1 w-full text-slate-400 text-[10px]"
                          placeholder="Motivo del bono"
                        />
                      </div>

                      {/* Right: Restrict / Warn Status */}
                      <div className="space-y-2 bg-black/20 p-4 border border-white/5 rounded-xl">
                        <span className="text-[9px] uppercase font-mono tracking-wide text-slate-500 block">Penas y Sanciones (Legislación Berna)</span>
                        <div className="grid grid-cols-2 gap-1.5 text-[10px] font-mono text-center">
                          <button
                            onClick={() => handleModifyStatus('Activo')}
                            className="py-1 bg-emerald-950/20 text-emerald-400 border border-emerald-900/40 rounded hover:bg-emerald-900/10"
                          >
                            Volver Activo
                          </button>
                          <button
                            onClick={() => handleModifyStatus('Advertido')}
                            className="py-1 bg-amber-950/20 text-amber-400 border border-amber-900/40 rounded hover:bg-amber-900/10"
                          >
                            Advertir
                          </button>
                          <button
                            onClick={() => handleModifyStatus('Restringido')}
                            className="py-1 bg-orange-950/20 text-orange-400 border border-orange-900/40 rounded hover:bg-orange-900/10"
                          >
                            Restringir
                          </button>
                          <button
                            onClick={() => handleModifyStatus('Baneado')}
                            className="py-1 bg-red-950/20 text-red-400 border border-red-900/40 rounded hover:bg-red-900/10"
                          >
                            Banear Perfil
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 4: SEO AI ACCENTS */}
            {superProfileTab === 'seo' && (
              <div className="bg-[#111419] border border-white/5 p-6 rounded-2xl space-y-5 shadow-xl font-sans text-xs">
                <div className="space-y-1">
                  <div className="inline-flex gap-1 items-center bg-red-500/10 text-red-400 px-2 py-0.5 rounded font-mono text-[9px] uppercase border border-red-500/15">
                    <Sparkles className="w-3 h-3 text-red-500 animate-pulse" />
                    <span>Motor Inteligente IA Berna-SEO</span>
                  </div>
                  <h4 className="font-serif text-sm font-bold text-slate-200">Asesor de Divulgación y Metadatos IA</h4>
                  <p className="text-slate-450">Pega un borrador de crítica o un artículo literario. El motor IA extraerá optimizaciones SEO, propuestas de etiquetas y copias para redes sociales.</p>
                </div>

                <div className="space-y-1.5">
                  <textarea
                    value={blogDraft}
                    onChange={(e) => setBlogDraft(e.target.value)}
                    rows={4}
                    className="w-full bg-[#0c0d10] border border-white/5 rounded-xl p-3 text-slate-350 leading-relaxed outline-none focus:border-red-500"
                    placeholder="Pega el ensayo literario aquí..."
                  />
                  <div className="text-right">
                    <button
                      onClick={handleGenerateSEO}
                      disabled={loadingSeo || !blogDraft.trim()}
                      className="px-4 py-2 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold rounded-xl transition-all shadow-lg flex items-center justify-center gap-1.5 ml-auto cursor-pointer"
                    >
                      {loadingSeo ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>Extrayendo metadatos orgánicos...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Optimizar Metas de Tinta (Booster)</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* SEO Results display */}
                {seoResult && (
                  <div className="bg-[#0c0d10] border border-red-900/30 p-5 rounded-xl space-y-4 font-mono text-[11px] leading-relaxed">
                    <div className="border-b border-white/5 pb-2">
                      <span className="text-red-400 block font-bold">✨ INFORME DE OPTIMIZACIÓN IA EMITIDO</span>
                      <p className="text-slate-500 text-[10px]">Tratamiento bajo protocolos de indexación orgánica de textos.</p>
                    </div>

                    <div className="space-y-4">
                      {/* Titles */}
                      <div className="space-y-1">
                        <span className="text-[9px] text-slate-500 block uppercase font-bold">Tres Alternativas de Título H1 (Máxima tasa clic)</span>
                        <div className="space-y-1 plist-decimal pl-1">
                          {seoResult.titleOptions.map((t, idx) => (
                            <p key={idx} className="text-slate-200 font-serif font-black">&bull; {t}</p>
                          ))}
                        </div>
                      </div>

                      {/* Meta Desc */}
                      <div className="space-y-1">
                        <span className="text-[9px] text-slate-500 block uppercase font-bold">Descripción Meta (Snippet Breve)</span>
                        <p className="text-slate-350 bg-white/5 p-2 rounded-lg border border-white/5 italic font-sans">
                          "{seoResult.metaDesc}"
                        </p>
                      </div>

                      {/* Keywords */}
                      <div className="space-y-1">
                        <span className="text-[9px] text-slate-500 block uppercase font-bold">Palabras Clave Extraídas (Densidad Óptima)</span>
                        <div className="flex flex-wrap gap-1.5">
                          {seoResult.keywords.map((kw, idx) => (
                            <span key={idx} className="bg-red-500/10 text-red-300 border border-red-900/30 text-[10px] px-2 py-0.5 rounded font-bold">
                              #{kw}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* AI Alt image guidance */}
                      <div className="space-y-1">
                        <span className="text-[9px] text-slate-500 block uppercase font-bold">Alt de Imagen Sugerido para Robots de Búsqueda</span>
                        <p className="text-slate-400 font-sans">{seoResult.altImagePrompt}</p>
                      </div>

                      {/* Social copy */}
                      <div className="space-y-1">
                        <span className="text-[9px] text-slate-500 block uppercase font-bold">Copia de Lanzamiento (Redes / Microblogging)</span>
                        <div className="bg-white/5 p-3 rounded-lg text-slate-300 font-sans border border-white/5 whitespace-pre-line text-xs">
                          {seoResult.socialCopy}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 5: LEADERBOARD / TABLA DE CLASIFICACIÓN */}
            {superProfileTab === 'leaderboard' && (
              <div className="space-y-6">
                
                {/* Visual Header card */}
                <div className="bg-[#111419] border border-white/5 p-6 rounded-2xl shadow-xl space-y-4 relative overflow-hidden">
                  <div className="absolute top-[-40px] right-[-40px] w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
                  
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="space-y-1">
                      <div className="inline-flex gap-1.5 items-center bg-amber-500/10 text-amber-400 px-2.5 py-0.5 rounded-full font-mono text-[9px] uppercase border border-amber-500/15">
                        <Trophy className="w-3 h-3 text-amber-500 animate-pulse" />
                        <span>Fomento de la Sana Competencia Literaria</span>
                      </div>
                      <h4 className="font-serif text-lg font-bold text-slate-100">Tabla de Clasificación del Ecosistema</h4>
                      <p className="text-slate-400 text-xs text-slate-300">
                        Rastrea los niveles de engagement y las MargenCoins (MC) ganadas por los creadores de contenido (Escritores) y críticos devotos (Lectores).
                      </p>
                    </div>

                    {/* Quick feedback banner within Header */}
                    {leaderboardSuccessMessage && (
                      <div className="py-2.5 px-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs font-mono flex items-center gap-2 animate-bounce">
                        <Check className="w-4 h-4 text-emerald-500" />
                        <span>{leaderboardSuccessMessage}</span>
                      </div>
                    )}
                  </div>

                  {/* Highlights Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                    
                    {/* Top Writer Highlight block */}
                    <div className="bg-black/20 border border-white/5 p-4 rounded-xl flex items-center gap-3 hover:border-amber-500/20 transition-all group">
                      <div className="w-10 h-10 bg-amber-400/15 border border-amber-500/20 rounded-full flex items-center justify-center text-lg shadow-inner">
                        👑
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] text-slate-500 font-mono tracking-wider block uppercase">Líder de Escritores</span>
                        {topWriter ? (
                          <>
                            <strong className="text-slate-100 text-xs font-bold font-serif block truncate">{topWriter.name}</strong>
                            <span className="text-amber-500 text-[11px] font-mono leading-none">&bull; {topWriter.coins} MC acumuladas</span>
                          </>
                        ) : (
                          <span className="text-slate-400 text-xs italic">Cargando líder...</span>
                        )}
                      </div>
                    </div>

                    {/* Top Reader Highlight block */}
                    <div className="bg-black/20 border border-white/5 p-4 rounded-xl flex items-center gap-3 hover:border-rose-500/20 transition-all group">
                      <div className="w-10 h-10 bg-rose-400/15 border border-rose-500/20 rounded-full flex items-center justify-center text-lg shadow-inner">
                        📖
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] text-slate-500 font-mono tracking-wider block uppercase">Lector Destacado</span>
                        {topReader ? (
                          <>
                            <strong className="text-slate-100 text-xs font-bold font-serif block truncate">{topReader.name}</strong>
                            <span className="text-rose-400 text-[11px] font-mono leading-none">&bull; {topReader.coins} MC acumuladas</span>
                          </>
                        ) : (
                          <span className="text-slate-400 text-xs italic">Cargando líder...</span>
                        )}
                      </div>
                    </div>

                    {/* Circulation of wealth */}
                    <div className="bg-black/20 border border-white/5 p-4 rounded-xl flex items-center gap-3 hover:border-emerald-500/20 transition-all group">
                      <div className="w-10 h-10 bg-emerald-400/15 border border-emerald-500/20 rounded-full flex items-center justify-center text-lg shadow-inner text-emerald-400">
                        🪙
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] text-slate-500 font-mono tracking-wider block uppercase">Riqueza Circulante</span>
                        <strong className="text-emerald-400 text-sm font-serif block">{totalCoinsInCirculation} MC</strong>
                        <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden mt-1">
                          <div 
                            className="bg-emerald-500 h-full rounded-full" 
                            style={{ width: `${Math.min(100, (totalWritersCoins / (totalCoinsInCirculation || 1)) * 100)}%` }} 
                            title="Proporción en posesión de escritores"
                          />
                        </div>
                        <span className="text-[8px] text-slate-500 font-mono mt-0.5 block truncate">Verde indica proporción en escritores</span>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Filters Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#111419] p-4 border border-white/5 rounded-2xl">
                  
                  {/* Filter 1: Search by text */}
                  <div className="space-y-1 sm:col-span-2">
                    <label className="text-[9px] uppercase tracking-wider text-slate-500 font-mono font-bold block text-slate-400">Buscar por firma o handle</label>
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
                      <input
                        type="text"
                        placeholder="Escribe el nombre de usuario o nombre real (ej. @gabriel)..."
                        value={lbSearchQuery}
                        onChange={(e) => setLbSearchQuery(e.target.value)}
                        className="w-full bg-[#0c0d10] border border-white/5 rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-200 outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>

                  {/* Filter 2: Select Tier filter */}
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase tracking-wider text-slate-500 font-mono font-bold block text-slate-400">Filtrar por Rango</label>
                    <select
                      value={lbTierFilter}
                      onChange={(e: any) => setLbTierFilter(e.target.value)}
                      className="w-full bg-[#0c0d10] border border-white/5 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none focus:border-amber-450 cursor-pointer"
                    >
                      <option value="Todo">Todos los rangos</option>
                      <option value="Oro">🥇 Oro</option>
                      <option value="Plata">🥈 Plata</option>
                      <option value="Bronce">🥉 Bronce</option>
                      <option value="Free">🔰 Free</option>
                    </select>
                  </div>

                </div>

                {/* Main Leaderboard Rankings Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                  {/* LEFT COLUMN: WRITERS/ESCRITORES RANKINGS */}
                  <div className="bg-[#111419] border border-white/5 rounded-2xl p-5 space-y-4 hover:border-amber-500/10 transition-all">
                    <div className="flex justify-between items-center border-b border-white/5 pb-2.5">
                      <div className="flex items-center gap-2">
                        <span className="text-base text-amber-500">✍️</span>
                        <div>
                          <h5 className="font-serif text-sm font-bold text-slate-200">Ránking de Escritores</h5>
                          <p className="text-[10px] text-slate-500">Impulsando la competencia sana y el resguardo de la celulosa</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono text-amber-400 bg-amber-505/5 border border-amber-500/10 px-2 py-0.5 rounded-full font-bold">
                        {writersLeaderboard.length} Firmas
                      </span>
                    </div>

                    <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
                      {writersLeaderboard.length === 0 ? (
                        <div className="text-center py-10 space-y-2">
                          <p className="text-xs text-slate-500 italic">No se hallaron escritores coincidentes.</p>
                          <button 
                            type="button"
                            onClick={() => { setLbSearchQuery(''); setLbTierFilter('Todo'); }} 
                            className="text-[10px] text-amber-400 underline font-mono cursor-pointer"
                          >
                            Limpiar filtros
                          </button>
                        </div>
                      ) : (
                        writersLeaderboard.map((user, idx) => {
                          const displayRank = idx + 1;
                          let rankingBadge = "";
                          let rankingBg = "bg-white/2 hover:bg-white/5 border border-white/5";
                          
                          if (displayRank === 1) {
                            rankingBadge = "👑 1º";
                            rankingBg = "bg-amber-500/5 hover:bg-amber-500/10 border-2 border-amber-500/25";
                          } else if (displayRank === 2) {
                            rankingBadge = "🥈 2º";
                            rankingBg = "bg-slate-300/5 hover:bg-slate-300/10 border border-slate-400/20";
                          } else if (displayRank === 3) {
                            rankingBadge = "🥉 3º";
                            rankingBg = "bg-amber-850/5 hover:bg-amber-850/10 border border-amber-800/20";
                          } else {
                            rankingBadge = `#${displayRank}`;
                          }

                          return (
                            <div 
                              key={user.id} 
                              className={`flex items-center justify-between p-3 rounded-xl transition-all ${rankingBg}`}
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                {/* Rank indicator bubble */}
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-mono font-black shrink-0 ${
                                  displayRank === 1 ? 'text-amber-400 bg-amber-500/10' :
                                  displayRank === 2 ? 'text-slate-300 bg-slate-300/10' :
                                  displayRank === 3 ? 'text-amber-600 bg-amber-800/15' : 'text-slate-500 bg-black/10'
                                }`}>
                                  {rankingBadge}
                                </div>

                                {/* User profile Details */}
                                <div className="min-w-0">
                                  <div className="flex items-center gap-1.5 min-w-0">
                                    <span className="text-slate-100 text-xs font-bold truncate block">{user.name}</span>
                                    {displayRank === 1 && <span className="text-[9px] bg-amber-400 text-stone-950 font-sans font-bold px-1 rounded active-pulse scale-95 shrink-0 select-none">MÁXIMO AUTOR</span>}
                                  </div>
                                  <span className="text-[10px] text-slate-500 font-mono block">@{user.username} &bull; <span className="text-slate-400 capitalize">{user.tier}</span></span>
                                </div>
                              </div>

                              {/* Coins and Direct Dification controls */}
                              <div className="flex items-center gap-3 shrink-0">
                                <span className="text-xs font-mono font-bold text-amber-500 whitespace-nowrap bg-amber-500/5 px-2.5 py-1 rounded-lg border border-amber-500/10">
                                  {user.coins} MC
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setQuickRewardUser(user);
                                    setQuickRewardAmount(50);
                                    setQuickRewardReason('Premio al fomento e inspiración en el Ránking Literario 🏆');
                                  }}
                                  className="py-1 px-2.5 bg-amber-550 hover:bg-amber-500 text-stone-950 rounded-lg text-[9px] font-bold font-sans tracking-wide cursor-pointer transition-transform hover:scale-105 active:scale-95 border border-amber-600/35"
                                  title={`Otorgar premio de monedas directo a @${user.username}`}
                                >
                                  Premiar
                                </button>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>

                  {/* RIGHT COLUMN: READERS/LECTORES RANKINGS */}
                  <div className="bg-[#111419] border border-white/5 rounded-2xl p-5 space-y-4 hover:border-rose-500/10 transition-all">
                    <div className="flex justify-between items-center border-b border-white/5 pb-2.5">
                      <div className="flex items-center gap-2">
                        <span className="text-base text-rose-450">📖</span>
                        <div>
                          <h5 className="font-serif text-sm font-bold text-slate-200">Socio Lectura Devota</h5>
                          <p className="text-[10px] text-slate-500">Críticos y lectores interactivos impulsando debate sincero</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono text-rose-405 bg-rose-405/5 border border-rose-500/10 px-2 py-0.5 rounded-full font-bold">
                        {readersLeaderboard.length} Socios
                      </span>
                    </div>

                    <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
                      {readersLeaderboard.length === 0 ? (
                        <div className="text-center py-10 space-y-2">
                          <p className="text-xs text-slate-500 italic">No se hallaron lectores de este nivel.</p>
                          <button 
                            type="button"
                            onClick={() => { setLbSearchQuery(''); setLbTierFilter('Todo'); }} 
                            className="text-[10px] text-amber-400 underline font-mono cursor-pointer"
                          >
                            Limpiar filtros
                          </button>
                        </div>
                      ) : (
                        readersLeaderboard.map((user, idx) => {
                          const displayRank = idx + 1;
                          let rankingBadge = "";
                          let rankingBg = "bg-white/2 hover:bg-white/5 border border-white/5";
                          
                          if (displayRank === 1) {
                            rankingBadge = "👑 1º";
                            rankingBg = "bg-rose-500/5 hover:bg-rose-500/10 border-2 border-rose-500/25";
                          } else if (displayRank === 2) {
                            rankingBadge = "🥈 2º";
                            rankingBg = "bg-slate-350/5 hover:bg-slate-350/10 border border-slate-400/20";
                          } else if (displayRank === 3) {
                            rankingBadge = "🥉 3º";
                            rankingBg = "bg-amber-800/5 hover:bg-amber-800/10 border border-amber-800/20";
                          } else {
                            rankingBadge = `#${displayRank}`;
                          }

                          return (
                            <div 
                              key={user.id} 
                              className={`flex items-center justify-between p-3 rounded-xl transition-all ${rankingBg}`}
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                {/* Rank indicators */}
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-mono font-black shrink-0 ${
                                  displayRank === 1 ? 'text-rose-400 bg-rose-500/10' :
                                  displayRank === 2 ? 'text-slate-300 bg-slate-300/10' :
                                  displayRank === 3 ? 'text-amber-600 bg-amber-800/15' : 'text-slate-500 bg-black/10'
                                }`}>
                                  {rankingBadge}
                                </div>

                                <div className="min-w-0">
                                  <div className="flex items-center gap-1.5 min-w-0">
                                    <span className="text-slate-100 text-xs font-bold truncate block">{user.name}</span>
                                    {displayRank === 1 && <span className="text-[9px] bg-rose-500 text-white font-sans font-bold px-1 rounded active-pulse scale-95 shrink-0 select-none">MÁXIMO MECENAS</span>}
                                  </div>
                                  <span className="text-[10px] text-slate-500 font-mono block">@{user.username} &bull; <span className="text-slate-400 capitalize">{user.tier}</span></span>
                                </div>
                              </div>

                              <div className="flex items-center gap-3 shrink-0">
                                <span className="text-xs font-mono font-bold text-rose-450 whitespace-nowrap bg-rose-500/5 px-2.5 py-1 rounded-lg border border-rose-500/10">
                                  {user.coins} MC
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setQuickRewardUser(user);
                                    setQuickRewardAmount(50);
                                    setQuickRewardReason('Premio extraordinario del Consejo al Lector Modelo 🎖️');
                                  }}
                                  className="py-1 px-2.5 bg-rose-600 hover:bg-rose-500 text-white rounded-lg text-[9px] font-bold font-sans tracking-wide cursor-pointer transition-transform hover:scale-105 active:scale-95"
                                  title={`Otorgar premio de fomento directo a @${user.username}`}
                                >
                                  Premiar
                                </button>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>

                </div>

                {/* MODES AND PANEL ACTIONS FOR QUICK REWARD DIGNIFICATION */}
                {quickRewardUser && (
                  <div className="bg-[#111419] border-2 border-amber-500/30 p-5 rounded-2xl space-y-4 font-sans text-xs relative shadow-2xl">
                    <button 
                      type="button"
                      onClick={() => setQuickRewardUser(null)}
                      className="absolute top-2.5 right-3 text-slate-500 hover:text-white cursor-pointer font-bold font-mono text-[10px]"
                    >
                      ✕ Cancelar
                    </button>
                    
                    <div className="flex items-center gap-2">
                      <span className="text-base text-amber-400">✨</span>
                      <strong className="font-serif text-sm text-slate-100">
                        Premiar Dignamente a: <span className="text-amber-400">@{quickRewardUser.username}</span> ({quickRewardUser.name})
                      </strong>
                    </div>

                    <form onSubmit={handleRewardLeaderboardUser} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                      <div className="space-y-1">
                        <label className="text-[9px] font-mono uppercase text-slate-400 font-bold block">Monto de Estímulo (MC)</label>
                        <input
                          type="number"
                          required
                          value={quickRewardAmount}
                          onChange={(e) => setQuickRewardAmount(Math.max(1, Number(e.target.value)))}
                          className="bg-[#0c0d10] border border-white/5 rounded-xl px-3 py-2 w-full text-slate-200 outline-none focus:border-amber-450 font-mono text-xs"
                          placeholder="Monto"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[9px] font-mono uppercase text-slate-400 font-bold block">Justificación o Razón</label>
                        <input
                          type="text"
                          required
                          value={quickRewardReason}
                          onChange={(e) => setQuickRewardReason(e.target.value)}
                          className="bg-[#0c0d10] border border-white/5 rounded-xl px-3 py-2 w-full text-slate-200 outline-none focus:border-amber-450 text-xs"
                          placeholder="Motivo del estímulo..."
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-450 hover:to-amber-550 text-stone-950 font-bold py-2.5 rounded-xl block outline-none transition-all shadow-md active:scale-95 cursor-pointer text-center"
                      >
                        Acreditar de Inmediato
                      </button>
                    </form>
                  </div>
                )}

                {/* SANDBOX SECTION: DIRECT RECRUITMENT SIMULATOR */}
                <div className="bg-[#111419] border border-white/5 p-5 rounded-2xl space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-base text-red-500">🛡️</span>
                    <div>
                      <h4 className="font-serif text-sm font-bold text-slate-200">Simulador de Alta de Firmantes</h4>
                      <p className="text-[10px] text-slate-500">Agrega nuevos escritores o lectores al padrón para previsualizar ascensos automáticos en los rankings.</p>
                    </div>
                  </div>

                  <form onSubmit={handleCreateCustomLeaderboardUser} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3 items-end text-xs">
                    
                    {/* Name */}
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono uppercase text-slate-400 font-bold block">Nombre del Firmante</label>
                      <input
                        type="text"
                        required
                        value={newLbName}
                        onChange={(e) => setNewLbName(e.target.value)}
                        placeholder="Ej. Virginia Woolf"
                        className="w-full bg-[#0c0d10] border border-white/5 rounded-xl px-3 py-2 text-slate-200 placeholder-slate-600 outline-none"
                      />
                    </div>

                    {/* Alias */}
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono uppercase text-slate-400 font-bold block">Alias sin espacios</label>
                      <input
                        type="text"
                        required
                        value={newLbUsername}
                        onChange={(e) => setNewLbUsername(e.target.value)}
                        placeholder="ej. virginia_faro"
                        className="w-full bg-[#0c0d10] border border-white/5 rounded-xl px-3 py-2 text-slate-200 placeholder-slate-600 outline-none font-mono"
                      />
                    </div>

                    {/* Role & Membresia */}
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono uppercase text-slate-400 font-bold block">Rol & Membresía</label>
                      <div className="flex gap-1.5">
                        <select
                          value={newLbRole}
                          onChange={(e: any) => setNewLbRole(e.target.value)}
                          className="flex-1 bg-[#0c0d10] border border-white/5 rounded-xl px-2 py-2 text-slate-200 outline-none cursor-pointer"
                        >
                          <option value="Escritor">Escritor</option>
                          <option value="Lector">Lector</option>
                        </select>
                        <select
                          value={newLbTier}
                          onChange={(e: any) => setNewLbTier(e.target.value)}
                          className="flex-1 bg-[#0c0d10] border border-white/5 rounded-xl px-2 py-2 text-slate-200 outline-none cursor-pointer"
                        >
                          <option value="Free">Free</option>
                          <option value="Bronce">Bronce</option>
                          <option value="Plata">Plata</option>
                          <option value="Oro">Oro</option>
                        </select>
                      </div>
                    </div>

                    {/* Initial Coins */}
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono uppercase text-slate-400 font-bold block">Billetera de Apertura (MC)</label>
                      <input
                        type="number"
                        required
                        value={newLbCoins}
                        onChange={(e) => setNewLbCoins(Math.max(0, Number(e.target.value)))}
                        className="w-full bg-[#0c0d10] border border-white/5 rounded-xl px-3 py-2 text-slate-200 outline-none font-mono"
                      />
                    </div>

                    {/* Action trigger */}
                    <button
                      type="submit"
                      className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 select-none transition-colors h-[38px] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Ingresar al Padrón</span>
                    </button>

                  </form>
                </div>

              </div>
            )}

          </div>

        </div>
      )}

      {/* 2. TAB SOCIAL ADMIN SENSITIVE TOOLS */}
      {adminTab === 'social' && (
        <div className="grid md:grid-cols-3 gap-6 font-sans text-xs">
          {/* Social Dinámicas generator of prompt challenges */}
          <div className="bg-[#111419] border border-white/5 p-5 rounded-2xl space-y-4 flex flex-col justify-between">
            <div className="space-y-3.5">
              <span className="text-[9px] font-mono tracking-widest uppercase text-amber-500 font-bold block">DINÁMICAS CREATIVAS</span>
              <strong className="font-serif text-sm text-slate-200 block">Lanzador de Retos Diarios</strong>
              <p className="text-slate-450 leading-relaxed">
                Genera consignas y ganchos de micro-ficción lírica para provocar la réplica inmediata de la comunidad en la pizarra social.
              </p>

              <div className="space-y-1.5">
                <textarea
                  value={socialPrompt}
                  onChange={(e) => setSocialPrompt(e.target.value)}
                  rows={4}
                  placeholder="Ej. Redacta una confesión amorosa escrita únicamente con vocablos del siglo XVI..."
                  className="w-full bg-[#0c0d10] border border-white/5 rounded-xl p-3 text-slate-300 outline-none resize-none focus:border-amber-400 font-serif leading-relaxed text-xs"
                />
              </div>
            </div>

            <button
              onClick={handleLaunchPrompt}
              disabled={!socialPrompt.trim()}
              className="w-full py-2.5 bg-amber-600 hover:bg-amber-500 text-[#0c0d10] font-sans font-bold rounded-xl transition-colors cursor-pointer"
            >
              Publicar Dinámica en Pizarra Social
            </button>
          </div>

          {/* Social Contests Launcher Panel */}
          <div className="bg-[#111419] border border-white/5 p-5 rounded-2xl shadow-xl flex flex-col justify-between">
            <form onSubmit={handleCreateContest} className="space-y-3">
              <span className="text-[9px] font-mono tracking-widest uppercase text-amber-500 font-bold block">CONCURSOS LITERARIOS</span>
              <strong className="font-serif text-sm text-slate-200 block">Decretar Certamen Certificado</strong>

              <div className="space-y-2">
                <div>
                  <label className="text-slate-500 font-mono block text-[10px] mb-0.5">Título del Certamen</label>
                  <input
                    type="text"
                    value={newContestTitle}
                    onChange={(e) => setNewContestTitle(e.target.value)}
                    placeholder="Ej. Certamen Epistolar del Lago Aar"
                    className="w-full bg-[#0c0d10] border border-white/5 rounded-xl px-3 py-1.5 text-slate-250 outline-none focus:border-amber-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-slate-500 font-mono block text-[10px] mb-0.5">Piscina MC (Premio)</label>
                    <input
                      type="number"
                      value={newContestPrize}
                      onChange={(e) => setNewContestPrize(Number(e.target.value))}
                      className="w-full bg-[#0c0d10] border border-white/5 rounded-xl px-3 py-1.5 text-slate-250 font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-slate-500 font-mono block text-[10px] mb-0.5">Vigencia (Días)</label>
                    <input
                      type="number"
                      value={newContestDays}
                      onChange={(e) => setNewContestDays(Number(e.target.value))}
                      className="w-full bg-[#0c0d10] border border-white/5 rounded-xl px-3 py-1.5 text-slate-250 font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-slate-500 font-mono block text-[10px] mb-0.5">Criterios de Admisión</label>
                  <input
                    type="text"
                    value={newContestCriteria}
                    onChange={(e) => setNewContestCriteria(e.target.value)}
                    placeholder="Límite 300 palabras, un pleonasmo obligatorio..."
                    className="w-full bg-[#0c0d10] border border-white/5 rounded-xl px-3 py-1.5 text-slate-250 outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-gradient-to-r from-amber-600 to-amber-500 text-[#0c0d10] font-sans font-bold rounded-xl transition-all shadow shadow-amber-950/20"
              >
                Decretar Certamen de Tinta
              </button>
            </form>
          </div>

          {/* Active dynamics list & contest list */}
          <div className="bg-[#111419] border border-white/5 p-5 rounded-2xl space-y-4">
            <span className="text-[9px] font-mono tracking-widest uppercase text-slate-500 block">DINÁMICAS EN VIGOR</span>
            <div className="space-y-4 divide-y divide-white/5">
              
              {/* Contests active view */}
              <div className="space-y-2 pb-3">
                <strong className="text-[10px] text-amber-500 font-bold font-mono uppercase block">Concursos Activos</strong>
                {contests.map((c) => (
                  <div key={c.id} className="bg-black/20 p-3 rounded-xl border border-white/5 space-y-1 text-[11px]">
                    <div className="flex justify-between items-center">
                      <span className="font-serif text-slate-200 font-bold truncate pr-3">{c.title}</span>
                      <span className="bg-amber-500/10 text-amber-400 px-1.5 py-0.2 rounded font-mono font-bold shrink-0">{c.prizePool} MC</span>
                    </div>
                    <p className="text-slate-450 leading-relaxed">Criterio: {c.criteria}</p>
                    <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                      <span>Restan: {c.timerDays} días</span>
                      <span>Submisiones: {c.submissionsCount}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Prompts list active */}
              <div className="space-y-2 pt-3">
                <strong className="text-[10px] text-slate-450 font-bold font-mono uppercase block">Histórico de Prompts</strong>
                {socialPromptsHistory.map((pr, idx) => (
                  <div key={idx} className="bg-black/10 p-2 text-slate-420 italic border border-white/5 rounded-lg">
                    "{pr}"
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      )}

      {/* 3. TAB BOOK CLUB MODERATOR ATRIBUTES */}
      {adminTab === 'club' && (
        <div className="grid md:grid-cols-3 gap-6 font-sans text-xs">
          
          {/* online read-only PDF uploader */}
          <div className="bg-[#111419] border border-white/5 p-5 rounded-2xl md:col-span-2 space-y-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1 bg-emerald-950/40 text-emerald-400 border border-emerald-900/30 font-mono text-[9px] px-2 py-0.5 rounded uppercase">
                <Lock className="w-3 h-3 text-emerald-400" />
                <span>Encriptor de Manuscritos Contra Robo</span>
              </div>
              <h4 className="font-serif text-sm font-bold text-slate-200">Depositar Libro de Lectura Clandestina Protegido</h4>
              <p className="text-slate-450 text-[11px]">Subir un volumen al archivo del club. Los lectores podrán leerlo en el "Santuario de Lectura Confort" online, pero con protección absoluta: copia de texto, right-click de ratón y descargas de PDF deshabilitadas.</p>
            </div>

            {bookNotice && (
              <div className="p-3 bg-emerald-950/20 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs font-mono">
                {bookNotice}
              </div>
            )}

            <form onSubmit={handleAddSafeBook} className="space-y-3 text-xs font-sans">
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-500 font-mono block text-[10px] mb-1">Título de la Obra</label>
                  <input
                    type="text"
                    value={bookTitle}
                    onChange={(e) => setBookTitle(e.target.value)}
                    placeholder="Ej. Cartas a un Crítico de Berna"
                    className="w-full bg-[#0c0d10] border border-white/5 rounded-xl px-3 py-1.5 text-slate-210 outline-none focus:border-emerald-500"
                    required
                  />
                </div>
                <div>
                  <label className="text-slate-500 font-mono block text-[10px] mb-1">Autor / Firma Declarada</label>
                  <input
                    type="text"
                    value={bookAuthor}
                    onChange={(e) => setBookAuthor(e.target.value)}
                    className="w-full bg-[#0c0d10] border border-white/5 rounded-xl px-3 py-1.5 text-slate-210 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-500 font-mono block text-[10px] mb-1">Contenido Literario en Párrafos</label>
                <textarea
                  value={bookBody}
                  onChange={(e) => setBookBody(e.target.value)}
                  rows={6}
                  placeholder="Primer párrafo de la obra... Presiona ENTER para separar párrafos."
                  className="w-full bg-[#0c0d10] border border-white/5 rounded-xl p-3 text-slate-300 outline-none focus:border-emerald-500 resize-none font-serif leading-relaxed"
                  required
                />
              </div>

              <div className="flex justify-between items-center pt-2">
                <span className="text-[9px] text-slate-500 font-mono">Medida: {bookBody.split('\n\n').filter(Boolean).length} párrafos estables</span>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-stone-950 font-bold rounded-lg transition-colors cursor-pointer"
                >
                  Depositar Obra Encriptada
                </button>
              </div>
            </form>
          </div>

          {/* Schedulling meetings and active read-only books catalog */}
          <div className="bg-[#111419] border border-white/5 p-5 rounded-2xl space-y-4">
            <span className="text-[9px] font-mono tracking-widest uppercase text-slate-500 block">CATÁLOGO PROTEGIDO CLUB</span>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <strong className="text-[10px] text-emerald-400 font-bold font-mono uppercase block">Últimos Depósitos Actuantes</strong>
                <div className="bg-black/20 p-3 rounded-lg border border-white/5 space-y-1.5 text-xs text-slate-400">
                  <p className="font-serif font-black text-slate-200">1. Las Plumas Herméticas de Aar</p>
                  <p className="text-[10px] font-mono text-slate-500">Curador: Eusebio Margenat &bull; Sello: Berna-Secure</p>
                  <span className="inline-flex font-mono text-[9px] text-emerald-450 bg-emerald-500/10 px-2 py-0.2 rounded mt-1 border border-emerald-900/30">Fondo Encriptado</span>
                </div>
                
                {activePremiumBooks.map((b, idx) => (
                  <div key={idx} className="bg-black/20 p-3 rounded-lg border border-white/5 space-y-1 text-xs text-slate-400">
                    <p className="font-serif font-black text-emerald-300">{b.title}</p>
                    <p className="text-[10px] font-mono text-slate-500">Por: {b.author || 'Anónimo'}</p>
                    <span className="inline-flex font-mono text-[9px] text-amber-500 bg-amber-500/10 px-2 py-0.2 rounded mt-1 border border-amber-900/40">Firma Encriptada</span>
                  </div>
                ))}
              </div>

              {/* Scheduller meetings mockup */}
              <div className="pt-4 border-t border-white/5 space-y-2">
                <strong className="text-[10px] text-slate-500 font-bold font-mono uppercase block">Gestionar Reuniones en Vivo</strong>
                <button
                  onClick={() => alert("Reunión programada con éxito en el Discord y calendario del Convenio.")}
                  className="w-full text-center py-2 bg-black/40 hover:bg-black/60 border border-white/5 rounded-xl font-mono text-[10px] text-slate-300"
                >
                  + Programar Nuevo Debate Latam/España
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 4. TAB MUSEO & BLOG CURATOR EFFEMERIS */}
      {adminTab === 'museum' && (
        <div className="grid md:grid-cols-3 gap-6 font-sans text-xs">
          
          {/* Day historical diary efemérides generator */}
          <div className="bg-[#111419] border border-white/5 p-5 rounded-2xl md:col-span-2 space-y-5">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 bg-indigo-950/40 border border-indigo-900/30 px-3 py-0.5 rounded-full font-mono text-[9px] text-indigo-400">
                <Calendar className="w-3.5 h-3.5" />
                <span>Efemérides del Día</span>
              </div>
              <h4 className="font-serif text-sm font-bold text-slate-200">Calendario de Tinta y Óleo Histórico</h4>
              <p className="text-slate-450 text-[11px] leading-relaxed">
                Administra la línea del tiempo histórica de efemérides literarias y artísticas. Los usuarios del museo verán hitos asombrosos del día de hoy en curso.
              </p>
            </div>

            <form onSubmit={handleCreateEfem} className="bg-black/20 p-4 border border-white/5 rounded-xl space-y-3 text-xs font-sans">
              <strong className="font-serif font-black text-[12px] block text-indigo-300">Anotar Hito en el Anuario Histórico</strong>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                <div>
                  <label className="text-slate-500 font-mono block text-[10px] mb-0.5">Fecha del Calendario</label>
                  <input
                    type="text"
                    value={efemDate}
                    onChange={(e) => setEfemDate(e.target.value)}
                    placeholder="MM-DD (Ej. 06-01)"
                    className="w-full bg-[#0c0d10] border border-white/5 rounded-xl px-2.5 py-1.5 text-slate-200 text-center font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="text-slate-500 font-mono block text-[10px] mb-0.5">Año del Suceso</label>
                  <input
                    type="number"
                    value={efemYear}
                    onChange={(e) => setEfemYear(Number(e.target.value))}
                    className="w-full bg-[#0c0d10] border border-white/5 rounded-xl px-2.5 py-1.5 text-slate-200 text-center font-mono"
                  />
                </div>
                <div className="col-span-2 md:col-span-1">
                  <label className="text-slate-500 font-mono block text-[10px] mb-0.5">Categoría Editorial</label>
                  <span className="w-full bg-indigo-950/20 text-indigo-400 border border-indigo-950 rounded-xl px-2.5 py-1.5 text-center font-mono block">Literatura</span>
                </div>
              </div>

              <div>
                <label className="text-slate-500 font-mono block text-[10px] mb-0.5">Hecho Trascendental (Título)</label>
                <input
                  type="text"
                  value={efemTitle}
                  onChange={(e) => setEfemTitle(e.target.value)}
                  placeholder="Ej. Virginia Woolf publica su primer borrador..."
                  className="w-full bg-[#0c0d10] border border-white/5 rounded-xl px-3 py-1.5 text-slate-200 outline-none focus:border-indigo-500"
                  required
                />
              </div>

              <div>
                <label className="text-slate-500 font-mono block text-[10px] mb-0.5">Crónica Narrada del Hecho</label>
                <textarea
                  value={efemDesc}
                  onChange={(e) => setEfemDesc(e.target.value)}
                  rows={3}
                  placeholder="Detalla qué sucedió y por qué es relevante..."
                  className="w-full bg-[#0c0d10] border border-white/5 rounded-xl p-3 text-slate-300 outline-none focus:border-indigo-500 resize-none leading-relaxed"
                  required
                />
              </div>

              <div>
                <label className="text-slate-500 font-mono block text-[10px] mb-0.5">Nota Marginal del Curator</label>
                <input
                  type="text"
                  value={efemCurator}
                  onChange={(e) => setEfemCurator(e.target.value)}
                  placeholder="Análisis lírico del resguardo del Convenio..."
                  className="w-full bg-[#0c0d10] border border-white/5 rounded-xl px-3 py-1.5 text-slate-350 outline-none"
                />
              </div>

              <div className="text-right">
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-700 hover:bg-indigo-600 text-slate-100 rounded-lg transition-all font-mono font-bold"
                >
                  Documentar Objeto de Museo
                </button>
              </div>
            </form>
          </div>

          {/* Active Historical timeline of selected date */}
          <div className="bg-[#111419] border border-white/5 p-5 rounded-2xl space-y-4">
            <span className="text-[9px] font-mono tracking-widest uppercase text-slate-500 block">HITOS DEL DÍA EN CURSO</span>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <span className="font-mono text-slate-400">Fecha Simulada:</span>
                <strong className="text-indigo-400 font-serif text-sm">Día {efemDate} (Junio 01)</strong>
              </div>

              <div className="space-y-3 text-xs leading-relaxed max-h-96 overflow-y-auto">
                {localEvents.map((ev, i) => (
                  <div key={i} className="bg-[#0c0d10] p-3 rounded-xl border border-white/5 space-y-2">
                    <div className="flex justify-between items-start">
                      <span className="font-serif text-[13px] font-black text-slate-200">{ev.title}</span>
                      <span className="bg-indigo-500/10 text-indigo-400 px-1.5 py-0.2 rounded font-mono font-bold text-[9px] shrink-0">Año {ev.year}</span>
                    </div>
                    <p className="text-slate-400">{ev.desc}</p>
                    <div className="border-t border-white/5 pt-1.5 mt-1.5 text-[10px] italic text-amber-500/85">
                      <strong>Nota al margén curator:</strong> "{ev.curatorNote}"
                    </div>
                  </div>
                ))}

                {localEvents.length === 0 && (
                  <div className="text-center p-8 text-slate-550 border border-dashed border-white/5 rounded-xl">
                    <p>No hay efemérides registradas para el día {efemDate} de momento.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
