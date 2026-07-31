import React, { useState, useEffect } from 'react';
import { User, Book, Sparkles, Plus, Edit2, Check, Globe, Twitter, Instagram, Bookmark, Award, FileText, ChevronRight, X, Wand2, Image, Flame, BookOpen, Lock, Unlock } from 'lucide-react';
import { UserProfile, PortfolioWork, BlogArticle } from '../types';

interface UserProfileSectionProps {
  onEarnCoins?: (amount: number, reason: string) => void;
  articles?: BlogArticle[];
  onArticlesChange?: (articles: BlogArticle[]) => void;
}

interface AvatarItem {
  id: string;
  name: string;
  description: string;
  url: string;
  isCustom?: boolean;
}

const LITERARY_AVATARS: AvatarItem[] = [
  {
    id: "la_musa_surreal",
    name: "La Musa del Surrealismo",
    description: "Estilo óleo cálido pintado a mano, enfocado en el realismo mágico y la inspiración mística de las vanguardias.",
    url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
    isCustom: false
  },
  {
    id: "escribano_hermetico",
    name: "El Escribano Hermético",
    description: "Contraste de claroscuro con iluminación teatral, ideal para prosistas de misterio y dramaturgos solemnes.",
    url: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "bardo_llamarada",
    name: "Llamarada del Bardo",
    description: "Retrato expresionista cargado de energía solar, contrastes ocres y quimera literaria.",
    url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "cronista_berna",
    name: "Cronista de Berna",
    description: "Imagen de época con pátina sepia, resguardando la tradición de la imprenta mecánica y el rigor del manuscrito.",
    url: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "bohemio_cafe",
    name: "Bohemio de la Cafetería",
    description: "Iluminación acogedora de librería de viejo, transmitiendo paciencia analítica y lecturas devotas prolongadas.",
    url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "guardiana_celulosa",
    name: "La Guardiana de Celulosa",
    description: "Composición minimalista con tonos naturales, enfocada en la preservación del papel y el amor por los libros físicos.",
    url: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "vanguardista_luz",
    name: "Vanguardia de Tinta",
    description: "Estilo conceptual con alto contraste y colores puros, idóneo para poetas experimentales interesados en nuevas narrativas.",
    url: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "poeta_nocturno",
    name: "Soñador de Azulejos",
    description: "Estilo pictórico impresionista con sutiles toques de cobalto y plata, evocando la tranquilidad de la noche creadora.",
    url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150"
  }
];

const LITERARY_ARCHETYPES = [
  {
    id: "poeta_melancolico",
    name: "El Poeta Melancólico",
    icon: "🪶",
    defaultPrompt: "A melancholic historical poet looking pensive, oil painting style illustration, dark academia, soft lighting",
    description: "Para prosistas románticos y almas nostálgicas dadas a la introspección."
  },
  {
    id: "aventurero_biblioteca",
    name: "El Aventurero de Biblioteca",
    icon: "🧭",
    defaultPrompt: "An intellectual traveler in a large medieval lost library with ancient scrolls, warm brass and copper lighting, rich steampunk details",
    description: "Para mentes errantes, críticos incansables y buscadores de manuscritos extraños."
  },
  {
    id: "mistica_realismo_magico",
    name: "La Mística del Realismo Mágico",
    icon: "🦋",
    defaultPrompt: "A mysterious woman surrounded by glowing golden butterflies and floating open books, oil canvas portrait, magical realism art",
    description: "Para autores de fábulas, suspenso lírico y realismo mágico surrealista."
  },
  {
    id: "cronista_misterio",
    name: "El Cronista de Misterio",
    icon: "🕵️‍♂️",
    defaultPrompt: "An old retro detective looking over old folders and secret files in his office, high-contrast cinematographic shadow play",
    description: "Para escritores de intriga, crónicas policíacas con sombras largas."
  },
  {
    id: "filosofa_vanguardista",
    name: "La Filósofa de Café",
    icon: "☕",
    defaultPrompt: "A young stylish intellectual reading books in a cozy warm Parisian cafe, watercolor illustration with deep sepia and amber tones",
    description: "Para pensadores contemporáneos, ensayistas y tertulianos agudos."
  },
  {
    id: "copista_medieval",
    name: "El Copista Hermético",
    icon: "📜",
    defaultPrompt: "A medieval monk scribe illustrating beautiful illuminated manuscripts, gothic monastery candles style, deep tenebrist contrast",
    description: "Para tradicionalistas del papel devotos del Convenio de Berna."
  }
];

const DEFAULT_PROFILE: UserProfile = {
  username: "autor_al_margen",
  name: "Autor Al Margen",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
  bio: "Escribo en los resquicios de las hojas amarillas. Colecciono fe de erratas y persigo poemas en prosa que hablen de ciudades flotantes de papel.",
  genres: ["Fantasía Urbana", "Realismo Mágico", "Suspenso Histórico", "Poesía de Vanguardia"],
  favoriteBooks: ["Pedro Páramo - Juan Rulfo", "Ficciones - Jorge Luis Borges", "La metamorfosis - Franz Kafka"],
  socialLinks: {
    twitter: "https://twitter.com/autor_al_margen",
    instagram: "https://instagram.com/autor_al_margen",
    goodreads: "https://goodreads.com/autor_al_margen",
    website: "https://notasalgargen.com/escritores/autor"
  },
  portfolio: [
    {
      id: "work-1",
      title: "El teorema de la lluvia ácida",
      excerpt: "Una recopilación lirica sobre las estaciones de tren clausuradas en Castilla y la fauna melancólica que las habita.",
      genre: "Poesía de Vanguardia",
      publishedDate: "12 May 2026",
      wordCount: 1240,
      status: "Publicado",
      certificateId: 'BERNA-IP-88-A9'
    },
    {
      id: "work-2",
      title: "El falsificador de Ginebra",
      excerpt: "Capítulo introductorio del manuscrito que cuestiona la autenticidad del primer borrador de la Constitución del siglo XIX.",
      genre: "Suspenso Histórico",
      publishedDate: "28 May 2026",
      wordCount: 4320,
      status: "Protegido",
      certificateId: 'BERNA-IP-88-B2'
    }
  ]
};

export interface AuthorRank {
  level: number;
  name: string;
  minArticles: number;
  badgeIcon: string;
  badgeName: string;
  description: string;
  bgGradient: string;
  borderColor: string;
  textColor: string;
}

