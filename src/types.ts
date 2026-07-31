export interface Post {
  id: string;
  author: {
    name: string;
    avatar: string;
    role: 'Escritor' | 'Lector' | 'Editor' | 'Administrador';
    handle: string;
  };
  content: string;
  timestamp: string;
  likes: number;
  comments: Comment[];
  likedByMe?: boolean;
}

export interface Comment {
  id: string;
  author: string;
  avatar: string;
  content: string;
  timestamp: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  role: string;
  date: string;
  readTime: string;
  category: string;
  likes: number;
  commentsCount: number;
  commentsList: Comment[];
  scheduledDate?: string;
}

export interface Talk {
  id: string;
  title: string;
  bookTitle: string;
  author: string;
  description: string;
  host: string;
  participants: number;
  dateStr: string;
}

export interface ReadingSession {
  id: string;
  bookTitle: string;
  hostName: string;
  discordLink: string;
  timeLatam: string;  // e.g., "16:00 (GMT-5 / CDMX / Bogotá)"
  timeSpain: string;  // e.g., "23:00 (GMT+2 / Madrid)"
  currentChapter: string;
  status: 'Programada' | 'En Vivo' | 'Finalizada';
}

export interface MuseumPiece {
  id: string;
  title: string;
  author: string;
  period: string;
  description: string;
  annotatedExcerpt: string;
  marginaliaNote: string;
  curatorNote: string;
  imageUrl: string;
}

export interface LibraryResource {
  id: string;
  title: string;
  description: string;
  category: 'Plantillas' | 'Guías KDP' | 'Contratos' | 'Manuales';
  fileSize: string;
  downloadCount: number;
  author: string;
  coinsCost: number; // For download or free (0)
}

export interface PodcastEpisode {
  id: string;
  title: string;
  episodeNumber: number;
  duration: string;
  publishedAt: string;
  audioUrl?: string; // Simulator track
  description: string;
  spotifyUrl: string;
}

export interface CopyrightCertificate {
  id: string;
  title: string;
  authorName: string;
  timestamp: string;
  hash: string;
  berneCompliance: string;
  amazonKDPCompliance: string;
  licenseCode: string;
}

export interface MockupSetup {
  pageSize: 'A5' | '6x9' | 'Letter';
  margins: 'Estrecho (0.5")' | 'Estándar (0.75")' | 'Ancho (1.0")';
  fontFamily: 'Garamond' | 'Times New Roman' | 'Baskerville';
  fontSize: '11pt' | '12pt' | '14pt';
  lineSpacing: 'Sencillo' | '1.15' | '1.5';
}

export interface StoreItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Skins' | 'Taller' | 'Maquetación';
  imageUrl: string;
  accentClass: string;
  isUnlocked?: boolean;
}

export interface Transaction {
  id: string;
  type: 'ingreso' | 'gasto';
  amount: number;
  description: string;
  date: string;
}

export interface PortfolioWork {
  id: string;
  title: string;
  excerpt: string;
  genre: string;
  publishedDate: string;
  wordCount: number;
  status: 'Borrador' | 'Publicado' | 'Protegido';
  certificateId?: string;
}

export interface UserProfile {
  username: string;
  name: string;
  avatar: string;
  bio: string;
  genres: string[];
  favoriteBooks: string[];
  socialLinks: {
    twitter?: string;
    instagram?: string;
    goodreads?: string;
    website?: string;
  };
  portfolio: PortfolioWork[];
}

export interface Toast {
  id: string;
  title: string;
  message: string;
  type: 'coins' | 'layout' | 'download' | 'info' | 'success';
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'blog_comment' | 'club_activity' | 'general' | 'coins';
  read: boolean;
  linkTab?: 'social' | 'blog' | 'club' | 'museum' | 'workshop' | 'library' | 'podcast' | 'editorial' | 'store' | 'profile';
  meta?: {
    articleId?: string;
    articleTitle?: string;
    commentId?: string;
    authorName?: string;
    commentContent?: string;
    activityType?: string;
    talkId?: string;
    sessionId?: string;
  };
}


