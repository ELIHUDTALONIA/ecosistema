import React, { useState, useEffect } from 'react';
import {
  Post,
  Comment,
  BlogArticle,
  Talk,
  ReadingSession,
  LibraryResource,
  PodcastEpisode,
  CopyrightCertificate,
  StoreItem,
  Transaction,
  Toast
} from './types';

// Components
import SocialFeed from './components/SocialFeed';
import BlogSection from './components/BlogSection';
import ReadingClub from './components/ReadingClub';
import InteractiveMuseum from './components/InteractiveMuseum';
import WriterWorkshop from './components/WriterWorkshop';
import CommunityLibrary from './components/CommunityLibrary';
import PodcastPlayer from './components/PodcastPlayer';
import EditorialFormatter from './components/EditorialFormatter';
import StoreWallet from './components/StoreWallet';
import UserProfileSection from './components/UserProfileSection';
import OnboardingRoleSelector, { UserSession } from './components/OnboardingRoleSelector';
import ReaderSpace from './components/ReaderSpace';
import AdminConsole from './components/AdminConsole';
import { LogoNotasAlMargen, EcosDePapelLogo, LaTramaYElDramaLogo } from './components/BrandingLogos';
import AuthScreen from './components/AuthScreen';
import ToastContainer from './components/ToastNotification';
import NotificationCenter from './components/NotificationCenter';
import { AppNotification } from './types';

// Data
import {
  INITIAL_POSTS,
  INITIAL_ARTICLES,
  INITIAL_TALKS,
  INITIAL_SESSIONS,
  MUSEUM_PIECES,
  COMM_RESOURCES,
  PODCAST_EPISODES,
  INITIAL_STORE_ITEMS
} from './data/initialData';