export const AUTHOR_RANKS: AuthorRank[] = [
  {
    level: 0,
    name: "Novato de las Letras",
    minArticles: 0,
    badgeIcon: "🪶",
    badgeName: "Pluma de Madera",
    description: "Estás dando tus primeros pasos. La tinta fresca aguarda tu impronta.",
    bgGradient: "from-stone-900 to-stone-950",
    borderColor: "border-stone-800",
    textColor: "text-stone-400"
  },
  {
    level: 1,
    name: "Cronista Iniciado",
    minArticles: 1,
    badgeIcon: "🧪",
    badgeName: "Tintero de Bronce",
    description: "Has publicado tu primer ensayo. Tu voz comienza a resonar en el Margen.",
    bgGradient: "from-amber-950/20 to-stone-900",
    borderColor: "border-amber-900/40",
    textColor: "text-amber-500"
  },
  {
    level: 2,
    name: "Tejedor de Intriga",
    minArticles: 2,
    badgeIcon: "✉️",
    badgeName: "Sello de Lacre",
    description: "Con dos artículos publicados, tus tramas y reflexiones tejen debates lúcidos.",
    bgGradient: "from-orange-950/20 to-stone-900",
    borderColor: "border-orange-900/40",
    textColor: "text-orange-400"
  },
  {
    level: 3,
    name: "Alquimista Literario",
    minArticles: 3,
    badgeIcon: "🌿",
    badgeName: "Laurel de Plata",
    description: "Tres columnas avalan tu destreza teórica. Eres un alquimista de la prosa.",
    bgGradient: "from-teal-950/20 to-stone-900",
    borderColor: "border-teal-900/40",
    textColor: "text-teal-400"
  },
  {
    level: 4,
    name: "Maestre del Drama",
    minArticles: 4,
    badgeIcon: "👑",
    badgeName: "Corona de Astrolabio",
    description: "Cuatro artículos publicados. Eres un referente intelectual y maestre de la crítica.",
    bgGradient: "from-yellow-950/20 to-stone-900",
    borderColor: "border-yellow-900/40",
    textColor: "text-yellow-500"
  },
  {
    level: 5,
    name: "Ilustre de la Academia",
    minArticles: 5,
    badgeIcon: "💎",
    badgeName: "Gema de la Logia",
    description: "Con cinco o más publicaciones, tu nombre queda esculpido en la cúspide del canon.",
    bgGradient: "from-indigo-950/20 to-stone-900",
    borderColor: "border-indigo-900/40",
    textColor: "text-indigo-400"
  }
];