// Icons
import {
  BookOpen,
  MessageSquare,
  Compass,
  PenTool,
  Download,
  Music,
  FileSpreadsheet,
  Coins,
  Library,
  Feather,
  Menu,
  X,
  Sparkles,
  User,
  Heart,
  Sun,
  Moon,
  LogOut,
  LogIn,
  Mail,
  Lock,
  UserPlus
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<
    'social' | 'blog' | 'club' | 'museum' | 'workshop' | 'library' | 'podcast' | 'editorial' | 'store' | 'profile'
  >('social');

  // Sidebar responsive mobile state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // --- STATE WITH LOCAL STORAGE PERSISTENCE ---
  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem('nam_posts');
    return saved ? JSON.parse(saved) : INITIAL_POSTS;
  });

  const [articles, setArticles] = useState<BlogArticle[]>(() => {
    const saved = localStorage.getItem('nam_articles');
    return saved ? JSON.parse(saved) : INITIAL_ARTICLES;
  });

  const [talks, setTalks] = useState<Talk[]>(() => {
    const saved = localStorage.getItem('nam_talks');
    return saved ? JSON.parse(saved) : INITIAL_TALKS;
  });

  const [sessions, setSessions] = useState<ReadingSession[]>(() => {
    const saved = localStorage.getItem('nam_sessions');
    return saved ? JSON.parse(saved) : INITIAL_SESSIONS;
  });

  const [resources, setResources] = useState<LibraryResource[]>(() => {
    const saved = localStorage.getItem('nam_resources');
    return saved ? JSON.parse(saved) : COMM_RESOURCES;
  });

  const [walletBalance, setWalletBalance] = useState<number>(() => {
    const saved = localStorage.getItem('nam_wallet_balance');
    return saved ? Number(saved) : 200; // start with some coins to test
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('nam_transactions');
    return saved ? JSON.parse(saved) : [
      {
        id: 'tx-init',
        type: 'ingreso',
        amount: 200,
        description: 'Bono de bienvenida por fundar tu bitácora de autor ⭐',
        date: new Date().toISOString().substring(0, 10) + ' ' + new Date().toLocaleTimeString()
      }
    ];
  });

  const [unlockedItemIds, setUnlockedItemIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('nam_unlocked_items');
    return saved ? JSON.parse(saved) : [];
  });

  const [savedCertificates, setSavedCertificates] = useState<CopyrightCertificate[]>(() => {
    const saved = localStorage.getItem('nam_certificates');
    return saved ? JSON.parse(saved) : [];
  });

  const [episodes, setEpisodes] = useState<PodcastEpisode[]>(() => {
    const saved = localStorage.getItem('nam_episodes');
    return saved ? JSON.parse(saved) : PODCAST_EPISODES;
  });

  // --- NOTIFICATION STATE INIT WITH LOCAL STORAGE PERSISTENCE ---
  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem('nam_notifications');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'notif-welcome',
        title: '¡Bienvenido al Sello de Depósito! 🎉',
        message: 'Tu cuenta ha sido homologada bajo la protección intelectual del Convenio de Berna de 1886. Explora e inventa libremente.',
        timestamp: 'Hace 5 h',
        type: 'general',
        read: true,
        linkTab: 'profile'
      },
      {
        id: 'notif-reading',
        title: 'Mesa Redonda en Ecos de Papel 📢',
        message: 'Se agendó la charla "El realismo mágico y la soledad de Macondo" coordinada por Eduardo Galeano.',
        timestamp: 'Hace 2 h',
        type: 'club_activity',
        read: false,
        linkTab: 'club'
      }
    ];
  });

  const addNotification = (
    title: string,
    message: string,
    type: AppNotification['type'],
    linkTab?: AppNotification['linkTab'],
    meta?: AppNotification['meta']
  ) => {
    const newNotif: AppNotification = {
      id: 'notif-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      title,
      message,
      timestamp: 'Ahora mismo',
      type,
      read: false,
      linkTab,
      meta
    };

    setNotifications((prev) => [newNotif, ...prev]);

    // Map AppNotification type to Toast types
    let toastType: 'success' | 'coins' | 'download' | 'info' = 'info';
    if (type === 'coins') toastType = 'coins';
    else if (type === 'blog_comment') toastType = 'success';
    else if (type === 'club_activity') toastType = 'info';

    addToast(title, message, toastType);
  };

  const handleMarkNotifRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif))
    );
  };

  const handleMarkAllNotifsRead = () => {
    setNotifications((prev) => prev.map((notif) => ({ ...notif, read: true })));
    addToast('Bandeja Actualizada', 'Se han marcado todas tus alertas como leídas.', 'success');
  };

  const handleClearAllNotifs = () => {
    setNotifications([]);
    addToast('Bandeja Limpia', 'Se ha de-sincronizado todo el historial de notificaciones.', 'info');
  };

  const handleSimulateRealtimeEvent = () => {
    const simulationPool = [
      {
        title: 'Nueva Charla: Pedro Páramo 📢',
        message: 'Ramón Gómez agendó una nueva tertulia en vivo: "Comala y los fantasmas del viento" para discutir con el Club de Lectura.',
        type: 'club_activity' as const,
        tab: 'club' as const,
      },
      {
        title: 'Comentario en tu Bitácora 💬',
        message: 'Sofía Loriente debatió en tu artículo: "Brillante análisis técnico, la elipsis nos exige madurar los silencios de la obra."',
        type: 'blog_comment' as const,
        tab: 'blog' as const,
      },
      {
        title: 'Bono MargenCoins Otorgado 🪙',
        message: '¡Paga de fomento de autoría (+25 MC) depositada por participar con rigor en los foros!',
        type: 'coins' as const,
        tab: 'store' as const,
      },
      {
        title: 'Certificación Obtenida ⚖️',
        message: 'El Sello Colectivo de Depósito de Berna ha verificado que tu borrador de poesía califica para su timbrado digital.',
        type: 'general' as const,
        tab: 'editorial' as const,
      }
    ];

    const randomChoice = simulationPool[Math.floor(Math.random() * simulationPool.length)];

    if (randomChoice.type === 'coins') {
      setWalletBalance((prev) => prev + 25);
      setTransactions((prev) => [
        {
          id: 'tx-' + Date.now(),
          type: 'ingreso',
          amount: 25,
          description: 'Fomento de autoría y participación semanal ⭐',
          date: new Date().toISOString().substring(0, 10) + ' ' + new Date().toLocaleTimeString()
        },
        ...prev
      ]);
    }

    addNotification(
      randomChoice.title,
      randomChoice.message,
      randomChoice.type,
      randomChoice.tab
    );
  };

  // --- THEME STATE: COZY OR DARK ---
  const [theme, setTheme] = useState<'cozy' | 'dark'>(() => {
    const saved = localStorage.getItem('nam_theme');
    return (saved as 'cozy' | 'dark') || 'cozy';
  });

  // --- AUTH STATES ---
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    const saved = localStorage.getItem('nam_is_logged_in');
    return saved ? saved === 'true' : true; 
  });

  const [rememberMe, setRememberMe] = useState<boolean>(() => {
    const saved = localStorage.getItem('nam_remember_me');
    return saved ? saved === 'true' : false;
  });

  const [rememberedEmail, setRememberedEmail] = useState<string>(() => {
    return localStorage.getItem('nam_remembered_email') || '';
  });

  const [userSession, setUserSession] = useState<UserSession>(() => {
    const saved = localStorage.getItem('nam_user_session');
    return saved ? JSON.parse(saved) : {
      role: 'Escritor',
      tier: 'Free',
      username: 'autor_almargen',
      name: 'Autor Al Margen',
      coins: 200
    };
  });

  const [customBooks, setCustomBooks] = useState<any[]>(() => {
    const saved = localStorage.getItem('nam_custom_books');
    return saved ? JSON.parse(saved) : [];
  });

  // --- TOAST NOTIFICATIONS STATE ---
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = (title: string, message: string, type: Toast['type']) => {
    const newToast: Toast = {
      id: 'toast-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      title,
      message,
      type
    };
    setToasts((prev) => [...prev, newToast]);
  };

  const handleDismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Sync theme
  useEffect(() => {
    localStorage.setItem('nam_theme', theme);
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Sync login & memory
  useEffect(() => {
    localStorage.setItem('nam_is_logged_in', isLoggedIn ? 'true' : 'false');
  }, [isLoggedIn]);

  useEffect(() => {
    localStorage.setItem('nam_remember_me', rememberMe ? 'true' : 'false');
  }, [rememberMe]);

  // Save states on change
  useEffect(() => {
    localStorage.setItem('nam_user_session', JSON.stringify(userSession));
  }, [userSession]);

  useEffect(() => {
    localStorage.setItem('nam_custom_books', JSON.stringify(customBooks));
  }, [customBooks]);

  useEffect(() => {
    localStorage.setItem('nam_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('nam_articles', JSON.stringify(articles));
  }, [articles]);

  useEffect(() => {
    localStorage.setItem('nam_talks', JSON.stringify(talks));
  }, [talks]);

  useEffect(() => {
    localStorage.setItem('nam_sessions', JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    localStorage.setItem('nam_resources', JSON.stringify(resources));
  }, [resources]);

  useEffect(() => {
    localStorage.setItem('nam_wallet_balance', walletBalance.toString());
  }, [walletBalance]);

  useEffect(() => {
    localStorage.setItem('nam_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('nam_unlocked_items', JSON.stringify(unlockedItemIds));
  }, [unlockedItemIds]);

  useEffect(() => {
    localStorage.setItem('nam_certificates', JSON.stringify(savedCertificates));
  }, [savedCertificates]);

  useEffect(() => {
    localStorage.setItem('nam_episodes', JSON.stringify(episodes));
  }, [episodes]);

  useEffect(() => {
    localStorage.setItem('nam_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // --- REAL-TIME INTUITIVE BACKGROUND EVENT STENCIL ---
  useEffect(() => {
    const interval = setInterval(() => {
      const simulationPool = [
        {
          title: 'Charla en Ecos de Papel 📢',
          message: 'Lucas M. agendó una nueva tertulia: "Alineaciones fantásticas en Cortázar" bajo el amparo de "Ecos de Papel". ¡Discusión abierta!',
          type: 'club_activity' as const,
          tab: 'club' as const,
        },
        {
          title: 'Nuevo Comentario en la Bitácora 💬',
          message: 'Elena Rostova ha comentado en un artículo: "Comprender la elipsis es deparar al lector el placer sublime de la co-creación literaria."',
          type: 'blog_comment' as const,
          tab: 'blog' as const,
        },
        {
          title: 'Certificado de Autores de Berna ⚖️',
          message: 'La cámara estatal del Convenio de Berna ha timbrado digitalmente tu nuevo manuscrito de novela de ciencia ficción.',
          type: 'general' as const,
          tab: 'editorial' as const,
        },
        {
          title: 'Bono Especial por Actividad 🪙',
          message: '¡MargenCoins otorgadas (+25 MC) por tu fomento y participación activa en los foros de "Notas al Margen"!',
          type: 'coins' as const,
          tab: 'store' as const,
        }
      ];

      const choice = simulationPool[Math.floor(Math.random() * simulationPool.length)];

      if (choice.type === 'coins') {
        setWalletBalance((prev) => prev + 25);
        setTransactions((prev) => [
          {
            id: 'tx-gen-' + Date.now(),
            type: 'ingreso',
            amount: 25,
            description: 'Bono por participación activa en foros 🪙',
            date: new Date().toISOString().substring(0, 10) + ' ' + new Date().toLocaleTimeString()
          },
          ...prev
        ]);
      }

      addNotification(choice.title, choice.message, choice.type, choice.tab);
    }, 65000); // Trigger every 65 seconds

    return () => clearInterval(interval);
  }, []);

  // Handle global toast notifications requested by modular sub-components
  useEffect(() => {
    const handleToastEvent = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        const { title, message, type } = customEvent.detail;
        addToast(title || 'Notificación', message || '', type || 'success');
      }
    };

    window.addEventListener('nam_add_toast', handleToastEvent);
    return () => {
      window.removeEventListener('nam_add_toast', handleToastEvent);
    };
  }, []);

  // --- WALLET UTILITIES ---
  const addTransaction = (type: 'ingreso' | 'gasto', amount: number, description: string) => {
    const dateStr = new Date().toISOString().substring(0, 10) + ' ' + new Date().toLocaleTimeString();
    const newTx: Transaction = {
      id: 'tx-' + Date.now(),
      type,
      amount,
      description,
      date: dateStr
    };
    setTransactions((prev) => [newTx, ...prev]);

    if (type === 'ingreso') {
      setWalletBalance((prev) => prev + amount);
    } else {
      setWalletBalance((prev) => Math.max(0, prev - amount));
    }
  };

  const handlePayCoins = (amount: number, description: string): boolean => {
    if (walletBalance < amount) return false;
    addTransaction('gasto', amount, description);
    return true;
  };

  const handleGrantCoins = (amount: number, reason: string) => {
    addTransaction('ingreso', amount, reason);
    addToast('¡MargenCoins Recibidas! 🪙', `Has obtenido ${amount} MC: ${reason}`, 'coins');
  };

  // --- FEED ACTIONS ---
  const handleAddPost = (content: string) => {
    const newPost: Post = {
      id: 'post-' + Date.now(),
      author: {
        name: userSession.name,
        handle: userSession.username,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
        role: userSession.role
      },
      content,
      timestamp: 'Ahora mismo',
      likes: 0,
      comments: []
    };
    setPosts((prev) => [newPost, ...prev]);
    // Reward for active contribution
    handleGrantCoins(5, 'Anotación compartida en la red de escritores ✍️');
  };

  const handleLikePost = (postId: string) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          const isLiked = post.likedByMe;
          return {
            ...post,
            likes: isLiked ? post.likes - 1 : post.likes + 1,
            likedByMe: !isLiked
          };
        }
        return post;
      })
    );
  };

  const handleAddComment = (postId: string, commentContent: string) => {
    const newComment: Comment = {
      id: 'comm-' + Date.now(),
      author: 'Tú (Autor Al Margen)',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
      content: commentContent,
      timestamp: 'Ahora'
    };

    setPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            comments: [...post.comments, newComment]
          };
        }
        return post;
      })
    );
  };

  // --- BLOG ACTIONS ---
  const handleLikeArticle = (articleId: string) => {
    setArticles((prev) =>
      prev.map((art) => {
        if (art.id === articleId) {
          return { ...art, likes: art.likes + 1 };
        }
        return art;
      })
    );
  };

  const handleAddBlogComment = (articleId: string, commentContent: string) => {
    const newComm: Comment = {
      id: 'bc-' + Date.now(),
      author: 'Tú (Autor Al Margen)',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
      content: commentContent,
      timestamp: 'Ahora mismo'
    };

    const targetArticle = articles.find((a) => a.id === articleId);
    const title = targetArticle ? targetArticle.title : 'artículo';

    setArticles((prev) =>
      prev.map((art) => {
        if (art.id === articleId) {
          return {
            ...art,
            commentsList: [newComm, ...art.commentsList],
            commentsCount: art.commentsCount + 1
          };
        }
        return art;
      })
    );

    addNotification(
      'Comentario Publicado 💬',
      `Has añadido tu análisis al artículo "${title}" con éxito de forma síncrona.`,
      'blog_comment',
      'blog',
      { articleId, articleTitle: title, commentId: newComm.id }
    );
  };

  const handleAddBlogArticle = (title: string, excerpt: string, content: string, category: string, scheduledDate?: string) => {
    if (userSession.role !== 'Administrador') {
      addToast('Autorización Requerida', 'Solo las cuentas con rol de Administrador pueden publicar columnas.', 'info');
      return;
    }

    const newArt: BlogArticle = {
      id: 'art-' + Date.now(),
      title,
      excerpt,
      content,
      author: userSession.name,
      role: userSession.role + ' Al Margen',
      date: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }),
      readTime: `${Math.max(1, Math.ceil(content.split(' ').length / 150))} min read`,
      category,
      likes: 0,
      commentsCount: 0,
      commentsList: [],
      scheduledDate
    };

    setArticles((prev) => [newArt, ...prev]);

    setWalletBalance((prev) => prev + 15);
    setTransactions((prev) => [
      {
        id: 'tx-art-' + Date.now(),
        type: 'ingreso',
        amount: 15,
        description: scheduledDate
          ? `Bono por programar columna de opinión: "${title}" (Fecha: ${scheduledDate}) ✍️`
          : `Bono por publicar columna de opinión: "${title}" ✍️`,
        date: new Date().toISOString().substring(0, 10) + ' ' + new Date().toLocaleTimeString()
      },
      ...prev
    ]);

    const formattedSchedDate = scheduledDate
      ? new Date(scheduledDate + 'T00:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })
      : null;

    addNotification(
      scheduledDate ? 'Columna Programada 🗓️' : 'Columna Publicada ✍️',
      scheduledDate
        ? `Tu artículo "${title}" se programó con éxito para el ${formattedSchedDate}. ¡Ganaste +15 MC!`
        : `Tu artículo "${title}" ya está visible para toda la prensa comunitaria. ¡Ganaste +15 MC!`,
      'general',
      'blog',
      { articleId: newArt.id, articleTitle: title }
    );

    // Simulated community comment arrives in precisely 8 seconds
    setTimeout(() => {
      const commentators = [
        { name: 'Gabriel Al Margen', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150' },
        { name: 'Sofía Loriente', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150' },
        { name: 'Julieta Valenzuela', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150' },
        { name: 'Marcos Benítez', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150' }
      ];
      const reviews = [
        '¡Sencillamente brillante! Me encanta la profundidad analítica y la limpieza de tus argumentos.',
        'Totalmente de acuerdo. Esta perspectiva aclara la elipsis de forma maravillosa.',
        'Excelente lectura para arrancar la semana. Esperando con ansias la siguiente columna.',
        'Tu artículo eleva muchísimo el nivel de este rincón editorial. ¡Un fuerte abrazo!'
      ];

      const idx = Math.floor(Math.random() * commentators.length);
      const commenter = commentators[idx];
      const review = reviews[Math.floor(Math.random() * reviews.length)];

      const simulatedComment: Comment = {
        id: 'bcs-' + Date.now(),
        author: commenter.name,
        avatar: commenter.avatar,
        content: review,
        timestamp: 'Ahora mismo'
      };

      setArticles((prevArticles) =>
        prevArticles.map((art) => {
          if (art.id === newArt.id) {
            return {
              ...art,
              commentsList: [simulatedComment, ...art.commentsList],
              commentsCount: art.commentsCount + 1
            };
          }
          return art;
        })
      );

      addNotification(
        'Nuevo comentario en tu artículo 💬',
        `¡${commenter.name} comentó en tu columna "${title}": "${review}"!`,
        'blog_comment',
        'blog',
        {
          articleId: newArt.id,
          articleTitle: title,
          commentId: simulatedComment.id,
          authorName: commenter.name,
          commentContent: review
        }
      );
    }, 8000);
  };

  // --- BOOK CLUB ACTIONS ---
  const handleAddTalk = (talkData: Omit<Talk, 'id' | 'participants'>) => {
    const newTalk: Talk = {
      ...talkData,
      id: 'talk-' + Date.now(),
      participants: 1
    };
    setTalks((prev) => [newTalk, ...prev]);

    addNotification(
      'Tertulia Agendada 📢',
      `Se ha creado tu charla sobre "${newTalk.bookTitle}" ("${newTalk.title}") en el Club Ecos de Papel.`,
      'club_activity',
      'club',
      { talkId: newTalk.id }
    );
  };

  const handleAddSession = (sessData: Omit<ReadingSession, 'id' | 'status'>) => {
    const newSess: ReadingSession = {
      ...sessData,
      id: 'sess-' + Date.now(),
      status: 'Programada'
    };
    setSessions((prev) => [newSess, ...prev]);

    addNotification(
      'Sesión Programada 🎙️',
      `Sesión colectiva para "${newSess.bookTitle}" programada en Discord para toda la comunidad.`,
      'club_activity',
      'club',
      { sessionId: newSess.id }
    );
  };

  // --- PODCAST ACTIONS ---
  const handleAddPodcastEpisode = (title: string, episodeNumber: number, duration: string, publishedAt: string, description: string, spotifyUrl: string) => {
    if (userSession.role !== 'Administrador') {
      addToast('Autorización Requerida', 'Solo las cuentas con rol de Administrador pueden subir podcast.', 'info');
      return;
    }
    const newEp: PodcastEpisode = {
      id: 'ep-' + Date.now(),
      title,
      episodeNumber,
      duration,
      publishedAt,
      description,
      spotifyUrl
    };
    setEpisodes((prev) => [newEp, ...prev]);
    
    addToast('🎙️ ¡Nuevo Episodio!', `Se ha publicado el episodio #${episodeNumber} con éxito.`, 'success');
    addNotification(
      'Nuevo Episodio del Podcast 🎙️',
      `Misael publicó el episodio #${episodeNumber}: "${title}". ¡Escúchalo ya en nuestro rincón acústico!`,
      'general',
      'podcast'
    );
  };

  // --- LIBRARY ACTIONS ---
  const handleDownloadResource = (resourceId: string, cost: number): boolean => {
    const resource = resources.find((r) => r.id === resourceId);
    const title = resource ? resource.title : 'Recurso de Biblioteca';
    const size = resource ? resource.fileSize : 'PDF';

    if (cost === 0) {
      setResources((prev) =>
        prev.map((r) => (r.id === resourceId ? { ...r, downloadCount: r.downloadCount + 1 } : r))
      );
      addToast('Recurso Descargado 📥', `Descarga exitosa de "${title}" (${size}).`, 'download');
      return true;
    }

    if (walletBalance < cost) return false;

    // Deduct coins
    const paid = handlePayCoins(cost, `Descarga de recurso premium en la Biblioteca 📥`);
    if (paid) {
      setResources((prev) =>
        prev.map((r) => (r.id === resourceId ? { ...r, downloadCount: r.downloadCount + 1 } : r))
      );
      addToast('Recurso Descargado 📥', `Descarga exitosa de "${title}" (${size}). Deducidas ${cost} MC de tu firma.`, 'download');
      return true;
    }
    return false;
  };

  const handleAddResource = (resData: Omit<LibraryResource, 'id' | 'downloadCount'>) => {
    const newRes: LibraryResource = {
      ...resData,
      id: 'res-' + Date.now(),
      downloadCount: 0
    };
    setResources((prev) => [newRes, ...prev]);
    // Reward for active contribution
    handleGrantCoins(40, 'Recurso didáctico donado a la comunidad de autores 🎒');
  };

  // --- STORE ACTIONS ---
  const handleBuyItem = (itemId: string, price: number) => {
    if (walletBalance < price) return;
    const item = INITIAL_STORE_ITEMS.find((s) => s.id === itemId);
    if (!item) return;

    handlePayCoins(price, `Adquisición en la Tienda: "${item.name}" 🛍️`);
    setUnlockedItemIds((prev) => [...prev, itemId]);
  };

  if (!isLoggedIn) {
    return (
      <AuthScreen
        rememberMe={rememberMe}
        rememberedEmail={rememberedEmail}
        theme={theme}
        onThemeToggle={() => setTheme(theme === 'cozy' ? 'dark' : 'cozy')}
        onLoginSuccess={(name, username, role) => {
          setUserSession({
            name,
            username,
            role,
            tier: role === 'Escritor' ? 'Premium de Autor' : 'Lector de Oro',
            coins: walletBalance
          });
          setIsLoggedIn(true);
          handleGrantCoins(100, `¡Bienvenido al ecosistema literario, @${username}! 🌟`);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#0c0d10] text-slate-300 font-sans flex flex-col md:flex-row antialiased selection:bg-amber-500/20">
      
      {/* Mobile Header bar */}
      <div className="md:hidden bg-[#111419] border-b border-white/5 p-4 flex justify-between items-center z-40 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-[#FAF6F0] border border-[#E2D5C3] rounded-lg flex items-center justify-center shadow-sm select-none p-0.5 overflow-hidden">
            <LogoNotasAlMargen className="w-[112%] h-[112%] p-0 shrink-0 text-amber-600" />
          </div>
          <span className="font-serif font-bold text-base text-slate-100 tracking-tight" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Notas al Margen</span>
        </div>
        
        <div className="flex items-center gap-3">
          {/* Quick wallet watch in Mobile view with Elegant pill theme */}
          <div className="flex items-center bg-black/40 rounded-full px-2.5 py-1 border border-white/5 text-xs">
            <div className="w-3.5 h-3.5 bg-amber-400 rounded-full flex items-center justify-center mr-1.5 shadow-[0_0_6px_rgba(251,191,36,0.4)]">
              <span className="text-[7px] text-black font-bold font-mono">C</span>
            </div>
            <span className="font-mono text-amber-200 font-bold">{walletBalance} M</span>
          </div>

          <NotificationCenter
            notifications={notifications}
            onMarkRead={handleMarkNotifRead}
            onMarkAllRead={handleMarkAllNotifsRead}
            onClearAll={handleClearAllNotifs}
            onNotificationClick={(tab) => {
              setActiveTab(tab);
              setMobileMenuOpen(false);
            }}
            onSimulateEvent={handleSimulateRealtimeEvent}
          />

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-stone-300 p-1 hover:text-white transition-colors"
            id="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* SIDEBAR NAVIGATION PANEL (DRAWER ON MOBILE, FIXED RAIL ON DESKTOP) */}
      <aside
        className={`fixed md:sticky top-0 left-0 h-screen w-[260px] bg-[#0f1217] border-r border-white/5 flex flex-col justify-between z-50 transition-transform duration-300 shrink-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="flex flex-col flex-1 p-4 overflow-y-auto space-y-4">
          {/* Main Logo brand name matching Elegant Design Style exactly */}
          <div className="hidden md:block border-b border-white/5 pb-2">
            <LogoNotasAlMargen className="w-full -my-4" />
          </div>

          {/* Quick profile HUD styled cleanly with theme and sign-out controls */}
          <div 
            onClick={() => setActiveTab('profile')}
            className="bg-[#161a21]/80 hover:bg-[#161a21] border border-white/5 p-3.5 rounded-xl flex items-center gap-3 cursor-pointer transition-colors group"
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
                alt="Your Avatar"
                referrerPolicy="no-referrer"
                className="w-9 h-9 rounded-full object-cover border border-white/10 group-hover:border-amber-500/50 transition-colors"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border border-[#0f1217] rounded-full" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-xs font-bold text-slate-100 block group-hover:text-amber-400 truncate transition-colors">{userSession.name}</span>
              <span className="text-[9px] text-slate-400 font-mono bg-[#0c0d10] px-1.5 py-0.5 rounded border border-white/5 mt-0.5 inline-block capitalize">
                {userSession.role} &bull; {userSession.tier} 👑
              </span>
            </div>
          </div>

          {/* Quick HUD controls matching User Theme Mode and Login session requirements */}
          <div className="grid grid-cols-2 gap-2 mt-1">
            {/* Theme Toggle Button */}
            <button
              onClick={() => setTheme((t) => (t === 'cozy' ? 'dark' : 'cozy'))}
              className="flex items-center justify-center gap-1.5 py-2 px-2.5 bg-[#FAF6F0] dark:bg-[#161a21]/60 hover:bg-[#FFFDFB] dark:hover:bg-[#161a21] border border-[#E2D5C3] dark:border-white/5 rounded-xl text-[11px] text-[#2C241E] dark:text-slate-300 hover:text-amber-500 dark:hover:text-amber-400 transition-all cursor-pointer select-none"
              title="Alternar Modo Oscuro o Normal"
            >
              {theme === 'cozy' ? (
                <>
                  <Moon className="w-3.5 h-3.5 text-amber-500" />
                  <span className="font-semibold">Oscuro</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                  <span className="font-semibold">Normal</span>
                </>
              )}
            </button>

            {/* Logout Button */}
            <button
              onClick={() => {
                setIsLoggedIn(false);
                setActiveTab('social');
              }}
              className="flex items-center justify-center gap-1.5 py-2 px-2.5 bg-[#FAF6F0] dark:bg-[#161a21]/60 hover:bg-rose-50 dark:hover:bg-red-950/20 text-rose-700 dark:text-slate-400 hover:text-rose-600 dark:hover:text-red-400 border border-[#E2D5C3] dark:border-white/5 hover:border-rose-450 dark:hover:border-red-500/20 rounded-xl text-[11px] transition-all cursor-pointer select-none"
              title="Cerrar la sesión de usuario"
            >
              <LogOut className="w-3.5 h-3.5 stroke-2 text-rose-500" />
              <span className="font-semibold">Salir</span>
            </button>
          </div>

          {/* Navigation link listings */}
          <nav className="space-y-1 font-sans text-xs flex-1">
            <span className="text-[10px] uppercase tracking-wider text-slate-500 px-3 mb-2 font-bold block">Círculos Sociales</span>
            <button
              onClick={() => {
                setActiveTab('onboarding');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-left cursor-pointer ${
                activeTab === 'onboarding'
                  ? 'bg-gradient-to-r from-orange-950/40 to-orange-900/40 text-amber-300 font-semibold border-l-2 border-amber-500'
                  : 'text-amber-200/90 hover:text-white hover:bg-white/5'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
              <span>Registro y Licencias 🪪</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('profile');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-left cursor-pointer ${
                activeTab === 'profile'
                  ? 'bg-white/5 text-white font-semibold border-l-2 border-orange-500'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
              }`}
            >
              <User className="w-4 h-4 text-orange-500" />
              <span>Ficha de Autor (Perfil)</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('social');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-left cursor-pointer ${
                activeTab === 'social'
                  ? 'bg-white/5 text-white font-semibold border-l-2 border-orange-500'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
              }`}
            >
              <MessageSquare className="w-4 h-4 text-orange-500" />
              <span>Red de Escritores</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('blog');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-left cursor-pointer ${
                activeTab === 'blog'
                  ? 'bg-white/5 text-white font-semibold border-l-2 border-orange-500'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
              }`}
            >
              <BookOpen className="w-4 h-4 text-orange-500" />
              <span>La Trama y el Drama (Blog)</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('club');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-left cursor-pointer ${
                activeTab === 'club'
                  ? 'bg-white/5 text-white font-semibold border-l-2 border-orange-500'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
              }`}
            >
              <Library className="w-4 h-4 text-teal-400" />
              <span>Club: Ecos de Papel</span>
            </button>

            <span className="text-[10px] uppercase tracking-wider text-slate-500 px-3 mt-4 mb-2 font-bold block">Espacios de Culto</span>
            
            <button
              onClick={() => {
                setActiveTab('readerspace');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-left cursor-pointer ${
                activeTab === 'readerspace'
                  ? 'bg-white/5 text-emerald-400 font-semibold border-l-2 border-emerald-500'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
              }`}
            >
              <BookOpen className="w-4 h-4 text-emerald-400" />
              <span>Espacio de Lectores 📖</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('museum');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-left cursor-pointer ${
                activeTab === 'museum'
                  ? 'bg-white/5 text-white font-semibold border-l-2 border-orange-500'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
              }`}
            >
              <Compass className="w-4 h-4 text-emerald-400" />
              <span>Museo de Marginalias</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('workshop');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-left cursor-pointer ${
                activeTab === 'workshop'
                  ? 'bg-white/5 text-white font-semibold border-l-2 border-orange-500'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
              }`}
            >
              <PenTool className="w-4 h-4 text-violet-400" />
              <span>Taller de Escritores</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('library');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-left cursor-pointer ${
                activeTab === 'library'
                  ? 'bg-white/5 text-white font-semibold border-l-2 border-orange-500'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
              }`}
            >
              <Download className="w-4 h-4 text-orange-500" />
              <span>Biblioteca Comunitaria</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('podcast');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-left cursor-pointer ${
                activeTab === 'podcast'
                  ? 'bg-white/5 text-white font-semibold border-l-2 border-orange-500'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
              }`}
            >
              <Music className="w-4 h-4 text-blue-400" />
              <span>Podcast "Al Margen"</span>
            </button>

            <span className="text-[10px] uppercase tracking-wider text-slate-500 px-3 mt-4 mb-2 font-bold block">Tinte Legal</span>

            <button
              onClick={() => {
                setActiveTab('editorial');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-left cursor-pointer ${
                activeTab === 'editorial'
                  ? 'bg-white/5 text-white font-semibold border-l-2 border-orange-500'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
              }`}
            >
              <FileSpreadsheet className="w-4 h-4 text-indigo-400" />
              <span>Maquetación & Berna</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('store');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-left cursor-pointer ${
                activeTab === 'store'
                  ? 'bg-white/5 text-white font-semibold border-l-2 border-orange-500'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
              }`}
            >
              <Coins className="w-4 h-4 text-amber-400" />
              <span>Tienda & Cartera</span>
            </button>

            <span className="text-[10px] uppercase tracking-wider text-slate-500 px-3 mt-4 mb-2 font-bold block">Gabinete Rector</span>

            <button
              onClick={() => {
                setActiveTab('adminpanel');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-left cursor-pointer ${
                activeTab === 'adminpanel'
                  ? 'bg-white/5 text-amber-400 font-semibold border-l-2 border-red-500'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
              }`}
            >
              <Feather className="w-4 h-4 text-red-500" />
              <span>Panel de Control ⚙️</span>
            </button>
          </nav>

          {/* Elegant Sidebar Promo Card matching Design HTML exactly */}
          <div className="mt-auto pt-4 border-t border-white/5">
            <div className="bg-gradient-to-r from-orange-950/40 to-orange-900/10 p-3.5 rounded-xl border border-orange-500/20 space-y-2">
              <p className="text-[10px] tracking-widest text-orange-400 font-mono font-bold uppercase">MAQUETA EDITORIAL</p>
              <p className="text-[10px] text-slate-400 leading-normal">Genera tu obra blindada con registro de autor instantáneo.</p>
              <button 
                onClick={() => {
                  setActiveTab('editorial');
                  setMobileMenuOpen(false);
                }}
                className="w-full py-1.5 bg-orange-600 hover:bg-orange-500 text-white text-[10px] font-bold rounded-lg transition-colors cursor-pointer"
              >
                Maquetar Borrador
              </button>
            </div>
          </div>
        </div>

        {/* Brand footer copyright info */}
        <div className="p-5 border-t border-white/5 font-mono text-[9px] text-slate-600 space-y-1">
          <p>© 2026 Notas al Margen.</p>
          <p>Licencia Berna Unificada IP-88.</p>
        </div>
      </aside>

      {/* MAIN CONTENT CANVAS AREA */}
      <main className="flex-1 min-w-0 bg-[#0c0d10] flex flex-col overflow-y-auto">
        
        {/* Desktop Header bar with real-time stats and credit tracker */}
        <header className="hidden md:flex justify-between items-center px-8 py-4 bg-[#111419] border-b border-white/5 shrink-0 font-sans">
          <div>
            <h2 className="font-serif text-lg font-bold text-slate-100 uppercase tracking-tight">
              {activeTab === 'profile' && 'Perfil de Escritor & Certificados'}
              {activeTab === 'onboarding' && 'Membresías Literarias & Roles de Identidad'}
              {activeTab === 'readerspace' && 'Santuario de Lectores: Espacio de Lectura'}
              {activeTab === 'adminpanel' && 'Gabinete Rector: Panel Administrativo de Control'}
              {activeTab === 'social' && 'Red Social: Anotaciones Activas'}
              {activeTab === 'blog' && 'Prensa: La Trama y el Drama'}
              {activeTab === 'club' && 'Club de Lectura: Ecos de Papel'}
              {activeTab === 'museum' && 'Interactividad: Museo de Marginalia'}
              {activeTab === 'workshop' && 'El Taller Creativo de Escritura'}
              {activeTab === 'library' && 'Biblioteca: PDFs y Plantillas de Co-autoría'}
              {activeTab === 'podcast' && 'Estación Acústica: Podcast Notas al Margen'}
              {activeTab === 'editorial' && 'Maquetador & Blindaje del Derecho Autoral'}
              {activeTab === 'store' && 'Tienda Cultural & Cartera Legal'}
            </h2>
            <p className="text-[10px] text-slate-500 mt-0.5">
              Administración unificada de Notas al Margen &bull; Monedas sincronizadas
            </p>
          </div>

          {/* Quick HUD tracker in Header matching Design HTML plumas counter closely */}
          <div className="flex gap-4 items-center">
            {/* Realtime Notification Center */}
            <NotificationCenter
              notifications={notifications}
              onMarkRead={handleMarkNotifRead}
              onMarkAllRead={handleMarkAllNotifsRead}
              onClearAll={handleClearAllNotifs}
              onNotificationClick={(tab) => setActiveTab(tab)}
              onSimulateEvent={handleSimulateRealtimeEvent}
            />

            {/* Desktop Theme Switcher */}
            <button
              onClick={() => setTheme((t) => (t === 'cozy' ? 'dark' : 'cozy'))}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FAF6F0] dark:bg-black/40 hover:bg-[#FFFDFB] dark:hover:bg-black/60 border border-[#E2D5C3] dark:border-white/5 rounded-full text-xs text-[#2C241E] dark:text-slate-200 hover:text-amber-500 transition-colors cursor-pointer"
            >
              {theme === 'cozy' ? (
                <>
                  <Moon className="w-3.5 h-3.5 text-amber-500" />
                  <span>Modo Oscuro</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span>Modo Normal</span>
                </>
              )}
            </button>

            <button
              onClick={() => setActiveTab('store')}
              className="flex items-center bg-black/40 hover:bg-black/60 border border-white/5 rounded-full px-4 py-2 transition-colors cursor-pointer"
            >
              <div className="w-4 h-4 bg-amber-400 rounded-full flex items-center justify-center mr-2 shadow-[0_0_8px_rgba(251,191,36,0.4)]">
                <span className="text-[8px] text-black font-bold font-mono">C</span>
              </div>
              <span className="text-xs font-mono font-bold text-amber-200">
                {walletBalance} MargenCoins
              </span>
            </button>

            {/* Desktop logout Quick button */}
            <button
              onClick={() => {
                setIsLoggedIn(false);
                setActiveTab('social');
              }}
              className="flex items-center justify-center p-2 rounded-full border border-[#E2D5C3] dark:border-white/5 bg-[#FAF6F0] dark:bg-black/40 text-rose-500 hover:bg-rose-50 dark:hover:bg-red-950/20 hover:text-rose-600 transition-colors cursor-pointer"
              title="Cerrar Sesión de Usuario"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Dynamic Inner views container */}
        <div className="flex-1 p-6 md:p-8">
          
          {activeTab === 'profile' && (
            <UserProfileSection
              onEarnCoins={handleGrantCoins}
              articles={articles}
              onArticlesChange={setArticles}
            />
          )}

          {activeTab === 'onboarding' && (
            <OnboardingRoleSelector
              currentSession={userSession}
              onSessionChange={(updated) => {
                setUserSession(updated);
                handleGrantCoins(30, `Registrado con éxito como ${updated.role} (Categoría: ${updated.tier}) 🪪`);
              }}
            />
          )}

          {activeTab === 'readerspace' && (
            <ReaderSpace
              userTier={userSession.tier}
              onEarnCoins={handleGrantCoins}
              customBooks={customBooks}
              userRole={userSession.role}
            />
          )}

          {activeTab === 'adminpanel' && (
            <AdminConsole
              activePremiumBooks={customBooks}
              onAddPremiumBook={(title, content, author) => {
                const parts = content.split('\n\n').filter(Boolean);
                const newBook = {
                  id: 'custom-' + Date.now(),
                  title,
                  author,
                  content: parts.length > 0 ? parts : [content]
                };
                setCustomBooks((prev) => [newBook, ...prev]);
                handleGrantCoins(60, `¡Obra "${title}" publicada bajo Convenio de Berna para Lectores! 📚`);
              }}
              onGrantCoinsToUser={(username, amount, reason) => {
                handleGrantCoins(amount, `Premio de administración para @${username}: ${reason} 🪙`);
              }}
            />
          )}

          {activeTab === 'social' && (
            <SocialFeed
              posts={posts}
              onAddPost={handleAddPost}
              onLikePost={handleLikePost}
              onAddComment={handleAddComment}
              userRole="Escritor"
              currentUserHandle={userSession.username}
            />
          )}

          {activeTab === 'blog' && (
            <BlogSection
              articles={articles}
              onLikeArticle={handleLikeArticle}
              onAddBlogComment={handleAddBlogComment}
              onAddArticle={handleAddBlogArticle}
              userRole={userSession.role}
            />
          )}

          {activeTab === 'club' && (
            <ReadingClub
              talks={talks}
              sessions={sessions}
              onAddTalk={handleAddTalk}
              onAddSession={handleAddSession}
              userRole={userSession.role}
            />
          )}

          {activeTab === 'museum' && (
            <InteractiveMuseum
              pieces={MUSEUM_PIECES}
              onEarnCoins={handleGrantCoins}
            />
          )}

          {activeTab === 'workshop' && (
            <WriterWorkshop
              hasUnlockedPrompts={unlockedItemIds.includes('taller-creative-prompts')}
              onEarnCoins={handleGrantCoins}
            />
          )}

          {activeTab === 'library' && (
            <CommunityLibrary
              resources={resources}
              walletBalance={walletBalance}
              onDownloadResource={handleDownloadResource}
              onAddResource={handleAddResource}
            />
          )}

          {activeTab === 'podcast' && (
            <PodcastPlayer
              episodes={episodes}
              onAddEpisode={handleAddPodcastEpisode}
              userRole={userSession.role}
            />
          )}

          {activeTab === 'editorial' && (
            <EditorialFormatter
              unlockedSkins={unlockedItemIds}
              storeSkins={INITIAL_STORE_ITEMS.filter((i) => i.category === 'Skins')}
              walletBalance={walletBalance}
              onPayCoins={handlePayCoins}
              savedCertificates={savedCertificates}
              onAddCertificate={(c) => {
                setSavedCertificates((prev) => [c, ...prev]);
                addToast(
                  '¡Maquetación Completada! 📖',
                  `La obra "${c.title}" se ha procesado con éxito para KDP y blindado bajo el Convenio de Berna.`,
                  'layout'
                );
              }}
            />
          )}

          {activeTab === 'store' && (
            <StoreWallet
              walletBalance={walletBalance}
              transactions={transactions}
              storeItems={INITIAL_STORE_ITEMS}
              unlockedItemIds={unlockedItemIds}
              onBuyItem={handleBuyItem}
              onGrantCoins={handleGrantCoins}
            />
          )}
        </div>
      </main>

      {/* Behind cover mobile click drawer background blocker */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
        />
      )}

      {/* Persistent global toast alerts */}
      <ToastContainer toasts={toasts} onDismiss={handleDismissToast} />
    </div>
  );
}