export default function UserProfileSection({ onEarnCoins, articles, onArticlesChange }: UserProfileSectionProps) {
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(DEFAULT_PROFILE.name);
  const [editBio, setEditBio] = useState(DEFAULT_PROFILE.bio);
  
  // Tag input states
  const [newGenre, setNewGenre] = useState('');
  const [newFavBook, setNewFavBook] = useState('');
  const [genres, setGenres] = useState<string[]>(DEFAULT_PROFILE.genres);
  const [favBooks, setFavBooks] = useState<string[]>(DEFAULT_PROFILE.favoriteBooks);
  
  // Social link states
  const [twitter, setTwitter] = useState(DEFAULT_PROFILE.socialLinks.twitter || '');
  const [instagram, setInstagram] = useState(DEFAULT_PROFILE.socialLinks.instagram || '');
  const [goodreads, setGoodreads] = useState(DEFAULT_PROFILE.socialLinks.goodreads || '');
  const [website, setWebsite] = useState(DEFAULT_PROFILE.socialLinks.website || '');

  // Add work manual state
  const [showAddWork, setShowAddWork] = useState(false);
  const [newWorkTitle, setNewWorkTitle] = useState('');
  const [newWorkExcerpt, setNewWorkExcerpt] = useState('');
  const [newWorkGenre, setNewWorkGenre] = useState('Realismo Mágico');
  const [newWorkWords, setNewWorkWords] = useState(1500);

  // Local articles state as a fallback if the prop is not provided
  const [localArticles, setLocalArticles] = useState<BlogArticle[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('nam_articles');
    if (saved) {
      try {
        setLocalArticles(JSON.parse(saved));
      } catch (e) {
        console.error("No se pudieron cargar los artículos de fallback:", e);
      }
    }
  }, []);

  const activeArticles = articles || localArticles;
  const userArticles = activeArticles.filter(art => art.author.trim().toLowerCase() === profile.name.trim().toLowerCase());
  const articlesCount = userArticles.length;

  const currentRank = [...AUTHOR_RANKS].reverse().find(r => articlesCount >= r.minArticles) || AUTHOR_RANKS[0];
  const nextRank = AUTHOR_RANKS.find(r => r.minArticles > articlesCount);
  
  // Progress bar calculations
  const prevRankMin = currentRank.minArticles;
  const nextRankMin = nextRank ? nextRank.minArticles : currentRank.minArticles;
  const totalRange = nextRankMin - prevRankMin;
  const currentProgress = articlesCount - prevRankMin;
  const progressPercent = totalRange > 0 
    ? Math.min(100, Math.round((currentProgress / totalRange) * 100))
    : 100;

  const handlePublishToBlog = (work: PortfolioWork) => {
    // Check if already published
    const isAlreadyPublished = activeArticles.some(
      art => art.title.trim().toLowerCase() === work.title.trim().toLowerCase() && 
             art.author.trim().toLowerCase() === profile.name.trim().toLowerCase()
    );

    if (isAlreadyPublished) {
      alert(`"${work.title}" ya ha sido publicado en La Trama y el Drama.`);
      return;
    }

    const newArticle: BlogArticle = {
      id: 'art-' + Date.now(),
      title: work.title,
      excerpt: work.excerpt,
      content: `Esta columna ha sido redactada de manera autónoma por el autor.\n\n### Fragmento de la Obra:\n${work.excerpt}\n\n### Género y Estilo:\nEsta composición pertenece al género de **${work.genre}** y tiene un conteo total de **${work.wordCount} palabras** registrado bajo la propiedad intelectual del Convenio de Berna.`,
      author: profile.name,
      role: 'Escritor Al Margen',
      date: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }),
      readTime: `${Math.max(1, Math.ceil(work.wordCount / 150))} min read`,
      category: 'Oficio de Escribir',
      likes: 0,
      commentsCount: 0,
      commentsList: []
    };

    const updatedArticles = [newArticle, ...activeArticles];
    
    if (onArticlesChange) {
      onArticlesChange(updatedArticles);
    } else {
      setLocalArticles(updatedArticles);
      localStorage.setItem('nam_articles', JSON.stringify(updatedArticles));
    }

    if (onEarnCoins) {
      onEarnCoins(30, `¡Columna "${work.title}" publicada con éxito en La Trama y el Drama! ✍️ (+30 MargenCoins)`);
    }
  };

  // Avatar Modal States
  const [showAvatarModal, setShowAvatarModal] = useState(false);
  const [avatarsList, setAvatarsList] = useState<AvatarItem[]>(LITERARY_AVATARS);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationPrompt, setGenerationPrompt] = useState('');
  const [generatedSuccessMsg, setGeneratedSuccessMsg] = useState<string | null>(null);

  // Load from localstorage if available
  useEffect(() => {
    const saved = localStorage.getItem('notas_al_margen_user_profile_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setProfile(parsed);
        setEditName(parsed.name);
        setEditBio(parsed.bio);
        setGenres(parsed.genres || []);
        setFavBooks(parsed.favoriteBooks || []);
        setTwitter(parsed.socialLinks?.twitter || '');
        setInstagram(parsed.socialLinks?.instagram || '');
        setGoodreads(parsed.socialLinks?.goodreads || '');
        setWebsite(parsed.socialLinks?.website || '');
      } catch (e) {
        console.error("No se pudo cargar el perfil guardado:", e);
      }
    }
    
    // Load custom saved avatars
    const savedAvatars = localStorage.getItem('notas_al_margen_custom_avatars');
    if (savedAvatars) {
      try {
        setAvatarsList(JSON.parse(savedAvatars));
      } catch (e) {
        console.error("No se pudieron cargar los avatares personalizados:", e);
      }
    }
  }, []);

  const saveProfile = (updatedProfile: UserProfile) => {
    setProfile(updatedProfile);
    localStorage.setItem('notas_al_margen_user_profile_data', JSON.stringify(updatedProfile));
  };

  const handleSelectAvatar = (url: string) => {
    const updated = { ...profile, avatar: url };
    saveProfile(updated);
    
    // Dispatch custom event to notify parent App (to keep layout responsive)
    const event = new CustomEvent('notas_al_margen_avatar_changed', { detail: url });
    window.dispatchEvent(event);

    if (onEarnCoins) {
      onEarnCoins(10, "¡Nuevo avatar literario seleccionado! 🎨 (+10 MargenCoins)");
    }
  };

  const handleGenerateCustomAvatar = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!generationPrompt.trim()) return;

    setIsGenerating(true);
    setGeneratedSuccessMsg(null);

    try {
      const response = await fetch("/api/workshop/generar-avatar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: generationPrompt.trim() }),
      });

      if (!response.ok) {
        throw new Error("Respuesta no satisfactoria del taller editorial.");
      }

      const data = await response.json();
      const generatedUrl = data.url;

      const newAvatar = {
        id: "gen-" + Date.now(),
        name: `Arte: ${generationPrompt.trim().substring(0, 24)}${generationPrompt.length > 24 ? '...' : ''}`,
        description: `Concepto: "${generationPrompt.trim()}"`,
        url: generatedUrl,
        isCustom: true
      };

      const updatedList = [newAvatar, ...avatarsList];
      setAvatarsList(updatedList);
      localStorage.setItem('notas_al_margen_custom_avatars', JSON.stringify(updatedList));

      handleSelectAvatar(generatedUrl);

      setIsGenerating(false);
      setGenerationPrompt('');
      
      const successMsgSuffix = data.isRealAI 
        ? "¡Arte refinado por la Inteligencia Artificial del Margen equipado! ✨"
        : `¡Lienzo del Arquetipo [${data.archetypeDetected || 'Literario'}] forjado con maestría! ✨`;
      
      setGeneratedSuccessMsg(successMsgSuffix);
      setTimeout(() => setGeneratedSuccessMsg(null), 5000);
    } catch (error: any) {
      console.error("Error al forjar avatar:", error);
      // Fail gracefully and use a beautiful unsplash fallback directly if fetch fails
      const fallbackUrl = `https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150`;
      const newAvatar = {
        id: "gen-" + Date.now(),
        name: `Arte: ${generationPrompt.trim().substring(0, 24)}`,
        description: `Concepto sutil: "${generationPrompt.trim()}"`,
        url: fallbackUrl,
        isCustom: true
      };
      const updatedList = [newAvatar, ...avatarsList];
      setAvatarsList(updatedList);
      localStorage.setItem('notas_al_margen_custom_avatars', JSON.stringify(updatedList));
      handleSelectAvatar(fallbackUrl);
      
      setIsGenerating(false);
      setGenerationPrompt('');
      setGeneratedSuccessMsg("¡Lienzo de emergencia equipado con éxito! 🏮");
      setTimeout(() => setGeneratedSuccessMsg(null), 4500);
    }
  };

  const handleDeleteCustomAvatar = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updatedList = avatarsList.filter(a => a.id !== id);
    setAvatarsList(updatedList);
    localStorage.setItem('notas_al_margen_custom_avatars', JSON.stringify(updatedList));
  };

  const handleSaveChanges = () => {
    const updated: UserProfile = {
      ...profile,
      name: editName,
      bio: editBio,
      genres: genres,
      favoriteBooks: favBooks,
      socialLinks: {
        twitter,
        instagram,
        goodreads,
        website
      }
    };
    saveProfile(updated);
    setIsEditing(false);
    
    if (onEarnCoins) {
      onEarnCoins(15, "¡Perfil de escritor actualizado! 👤 (+15 MargenCoins)");
    }
  };

  const handleAddGenre = () => {
    if (newGenre.trim() && !genres.includes(newGenre.trim())) {
      setGenres([...genres, newGenre.trim()]);
      setNewGenre('');
    }
  };

  const handleRemoveGenre = (genreToRemove: string) => {
    setGenres(genres.filter(g => g !== genreToRemove));
  };

  const handleAddBook = () => {
    if (newFavBook.trim() && !favBooks.includes(newFavBook.trim())) {
      setFavBooks([...favBooks, newFavBook.trim()]);
      setNewFavBook('');
    }
  };

  const handleRemoveBook = (bookToRemove: string) => {
    setFavBooks(favBooks.filter(b => b !== bookToRemove));
  };

  const handlePublishWork = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWorkTitle.trim()) return;

    const newWork: PortfolioWork = {
      id: "work-" + Date.now(),
      title: newWorkTitle,
      excerpt: newWorkExcerpt || "Pieza creada mediante las herramientas heurísticas del ecosistema literario.",
      genre: newWorkGenre,
      publishedDate: new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' }),
      wordCount: newWorkWords || 1000,
      status: "Publicado"
    };

    const updatedPortfolio = [newWork, ...profile.portfolio];
    const updatedProfile = { ...profile, portfolio: updatedPortfolio };
    saveProfile(updatedProfile);

    // Reset controls
    setNewWorkTitle('');
    setNewWorkExcerpt('');
    setNewWorkWords(1500);
    setShowAddWork(false);

    if (onEarnCoins) {
      onEarnCoins(30, "¡Nueva obra publicada en tu portafolio! 📚 (+30 MargenCoins)");
    }
  };

  const handleDeleteWork = (id: string) => {
    const filtered = profile.portfolio.filter(w => w.id !== id);
    saveProfile({ ...profile, portfolio: filtered });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 px-4 md:px-0">
      
      {/* Intro Header */}
      <div className="text-center max-w-xl mx-auto space-y-2 mb-2">
        <div className="inline-flex items-center gap-1.5 bg-[rgba(109,60,82,0.14)] border border-[var(--color-soft-borders)]/50 rounded-full px-3 py-1 text-xs text-[var(--color-gold-text)] font-mono">
          <User className="w-3.5 h-3.5" />
          <span>Ficha de la Propiedad Intelectual</span>
        </div>
        <h2 className="text-2.5xl font-serif text-[var(--color-main-text)] font-medium">Perfil de Autor y Portafolio</h2>
        <p className="text-[var(--color-secondary-text)] text-xs font-sans">
          Establece tu firma literaria, vincula tus redes externas de crítica y mantén en resguardo las maquetas registradas al Convenio de Berna.
        </p>
      </div>

      {/* Main Profile Card Section */}
      <div className="bg-[var(--color-card-bg)] border border-[var(--color-soft-borders)]/50 rounded-2xl overflow-hidden shadow-[0_16px_44px_rgba(27,12,26,0.12)]">
        <div className="h-24 bg-[linear-gradient(90deg,rgba(109,60,82,0.24),rgba(250,220,213,0.35),rgba(75,33,56,0.18))] relative" />
        
        <div className="px-6 md:px-8 pb-8 relative -mt-10">
          <div className="flex flex-col md:flex-row gap-5 items-start md:items-end justify-between pb-6 border-b border-[var(--color-soft-borders)]/50">
            <div className="flex flex-col md:flex-row gap-4 items-center md:items-end text-center md:text-left">
              <div className="relative group cursor-pointer" onClick={() => setShowAvatarModal(true)} title="Haz clic para seleccionar un avatar personalizado de arte literario">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-24 h-24 rounded-2xl object-cover border-4 border-[var(--color-card-bg)] shadow-md group-hover:opacity-85 transition-opacity duration-300"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-1 right-1 w-4 h-4 bg-[var(--color-primary-btn)] border-2 border-[var(--color-card-bg)] rounded-full" />
                <div className="absolute inset-x-0 bottom-0 h-8 bg-black/70 rounded-b-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-[9px] text-white font-mono gap-1 select-none">
                  <Sparkles className="w-3 h-3 text-amber-400 animate-pulse" />
                  <span>Cambiar</span>
                </div>
              </div>
              
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-xl font-bold text-[var(--color-main-text)] leading-none">{profile.name}</h3>
                  <span className="text-[10px] bg-[rgba(109,60,82,0.12)] text-[var(--color-gold-text)] px-2 py-0.5 rounded border border-[var(--color-soft-borders)]/50 font-mono font-semibold">
                    @{profile.username}
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 pt-1">
                  <p className="text-xs text-slate-450 font-mono flex items-center gap-1.5 bg-white/5 border border-white/5 px-2.5 py-0.5 rounded-lg select-none">
                    <span className="text-sm">{currentRank.badgeIcon}</span>
                    <span className="font-semibold text-slate-300">Rango: {currentRank.name} ({articlesCount} {articlesCount === 1 ? 'columna' : 'columnas'})</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowAvatarModal(true)}
                    className="text-[10px] font-mono font-bold text-[var(--color-gold-text)] hover:text-[var(--color-primary-btn-hover)] transition-all bg-[rgba(109,60,82,0.12)] hover:bg-[rgba(109,60,82,0.2)] px-2 py-0.5 rounded border border-[var(--color-soft-borders)]/50 flex items-center gap-1 cursor-pointer"
                  >
                    <Sparkles className="w-3 h-3 text-amber-500" />
                    <span>Arte Literario</span>
                  </button>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                if (isEditing) {
                  handleSaveChanges();
                } else {
                  setIsEditing(true);
                }
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                isEditing
                  ? 'bg-[var(--color-primary-btn)] text-[var(--color-main-bg)] hover:bg-[var(--color-primary-btn-hover)] shadow-[0_0_12px_rgba(75,33,56,0.18)]'
                  : 'bg-[rgba(109,60,82,0.08)] hover:bg-[rgba(109,60,82,0.16)] text-[var(--color-main-text)] border border-[var(--color-soft-borders)]/50'
              }`}
            >
              {isEditing ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Guardar Cambios</span>
                </>
              ) : (
                <>
                  <Edit2 className="w-3.5 h-3.5 text-amber-500" />
                  <span>Editar Perfil</span>
                </>
              )}
            </button>
          </div>

          {/* VIEW MODE & EDIT MODE SWITCH */}
          {!isEditing ? (
            <div className="mt-6 grid md:grid-cols-3 gap-6">
              {/* Bio & Details Left block */}
              <div className="md:col-span-2 space-y-6">
                <div className="space-y-2">
                  <h4 className="text-[10px] uppercase tracking-wider text-slate-500 font-bold font-mono">Biografía Literaria</h4>
                  <p className="text-xs text-slate-300 font-sans leading-relaxed whitespace-pre-line bg-black/20 p-4 rounded-xl border border-white/5">
                    {profile.bio}
                  </p>
                </div>

                {/* Genre Tags */}
                <div className="space-y-3">
                  <h4 className="text-[10px] uppercase tracking-wider text-slate-500 font-bold font-mono">Géneros Dominantes</h4>
                  <div className="flex flex-wrap gap-2">
                    {profile.genres.map((g, idx) => (
                      <span key={idx} className="bg-orange-500/10 text-orange-400 text-[10px] font-mono px-3 py-1 rounded-full border border-orange-500/20 shadow-sm">
                        {g}
                      </span>
                    ))}
                    {profile.genres.length === 0 && (
                      <span className="text-xs text-slate-500 italic">No tienes géneros agregados</span>
                    )}
                  </div>
                </div>

                {/* Libros Favoritos */}
                <div className="space-y-3">
                  <h4 className="text-[10px] uppercase tracking-wider text-slate-500 font-bold font-mono flex items-center gap-1">
                    <Book className="w-3.5 h-3.5 text-amber-500" />
                    <span>Obras e Influencias Devotas</span>
                  </h4>
                  <div className="space-y-2">
                    {profile.favoriteBooks.map((book, idx) => (
                      <div key={idx} className="flex items-center gap-2 bg-black/10 py-2.5 px-3 rounded-lg border border-white/5 text-xs text-slate-200">
                        <Bookmark className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span className="font-serif italic">{book}</span>
                      </div>
                    ))}
                    {profile.favoriteBooks.length === 0 && (
                      <p className="text-xs text-slate-500 italic">No has agregado libros favoritos de inspiración</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Social Channels and HUD Details right block */}
              <div className="space-y-6">
                <div className="space-y-3">
                  <h4 className="text-[10px] uppercase tracking-wider text-slate-500 font-bold font-mono">Redes de Autor Externas</h4>
                  <div className="space-y-2 text-xs">
                    {profile.socialLinks.twitter && (
                      <a href={profile.socialLinks.twitter} target="_blank" rel="noreferrer" className="flex items-center justify-between p-3 rounded-xl bg-black/25 hover:bg-black/40 border border-white/5 text-slate-300 transition-colors">
                        <span className="flex items-center gap-2.5">
                          <Twitter className="w-4 h-4 text-sky-400" />
                          <span className="font-mono text-[11px]">X / Twitter</span>
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                      </a>
                    )}
                    {profile.socialLinks.instagram && (
                      <a href={profile.socialLinks.instagram} target="_blank" rel="noreferrer" className="flex items-center justify-between p-3 rounded-xl bg-black/25 hover:bg-black/40 border border-white/5 text-slate-300 transition-colors">
                        <span className="flex items-center gap-2.5">
                          <Instagram className="w-4 h-4 text-pink-400" />
                          <span className="font-mono text-[11px]">Instagram</span>
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                      </a>
                    )}
                    {profile.socialLinks.goodreads && (
                      <a href={profile.socialLinks.goodreads} target="_blank" rel="noreferrer" className="flex items-center justify-between p-3 rounded-xl bg-black/25 hover:bg-black/40 border border-white/5 text-slate-300 transition-colors">
                        <span className="flex items-center gap-2.5">
                          <Award className="w-4 h-4 text-emerald-400" />
                          <span className="font-mono text-[11px]">Goodreads</span>
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                      </a>
                    )}
                    {profile.socialLinks.website && (
                      <a href={profile.socialLinks.website} target="_blank" rel="noreferrer" className="flex items-center justify-between p-3 rounded-xl bg-black/25 hover:bg-black/40 border border-white/5 text-slate-300 transition-colors">
                        <span className="flex items-center gap-2.5">
                          <Globe className="w-4 h-4 text-purple-400" />
                          <span className="font-mono text-[11px]">Portafolio Web</span>
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                      </a>
                    )}
                    {!profile.socialLinks.twitter && !profile.socialLinks.instagram && !profile.socialLinks.goodreads && !profile.socialLinks.website && (
                      <p className="text-xs text-slate-500 italic text-center py-4">No has enlazado redes externas</p>
                    )}
                  </div>
                </div>

                {/* Account details Card */}
                <div className="bg-gradient-to-r from-orange-950/20 to-orange-900/10 border border-orange-500/20 p-4 rounded-xl space-y-3">
                  <span className="text-[9px] tracking-wider text-orange-400 font-mono font-bold uppercase block">CERTIFICADOS BERNA</span>
                  <div className="flex items-center justify-between py-1 border-b border-white/5 text-xs">
                    <span className="text-slate-400">Obras Registradas:</span>
                    <strong className="text-slate-200">{profile.portfolio.length}</strong>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Estado de Blindaje:</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1 font-mono">
                      <span>✓ ACTIVO</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            // EDIT MODE PANEL
            <div className="mt-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-slate-500 font-bold font-mono block mb-1">Nombre Público de Autor</label>
                    <input
                      type="text"
                      value={editName}
                      onChange={e => setEditName(e.target.value)}
                      className="w-full bg-black/30 border border-white/5 rounded-xl px-4 py-2.5 text-xs text-slate-100 placeholder:text-slate-600 focus:border-amber-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-slate-500 font-bold font-mono block mb-1">Firma de Biografía</label>
                    <textarea
                      value={editBio}
                      onChange={e => setEditBio(e.target.value)}
                      rows={5}
                      className="w-full bg-black/30 border border-white/5 rounded-xl p-4 text-xs text-slate-100 placeholder:text-slate-600 focus:border-amber-500 outline-none resize-none"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Genres Editor */}
                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-slate-500 font-bold font-mono block mb-1.5">Añadir Género Literario</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newGenre}
                        onChange={e => setNewGenre(e.target.value)}
                        placeholder="Ej. Realismo Sucio"
                        className="flex-1 bg-black/30 border border-white/5 rounded-xl px-4 py-2 text-xs text-slate-100 focus:border-amber-500 outline-none"
                        onKeyDown={e => e.key === 'Enter' && handleAddGenre()}
                      />
                      <button
                        onClick={handleAddGenre}
                        className="p-2.5 bg-white/5 hover:bg-white/10 rounded-xl text-amber-400 border border-slate-700/50 cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {genres.map((g, idx) => (
                        <span key={idx} className="bg-orange-500/10 text-orange-400 text-[10px] font-mono px-2 py-0.5 rounded-full border border-orange-500/20 flex items-center gap-1">
                          <span>{g}</span>
                          <button onClick={() => handleRemoveGenre(g)} className="text-red-400 font-sans font-bold hover:text-red-300 ml-0.5 cursor-pointer">&times;</button>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Favorite books editor */}
                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-slate-500 font-bold font-mono block mb-1.5">Inspiraciones de Lectura</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newFavBook}
                        onChange={e => setNewFavBook(e.target.value)}
                        placeholder="Ej. Rayuela - Julio Cortázar"
                        className="flex-1 bg-black/30 border border-white/5 rounded-xl px-4 py-2 text-xs text-slate-100 focus:border-amber-500 outline-none"
                        onKeyDown={e => e.key === 'Enter' && handleAddBook()}
                      />
                      <button
                        onClick={handleAddBook}
                        className="p-2.5 bg-white/5 hover:bg-white/10 rounded-xl text-amber-400 border border-slate-700/50 cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="space-y-1 mt-2">
                      {favBooks.map((b, idx) => (
                        <div key={idx} className="flex justify-between items-center bg-[#161a21] p-2 rounded border border-white/5 text-[11px]">
                          <span className="italic">{b}</span>
                          <button onClick={() => handleRemoveBook(b)} className="text-red-400 hover:text-red-300 cursor-pointer">Eliminar</button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Channels edit section */}
              <div className="border-t border-white/5 pt-4">
                <h4 className="text-[10px] uppercase tracking-wider text-slate-500 font-bold font-mono mb-3">Vínculos de Redes Externas</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-center bg-black/30 border border-white/5 rounded-xl overflow-hidden px-3 py-1 text-xs">
                    <Twitter className="w-4 h-4 text-sky-400 mr-2.5" />
                    <span className="text-slate-500 font-mono select-none mr-1.5">X:</span>
                    <input
                      type="text"
                      value={twitter}
                      onChange={e => setTwitter(e.target.value)}
                      placeholder="https://twitter.com/tu-usuario"
                      className="flex-1 bg-transparent py-2 outline-none text-slate-200"
                    />
                  </div>
                  
                  <div className="flex items-center bg-black/30 border border-white/5 rounded-xl overflow-hidden px-3 py-1 text-xs">
                    <Instagram className="w-4 h-4 text-pink-400 mr-2.5" />
                    <span className="text-slate-500 font-mono select-none mr-1.5">Insta:</span>
                    <input
                      type="text"
                      value={instagram}
                      onChange={e => setInstagram(e.target.value)}
                      placeholder="https://instagram.com/tu-usuario"
                      className="flex-1 bg-transparent py-2 outline-none text-slate-200"
                    />
                  </div>

                  <div className="flex items-center bg-black/30 border border-white/5 rounded-xl overflow-hidden px-3 py-1 text-xs">
                    <Award className="w-4 h-4 text-emerald-400 mr-2.5" />
                    <span className="text-slate-500 font-mono select-none mr-1.5">Book:</span>
                    <input
                      type="text"
                      value={goodreads}
                      onChange={e => setGoodreads(e.target.value)}
                      placeholder="https://goodreads.com/profile"
                      className="flex-1 bg-transparent py-2 outline-none text-slate-200"
                    />
                  </div>

                  <div className="flex items-center bg-black/30 border border-white/5 rounded-xl overflow-hidden px-3 py-1 text-xs">
                    <Globe className="w-4 h-4 text-purple-400 mr-2.5" />
                    <span className="text-slate-500 font-mono select-none mr-1.5">Web:</span>
                    <input
                      type="text"
                      value={website}
                      onChange={e => setWebsite(e.target.value)}
                      placeholder="https://tu-web-personal.com"
                      className="flex-1 bg-transparent py-2 outline-none text-slate-200"
                    />
                  </div>
                </div>
              </div>

              {/* Guardar cambios bottom bar */}
              <div className="flex justify-end pt-2">
                <button
                  onClick={handleSaveChanges}
                  className="px-6 py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer shadow-lg shadow-orange-950/20"
                >
                  Confirmar Ajustes de Escritor
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* SECCIÓN DE RANGOS E INSIGNIAS DE AUTOR */}
      <div className="bg-[#111419] border border-white/5 rounded-2xl p-6 md:p-8 space-y-6">
        <div className="space-y-1 border-b border-white/5 pb-4">
          <h3 className="font-serif text-lg text-slate-100 font-semibold flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-500 animate-pulse" />
            <span>🏅 Rangos de Autor & Colección de Insignias</span>
          </h3>
          <p className="text-xs text-slate-400">
            Los rangos se desbloquean de manera automática al publicar tus reflexiones, ensayos y columnas en el módulo <strong className="text-amber-400">La Trama y el Drama</strong>.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Tarjeta de Rango Activo */}
          <div className="lg:col-span-1 bg-black/30 border border-white/5 p-5 rounded-2xl flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <span className="text-[9px] font-mono tracking-wider text-amber-500 font-bold bg-amber-500/10 border border-amber-500/25 px-2.5 py-1 rounded-full uppercase inline-block">
                Estado de Escritura Activo
              </span>
              
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-xl bg-amber-500/5 border border-amber-500/20 flex items-center justify-center text-3xl shadow-inner select-none">
                  {currentRank.badgeIcon}
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-slate-100 leading-tight">{currentRank.name}</h4>
                  <p className="text-[10px] text-amber-400 font-mono mt-0.5">Insignia: {currentRank.badgeName}</p>
                </div>
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed italic">
                "{currentRank.description}"
              </p>
            </div>

            {/* Barra de progreso */}
            <div className="space-y-2 pt-4 border-t border-white/5">
              <div className="flex justify-between items-center text-[10px] font-mono">
                <span className="text-slate-500">Progreso de Columnas</span>
                <span className="text-slate-300 font-semibold">{articlesCount} {articlesCount === 1 ? 'publicada' : 'publicadas'}</span>
              </div>
              
              <div className="w-full bg-stone-900 rounded-full h-2 overflow-hidden border border-white/5">
                <div 
                  className="bg-gradient-to-r from-amber-500 to-orange-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              {nextRank ? (
                <p className="text-[9px] text-slate-500 font-mono text-right">
                  Falta {nextRank.minArticles - articlesCount} {nextRank.minArticles - articlesCount === 1 ? 'artículo' : 'artículos'} para desbloquear <span className="text-amber-400 font-semibold">{nextRank.name}</span>
                </p>
              ) : (
                <p className="text-[9px] text-emerald-400 font-mono text-right font-bold animate-pulse">
                  ✨ ¡Has alcanzado el Grado Máximo del Canon!
                </p>
              )}
            </div>
          </div>

          {/* Bento Grid de Insignias Coleccionables */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-[10px] uppercase tracking-wider text-slate-500 font-bold font-mono">
              Insignias de Rango ({AUTHOR_RANKS.filter(r => articlesCount >= r.minArticles).length}/{AUTHOR_RANKS.length})
            </h4>

            <div className="grid sm:grid-cols-3 gap-3">
              {AUTHOR_RANKS.map((rank) => {
                const isUnlocked = articlesCount >= rank.minArticles;
                return (
                  <div 
                    key={rank.level}
                    className={`p-3.5 rounded-xl border flex flex-col justify-between space-y-3 transition-all ${
                      isUnlocked 
                        ? 'bg-gradient-to-br ' + rank.bgGradient + ' ' + rank.borderColor + ' hover:scale-[1.02] shadow-[0_4px_12px_rgba(0,0,0,0.3)]' 
                        : 'bg-stone-950/20 border-white/5 opacity-50 select-none'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <span className="text-2xl select-none">{rank.badgeIcon}</span>
                      {isUnlocked ? (
                        <span className="text-[8px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 px-1.5 py-0.5 rounded uppercase font-mono font-bold">
                          ✓ Obtenida
                        </span>
                      ) : (
                        <div className="text-[10px] text-slate-600">
                          <Lock className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </div>

                    <div>
                      <h5 className={`font-serif text-xs font-bold leading-tight ${isUnlocked ? 'text-slate-100' : 'text-slate-400'}`}>
                        {rank.badgeName}
                      </h5>
                      <span className="text-[9px] font-mono text-slate-500 block mt-0.5">
                        Req: {rank.minArticles} {rank.minArticles === 1 ? 'artículo' : 'artículos'}
                      </span>
                      <p className="text-[10px] text-slate-400 leading-snug line-clamp-2 mt-1">
                        {rank.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Listado de Columnas Publicadas por el Autor */}
        <div className="bg-black/25 border border-white/5 rounded-xl p-4 space-y-3">
          <div className="flex justify-between items-center border-b border-white/5 pb-2">
            <h4 className="text-[10px] uppercase tracking-wider text-slate-400 font-bold font-mono flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-amber-500" />
              <span>Tus columnas en "La Trama y el Drama" ({articlesCount})</span>
            </h4>
            <span className="text-[9px] text-slate-500 font-mono">Firma: {profile.name}</span>
          </div>

          {userArticles.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-3.5">
              {userArticles.map((art) => (
                <div key={art.id} className="bg-stone-900/40 border border-white/5 p-3 rounded-lg flex flex-col justify-between gap-2 hover:border-amber-500/20 transition-all">
                  <div>
                    <span className="text-[8px] uppercase tracking-wider bg-amber-950 text-amber-400 px-1.5 py-0.5 rounded border border-amber-900/60 font-mono">
                      {art.category}
                    </span>
                    <h5 className="font-serif text-xs font-bold text-slate-200 mt-1.5 leading-tight">{art.title}</h5>
                    <p className="text-[10px] text-slate-400 line-clamp-2 mt-1">{art.excerpt}</p>
                  </div>
                  <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 border-t border-white/5 pt-2 mt-1">
                    <span>{art.date}</span>
                    <span className="text-amber-500/80">❤️ {art.likes} likes</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-5 text-slate-500 text-xs flex flex-col items-center justify-center space-y-2">
              <p>No tienes ningún artículo publicado bajo la firma de <strong className="text-slate-300">"{profile.name}"</strong> en La Trama y el Drama.</p>
              <p className="text-[10px] text-slate-600">
                ¡Puedes publicar tus obras del portafolio literario haciendo clic en el botón <strong className="text-amber-400 font-mono">"Publicar"</strong> abajo!
              </p>
            </div>
          )}
        </div>
      </div>

      {/* PORTFOLIO OF WORKS LISTING */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <div className="space-y-0.5">
            <h3 className="font-serif text-lg text-slate-100 font-semibold flex items-center gap-1.5">
              <FileText className="w-5 h-5 text-orange-500" />
              <span>Portafolio de Trabajos Publicados</span>
            </h3>
            <p className="text-xs text-slate-400">Tus obras registradas y compiladas en el ecosistema de Notas al Margen.</p>
          </div>

          <button
            onClick={() => setShowAddWork(!showAddWork)}
            className="px-4 py-2 bg-gradient-to-tr from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-bold text-xs rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Declarar Nueva Obra</span>
          </button>
        </div>

        {/* Dynamic add work manual form */}
        {showAddWork && (
          <form onSubmit={handlePublishWork} className="bg-[#111419] border border-orange-500/20 p-5 rounded-2xl space-y-4 shadow-xl">
            <h4 className="font-serif text-sm font-semibold text-slate-200">Añadir Obra Literaria al Portafolio</h4>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="md:col-span-2 space-y-3">
                <div>
                  <label className="text-[9px] uppercase tracking-wider text-slate-500 font-bold block mb-1">Título de la Obra</label>
                  <input
                    type="text"
                    required
                    value={newWorkTitle}
                    onChange={e => setNewWorkTitle(e.target.value)}
                    placeholder="Ej. Silencio en los corredores dorados"
                    className="w-full bg-black/20 border border-white/5 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:border-amber-500 outline-none"
                  />
                </div>
                
                <div>
                  <label className="text-[9px] uppercase tracking-wider text-slate-500 font-bold block mb-1">Sipnosis Breve / Copete / Extracto</label>
                  <input
                    type="text"
                    value={newWorkExcerpt}
                    onChange={e => setNewWorkExcerpt(e.target.value)}
                    placeholder="Ej. Crónicas nocturnas sobre un escribano del siglo XV..."
                    className="w-full bg-black/20 border border-white/5 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:border-amber-500 outline-none"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="text-[9px] uppercase tracking-wider text-slate-500 font-bold block mb-1">Género Principal</label>
                  <select
                    value={newWorkGenre}
                    onChange={e => setNewWorkGenre(e.target.value)}
                    className="w-full bg-black/20 border border-white/5 rounded-xl px-3 py-2.5 text-xs text-slate-350 focus:border-amber-500 outline-none"
                  >
                    <option value="Realismo Mágico" className="bg-[#0c0d10]">Realismo Mágico</option>
                    <option value="Poesía de Vanguardia" className="bg-[#0c0d10]">Poesía de Vanguardia</option>
                    <option value="Fantasía Urbana" className="bg-[#0c0d10]">Fantasía Urbana</option>
                    <option value="Suspenso Histórico" className="bg-[#0c0d10]">Suspenso Histórico</option>
                    <option value="Ensayo Crítico" className="bg-[#0c0d10]">Ensayo Crítico</option>
                  </select>
                </div>
                
                <div>
                  <label className="text-[9px] uppercase tracking-wider text-slate-500 font-bold block mb-1">Conteo de Palabras</label>
                  <input
                    type="number"
                    value={newWorkWords}
                    onChange={e => setNewWorkWords(Number(e.target.value))}
                    className="w-full bg-black/20 border border-white/5 rounded-xl px-4 py-2 text-xs text-slate-200 focus:border-amber-500 outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowAddWork(false)}
                className="px-4 py-2 text-xs text-slate-450 hover:text-slate-300 transition-colors cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold text-xs rounded-xl transition-colors cursor-pointer"
              >
                Inscribir Obra
              </button>
            </div>
          </form>
        )}

        {/* Portfolio items grid */}
        <div className="grid sm:grid-cols-2 gap-4">
          {profile.portfolio.map((work) => (
            <div key={work.id} className="bg-[#111419] border border-white/5 hover:border-white/10 p-5 rounded-2xl flex flex-col justify-between space-y-4 group transition-all duration-300">
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <span className="text-[9px] font-mono font-bold tracking-wider uppercase text-orange-400 bg-orange-500/10 border border-orange-500/15 py-0.5 px-2 rounded-full">
                    {work.genre}
                  </span>
                  
                  <div className="flex items-center gap-1.5 text-[10px] font-mono">
                    <span className={`w-1.5 h-1.5 rounded-full ${work.status === 'Protegido' ? 'bg-indigo-400' : 'bg-emerald-400'}`} />
                    <span className="text-slate-400">{work.status}</span>
                  </div>
                </div>

                <h4 className="font-serif text-sm font-bold text-slate-200 group-hover:text-amber-400 transition-colors">{work.title}</h4>
                <p className="text-[11px] text-slate-400 line-clamp-3 leading-relaxed">{work.excerpt}</p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-white/5 font-mono text-[10px] text-slate-500">
                <div className="flex gap-3">
                  <span>{work.wordCount} pal.</span>
                  <span>&bull;</span>
                  <span>{work.publishedDate}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  {work.certificateId && (
                    <span className="bg-black/40 px-1.5 py-0.5 rounded text-[9px] text-indigo-300 border border-indigo-500/10">
                      ID: {work.certificateId}
                    </span>
                  )}
                  {activeArticles.some(
                    art => art.title.trim().toLowerCase() === work.title.trim().toLowerCase() && 
                           art.author.trim().toLowerCase() === profile.name.trim().toLowerCase()
                  ) ? (
                    <span className="text-emerald-400 text-[10px] bg-emerald-500/10 border border-emerald-500/15 px-2 py-0.5 rounded flex items-center gap-1 font-sans">
                      <span>Publicado ✓</span>
                    </span>
                  ) : (
                    <button
                      onClick={() => handlePublishToBlog(work)}
                      className="text-amber-400 hover:text-amber-300 font-bold transition-all bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/15 px-2.5 py-1 rounded flex items-center gap-1 cursor-pointer"
                      title="Publicar esta obra literaria como columna en La Trama y el Drama"
                    >
                      <BookOpen className="w-3 h-3" />
                      <span>Publicar</span>
                    </button>
                  )}
                  <button
                    onClick={() => handleDeleteWork(work.id)}
                    className="text-red-500/60 hover:text-red-400 transition-colors text-[10px] cursor-pointer"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            </div>
          ))}

          {profile.portfolio.length === 0 && (
            <div className="col-span-2 py-10 bg-black/10 border border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center text-slate-500 text-xs">
              <FileText className="w-8 h-8 text-slate-600 mb-2" />
              <span>No tienes ninguna obra ingresada en tu portafolio literario.</span>
            </div>
          )}
        </div>
      </div>

      {/* IMMERSIVE LITERARY ART AVATAR GALLERY MODAL */}
      {showAvatarModal && (
        <div className="fixed inset-0 z-[9999] bg-[#080a0e]/90 backdrop-blur-md flex items-center justify-center p-4 md:p-6 overflow-y-auto">
          <div className="bg-[#111419] border border-stone-800 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl relative animate-in fade-in zoom-in duration-200">
            
            {/* Header */}
            <div className="p-5 border-b border-white/5 flex justify-between items-center bg-stone-950/40">
              <div className="space-y-1">
                <h3 className="font-serif text-lg font-bold text-slate-100 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-500" />
                  <span>Galería de Arte Literario Generado</span>
                </h3>
                <p className="text-xs text-slate-400">
                  Selecciona una representación representativa de tu pluma o genera una creación mística original para tu ficha de escritor.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowAvatarModal(false);
                  setGeneratedSuccessMsg(null);
                }}
                className="p-1.5 hover:bg-white/5 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Panel Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8 max-h-[calc(90vh-140px)]">
              
              {/* Dynamic Simulated Custom Heuristic Generator Form */}
              <div className="bg-gradient-to-tr from-amber-500/10 via-orange-500/5 to-transparent border border-amber-500/20 p-5 rounded-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-3 opacity-10">
                  <Wand2 className="w-16 h-16 text-amber-500" />
                </div>

                <div className="space-y-4 relative">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-mono tracking-wider font-bold bg-amber-500/20 text-amber-400 px-2.5 py-0.5 rounded-full">
                      SISTEMA DE GENERACIÓN DE IMÁGENES CON IA
                    </span>
                  </div>
                  
                  <div className="space-y-1">
                    <h4 className="font-serif text-sm font-semibold text-slate-100">Crea tu Avatar Personalizado de Arquetipo Literario</h4>
                    <p className="text-xs text-slate-400 max-w-3xl leading-relaxed">
                      Selecciona uno de los arquetipos literarios a continuación para cargar su esencia lírica, personalízala si lo deseas en la caja de abajo y forja un retrato único con el pincel de Inteligencia Artificial del Margen.
                    </p>
                  </div>

                  {/* Arquetipos Literarios Selection Grid */}
                  <div className="space-y-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                      {LITERARY_ARCHETYPES.map((arch) => {
                        const isChosen = generationPrompt === arch.defaultPrompt;
                        return (
                          <button
                            key={arch.id}
                            type="button"
                            onClick={() => setGenerationPrompt(arch.defaultPrompt)}
                            className={`p-3 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between h-24 select-none cursor-pointer group ${
                              isChosen
                                ? 'border-amber-500 bg-amber-500/10 text-slate-100 ring-1 ring-amber-500/25 shadow-[0_0_15px_rgba(245,158,11,0.15)] scale-[1.01]'
                                : 'border-white/5 bg-black/30 hover:border-white/10 hover:bg-black/50 text-slate-300'
                            }`}
                          >
                            <div className="flex items-center gap-1.5">
                              <span className="text-sm">{arch.icon}</span>
                              <span className="font-serif text-[11px] font-bold tracking-tight text-slate-200 group-hover:text-amber-400 transition-colors">
                                {arch.name}
                              </span>
                            </div>
                            <span className="text-[10px] text-slate-400 leading-normal font-sans line-clamp-2 mt-1">
                              {arch.description}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <form onSubmit={handleGenerateCustomAvatar} className="mt-4 flex flex-col sm:flex-row gap-3">
                    <input
                      type="text"
                      disabled={isGenerating}
                      value={generationPrompt}
                      onChange={e => setGenerationPrompt(e.target.value)}
                      placeholder="Describe la escena, elementos o metáforas artísticas..."
                      className="flex-1 bg-black/40 border border-white/5 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:border-amber-500 focus:bg-black/60 outline-none transition-all disabled:opacity-50 font-sans"
                    />
                    <button
                      type="submit"
                      disabled={isGenerating || !generationPrompt.trim()}
                      className="px-5 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 text-stone-950 font-bold text-xs rounded-xl hover:from-amber-400 hover:to-orange-400 transition-colors flex items-center justify-center gap-1.5 shrink-0 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                    >
                      {isGenerating ? (
                        <>
                          <div className="w-3.5 h-3.5 border-2 border-stone-900 border-t-transparent rounded-full animate-spin" />
                          <span>Pintando Lienzo...</span>
                        </>
                      ) : (
                        <>
                          <Wand2 className="w-3.5 h-3.5" />
                          <span>Generar Avatar</span>
                        </>
                      )}
                    </button>
                  </form>

                  {/* Generation loading status ticker */}
                  {isGenerating && (
                    <div className="mt-3 text-[10px] font-mono text-amber-500 animate-pulse flex items-center gap-1.5">
                      <span>✦ Hilvanando trazos artísticos...</span>
                      <span>&bull;</span>
                      <span>Aplicando pigmento de celulosa...</span>
                      <span>&bull;</span>
                      <span>Cargando en el catálogo del Consejo...</span>
                    </div>
                  )}

                  {generatedSuccessMsg && (
                    <div className="mt-3 text-xs font-semibold text-emerald-400 bg-emerald-950/20 px-3 py-2 rounded-lg border border-emerald-500/10 flex items-center gap-1.5 font-sans">
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span>{generatedSuccessMsg}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Gallery of choices */}
              <div className="space-y-4">
                <h4 className="text-[10px] uppercase tracking-wider text-slate-500 font-bold font-mono">Galería de Arte Disponible ({avatarsList.length})</h4>
                
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {avatarsList.map((avatarItem) => {
                    const isSelected = profile.avatar === avatarItem.url;
                    return (
                      <div
                        key={avatarItem.id}
                        onClick={() => handleSelectAvatar(avatarItem.url)}
                        className={`bg-stone-950/40 border p-3.5 rounded-xl cursor-pointer flex flex-col justify-between space-y-4 transition-all hover:scale-[1.02] relative group ${
                          isSelected
                            ? 'border-amber-500 bg-amber-500/5 shadow-[0_0_15px_rgba(245,158,11,0.1)]'
                            : 'border-white/5 hover:border-white/10 hover:bg-black/20'
                        }`}
                      >
                        {/* Selector check indicator */}
                        {isSelected && (
                          <span className="absolute top-2 right-2 bg-amber-500 text-stone-950 p-0.5 rounded-full border border-stone-950 flex items-center justify-center z-10">
                            <Check className="w-3 h-3 font-bold" />
                          </span>
                        )}

                        {/* Custom avatar delete trigger */}
                        {avatarItem.isCustom && (
                          <button
                            type="button"
                            onClick={(e) => handleDeleteCustomAvatar(avatarItem.id, e)}
                            className="absolute top-2 left-2 p-1 bg-black/60 hover:bg-red-500/20 text-slate-400 hover:text-red-400 rounded-lg border border-white/5 opacity-0 group-hover:opacity-100 transition-opacity z-10 cursor-pointer"
                            title="Eliminar este avatar generado"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        )}

                        <div className="space-y-3">
                          {/* Image preview */}
                          <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-stone-900 border border-white/5">
                            <img
                              src={avatarItem.url}
                              alt={avatarItem.name}
                              className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-300"
                              referrerPolicy="no-referrer"
                            />
                          </div>

                          <div className="space-y-1">
                            <h5 className="font-serif text-xs font-bold text-slate-200 group-hover:text-amber-400 transition-colors leading-tight">
                              {avatarItem.name}
                            </h5>
                            <p className="text-[10px] text-slate-500 leading-normal line-clamp-2">
                              {avatarItem.description}
                            </p>
                          </div>
                        </div>

                        <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[9px] font-mono text-slate-400">
                          <span>{avatarItem.isCustom ? 'Creado por ti' : 'Origen Literario'}</span>
                          {isSelected && <span className="text-amber-500 font-bold font-mono">EQUIPADO</span>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Bottom Controls */}
            <div className="p-4 border-t border-white/5 flex justify-end items-center bg-stone-950/40 rounded-b-2xl">
              <button
                type="button"
                onClick={() => {
                  setShowAvatarModal(false);
                  setGeneratedSuccessMsg(null);
                }}
                className="px-5 py-2 bg-stone-800 hover:bg-stone-750 text-slate-200 hover:text-white font-bold text-xs rounded-xl transition-colors cursor-pointer"
              >
                Cerrar Galería
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
