import React, { useState, useEffect } from 'react';
import { 
  BookOpen, Type, Volume2, Bookmark, Eye, Sparkles, HelpCircle, AlertTriangle, 
  Play, Pause, Plus, Trash, Grid, ArrowLeft, Headphones, Layers, VolumeX, Moon, Sun, CloudRain, Coffee, Flame, Lock,
  RotateCcw, Zap, Keyboard, FileText,
  BarChart3, TrendingUp, Megaphone, Users, Award, Scale, GraduationCap, CheckCircle, Edit3, PlusCircle, Briefcase, Heart, Music, Clock, Timer
} from 'lucide-react';

interface ReaderSpaceProps {
  userTier: 'Free' | 'Bronce' | 'Plata' | 'Oro';
  onEarnCoins?: (amount: number, reason: string) => void;
  customBooks?: any[];
  userRole?: 'Escritor' | 'Lector' | 'Administrador';
}

interface Chapter {
  id: string;
  title: string;
  author: string;
  content: string[];
}

interface SavedBookmark {
  id: string;
  bookTitle: string;
  passage: string;
  note: string;
  tag: string;
  date: string;
  paragraphIdx?: number;
  highlightedPhrase?: string;
  highlightColor?: 'yellow' | 'emerald' | 'pink' | 'amber' | 'none';
}

interface ReadingDay {
  day: string;
  words: number;
  pages: number;
  coinsEarned: number;
}

interface BookAd {
  id: string;
  bookTitle: string;
  slogan: string;
  style: 'Rústica' | 'Óleo' | 'Minimalista' | 'Pergamino';
  imageCover: string;
  author: string;
  date: string;
  likes: number;
}

interface ServiceAd {
  id: string;
  provider: string;
  role: string;
  slogan: string;
  description: string;
  pricing: string;
  contact: string;
  date: string;
  ratingsCount: number;
}

interface BrandAd {
  id: string;
  title: string;
  message: string;
  date: string;
  urgency: 'low' | 'medium' | 'high';
}

interface EssaySubmission {
  id: string;
  studentName: string;
  essayText: string;
  workshopTitle: string;
  date: string;
  tutorFeedback?: string;
  coinsReward?: number;
}

const CLASSIC_BOOKS: Chapter[] = [
  {
    id: 'ch-1',
    title: 'La Mortificación de la Tinta',
    author: 'Eusebio Margenat',
    content: [
      'Al principio, las palabras escritas con sangre de caracol desprendían un vaho púrpura que hacía desmayar a los escribanos públicos de Berna. Ciertos poetas juraban que de las testas de los papiros brotaban pequeñas espinas capaces de rasgar el labio del transcriptor imprudente.',
      '«Señor secretario», suplicó el reo, «no deje correr el carbón sobre el acta de mi tormento. Si añade una tacha más, mi sombra saldrá encinta del calabozo y acusará a sus herederos en la feria de Ginebra».',
      'No obstante, el Gran Prefecto ordenó sellar el folio. Treinta mil cuñas de hierro cruzaron las letras góticas, sepultando para siempre el secreto del primer borrador. Hoy, en los sótanos húmedos de las bibliotecas, todavía puede escucharse un leve crujido que simula una imprenta enferma de melancolía...'
    ]
  },
  {
    id: 'ch-2',
    title: 'Elegía de las Ciudades de Papel',
    author: 'Isolda Vance',
    content: [
      'Todo viajero que penetre el archipiélago flotante de las Alcuñas sabe que el viento no arrastra polvo, sino virutas de celulosa y aserrín literario. Las casas no se levantan con cal y canto, sino con volúmenes de enciclopedias desechadas cuyas páginas han sido apelmazadas con cola de rábano y clara de huevo.',
      'Sostengo con devoción que la poesía no es un artificio del lenguaje, sino la fuerza hidráulica de estas latitudes: un barco cargado de carbón de leña puede avanzar tres millas náuticas río arriba si el timonel declama con suficiente fervor un soneto endecasílabo.',
      'Pero hay que temer a los censores de la costa. Si la rima es pedestre o el adjetivo cacofónico, las maderas del navío comienzan a dilatarse, abriendo vías de agua de las que emana un lamento de tinta china. Muchos buques mercantes se han hundido por culpa de una asonancia descuidada.'
    ]
  },
  {
    id: 'ch-3',
    title: 'El Teorema de los Caracteres Flotantes',
    author: 'Autor Al Margen',
    content: [
      'Existe un manuscrito oculto de Descartes donde se teoriza que el alma reside en el interlineado de las páginas impresas. Afirmaba el filósofo que el plomo caliente del tipo móvil aprisiona pequeñas partículas del intelecto divino que luego se desprenden cuando un lector roza la carilla con el pulgar cansado.',
      '«He visto un tratado de teología que suspiraba», anotó en su correspondencia con la princesa Isabel. «Un volumen encuadernado en becerro que exhalaba quejumbres cada vez que el sol de la tarde rozaba el capítulo dedicado a la predestinación».',
      'Para proteger tan sutil magnetismo, el Convenio de Berna decretó que ninguna máquina rotativa podría imprimir poemas entre la medianoche y el alba. El silencio nocturno debe guardarse para que las vocales lisiadas cicatricen bajo la bruma del lago.'
    ]
  }
];

export default function ReaderSpace({ userTier, onEarnCoins, customBooks = [], userRole = 'Lector' }: ReaderSpaceProps) {
  const allBooks = [...CLASSIC_BOOKS, ...customBooks];
  const [selectedBook, setSelectedBook] = useState<Chapter | null>(null);

  useEffect(() => {
    if (!selectedBook && allBooks.length > 0) {
      setSelectedBook(allBooks[0]);
    }
  }, [allBooks, selectedBook]);
  const [fontSize, setFontSize] = useState<number>(16);
  const [fontFamily, setFontFamily] = useState<'sans' | 'garamond' | 'baskerville' | 'playfair'>('sans');
  const [theme, setTheme] = useState<'classic' | 'sepia' | 'dark' | 'focus'>('classic');
  const [isPlayingNarration, setIsPlayingNarration] = useState(false);
  const [narrationSpeed, setNarrationSpeed] = useState<number>(1.0);
  const [selectedVoice, setSelectedVoice] = useState<string>('Serafín (Tono Terciopelo)');
  const [selectedParagraphIdx, setSelectedParagraphIdx] = useState<number | null>(null);

  // Focus mode states
  const [focusedParagraphIndex, setFocusedParagraphIndex] = useState<number | null>(null);

  // Audio ambient focus
  const [ambientSound, setAmbientSound] = useState<'none' | 'rain' | 'fire' | 'cafe'>('none');

  // Bookmark annotations state
  const [bookmarks, setBookmarks] = useState<SavedBookmark[]>(() => {
    const saved = localStorage.getItem('notas_al_margen_reader_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });
  const [bookmarkInput, setBookmarkInput] = useState('');
  const [bookmarkTag, setBookmarkTag] = useState('Crítica');
  const [showAddBookmarkForIdx, setShowAddBookmarkForIdx] = useState<number | null>(null);
  const [highlightedPhraseInput, setHighlightedPhraseInput] = useState('');
  const [selectedHighlightColor, setSelectedHighlightColor] = useState<'yellow' | 'emerald' | 'pink' | 'amber'>('yellow');
  const [activeSelectionText, setActiveSelectionText] = useState('');

  // Auto detect cursor highlight selections
  const handleSelection = () => {
    const selection = window.getSelection();
    if (selection) {
      const text = selection.toString().trim();
      if (text.length > 0) {
        setActiveSelectionText(text);
      }
    }
  };

  // Helper function to build the summary file content
  const generateSummaryText = () => {
    if (bookmarks.length === 0) return 'No hay glosas ni apuntes guardados en tu gabinete todavía.';

    let report = `============================================================\n`;
    report += `       BIBLIOTECA DEVOTA - RESUMEN PERSONAL DE LECTURA      \n`;
    report += `============================================================\n`;
    report += `Generado el: ${new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'long', year: 'numeric' })}\n\n`;
    report += `Este documento compila tus glosas literarias, apuntes marginales\ny frases rescatadas a través del Gabinete de Lectura.\n`;
    report += `Convenio de Berna - Protección intelectual del Margen.\n`;
    report += `============================================================\n\n`;

    // Group bookmarks by bookTitle
    const grouped: Record<string, SavedBookmark[]> = {};
    bookmarks.forEach(book => {
      if (!grouped[book.bookTitle]) {
        grouped[book.bookTitle] = [];
      }
      grouped[book.bookTitle].push(book);
    });

    Object.entries(grouped).forEach(([title, items], index) => {
      report += `📚 OBRA: ${title.toUpperCase()}\n`;
      report += `------------------------------------------------------------\n`;
      items.forEach((item, itemIdx) => {
        report += `${itemIdx + 1}. [Fecha: ${item.date}] | Categoría: ${item.tag}\n`;
        if (item.highlightedPhrase) {
          report += `   • Frase Resaltada: "${item.highlightedPhrase}"\n`;
        }
        report += `   • Pasaje del Libro: "${item.passage.trim()}"\n`;
        report += `   • Apunte Al Margen: ${item.note}\n\n`;
      });
      report += `------------------------------------------------------------\n\n`;
    });

    report += `Disfruta y conserva estas iluminaciones críticas.\n`;
    report += `Con la devoción de un lector libre.\n`;
    report += `Ref ID: MARGEN-SECURE-99A98-88B\n`;
    return report;
  };

  const handleCopySummary = () => {
    const text = generateSummaryText();
    navigator.clipboard.writeText(text).then(() => {
      alert('¡Tu resumen personal ha sido copiado al portapapeles con éxito!');
    }).catch((err) => {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand('copy');
        alert('¡Tu resumen personal ha sido copiado al portapapeles con éxito!');
      } catch (error) {
        console.error('No se pudo copiar el resumen:', error);
      }
      document.body.removeChild(textarea);
    });
  };

  const handleDownloadSummary = () => {
    const text = generateSummaryText();
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Resumen_Personal_Lectura_${Date.now()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Render book content with active highlighted phrases inline
  const renderParagraphWithHighlights = (pText: string, paragraphIdx: number, fontClass: string) => {
    const activeBookTitle = selectedBook?.title || '';
    const paragraphBookmarks = bookmarks.filter(b => 
      b.bookTitle === activeBookTitle && 
      (b.paragraphIdx === paragraphIdx || b.passage === pText) &&
      b.highlightedPhrase && 
      b.highlightedPhrase.trim().length > 0
    );

    if (paragraphBookmarks.length === 0) {
      return <p className={`${fontClass} leading-relaxed`} onMouseUp={handleSelection}>{pText}</p>;
    }

    let elements: React.ReactNode[] = [pText];

    paragraphBookmarks.forEach((mark) => {
      const phrase = mark.highlightedPhrase!;
      const color = mark.highlightColor || 'yellow';
      
      let colorClass = 'bg-yellow-500/25 text-amber-300 border-b border-yellow-500/50';
      if (color === 'emerald') colorClass = 'bg-emerald-500/25 text-emerald-300 border-b border-emerald-500/50';
      if (color === 'pink') colorClass = 'bg-pink-500/25 text-pink-300 border-b border-pink-500/50';
      if (color === 'amber') colorClass = 'bg-amber-500/25 text-amber-300 border-b border-amber-500/50';

      const nextElements: React.ReactNode[] = [];
      
      elements.forEach((el) => {
        if (typeof el !== 'string') {
          nextElements.push(el);
          return;
        }

        const lowerText = el.toLowerCase();
        const lowerPhrase = phrase.toLowerCase();
        const idx = lowerText.indexOf(lowerPhrase);

        if (idx === -1) {
          nextElements.push(el);
        } else {
          let currentString = el;
          while (true) {
            const searchIdx = currentString.toLowerCase().indexOf(lowerPhrase);
            if (searchIdx === -1) {
              if (currentString.length > 0) nextElements.push(currentString);
              break;
            }
            
            if (searchIdx > 0) {
              nextElements.push(currentString.substring(0, searchIdx));
            }
            
            const matchedText = currentString.substring(searchIdx, searchIdx + phrase.length);
            nextElements.push(
              <mark 
                key={mark.id + '-' + searchIdx} 
                className={`${colorClass} px-1.5 py-0.5 rounded cursor-help font-medium transition-all hover:bg-opacity-40`} 
                title={`Anotación al margen: "${mark.note}"`}
              >
                {matchedText}
              </mark>
            );
            
            currentString = currentString.substring(searchIdx + phrase.length);
          }
        }
      });

      elements = nextElements;
    });

    return (
      <p className={`${fontClass} leading-relaxed`} onMouseUp={handleSelection}>
        {elements}
      </p>
    );
  };

  // Daily Limits
  const [chaptersReadToday, setChaptersReadToday] = useState(2);

  // --- POMODORO & STOPWATCH CHRONOMETER STATE ---
  const [timerMode, setTimerMode] = useState<'pomodoro' | 'stopwatch'>('pomodoro');
  const [pomoStatus, setPomoStatus] = useState<'work' | 'break'>('work');
  const [pomoIntervalType, setPomoIntervalType] = useState<'short' | 'long'>('short'); // short break = 5m, long break = 15m. work = 25m
  const [pomoTimeLeft, setPomoTimeLeft] = useState<number>(25 * 60); // 25 mins initially
  const [pomoWorkPreset, setPomoWorkPreset] = useState<number>(25); // customized work duration in mins
  const [pomoBreakPreset, setPomoBreakPreset] = useState<number>(5); // customized break duration in mins
  const [stopwatchTime, setStopwatchTime] = useState<number>(0);
  const [timerIsRunning, setTimerIsRunning] = useState<boolean>(false);

  // Beep tone creator with AudioContext
  const playTimerBeep = (freq = 520, duration = 0.3) => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = freq;
      osc.type = 'sine';
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      console.log("Audio contextual alert not supported yet", e);
    }
  };

  useEffect(() => {
    let intervalId: any = null;
    if (timerIsRunning) {
      intervalId = setInterval(() => {
        if (timerMode === 'pomodoro') {
          setPomoTimeLeft((prev) => {
            if (prev <= 1) {
              // Timer ended!
              playTimerBeep(587, 0.45); // D5 high note
              setTimeout(() => playTimerBeep(659, 0.5), 200); // E5 high note
              
              if (pomoStatus === 'work') {
                setPomoStatus('break');
                const nextTime = pomoIntervalType === 'short' ? pomoBreakPreset * 60 : 15 * 60;
                if (onEarnCoins) {
                  onEarnCoins(20, `Concentración Pomodoro completada con éxito (+20 MargenCoins 🪙)`);
                }
                alert(`¡Ciclo de Concentración Completado! Hora de tomar un descanso de ${pomoIntervalType === 'short' ? pomoBreakPreset : 15} min.`);
                return nextTime;
              } else {
                setPomoStatus('work');
                alert(`¡Descanso Finalizado! Hora de regresar a la lectura por ${pomoWorkPreset} minutos.`);
                return pomoWorkPreset * 60;
              }
            }
            return prev - 1;
          });
        } else {
          setStopwatchTime((prev) => prev + 1);
        }
      }, 1000);
    }
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [timerIsRunning, timerMode, pomoStatus, pomoIntervalType, pomoWorkPreset, pomoBreakPreset]);

  // --- SUBTABS NAVIGATION STATE ---
  const [activeSubTab, setActiveSubTab] = useState<'reading' | 'ads_creator' | 'ads_services' | 'classroom' | 'legal' | 'library'>('reading');

  // --- VIRTUAL LIBRARY & MUSIC BACKGROUND STATE ---
  const [selectedLibBook, setSelectedLibBook] = useState<Chapter | null>(null);
  const [libAuthorFilter, setLibAuthorFilter] = useState<string>('Todos');
  const [libGenreFilter, setLibGenreFilter] = useState<string>('Todos');
  const [libSearchQuery, setLibSearchQuery] = useState<string>('');
  const [bgMusic, setBgMusic] = useState<'none' | 'chopin' | 'debussy' | 'monastery' | 'rain'>('none');
  const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(false);
  const [musicVolume, setMusicVolume] = useState<number>(0.35);

  const [bookReadCounts, setBookReadCounts] = useState<{ [bookId: string]: number }>(() => {
    const saved = localStorage.getItem('nam_book_read_counts');
    if (saved) return JSON.parse(saved);
    return {
      'ch-1': 1420,
      'ch-2': 980,
      'ch-3': 1150
    };
  });

  // Persist book read counts
  useEffect(() => {
    localStorage.setItem('nam_book_read_counts', JSON.stringify(bookReadCounts));
  }, [bookReadCounts]);

  const getBookGenre = (id: string | undefined, title?: string) => {
    if (id === 'ch-1') return 'Filosofía & Crítica';
    if (id === 'ch-2') return 'Poesía Lírica';
    if (id === 'ch-3') return 'Ficción Científica';
    
    // Check keyword fallbacks
    const t = (title || '').toLowerCase();
    if (t.includes('reloj') || t.includes('historia') || t.includes('berna')) return 'Ficción Histórica';
    if (t.includes('gótico') || t.includes('terror') || t.includes('siniestro')) return 'Narrativa Gótica';
    if (t.includes('ensayo') || t.includes('teoría') || t.includes('tratado')) return 'Filosofía & Crítica';
    if (t.includes('poema') || t.includes('lirica') || t.includes('canto')) return 'Poesía Lírica';
    return 'Narrativa General';
  };

  const getBookCover = (id: string | undefined) => {
    if (!id) return 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=150';
    if (id === 'ch-1') return 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=150';
    if (id === 'ch-2') return 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=150';
    if (id === 'ch-3') return 'https://images.unsplash.com/photo-1474932430478-367dbb6832c1?auto=format&fit=crop&q=80&w=150';
    
    // stable fallback based on ID character code
    let sum = 0;
    for (let i = 0; i < id.length; i++) sum += id.charCodeAt(i);
    const index = sum % 5;
    const covers = [
      'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=150',
      'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=150',
      'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=150',
      'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=150',
      'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&q=80&w=150'
    ];
    return covers[index];
  };

  const rankedBooks = [...allBooks].sort((a, b) => {
    const countA = bookReadCounts[a.id || a.title] || 0;
    const countB = bookReadCounts[b.id || b.title] || 0;
    return countB - countA;
  });

  // Handle music player lifecycle
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    if (audioElement) {
      audioElement.pause();
      audioElement.src = '';
    }

    if (bgMusic === 'none') {
      setIsMusicPlaying(false);
      return;
    }

    const playlist: { [key: string]: string } = {
      chopin: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
      debussy: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
      monastery: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
      rain: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3'
    };

    const newAudio = new Audio(playlist[bgMusic]);
    newAudio.loop = true;
    newAudio.volume = musicVolume;
    
    setAudioElement(newAudio);

    if (isMusicPlaying) {
      newAudio.play().catch(err => {
        console.log("Audio autoplay interrupted:", err);
      });
    }

    return () => {
      newAudio.pause();
      newAudio.src = '';
    };
  }, [bgMusic]);

  useEffect(() => {
    if (audioElement) {
      audioElement.volume = musicVolume;
    }
  }, [musicVolume, audioElement]);

  const toggleMusicPlay = () => {
    if (!audioElement) return;
    if (isMusicPlaying) {
      audioElement.pause();
      setIsMusicPlaying(false);
    } else {
      audioElement.play().catch(err => {
        console.log("Audio failed to play:", err);
      });
      setIsMusicPlaying(true);
    }
  };

  const handleSimulateBookRead = (bookId: string) => {
    setBookReadCounts(prev => {
      const updated = {
        ...prev,
        [bookId]: (prev[bookId] || 0) + 1
      };
      return updated;
    });

    if (onEarnCoins) {
      onEarnCoins(10, `Puntuación de lectura colectiva registrada en el ranking (+10 MargenCoins 🪙)`);
    }
  };

  // --- WEEKLY READING PROGRESS & BAR CHART ---
  const [weeklyStats, setWeeklyStats] = useState<ReadingDay[]>(() => {
    const saved = localStorage.getItem('nam_weekly_reading_stats');
    if (saved) return JSON.parse(saved);
    return [
      { day: 'Lun', words: 1250, pages: 5, coinsEarned: 40 },
      { day: 'Mar', words: 750, pages: 3, coinsEarned: 24 },
      { day: 'Mié', words: 1500, pages: 6, coinsEarned: 48 },
      { day: 'Jue', words: 500, pages: 2, coinsEarned: 16 },
      { day: 'Vie', words: 2000, pages: 8, coinsEarned: 64 },
      { day: 'Sáb', words: 1750, pages: 7, coinsEarned: 56 },
      { day: 'Dom', words: 1000, pages: 4, coinsEarned: 32 }
    ];
  });
  const [activeMetric, setActiveMetric] = useState<'words' | 'pages' | 'coinsEarned'>('words');

  // Sync weekly progress
  useEffect(() => {
    localStorage.setItem('nam_weekly_reading_stats', JSON.stringify(weeklyStats));
  }, [weeklyStats]);

  // Handle active reading simulator
  const handleSimulateActiveRead = () => {
    const todayIndex = (new Date().getDay() + 6) % 7; // Convert: Mon=0 ... Sun=6
    const updated = [...weeklyStats];
    updated[todayIndex].pages += 1;
    updated[todayIndex].words += 250;
    updated[todayIndex].coinsEarned += 8;
    setWeeklyStats(updated);

    if (onEarnCoins) {
      onEarnCoins(8, "Lectura activa de borrador registrada en el Santuario 📖 (+8 MargenCoins)");
    }
  };

  // --- AUTHOR ADS & CREATION TOOL STATE ---
  const [bookAds, setBookAds] = useState<BookAd[]>(() => {
    const saved = localStorage.getItem('nam_book_ads');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'ad-1',
        bookTitle: 'La Mortificación de la Tinta',
        slogan: 'Hay secretos oscuros que el plomo caliente de la prensa no puede calcinar.',
        style: 'Óleo',
        imageCover: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=300',
        author: 'Eusebio Margenat',
        date: '01 Jun',
        likes: 24
      },
      {
        id: 'ad-2',
        bookTitle: 'Elegía de las Ciudades de Papel',
        slogan: 'Navega ríos de pura celulosa impulsado por la devota fuerza de un soneto musical.',
        style: 'Pergamino',
        imageCover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=300',
        author: 'Isolda Vance',
        date: '02 Jun',
        likes: 18
      }
    ];
  });

  const [adTitle, setAdTitle] = useState('');
  const [adSlogan, setAdSlogan] = useState('');
  const [adStyle, setAdStyle] = useState<'Rústica' | 'Óleo' | 'Minimalista' | 'Pergamino'>('Rústica');
  const [adCoverUrl, setAdCoverUrl] = useState('');

  // Sync book ads
  useEffect(() => {
    localStorage.setItem('nam_book_ads', JSON.stringify(bookAds));
  }, [bookAds]);

  const handleCreateAd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adTitle.trim() || !adSlogan.trim()) {
      alert("Por favor, rellena el título y el eslogan para publicar tu anuncio.");
      return;
    }

    const defaultCovers = [
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=300',
      'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=300',
      'https://images.unsplash.com/photo-1474932430478-367db2683dac?auto=format&fit=crop&q=80&w=300'
    ];
    const image = adCoverUrl.trim() || defaultCovers[Math.floor(Math.random() * defaultCovers.length)];

    const newAd: BookAd = {
      id: 'ad-' + Date.now(),
      bookTitle: adTitle,
      slogan: adSlogan,
      style: adStyle,
      imageCover: image,
      author: userRole === 'Escritor' ? 'Tu Firma Autor' : 'Escritor Aficionado',
      date: 'Hoy',
      likes: 0
    };

    setBookAds([newAd, ...bookAds]);

    // Clear form
    setAdTitle('');
    setAdSlogan('');
    setAdCoverUrl('');

    if (onEarnCoins) {
      onEarnCoins(-50, "Campaña publicitaria contratada con éxito para tu obra 📣 (-50 MargenCoins)");
    }
  };

  const handleLikeAd = (id: string) => {
    setBookAds(prev => prev.map(ad => ad.id === id ? { ...ad, likes: ad.likes + 1 } : ad));
  };

  // --- BRAND ADS & SERVICE PROVIDERS STATE ---
  const [serviceAds, setServiceAds] = useState<ServiceAd[]>(() => {
    const saved = localStorage.getItem('nam_service_ads');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'srv-1',
        provider: 'Amalia Tinta Corta',
        role: 'Correctora de Estilo',
        slogan: 'Purga de gerundios innecesarios, vicios sintácticos y falsos tropos.',
        description: 'Limpio manuscritos históricos de forma impecable con absoluta fidelidad a tu voz de autor. Te configuro el rebase ideal para Amazon KDP.',
        pricing: '2 MargenCoins por carilla',
        contact: 'amalia.tinta@margen.org',
        date: 'Ayer',
        ratingsCount: 15
      },
      {
        id: 'srv-2',
        provider: 'Serafín Pincel Romano',
        role: 'Ilustrador de Portadas',
        slogan: 'Tapas bellas al óleo digital y asombrosas atmósferas caravaggiescas.',
        description: 'Especialista en cubiertas barrocas para sagas dramáticas, cubismo poético o retratos góticos para lomos medianos.',
        pricing: '95 MargenCoins por pieza completa',
        contact: 'serafin.pincel@margen.org',
        date: 'Hace 3 días',
        ratingsCount: 8
      },
      {
        id: 'srv-3',
        provider: 'Bautista Plomo',
        role: 'Maquetador KDP',
        slogan: 'Configuro lomos sin rebase, sangrías simétricas y fuentes incrustadas.',
        description: 'Te entrego el archivo ePub y PDF físico listo para Amazon, que aprueba la legalidad del Sello Editorial al primer intento.',
        pricing: '45 MargenCoins por borrador',
        contact: 'bautista.plomo@margen.org',
        date: 'Hace 4 días',
        ratingsCount: 22
      }
    ];
  });

  // Filtering states for Anuncios y Servicios module
  const [filterServiceRole, setFilterServiceRole] = useState<string>('Todos');
  const [searchServiceQuery, setSearchServiceQuery] = useState<string>('');
  const [filterBookStyle, setFilterBookStyle] = useState<string>('Todos');
  const [searchBookQuery, setSearchBookQuery] = useState<string>('');

  const [providerName, setProviderName] = useState('');
  const [providerRole, setProviderRole] = useState('Ilustrador de Portadas');
  const [providerSlogan, setProviderSlogan] = useState('');
  const [providerDesc, setProviderDesc] = useState('');
  const [providerPricing, setProviderPricing] = useState('');
  const [providerContact, setProviderContact] = useState('');

  // Sync service ads
  useEffect(() => {
    localStorage.setItem('nam_service_ads', JSON.stringify(serviceAds));
  }, [serviceAds]);

  const handleCreateServiceAd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!providerName.trim() || !providerSlogan.trim() || !providerDesc.trim() || !providerContact.trim()) {
      alert("Por favor, completa los campos principales de tu servicio profesional.");
      return;
    }

    const newSrv: ServiceAd = {
      id: 'srv-' + Date.now(),
      provider: providerName,
      role: providerRole,
      slogan: providerSlogan,
      description: providerDesc,
      pricing: providerPricing || 'Precios flexibles',
      contact: providerContact,
      date: 'Justo ahora',
      ratingsCount: 0
    };

    setServiceAds([newSrv, ...serviceAds]);

    // Reset
    setProviderName('');
    setProviderSlogan('');
    setProviderDesc('');
    setProviderPricing('');
    setProviderContact('');

    if (onEarnCoins) {
      onEarnCoins(10, "Servicio listado en el tablonazgo del gremio 💼 (+10 MargenCoins)");
    }
  };

  const brandAds: BrandAd[] = [
    {
      id: 'brand-1',
      title: '🛡️ Enmienda de Berna contra Robots de Resumen',
      message: 'Se avisa al gremio que todos los manuscritos en este gabinete gozan de salvaguarda criptográfica en base al Artículo 5.2. Queda prohibida la extracción algorítmica sin licencia previa del autor.',
      date: '03 Jun',
      urgency: 'high'
    },
    {
      id: 'brand-2',
      title: '🪙 Subvenciones de Lectura Devota del Tercer Trimestre',
      message: 'Aquellos lectores que logren registrar al menos 50 páginas leídas en sus estadísticas semanales recibirán una bonificación directa de 120 MargenCoins por parte de la Caja Rectora de Berna.',
      date: '01 Jun',
      urgency: 'medium'
    }
  ];

  // --- INTERACTIVE CLASSROOM (AULA VIRTUAL) ---
  const [activeWorkshop, setActiveWorkshop] = useState(0);
  const workshopsList = [
    {
      id: 'wk-1',
      title: 'Tensión de la Prosa y Adjetivación Precisa',
      mentor: 'Eusebio Margenat',
      badge: 'Prosa Clara',
      objective: 'Purgar el adjetivo superfluo o puramente decorativo. Construir oraciones donde el sustantivo adquiera peso y volumen propio.',
      prompt: 'Describe un calabozo húmedo de Berna en menos de 30 palabras sin recurrir a ningún adjetivo calificativo.'
    },
    {
      id: 'wk-2',
      title: 'El Espacio Negativo en el Párrafo: El Arte de la Omisión',
      mentor: 'Isolda Vance',
      badge: 'Atmósferas',
      objective: 'Hacer que el silencio trabaje por ti. Escribir diálogos de tensión implícita omitiendo el verbo declarativo principal.',
      prompt: 'Escribe un micro-diálogo de 3 líneas entre dos censores de la costa donde se perciba que hay un tesoro escondido.'
    }
  ];

  const [exerciseText, setExerciseText] = useState('');
  const [studentEssays, setStudentEssays] = useState<EssaySubmission[]>(() => {
    const saved = localStorage.getItem('nam_student_essays');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'essay-1',
        studentName: 'Lector_Curioso',
        essayText: 'La celda crujía. El agua goteaba sobre la madera. Un caracol arrastraba su cuerpo en una esquina. El papel esperaba bajo el plomo.',
        workshopTitle: workshopsList[0].title,
        date: 'Hace 1 hora',
        tutorFeedback: 'Respuesta excelsa. El uso de sustantivos puros conjura una atmósfera fría muy convincente. ¡Has captado el dogma de Eusebio!'
      }
    ];
  });

  // Sync essays
  useEffect(() => {
    localStorage.setItem('nam_student_essays', JSON.stringify(studentEssays));
  }, [studentEssays]);

  const handleClassroomSubmit = () => {
    if (!exerciseText.trim()) {
      alert("Por favor escribe tu propuesta antes de enviarla.");
      return;
    }

    // Auto tutor critical review simulation
    const currentWk = workshopsList[activeWorkshop];
    let feedback = '';
    if (activeWorkshop === 0) {
      const words = exerciseText.trim().split(/\s+/).length;
      if (words > 30) {
        feedback = 'La longitud de tu propuesta excede las 30 palabras de la regla estricta. Resúmelo con devoción para encender la chispa.';
      } else {
        feedback = 'Un trabajo finamente calibrado. Prescindir de adornos floridos le da una dureza al lenguaje digna de Berna. ¡Aprobado con distinción!';
      }
    } else {
      feedback = 'Soberbio subtexto. Las elipsis literarias sugieren más que cualquier parrafada épica. Esencia de plomo purificado.';
    }

    const newSubmission: EssaySubmission = {
      id: 'essay-' + Date.now(),
      studentName: 'Tu Pluma',
      essayText: exerciseText,
      workshopTitle: currentWk.title,
      date: 'Justo ahora',
      tutorFeedback: feedback
    };

    setStudentEssays([newSubmission, ...studentEssays]);
    setExerciseText('');

    if (onEarnCoins) {
      onEarnCoins(15, "Ejercicio creativo entregado correctamente en el Aula 🎓 (+15 MargenCoins)");
    }
  };

  // --- LEGAL PILLARS (EDITABLE COVENANTS) ---
  const [legalPillars, setLegalPillars] = useState<{ id: string; title: string; content: string }[]>(() => {
    const saved = localStorage.getItem('nam_legal_pillars');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'pillar-1',
        title: 'Pilar I: Amparo Universal del Convenio de Berna',
        content: 'El Sello de Notas al Margen y todo manuscrito fijado digital o físicamente en este espacio quedan custodiados de inmediato por el Artículo 5.2 del Convenio de Berna. La protección del derecho autoral es intrínseca a la mera creación y no requiere depósitos ni trámites gubernamentales. Se sancionará severamente todo rasurado algorítmico o extractivo sin anuencia expresa.'
      },
      {
        id: 'pillar-2',
        title: 'Pilar II: Tránsito del MargenCoin y la Contabilidad Flotante',
        content: 'El MargenCoin es el fluido cambiario soberano de nuestra comunidad de culto. Se acuña de forma orgánica e inviolable a través de actividades devotas: glosas marginales de calidad, lectura activa y corrección mutua de folios. La Junta de Copistas e Ilustradores fija tarifas justas de canje para erradicar la usura algorítmica corporativa.'
      },
      {
        id: 'pillar-3',
        title: 'Pilar III: Publicidad Solidaria Colegiada',
        content: 'La promoción literaria representa un pacto de honor. Toda vitrina publicitaria lanzada por autores de la marca se expone de forma equitativa y rotativa, libre de cookies de vigilancia psicométrica. Los anuncios de servicios profesionales son validados por la comunidad para favorecer colaboraciones éticas y el auto-sostenimiento artístico.'
      }
    ];
  });

  const [adminModeActive, setAdminModeActive] = useState(false);
  const [pillarTexts, setPillarTexts] = useState<Record<string, string>>({
    'pillar-1': legalPillars[0].content,
    'pillar-2': legalPillars[1].content,
    'pillar-3': legalPillars[2].content
  });

  // Sync legal pillars
  useEffect(() => {
    localStorage.setItem('nam_legal_pillars', JSON.stringify(legalPillars));
    setPillarTexts({
      'pillar-1': legalPillars[0].content,
      'pillar-2': legalPillars[1].content,
      'pillar-3': legalPillars[2].content
    });
  }, [legalPillars]);

  const handleSaveLegalPillars = () => {
    const updated = legalPillars.map(p => ({
      ...p,
      content: pillarTexts[p.id]
    }));
    setLegalPillars(updated);
    setAdminModeActive(false);
    alert("¡Estatutos legales del ecosistema actualizados con firma de cuña de lacre! 🛡️");
  };

  // --- RSVP (SPEED READING) STATES & HELPERS ---
  const [readingMode, setReadingMode] = useState<'classic' | 'rsvp'>('classic');
  const [rsvpIsPlaying, setRsvpIsPlaying] = useState<boolean>(false);
  const [rsvpWpm, setRsvpWpm] = useState<number>(300);
  const [rsvpWordIndex, setRsvpWordIndex] = useState<number>(0);
  const [rsvpWords, setRsvpWords] = useState<string[]>([]);
  const [rsvpSource, setRsvpSource] = useState<'book' | 'custom'>('book');
  const [rsvpCustomText, setRsvpCustomText] = useState<string>(
    'El Convenio de Berna protege las obras literarias desde el instante mismo de su creación física o digital. Gracias a este escudo, ningún robot mercantil puede saquear las sutiles metáforas vertidas en tus cuadernos de apuntes o en este gabinete hermético de lectura.'
  );

  // Update words list when active book or source changes
  useEffect(() => {
    if (rsvpSource === 'custom') {
      const wordsArray = rsvpCustomText.split(/\s+/).filter(w => w.length > 0);
      setRsvpWords(wordsArray);
      setRsvpWordIndex(0);
      setRsvpIsPlaying(false);
    } else if (selectedBook) {
      const joinedText = selectedBook.content.join(" ");
      const wordsArray = joinedText.split(/\s+/).filter(w => w.length > 0);
      setRsvpWords(wordsArray);
      setRsvpWordIndex(0);
      setRsvpIsPlaying(false);
    }
  }, [rsvpSource, rsvpCustomText, selectedBook]);

  // Timed dynamic progress loop for RSVP words (advanced Spritz-style cognitive pauses)
  useEffect(() => {
    if (!rsvpIsPlaying) return;
    if (rsvpWordIndex >= rsvpWords.length) {
      setRsvpIsPlaying(false);
      return;
    }

    const currentWord = rsvpWords[rsvpWordIndex] || "";
    let baseDelay = (60 / rsvpWpm) * 1000;

    // Apply special cognitive anchors for punctuation
    if (currentWord.endsWith('.') || currentWord.endsWith(';') || currentWord.endsWith('!') || currentWord.endsWith('?')) {
      baseDelay += 280; // longer pause at clause boundary
    } else if (currentWord.endsWith(',')) {
      baseDelay += 140; // brief comma pause
    }

    if (currentWord.length > 9) {
      baseDelay += 60; // complex words take a bit longer to parse visually
    }

    const timer = setTimeout(() => {
      setRsvpWordIndex((prev) => prev + 1);
    }, baseDelay);

    return () => clearTimeout(timer);
  }, [rsvpIsPlaying, rsvpWordIndex, rsvpWords, rsvpWpm]);

  // Keyboard shortcuts (space to play/pause, left/right arrows for step-by-step frame scrubbing)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (readingMode === 'rsvp') {
        const activeNode = document.activeElement?.tagName;
        if (activeNode === 'TEXTAREA' || activeNode === 'INPUT') {
          return; // keep typing inside textareas and inputs uninhibited
        }
        
        if (e.code === 'Space') {
          e.preventDefault();
          setRsvpIsPlaying(prev => !prev);
        } else if (e.code === 'ArrowLeft') {
          e.preventDefault();
          setRsvpIsPlaying(false);
          setRsvpWordIndex(prev => Math.max(0, prev - 1));
        } else if (e.code === 'ArrowRight') {
          e.preventDefault();
          setRsvpIsPlaying(false);
          setRsvpWordIndex(prev => Math.min(rsvpWords.length - 1, prev + 1));
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [readingMode, rsvpWords.length]);

  // Calculates the optimal recognition point (ORP) index of a word
  const getOrpSplit = (word: string) => {
    if (!word) return { prefix: '', orp: '', suffix: '' };
    
    // Clean string to estimate length index
    const cleanWord = word.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"']/g, "");
    const cleanLen = cleanWord.length;
    
    let orpIdx = 0;
    if (cleanLen <= 1) {
      orpIdx = 0;
    } else if (cleanLen <= 5) {
      orpIdx = 1;
    } else if (cleanLen <= 9) {
      orpIdx = 2;
    } else if (cleanLen <= 13) {
      orpIdx = 3;
    } else {
      orpIdx = 4;
    }

    const origLen = word.length;
    const finalIdx = Math.min(orpIdx, origLen - 1);
    
    return {
      prefix: word.substring(0, finalIdx),
      orp: word.charAt(finalIdx),
      suffix: word.substring(finalIdx + 1)
    };
  };

  // Handle tier locks
  const isFontLocked = (f: string) => {
    if (userTier === 'Free' && (f === 'garamond' || f === 'baskerville')) return true;
    return false;
  };

  const isTtsLocked = () => {
    return userTier === 'Free' || userTier === 'Bronce';
  };

  const isUltraFocusLocked = () => {
    return userTier !== 'Oro';
  };

  const getMaxBookmarks = () => {
    if (userTier === 'Free') return 5;
    if (userTier === 'Bronce') return 15;
    if (userTier === 'Plata') return 50;
    return 999;
  };

  const handleAddBookmark = (paragraphText: string, paragraphIdx: number) => {
    if (bookmarks.length >= getMaxBookmarks()) {
      alert(`Tu suscripción (${userTier}) tiene un límite de ${getMaxBookmarks()} notas guardadas. Sube de nivel para registrar más apuntes literarios.`);
      return;
    }

    const newBookmark: SavedBookmark = {
      id: 'b-mark-' + Date.now(),
      bookTitle: selectedBook?.title || 'Ficha sin título',
      passage: paragraphText,
      note: bookmarkInput || 'Apunte marginal intuitivo.',
      tag: bookmarkTag,
      date: new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'short' }),
      paragraphIdx: paragraphIdx,
      highlightedPhrase: highlightedPhraseInput.trim() || undefined,
      highlightColor: highlightedPhraseInput.trim() ? selectedHighlightColor : undefined
    };

    setBookmarks([newBookmark, ...bookmarks]);
    setBookmarkInput('');
    setHighlightedPhraseInput('');
    setShowAddBookmarkForIdx(null);

    if (onEarnCoins) {
      onEarnCoins(8, "Nota guardada al margen del texto 📚 (+8 MargenCoins)");
    }
  };

  const handleDeleteBookmark = (id: string) => {
    setBookmarks(bookmarks.filter(b => b.id !== id));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 px-4 md:px-0">
      
      {/* Intro Header */}
      <div className="text-center max-w-xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-1.5 bg-emerald-950/40 border border-emerald-900/40 rounded-full px-3 py-1 text-xs text-emerald-400 font-mono">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Santuario de Lectura Confort & Marketing</span>
        </div>
        <h2 className="text-2.5xl font-serif text-slate-100 font-medium">Gabinete de Lectura & Alianzas</h2>
        <p className="text-slate-400 text-xs font-sans">
          Mide tus progresos de lectura, promociona tus creaciones en el ecosistema de Berna, contrata talentos del gremio y capacítate en aulas interactivas.
        </p>
      </div>

      {/* Segmented Sub-navigation Bar inside ReaderSpace */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 p-1 bg-[#111419]/90 border border-white/5 rounded-2xl max-w-4xl mx-auto backdrop-blur-sm">
        <button
          onClick={() => setActiveSubTab('reading')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-medium transition-all cursor-pointer ${
            activeSubTab === 'reading'
              ? 'bg-emerald-600 text-stone-950 font-bold shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5 text-inherit" />
          <span>Gabinete de Lectura</span>
        </button>

        <button
          onClick={() => setActiveSubTab('library')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-medium transition-all cursor-pointer ${
            activeSubTab === 'library'
              ? 'bg-emerald-600 text-stone-950 font-bold shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <Grid className="w-3.5 h-3.5 text-inherit" />
          <span>Biblioteca Virtual</span>
        </button>

        <button
          onClick={() => setActiveSubTab('ads_creator')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-medium transition-all cursor-pointer ${
            activeSubTab === 'ads_creator'
              ? 'bg-emerald-600 text-stone-950 font-bold shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <Megaphone className="w-3.5 h-3.5 text-inherit" />
          <span>Promoción Editorial</span>
        </button>

        <button
          onClick={() => setActiveSubTab('ads_services')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-medium transition-all cursor-pointer ${
            activeSubTab === 'ads_services'
              ? 'bg-emerald-600 text-stone-950 font-bold shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <Briefcase className="w-3.5 h-3.5 text-inherit" />
          <span>Tablón de Servicios</span>
        </button>

        <button
          onClick={() => setActiveSubTab('classroom')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-medium transition-all cursor-pointer ${
            activeSubTab === 'classroom'
              ? 'bg-emerald-600 text-stone-950 font-bold shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <GraduationCap className="w-3.5 h-3.5 text-inherit" />
          <span>Aula Virtual</span>
        </button>

        <button
          onClick={() => setActiveSubTab('legal')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-medium transition-all cursor-pointer ${
            activeSubTab === 'legal'
              ? 'bg-emerald-600 text-stone-950 font-bold shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <Scale className="w-3.5 h-3.5 text-inherit" />
          <span>Leyes del Ecosistema</span>
        </button>
      </div>

      {/* VIEW CONDITIONAL RENDERERS */}

      {/* SUBTAB 1: SANTUARIO DE LECTURA (ORIGINAL + PROGRESS BAR CHART) */}
      {activeSubTab === 'reading' && (
        <div className="grid md:grid-cols-4 gap-6 items-start">
        
        {/* Left Control Sidebar */}
        <div className="space-y-5 md:col-span-1">
          
          {/* Main Book Selector Card */}
          <div className="bg-[#111419] border border-white/5 rounded-2xl p-4 space-y-3 shadow-xl">
            <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono font-bold block">OBRAS DISPONIBLES</span>
            <div className="space-y-2">
              {allBooks.map((book) => (
                <button
                  key={book.id}
                  onClick={() => {
                    if (userTier === 'Free' && chaptersReadToday >= 5) {
                      alert("Has alcanzado tu límite diario de 5 lecturas para usuarios Free. Adquiere una suscripción de Bronce en adelante para romper esta barrera legislativa.");
                      return;
                    }
                    setSelectedBook(book);
                    setFocusedParagraphIndex(null);
                    setSelectedParagraphIdx(null);
                  }}
                  className={`w-full p-2.5 rounded-xl text-left border transition-all cursor-pointer flex gap-2 items-center ${
                    selectedBook?.id === book.id
                      ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300'
                      : 'bg-black/20 hover:bg-black/30 border-white/5 text-slate-400'
                  }`}
                >
                  <BookOpen className="w-4 h-4 shrink-0 text-emerald-500" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold font-serif truncate">{book.title}</p>
                    <p className="text-[10px] font-mono text-slate-500 truncate">Por: {book.author}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Free tier banner details */}
            {userTier === 'Free' && (
              <div className="bg-amber-950/20 border border-amber-500/20 p-3 rounded-xl text-[10px] font-sans leading-relaxed text-amber-300 space-y-1.5 mt-2">
                <div className="flex gap-1.5 items-center font-bold">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-amber-500" />
                  <span>Modo Lectura Limitada</span>
                </div>
                <p>Usuarios Free disponen de 5 lecturas de capítulos diarios. Publicidad patrocinal activa.</p>
                <div className="bg-amber-500/10 h-1.5 w-full rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full w-[60%]" />
                </div>
                <p className="font-mono text-[9px] text-right">Consumido: 3 / 5</p>
              </div>
            )}
          </div>

          {/* Typography Customizer Card */}
          <div className="bg-[#111419] border border-white/5 rounded-2xl p-4 space-y-4 shadow-xl">
            <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono font-bold block">AJUSTES GRÁFICOS YA TIPOGRAFÍA</span>
            
            {/* Font Family Selection */}
            <div className="space-y-1.5">
              <label className="text-[10px] text-slate-400 font-mono block">Familia Tipográfica</label>
              <div className="grid grid-cols-2 gap-1.5 text-xs font-sans">
                <button
                  onClick={() => setFontFamily('sans')}
                  className={`py-1.5 rounded-lg border cursor-pointer font-sans transition-all ${
                    fontFamily === 'sans' ? 'bg-[#1a1f26] text-slate-200 border-white/10' : 'bg-black/20 text-slate-500 border-transparent'
                  }`}
                >
                  Inter Sans
                </button>
                <button
                  onClick={() => {
                    if (isFontLocked('garamond')) return;
                    setFontFamily('garamond');
                  }}
                  className={`py-1.5 rounded-lg border flex gap-1 items-center justify-center cursor-pointer transition-all ${
                    fontFamily === 'garamond' ? 'bg-[#1a1f26] text-amber-300 border-white/10' : 'bg-black/20 text-slate-500 border-transparent'
                  } ${isFontLocked('garamond') ? 'opacity-40 cursor-not-allowed' : ''}`}
                >
                  <span className="font-serif">Garamond</span>
                  {isFontLocked('garamond') && <Lock className="w-2.5 h-2.5" />}
                </button>
                <button
                  onClick={() => {
                    if (isFontLocked('baskerville')) return;
                    setFontFamily('baskerville');
                  }}
                  className={`py-1.5 rounded-lg border flex gap-1 items-center justify-center cursor-pointer transition-all ${
                    fontFamily === 'baskerville' ? 'bg-[#1a1f26] text-amber-300 border-white/10' : 'bg-black/20 text-slate-500 border-transparent'
                  } ${isFontLocked('baskerville') ? 'opacity-40 cursor-not-allowed' : ''}`}
                >
                  <span className="font-serif italic font-bold">Basker</span>
                  {isFontLocked('baskerville') && <Lock className="w-2.5 h-2.5" />}
                </button>
                <button
                  onClick={() => setFontFamily('playfair')}
                  className={`py-1.5 rounded-lg border cursor-pointer transition-all font-serif ${
                    fontFamily === 'playfair' ? 'bg-[#1a1f26] text-slate-200 border-white/10' : 'bg-black/20 text-slate-500 border-transparent'
                  }`}
                >
                  Playfair
                </button>
              </div>
            </div>

            {/* Font Size Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-[10px] font-mono text-slate-450">
                <span>Tamaño del Carácter</span>
                <span className="text-slate-300">{fontSize}px</span>
              </div>
              <input
                type="range"
                min={13}
                max={28}
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="w-full accent-emerald-500 h-1 bg-black rounded-lg cursor-pointer"
              />
            </div>

            {/* Custom Theme Selector */}
            <div className="space-y-1.5">
              <label className="text-[10px] text-slate-400 font-mono block">Caja Sensorial (Paleta)</label>
              <div className="grid grid-cols-2 gap-1.5 text-[10px] font-mono">
                <button
                  onClick={() => setTheme('classic')}
                  className={`py-1.5 rounded-lg border text-slate-300 cursor-pointer ${
                    theme === 'classic' ? 'bg-emerald-950/20 text-emerald-300 border-emerald-700/40' : 'bg-[#141517] border-white/5 hover:bg-black'
                  }`}
                >
                  Papel de Hueso
                </button>
                <button
                  onClick={() => setTheme('sepia')}
                  className={`py-1.5 rounded-lg border text-[#5c4033] cursor-pointer bg-[#fcf5e5] ${
                    theme === 'sepia' ? 'ring-1 ring-amber-500 border-amber-500' : 'border-transparent'
                  }`}
                >
                  Sepia Dorado
                </button>
                <button
                  onClick={() => setTheme('dark')}
                  className={`py-1.5 rounded-lg border text-teal-200 cursor-pointer bg-[#0c0d10] ${
                    theme === 'dark' ? 'border-teal-900/65 ring-1 ring-teal-550/40' : 'border-white/5'
                  }`}
                >
                  Tinta Nocturna
                </button>
                <button
                  onClick={() => {
                    if (isUltraFocusLocked()) {
                      alert("El Modo Ultra-Focus es una experiencia de inmersión sensorial reservada en exclusiva para el nivel Oro Alquímico.");
                      return;
                    }
                    setTheme('focus');
                  }}
                  className={`py-1.5 rounded-lg border font-bold flex gap-1 items-center justify-center cursor-pointer ${
                    theme === 'focus' 
                      ? 'bg-amber-500 text-[#0c0d10] border-amber-400' 
                      : 'bg-black/30 border-[#ffaa00]/15 text-[#ffb700] hover:bg-black/60'
                  }`}
                >
                  <span>Focus Spotlight</span>
                  {isUltraFocusLocked() && <Lock className="w-2.5 h-2.5" />}
                </button>
              </div>
            </div>

          </div>

          {/* Simulated Speech-to-text / Narration card (Plata / Oro tier) */}
          <div className="bg-[#111419] border border-white/5 rounded-2xl p-4 space-y-4 shadow-xl">
            <div className="flex justify-between items-center">
              <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono font-bold">REPRODUCTOR DE VOZ (TTS)</span>
              {isTtsLocked() && (
                <span className="inline-flex items-center gap-1 bg-[#1a1510] text-[#ff9000] px-1.5 py-0.5 rounded text-[8px] font-mono border border-amber-900/30">
                  <Lock className="w-2 h-2" />
                  <span>Plata+</span>
                </span>
              )}
            </div>

            {isTtsLocked() ? (
              <div className="bg-[#0c0d10]/40 p-3 rounded-xl text-center space-y-2 border border-white/5">
                <Headphones className="w-6 h-6 mx-auto text-slate-600" />
                <p className="text-[10px] text-slate-500 font-sans leading-relaxed">
                  El simulador de locución de autor (vocalización selectiva) requiere una suscripción activa de rango <strong>Plata Fluida</strong> o superior.
                </p>
              </div>
            ) : (
              <div className="space-y-3.5 text-xs font-sans">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-slate-550 block">Locutor del Convenio</label>
                  <select
                    value={selectedVoice}
                    onChange={(e) => setSelectedVoice(e.target.value)}
                    className="w-full bg-[#0c0d10] border border-white/5 rounded-xl px-2 py-1.5 text-slate-300 text-xs outline-none"
                  >
                    <option value="Serafín (Tono Terciopelo)">Serafín (Femenino Terciopelo)</option>
                    <option value="Eusebio (Prefecto de Berna)">Eusebio (Voz Histórica Grave)</option>
                    <option value="Isolda (Poeta del Margen)">Isolda (Susurro Lírico)</option>
                  </select>
                </div>

                <div className="flex gap-2 items-center justify-between">
                  <div className="flex items-center gap-1 font-mono text-[10px] text-slate-400">
                    <span>Velocidad:</span>
                    <button
                      onClick={() => setNarrationSpeed(v => Math.max(0.75, Number((v - 0.25).toFixed(2))))}
                      className="w-5 h-5 bg-black/20 hover:bg-black text-[9px] border border-white/5 rounded"
                    >
                      -
                    </button>
                    <strong>{narrationSpeed}x</strong>
                    <button
                      onClick={() => setNarrationSpeed(v => Math.min(2.0, Number((v + 0.25).toFixed(2))))}
                      className="w-5 h-5 bg-black/20 hover:bg-black text-[9px] border border-white/5 rounded"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => setIsPlayingNarration(!isPlayingNarration)}
                    className={`px-3 py-1.5 rounded-xl text-[10px] font-bold font-mono flex items-center gap-1 cursor-pointer transition-colors ${
                      isPlayingNarration 
                        ? 'bg-amber-600 text-stone-950 animate-pulse' 
                        : 'bg-emerald-600 text-stone-950 hover:bg-emerald-500'
                    }`}
                  >
                    {isPlayingNarration ? (
                      <>
                        <Pause className="w-3 h-3 text-stone-950" />
                        <span>Pausar</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3 h-3 text-stone-950 fill-stone-950" />
                        <span>Voz IA</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Animated wave */}
                {isPlayingNarration && (
                  <div className="bg-black/40 p-2.5 rounded-xl flex items-center justify-between border border-emerald-500/10 font-mono text-[9px]">
                    <span className="text-emerald-300 animate-pulse flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                      <span>Declamando pasaje a {narrationSpeed}x...</span>
                    </span>
                    <div className="flex gap-1.0 h-3 items-end">
                      <div className="w-0.5 bg-emerald-400 animate-[bounce_1s_infinite_0.1s] h-1" />
                      <div className="w-0.5 bg-emerald-400 animate-[bounce_1s_infinite_0.3s] h-3" />
                      <div className="w-0.5 bg-emerald-400 animate-[bounce_1s_infinite_0.5s] h-2" />
                      <div className="w-0.5 bg-emerald-400 animate-[bounce_1s_infinite_0.2s] h-2.5" />
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* ⏱️ POMODORO & CRONÓMETRO DE LECTURA CARD */}
          <div id="reading-pomodoro-timer-widget" className="bg-[#111419] border border-white/5 rounded-2xl p-4 space-y-4 shadow-xl text-left">
            <div className="flex justify-between items-center border-b border-white/10 pb-2.5">
              <span className="text-[10px] uppercase tracking-wider text-emerald-400 font-mono font-bold flex items-center gap-1.5">
                <Timer className="w-3.5 h-3.5 text-emerald-500" />
                <span>Ritmo y Concentración</span>
              </span>
              <span className="text-[9px] font-mono text-slate-500 uppercase">
                {timerMode === 'pomodoro' ? 'Pomodoro' : 'Cronómetro'}
              </span>
            </div>

            {/* Mode Switcher Buttons */}
            <div className="grid grid-cols-2 gap-1.5 p-1 bg-black/40 rounded-xl border border-white/5">
              <button
                type="button"
                id="btn-select-pomo-type"
                onClick={() => {
                  setTimerIsRunning(false);
                  setTimerMode('pomodoro');
                }}
                className={`py-1 rounded-lg text-[10px] font-mono transition-all cursor-pointer text-center ${
                  timerMode === 'pomodoro' 
                    ? 'bg-emerald-600/20 text-emerald-400 font-bold border border-emerald-500/10' 
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                Pomodoro
              </button>
              <button
                type="button"
                id="btn-select-chrono-type"
                onClick={() => {
                  setTimerIsRunning(false);
                  setTimerMode('stopwatch');
                }}
                className={`py-1 rounded-lg text-[10px] font-mono transition-all cursor-pointer text-center ${
                  timerMode === 'stopwatch' 
                    ? 'bg-emerald-600/20 text-emerald-400 font-bold border border-emerald-500/10' 
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                Cronómetro
              </button>
            </div>

            {/* Timer Output Stage */}
            <div className="bg-black/40 p-4 rounded-xl border border-white/5 text-center space-y-3 relative overflow-hidden">
              {timerMode === 'pomodoro' ? (
                <>
                  {/* Status header indicator */}
                  <div className="flex items-center justify-center gap-1.5 text-xs font-serif font-bold">
                    {pomoStatus === 'work' ? (
                      <span className="text-emerald-400 flex items-center gap-1.5">
                        <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                        Lectura Enfocada
                      </span>
                    ) : (
                      <span className="text-amber-400 flex items-center gap-1.5">
                        <Coffee className="w-3.5 h-3.5" />
                        Pausa de Alivio
                      </span>
                    )}
                  </div>

                  {/* Huge numeric countdown */}
                  <div className="text-3xl font-mono font-bold tracking-tight text-white select-none">
                    {Math.floor(pomoTimeLeft / 60).toString().padStart(2, '0')}
                    <span className="text-slate-500">:</span>
                    {(pomoTimeLeft % 60).toString().padStart(2, '0')}
                  </div>

                  {/* Status Progress Bar */}
                  {(() => {
                    const totalSec = pomoStatus === 'work' ? pomoWorkPreset * 60 : (pomoIntervalType === 'short' ? pomoBreakPreset * 60 : 15 * 60);
                    const progressPct = Math.max(0, Math.min(100, ((totalSec - pomoTimeLeft) / totalSec) * 100));
                    return (
                      <div className="space-y-1">
                        <div className="w-full bg-stone-900 border border-white/5 h-1.5 rounded-full overflow-hidden">
                          <div 
                            style={{ width: `${progressPct}%` }} 
                            className={`h-full transition-all duration-300 ${pomoStatus === 'work' ? 'bg-emerald-500' : 'bg-amber-500'}`}
                          />
                        </div>
                        <div className="flex justify-between text-[8px] font-mono text-slate-500">
                          <span>00:00</span>
                          <span>{Math.round(progressPct)}% transcurrido</span>
                          <span>Preset: {Math.floor(totalSec / 60)} min</span>
                        </div>
                      </div>
                    );
                  })()}
                </>
              ) : (
                <>
                  {/* Stopwatch displays active time */}
                  <div className="flex items-center justify-center gap-1.5 text-xs font-serif font-bold text-sky-400">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Tiempo de Sesión</span>
                  </div>

                  {/* Stopwatch digits */}
                  <div className="text-3xl font-mono font-bold tracking-tight text-white select-none">
                    {(() => {
                      const h = Math.floor(stopwatchTime / 3600);
                      const m = Math.floor((stopwatchTime % 3600) / 60);
                      const s = stopwatchTime % 60;
                      return [
                        h > 0 ? String(h).padStart(2, '0') : null,
                        String(m).padStart(2, '0'),
                        String(s).padStart(2, '0')
                      ].filter(Boolean).join(':');
                    })()}
                  </div>

                  <p className="text-[8.5px] font-mono text-slate-500 uppercase leading-relaxed">
                    mide tu productividad continua en notas al margen
                  </p>
                </>
              )}

              {/* Main execution buttons (Play, Pause, Reset, Skip) */}
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/5">
                <button
                  type="button"
                  id="btn-pomo-timer-toggle"
                  onClick={() => {
                    setTimerIsRunning(!timerIsRunning);
                    playTimerBeep(480, 0.15);
                  }}
                  className={`col-span-2 py-1.5 px-3 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 text-stone-950 ${
                    timerIsRunning 
                      ? 'bg-amber-500 hover:bg-amber-400 w-full' 
                      : 'bg-emerald-600 hover:bg-emerald-500 w-full'
                  }`}
                >
                  {timerIsRunning ? (
                    <>
                      <Pause className="w-3 h-3 text-stone-950" />
                      <span>Pausar</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3 h-3 text-stone-950 fill-stone-950" />
                      <span>Iniciar</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  id="btn-pomo-timer-reset"
                  onClick={() => {
                    setTimerIsRunning(false);
                    playTimerBeep(380, 0.2);
                    if (timerMode === 'pomodoro') {
                      setPomoTimeLeft(pomoWorkPreset * 60);
                      setPomoStatus('work');
                    } else {
                      setStopwatchTime(0);
                    }
                  }}
                  className="bg-[#151920] hover:bg-white/5 border border-white/5 text-slate-350 hover:text-slate-100 p-1.5 rounded-lg text-xs font-mono flex items-center justify-center cursor-pointer transition-colors"
                  title="Restablecer reloj"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Customization controls for Pomodoro intervals */}
            {timerMode === 'pomodoro' && (
              <div className="bg-black/20 p-2.5 rounded-xl space-y-2 border border-white/5 text-xs font-sans">
                {/* Switch between intervals manually */}
                <div className="flex justify-between items-center text-[9.5px] font-mono text-slate-400">
                  <span>Modificar Intervalo:</span>
                  <button
                    type="button"
                    onClick={() => {
                      setTimerIsRunning(false);
                      playTimerBeep(420, 0.15);
                      if (pomoStatus === 'work') {
                        setPomoStatus('break');
                        setPomoTimeLeft((pomoIntervalType === 'short' ? pomoBreakPreset : 15) * 60);
                      } else {
                        setPomoStatus('work');
                        setPomoTimeLeft(pomoWorkPreset * 60);
                      }
                    }}
                    className="text-emerald-450 hover:underline hover:text-emerald-350 cursor-pointer font-bold text-[9px]"
                  >
                    Saltar Fase &raquo;
                  </button>
                </div>

                {/* Adjustable parameters */}
                <div className="grid grid-cols-2 gap-2 text-center pt-1">
                  <div className="space-y-1">
                    <span className="text-[8px] text-slate-500 font-mono uppercase block font-bold">LECTURA (Min)</span>
                    <div className="flex items-center justify-center bg-[#151920] border border-white/5 rounded-lg px-2 py-0.5 gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          const nextVal = Math.max(5, pomoWorkPreset - 5);
                          setPomoWorkPreset(nextVal);
                          if (pomoStatus === 'work') setPomoTimeLeft(nextVal * 60);
                        }}
                        className="w-4 h-4 text-[10px] bg-white/5 hover:bg-white/10 rounded flex items-center justify-center cursor-pointer font-bold"
                      >
                        -
                      </button>
                      <span className="font-mono text-slate-200 text-xs w-6 inline-block font-bold">{pomoWorkPreset}</span>
                      <button
                        type="button"
                        onClick={() => {
                          const nextVal = Math.min(120, pomoWorkPreset + 5);
                          setPomoWorkPreset(nextVal);
                          if (pomoStatus === 'work') setPomoTimeLeft(nextVal * 60);
                        }}
                        className="w-4 h-4 text-[10px] bg-white/5 hover:bg-white/10 rounded flex items-center justify-center cursor-pointer font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[8px] text-slate-500 font-mono uppercase block font-bold">DESCANSO (Min)</span>
                    <div className="flex items-center justify-center bg-[#151920] border border-white/5 rounded-lg px-2 py-0.5 gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          const nextVal = Math.max(1, pomoBreakPreset - 1);
                          setPomoBreakPreset(nextVal);
                          if (pomoStatus === 'break') setPomoTimeLeft(nextVal * 60);
                        }}
                        className="w-4 h-4 text-[10px] bg-white/5 hover:bg-white/10 rounded flex items-center justify-center cursor-pointer font-bold"
                      >
                        -
                      </button>
                      <span className="font-mono text-slate-200 text-xs w-6 inline-block font-bold">{pomoBreakPreset}</span>
                      <button
                        type="button"
                        onClick={() => {
                          const nextVal = Math.min(30, pomoBreakPreset + 1);
                          setPomoBreakPreset(nextVal);
                          if (pomoStatus === 'break') setPomoTimeLeft(nextVal * 60);
                        }}
                        className="w-4 h-4 text-[10px] bg-white/5 hover:bg-white/10 rounded flex items-center justify-center cursor-pointer font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Break preset type selector */}
                <div className="pt-2 border-t border-white/5 flex gap-2 justify-between items-center text-[9px] font-mono text-slate-500">
                  <span>Tipo de Pausa:</span>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setPomoIntervalType('short');
                        if (pomoStatus === 'break') setPomoTimeLeft(pomoBreakPreset * 60);
                      }}
                      className={`px-2 py-0.5 rounded cursor-pointer ${
                        pomoIntervalType === 'short' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'hover:text-slate-300'
                      }`}
                    >
                      Corta
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPomoIntervalType('long');
                        if (pomoStatus === 'break') setPomoTimeLeft(15 * 60);
                      }}
                      className={`px-2 py-0.5 rounded cursor-pointer ${
                        pomoIntervalType === 'long' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'hover:text-slate-300'
                      }`}
                    >
                      Larga (15m)
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Center / Right Content Reading Stage Area */}
        <div className="md:col-span-3 space-y-6">

          {/* NEW: Reading progress bento analytics bar chart */}
          <div className="bg-[#111419] border border-white/5 rounded-2xl p-5 space-y-4 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-serif text-sm font-bold text-slate-100 flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-emerald-450" />
                  <span>Progreso Semanal e Integración de MargenCoins</span>
                </h3>
                <p className="text-[10px] text-slate-500">Historial activo de lectura de caracteres y recompensas cambiarias devotas</p>
              </div>

              {/* Metric Selectors */}
              <div className="flex bg-black/40 p-1 rounded-xl border border-white/5 self-start animate-none">
                <button
                  type="button"
                  onClick={() => setActiveMetric('words')}
                  className={`px-3 py-1 rounded-lg text-[9px] font-mono transition-all cursor-pointer ${
                    activeMetric === 'words' ? 'bg-emerald-600/20 text-emerald-400 font-bold border border-emerald-500/10' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  Palabras
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMetric('pages')}
                  className={`px-3 py-1 rounded-lg text-[9px] font-mono transition-all cursor-pointer ${
                    activeMetric === 'pages' ? 'bg-emerald-600/20 text-emerald-400 font-bold border border-emerald-500/10' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  Páginas
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMetric('coinsEarned')}
                  className={`px-3 py-1 rounded-lg text-[9px] font-mono transition-all cursor-pointer ${
                    activeMetric === 'coinsEarned' ? 'bg-emerald-600/20 text-emerald-400 font-bold border border-emerald-500/10' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  MargenCoins
                </button>
              </div>
            </div>

            {/* Bar Chart Graphics */}
            <div className="grid grid-cols-7 gap-3 pt-4 pb-2 border-b border-white/5 items-end h-28 select-none relative animate-none">
              {weeklyStats.map((item, idx) => {
                const isToday = (new Date().getDay() + 6) % 7 === idx;
                
                // Height scale calculation
                let maxVal = 1;
                if (activeMetric === 'words') maxVal = Math.max(...weeklyStats.map(d => d.words), 2000);
                else if (activeMetric === 'pages') maxVal = Math.max(...weeklyStats.map(d => d.pages), 10);
                else maxVal = Math.max(...weeklyStats.map(d => d.coinsEarned), 80);

                const val = item[activeMetric];
                const heightPercent = Math.min(100, Math.max(10, (val / maxVal) * 100));

                return (
                  <div key={item.day} className="flex flex-col items-center group relative cursor-pointer">
                    {/* Interactive Hover Tooltip */}
                    <div className="absolute bottom-full mb-1 bg-[#1a1f26] border border-white/5 text-white p-2.5 rounded-xl text-[9px] font-mono leading-tight whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all pointer-events-none shadow-xl z-20">
                      <span className="text-emerald-400 block font-bold">Resumen de {item.day}:</span>
                      <span>• {item.words} palabras</span><br />
                      <span>• {item.pages} páginas</span><br />
                      <span>• +{item.coinsEarned} MargenCoins 🪙</span>
                    </div>

                    {/* Custom column bar */}
                    <div className="w-full bg-black/40 rounded-t-lg h-20 flex items-end overflow-hidden relative border border-white/5 animate-none">
                      <div 
                        style={{ height: `${heightPercent}%` }} 
                        className={`w-full rounded-t-md transition-all duration-700 ease-out ${
                          isToday 
                            ? 'bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.4)]' 
                            : 'bg-emerald-800/40 group-hover:bg-emerald-500/40'
                        }`}
                      />
                    </div>

                    <span className={`text-[10px] font-mono mt-1.5 ${isToday ? 'text-emerald-400 font-bold' : 'text-slate-500'}`}>
                      {item.day}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Bottom statistics summary row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs pt-1">
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-400">
                <BarChart3 className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                <span>Sumatorio semanal acumulado:</span>
                <strong className="text-emerald-400 border-b border-dashed border-emerald-500/25">
                  {activeMetric === 'words' && `${weeklyStats.reduce((acc, d) => acc + d.words, 0)} palabras`}
                  {activeMetric === 'pages' && `${weeklyStats.reduce((acc, d) => acc + d.pages, 0)} páginas`}
                  {activeMetric === 'coinsEarned' && `${weeklyStats.reduce((acc, d) => acc + d.coinsEarned, 0)} MargenCoins 🪙`}
                </strong>
              </div>

              <button
                type="button"
                onClick={handleSimulateActiveRead}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0d0f13] border border-emerald-500/20 hover:border-emerald-500/50 hover:text-emerald-400 text-slate-350 rounded-xl text-[9.5px] font-mono transition-all cursor-pointer active:scale-95"
              >
                <PlusCircle className="w-3.5 h-3.5 text-emerald-505" />
                <span>Simular Lectura Activa (+1 pág, +250w, +8🪙)</span>
              </button>
            </div>
          </div>

          {/* Reading Mode Selector Toolbar (Classic vs RSVP) */}
          <div className="bg-[#111419] border border-white/5 p-1 rounded-2xl flex gap-1 items-center" id="reading-mode-selector">
            <button
              onClick={() => {
                setReadingMode('classic');
                setRsvpIsPlaying(false);
              }}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-serif font-bold transition-all cursor-pointer ${
                readingMode === 'classic'
                  ? 'bg-emerald-950/20 text-emerald-300 border border-emerald-500/20 shadow-md'
                  : 'text-slate-400 hover:text-slate-250 hover:bg-white/[0.02]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-emerald-500" />
              <span>Gabinete de Lectura Clásica</span>
            </button>
            
            <button
              onClick={() => {
                setReadingMode('rsvp');
              }}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-serif font-bold transition-all cursor-pointer ${
                readingMode === 'rsvp'
                  ? 'bg-amber-500/15 text-amber-400 border border-amber-500/20 shadow-[0_0_15px_rgba(245,158,11,0.05)] ring-1 ring-amber-500/10'
                  : 'text-slate-400 hover:text-slate-250 hover:bg-white/[0.02]'
              }`}
            >
              <Zap className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
              <span>Lectora Veloz (RSVP)</span>
            </button>
          </div>

          {readingMode === 'rsvp' ? (
            /* RSVP SPEED READER INTERFACE */
            <div className="border border-white/5 rounded-2xl md:p-8 p-5 relative shadow-2xl transition-all duration-300 overflow-hidden bg-stone-950" id="rsvp-speed-reader-container">
              {/* Premium glowing header accent */}
              <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-amber-500/30 to-transparent animate-pulse" />

              <div className="flex justify-between items-center pb-4 border-b border-white/5 mb-5 select-none text-xs">
                <div className="space-y-0.5">
                  <h4 className="text-[9px] uppercase tracking-wider font-mono font-bold text-amber-550 flex items-center gap-1">
                    <Zap className="w-3 h-3 text-amber-400" /> PROYECTOR DE LECTURA ASOCIATIVA (RSVP)
                  </h4>
                  <p className="text-slate-250 font-serif font-bold text-sm">
                    {rsvpSource === 'book' ? (selectedBook ? selectedBook.title : 'Ninguna obra seleccionada') : 'Lienzo de Escritura Libre'}
                  </p>
                </div>

                <div className="flex bg-[#111419] p-0.5 rounded-lg border border-white/5">
                  <button
                    onClick={() => {
                      setRsvpSource('book');
                      setRsvpIsPlaying(false);
                    }}
                    className={`px-3 py-1 rounded-md text-[10px] font-bold font-mono transition-all cursor-pointer ${
                      rsvpSource === 'book'
                        ? 'bg-amber-500/15 text-amber-400 border border-amber-500/20'
                        : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    Libro Actual
                  </button>
                  <button
                    onClick={() => {
                      setRsvpSource('custom');
                      setRsvpIsPlaying(false);
                    }}
                    className={`px-3 py-1 rounded-md text-[10px] font-bold font-mono transition-all cursor-pointer ${
                      rsvpSource === 'custom'
                        ? 'bg-amber-500/15 text-amber-400 border border-amber-500/20'
                        : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    Texto Libre
                  </button>
                </div>
              </div>

              {rsvpSource === 'custom' && (
                <div className="mb-5 space-y-2 bg-[#111419] p-3.5 rounded-xl border border-white/5">
                  <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block font-bold">
                    Pega tu fragmento para acelerar tu concentración:
                  </label>
                  <textarea
                    value={rsvpCustomText}
                    onChange={(e) => setRsvpCustomText(e.target.value)}
                    rows={3}
                    placeholder="Escribe o pega aquí cualquier ensayo, crónica o borrador..."
                    className="w-full bg-[#0c0d10] border border-white/10 rounded-xl p-3 text-xs text-slate-200 outline-none resize-none focus:border-amber-500/50 transition-colors placeholder:text-slate-700"
                  />
                  <div className="flex justify-between items-center text-[9px] text-slate-500 font-mono">
                    <span>Espaciador de palabras automático &bull; Libre de cookies tracking</span>
                    <span>{rsvpCustomText.length} caracteres ({rsvpWords.length} palabras)</span>
                  </div>
                </div>
              )}

              {/* RSVP ACTIVE PLAYER MACHINE (Spritz Engine Look) */}
              <div className="py-12 px-4 bg-[#0a0c0f]/80 rounded-2xl border border-white/5 flex flex-col items-center justify-center relative shadow-inner">
                
                {/* Horizontal Guide Rails mimicking high-end reading hardware */}
                <div className="absolute top-[35%] left-1/2 -translate-x-[0.5px] w-[1px] h-3 bg-red-500/75 z-10" />
                <div className="absolute bottom-[35%] left-1/2 -translate-x-[0.5px] w-[1px] h-3 bg-red-500/75 z-10" />

                <div className="absolute inset-x-12 top-[38%] border-t border-dashed border-white/10" />
                <div className="absolute inset-x-12 bottom-[38%] border-b border-dashed border-white/10" />

                {/* Main Word Stage */}
                <div className="min-h-[80px] w-full flex items-center justify-center overflow-hidden">
                  {rsvpWords.length > 0 ? (
                    (() => {
                      const currentWord = rsvpWords[rsvpWordIndex] || "";
                      const { prefix, orp, suffix } = getOrpSplit(currentWord);
                      return (
                        <div className="flex font-mono text-3.5xl sm:text-5xl md:text-5.5xl font-bold select-none tracking-tight leading-none w-full max-w-lg">
                          {/* Prefix characters */}
                          <span className="flex-1 text-right text-slate-450 pr-[1.0px] opacity-65 font-bold">
                            {prefix}
                          </span>
                          {/* ORP center focus character */}
                          <span className="text-amber-500 flex-none text-center font-extrabold px-[1.5px] relative animate-none">
                            {orp}
                            <span className="absolute -top-[15px] left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-red-500 rounded-full animate-ping animate-duration-1000" />
                          </span>
                          {/* Suffix characters */}
                          <span className="flex-1 text-left text-slate-200 pl-[1.0px] opacity-85 font-medium">
                            {suffix}
                          </span>
                        </div>
                      );
                    })()
                  ) : (
                    <div className="text-slate-500 text-xs font-serif max-w-sm text-center italic">
                      Listo para el escaneo. Agrega contenido en "Texto Libre" o selecciona un libro para proyectar el carrusel de lectura veloz.
                    </div>
                  )}
                </div>

                {/* WPM Speed Indicator badge */}
                <div className="mt-8 font-mono text-[10px] text-slate-450 flex items-center gap-4">
                  <span className="bg-amber-600/10 text-amber-450 border border-amber-500/20 px-2.5 py-0.5 rounded-full font-bold">
                    {rsvpWpm} WPM (Palabras por Minuto)
                  </span>
                  <span>
                    Progreso: {Math.min(rsvpWords.length, rsvpWordIndex + 1)} / {rsvpWords.length}
                  </span>
                </div>
              </div>

              {/* Progress Slider and Scrubber track */}
              <div className="my-5 space-y-1.5 select-none">
                <input
                  type="range"
                  min={0}
                  max={Math.max(0, rsvpWords.length - 1)}
                  value={rsvpWordIndex}
                  onChange={(e) => {
                    setRsvpIsPlaying(false);
                    setRsvpWordIndex(Number(e.target.value));
                  }}
                  className="w-full accent-amber-500 h-1 bg-[#111419] rounded-lg cursor-pointer"
                />
                
                <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
                  <span>Inicio</span>
                  <span className="text-slate-400 font-bold bg-[#111419] px-2.5 py-0.5 rounded-md text-[9px]">
                    Estimado: {Math.max(0, Math.ceil((rsvpWords.length - rsvpWordIndex) / (rsvpWpm / 60)))}s restantes
                  </span>
                  <span>Fin ({Math.round(((rsvpWordIndex + 1) / Math.max(1, rsvpWords.length)) * 100)}%)</span>
                </div>
              </div>

              {/* Main RSVP control buttons group */}
              <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-black/40 border border-white/5">
                
                {/* Frame stepping, play/pause and reset buttons */}
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => {
                      setRsvpIsPlaying(false);
                      setRsvpWordIndex(0);
                    }}
                    title="Reiniciar"
                    className="p-2 bg-stone-900 border border-white/5 hover:border-white/10 hover:text-slate-200 text-slate-500 rounded-lg cursor-pointer transition-all active:scale-95"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => {
                      setRsvpIsPlaying(false);
                      setRsvpWordIndex(prev => Math.max(0, prev - 10));
                    }}
                    title="Retroceder 10 palabras"
                    className="px-2.5 py-1.5 text-[10px] font-mono bg-stone-900 border border-white/5 hover:border-white/10 hover:text-slate-200 text-slate-400 rounded-lg cursor-pointer"
                  >
                    -10w
                  </button>

                  {/* Main Play/Pause */}
                  <button
                    onClick={() => setRsvpIsPlaying(!rsvpIsPlaying)}
                    className={`px-4 py-1.5 rounded-xl font-bold text-xs uppercase font-mono flex items-center gap-1.5 cursor-pointer shadow-md transition-all active:scale-95 text-stone-950 ${
                      rsvpIsPlaying 
                        ? 'bg-amber-500 hover:bg-amber-400 ring-1 ring-amber-400/20' 
                        : 'bg-emerald-600 hover:bg-emerald-500'
                    }`}
                  >
                    {rsvpIsPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5 text-stone-950" />
                        <span>PAUSA</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 text-stone-950 fill-stone-950" />
                        <span>PLAY</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => {
                      setRsvpIsPlaying(false);
                      setRsvpWordIndex(prev => Math.min(rsvpWords.length - 1, prev + 10));
                    }}
                    title="Avanzar 10 palabras"
                    className="px-2.5 py-1.5 text-[10px] font-mono bg-stone-900 border border-white/5 hover:border-white/10 hover:text-slate-200 text-slate-400 rounded-lg cursor-pointer"
                  >
                    +10w
                  </button>
                </div>

                {/* Preset WPM triggers */}
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-mono text-slate-500 uppercase mr-1">Preajustes:</span>
                  {[250, 350, 450, 600].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setRsvpWpm(preset)}
                      className={`px-2 py-1 rounded text-[10px] font-mono font-bold transition-all cursor-pointer ${
                        rsvpWpm === preset
                          ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                          : 'bg-stone-900 border border-white/5 text-slate-500 hover:text-slate-350'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>

                {/* Manual Speed Dial slider */}
                <div className="flex items-center gap-2 min-w-[130px] flex-1 sm:flex-none">
                  <span className="text-[10px] text-slate-500 font-mono">Dial:</span>
                  <input
                    type="range"
                    min={150}
                    max={800}
                    step={25}
                    value={rsvpWpm}
                    onChange={(e) => setRsvpWpm(Number(e.target.value))}
                    className="w-full accent-amber-500 h-1 bg-[#111419] rounded cursor-pointer"
                  />
                </div>

              </div>

              {/* Helpful RSVP cognitive tips & shortcuts */}
              <div className="mt-5 p-4 rounded-xl bg-amber-500/5 border border-amber-500/10 grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <h5 className="text-[11px] font-serif font-bold text-amber-300 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-amber-500" /> El Arte del Enfoque Optorretiniano
                  </h5>
                  <p className="text-[10px] text-slate-400 leading-normal font-sans">
                    Fija tus pupilas fijamente en la <strong className="text-amber-400 font-bold">letra ámbar central</strong> señalada con el punto guía. Desactiva la subvocalización interna para que el carrusel de ideas se filtre directamente en tu subconsciente.
                  </p>
                </div>
                
                <div className="space-y-1">
                  <h5 className="text-[11px] font-serif font-bold text-slate-200 flex items-center gap-1/5">
                    <Keyboard className="w-3.5 h-3.5 text-slate-455" /> Atajos de Teclado del Gabinete
                  </h5>
                  <ul className="text-[10px] text-slate-400 font-sans space-y-0.5 leading-relaxed list-disc list-inside">
                    <li><strong className="font-mono text-amber-400 font-bold">[Espacio]</strong>: Toglear detener / reiniciar el carrusel de lectura</li>
                    <li><strong className="font-mono text-amber-400 font-bold">[Flecha Izquierda]</strong>: Retroceder una sola palabra (Scrubbing)</li>
                    <li><strong className="font-mono text-amber-400 font-bold">[Flecha Derecha]</strong>: Avanzar una sola palabra frame-by-frame</li>
                  </ul>
                </div>
              </div>

            </div>
          ) : (
            /* CLASSIC BOOK CANVAS (PREVIOUS BOOK CANVAS) */
            selectedBook ? (
              <div className={`border rounded-2xl md:p-10 p-6 relative shadow-2xl transition-all duration-300 overflow-hidden ${
                theme === 'classic' ? 'bg-[#fbf9f5] border-[#eae5da]' : ''
              } ${
                theme === 'sepia' ? 'bg-[#f3ead3] border-[#dfd2b5]' : ''
              } ${
                theme === 'dark' ? 'bg-[#0a0c0f] border-teal-900/20' : ''
              } ${
                theme === 'focus' ? 'bg-black border-[#ff9000]/10 shadow-[inset_0_0_80px_rgba(255,144,0,0.05)]' : ''
              }`}>
                
                {/* Gold light frame if focus mode active */}
                {theme === 'focus' && (
                  <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#ff9000]/30 to-transparent animate-pulse" />
                )}

                {/* Reading Space Header info of current book */}
                <div className="flex justify-between items-center pb-6 border-b border-[#000]/5 mb-6 opacity-80 select-none">
                  <div className="space-y-0.5">
                    <h4 className={`text-[9px] uppercase tracking-wider font-mono font-bold ${
                      theme === 'dark' || theme === 'focus' ? 'text-slate-400' : 'text-slate-500'
                    }`}>
                      Biblioteca Online Autenticada
                    </h4>
                    <p className={`text-base font-serif font-bold ${
                      theme === 'dark' || theme === 'focus' ? 'text-slate-100' : 'text-slate-900'
                    }`}>
                      {selectedBook.title}
                    </p>
                  </div>
                  <div className="text-right text-[10px] font-mono">
                    <span className={`px-2 py-0.5 rounded mr-1 px-3 py-1 font-semibold ${
                      theme === 'dark' || theme === 'focus' ? 'bg-emerald-950/20 text-emerald-400 border border-emerald-950' : 'bg-emerald-500/10 text-emerald-800'
                    }`}>
                      Lectura Segura (No Descargable)
                    </span>
                  </div>
                </div>

                {/* The paragraphs list styled elegantly based on size & font selection */}
                <div className="space-y-6 md:space-y-8" style={{ fontSize: `${fontSize}px` }}>
                  {selectedBook.content.map((pText, idx) => {
                    const isUnderFocus = focusedParagraphIndex === null || focusedParagraphIndex === idx;
                    const isFocusedInApp = theme === 'focus';
                    const isParagraphSelected = selectedParagraphIdx === idx;

                    // Evaluate current font class
                    let fontClass = 'font-sans';
                    if (fontFamily === 'garamond') fontClass = 'font-serif tracking-normal leading-relaxed';
                    if (fontFamily === 'baskerville') fontClass = 'font-serif italic leading-loose tracking-wide';
                    if (fontFamily === 'playfair') fontClass = 'font-serif font-medium tracking-tight';

                    return (
                      <div 
                        key={idx}
                        onMouseEnter={() => {
                          if (isFocusedInApp) setFocusedParagraphIndex(idx);
                        }}
                        onMouseLeave={() => {
                          if (isFocusedInApp) setFocusedParagraphIndex(null);
                        }}
                        className={`relative pl-4 border-l-2 group transition-all duration-300 ${
                          theme === 'dark' || theme === 'focus' ? 'text-slate-350' : 'text-slate-800'
                        } ${
                          isParagraphSelected 
                            ? 'border-emerald-500 bg-emerald-500/5 py-1.5 rounded-r' 
                            : 'border-transparent hover:border-slate-300/40'
                        } ${
                          isFocusedInApp && !isUnderFocus ? 'opacity-20 translate-x-[4px] filter blur-[0.6px]' : 'opacity-100'
                        }`}
                      >
                        {/* Active audio reader line highlights */}
                        {isPlayingNarration && idx === 0 && (
                          <span className="absolute -left-1 top-0 w-2 h-full bg-amber-500 rounded-full animate-pulse" />
                        )}

                        {renderParagraphWithHighlights(pText, idx, fontClass)}

                        {/* Floating actions widget right at the edge of the paragraph */}
                        <div className="absolute right-2 top-1.5 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1 bg-[#111419]/90 border border-white/10 p-1 rounded-lg text-[10px] items-center text-slate-300 font-mono">
                          <button
                            onClick={() => {
                              setSelectedParagraphIdx(idx);
                              setShowAddBookmarkForIdx(idx);
                              const currentSelection = window.getSelection()?.toString().trim();
                              if (currentSelection) {
                                setHighlightedPhraseInput(currentSelection);
                              } else {
                                setHighlightedPhraseInput('');
                              }
                            }}
                            className="px-2 py-1.5 hover:bg-emerald-500/20 hover:text-emerald-400 rounded-md transition-colors flex items-center gap-1 cursor-pointer"
                          >
                            <Bookmark className="w-3 h-3" />
                            <span>Estampar Nota</span>
                          </button>
                        </div>

                        {/* Bookmark comment expanding form block */}
                        {showAddBookmarkForIdx === idx && (
                          <div className="mt-3 bg-[#111419] border border-emerald-500/20 p-4 rounded-xl text-xs text-slate-300 space-y-4 font-sans max-w-lg relative z-20">
                            <strong className="font-serif text-amber-250 block">Agregar apunte marginal literario</strong>
                            
                            <div className="space-y-3">
                              {/* Highlight Phrase configuration */}
                              <div className="space-y-1">
                                <label className="text-[10px] text-slate-400 font-mono block font-bold uppercase">
                                  Frase destacada para resaltar en el texto o manuscrito (Opcional):
                                </label>
                                <input
                                  type="text"
                                  value={highlightedPhraseInput}
                                  onChange={(e) => setHighlightedPhraseInput(e.target.value)}
                                  placeholder="Selecciona texto en el párrafo antes de pulsar o escríbelo aquí..."
                                  className="w-full bg-[#0c0d10] border border-white/5 rounded-lg px-3 py-1.5 text-xs text-slate-200 outline-none focus:border-amber-500 transition-colors"
                                />
                                {highlightedPhraseInput && (
                                  <p className="text-[9px] text-amber-500/80 font-mono">
                                    &bull; Se resaltará esta frase exacta con el color elegido.
                                  </p>
                                )}
                              </div>

                              {/* Color picker */}
                              <div className="flex items-center justify-between bg-black/30 p-2 rounded-lg border border-white/5">
                                <span className="text-[10px] text-slate-400 font-mono">Color del subrayado:</span>
                                <div className="flex items-center gap-1.5">
                                  {([
                                    { name: 'yellow', label: 'Amarillo', colorClass: 'bg-yellow-400' },
                                    { name: 'emerald', label: 'Verde', colorClass: 'bg-emerald-400' },
                                    { name: 'pink', label: 'Rosa', colorClass: 'bg-pink-400' },
                                    { name: 'amber', label: 'Ámbar', colorClass: 'bg-amber-500' }
                                  ] as const).map((colorObj) => (
                                    <button
                                      key={colorObj.name}
                                      type="button"
                                      onClick={() => setSelectedHighlightColor(colorObj.name)}
                                      className={`w-4 h-4 rounded-full ${colorObj.colorClass} cursor-pointer transition-transform relative`}
                                      title={colorObj.label}
                                    >
                                      {selectedHighlightColor === colorObj.name && (
                                        <span className="absolute inset-0 m-auto w-1.5 h-1.5 bg-black rounded-full" />
                                      )}
                                    </button>
                                  ))}
                                </div>
                              </div>

                              <div className="space-y-1">
                                <label className="text-[10px] text-slate-400 font-mono block font-bold uppercase">
                                  Apreciación crítica o glosa al margen:
                                </label>
                                <textarea
                                  value={bookmarkInput}
                                  onChange={(e) => setBookmarkInput(e.target.value)}
                                  rows={2}
                                  placeholder="Ej. Una alegoría soberbia sobre el castigo al pensamiento divergente en Berna..."
                                  className="w-full bg-[#0c0d10] border border-white/5 rounded-xl p-3 text-xs text-slate-200 outline-none resize-none focus:border-emerald-500 transition-colors"
                                />
                              </div>
                              
                              <div className="flex justify-between items-center gap-4 text-[11px] border-t border-white/5 pt-3">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-slate-500 font-mono">Categoría:</span>
                                  <select
                                    value={bookmarkTag}
                                    onChange={(e) => setBookmarkTag(e.target.value)}
                                    className="bg-black/40 text-slate-300 py-1 px-1.5 rounded border border-white/5 outline-none font-mono text-[10px]"
                                  >
                                    <option value="Crítica">Crítica</option>
                                    <option value="Inspiración">Inspiración</option>
                                    <option value="Glosario">Glosario</option>
                                    <option value="Fé erratas">Fé de erratas</option>
                                  </select>
                                </div>

                                <div className="flex gap-2">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setShowAddBookmarkForIdx(null);
                                      setHighlightedPhraseInput('');
                                      setBookmarkInput('');
                                    }}
                                    className="px-2.5 py-1 text-slate-450 hover:text-slate-300 transition-colors"
                                  >
                                    Cancelar
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleAddBookmark(pText, idx)}
                                    className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-stone-950 font-bold rounded-lg transition-colors cursor-pointer"
                                  >
                                    Inscribir Apunte
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}

                      </div>
                    );
                  })}
                </div>

                {/* End of chapter signature protection card */}
                <div className="mt-12 pt-6 border-t border-[#000]/5 text-center select-none opacity-60 font-mono text-[10px] text-slate-500">
                  <p>&bull; Sello Protegido del Convenio de Berna / Copia y descargas liquidadas &bull;</p>
                  <p className="text-[8px] mt-0.5">Firma Criptográfica: MARGEN-SECURE-99A98-88B</p>
                </div>

              </div>
            ) : (
              <div className="h-96 bg-black/10 border border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center text-center p-8 text-slate-500 text-xs">
                <BookOpen className="w-10 h-10 text-slate-700 mb-2 animate-bounce" />
                <p className="font-serif">Elige un manuscrito en el listado para abrir la vitrina del lector.</p>
              </div>
            )
          )}

          {/* Bookmarks, Highlights & Marginalia Library block */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-3">
              <h4 className="font-serif text-base text-slate-100 font-bold flex items-center gap-1.5">
                <Bookmark className="w-5 h-5 text-emerald-500" />
                <span>Tus Glosas e Inscripciones Guardadas ({bookmarks.length} de {getMaxBookmarks()})</span>
              </h4>
              
              {bookmarks.length > 0 && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopySummary}
                    title="Copiar informe de apuntes"
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-[#111419] border border-white/5 hover:border-emerald-500/20 hover:text-emerald-400 text-slate-350 rounded-xl text-xs font-mono transition-all cursor-pointer shadow-sm active:scale-95"
                  >
                    <Layers className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Copiar Resumen</span>
                  </button>
                  <button
                    onClick={handleDownloadSummary}
                    title="Exportar archivo de resumen personal (.txt)"
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-stone-950 font-bold rounded-xl text-xs font-mono transition-all cursor-pointer shadow-sm active:scale-95"
                  >
                    <FileText className="w-3.5 h-3.5 text-stone-950" />
                    <span>Exportar Resumen</span>
                  </button>
                </div>
              )}
            </div>

            {bookmarks.length > 0 ? (
              <div className="grid sm:grid-cols-2 gap-4">
                {bookmarks.map((mark) => {
                  return (
                    <div key={mark.id} className="bg-[#111419] border border-white/5 p-4 rounded-xl flex flex-col justify-between space-y-3 relative group hover:border-[#10b981]/25 transition-all">
                      <div className="space-y-1.5 text-xs">
                        <div className="flex justify-between items-center">
                          <span className="text-[8px] font-mono tracking-widest uppercase px-2 py-0.5 rounded border leading-none bg-[#10b981]/10 text-emerald-400 border-white/5">
                            {mark.tag}
                          </span>
                          <span className="text-slate-500 font-mono text-[9px]">{mark.date}</span>
                        </div>
                        
                        <strong className="text-slate-300 font-serif text-[11px] block truncate">Margen de: {mark.bookTitle}</strong>
                        
                        {mark.highlightedPhrase && (
                          <div className={`p-2 rounded border border-white/5 text-[10px] italic flex flex-col gap-1 ${
                            mark.highlightColor === 'emerald' ? 'bg-emerald-950/20 text-emerald-300' :
                            mark.highlightColor === 'pink' ? 'bg-pink-950/20 text-pink-300' :
                            mark.highlightColor === 'amber' ? 'bg-amber-950/20 text-amber-305' :
                            'bg-yellow-950/20 text-yellow-300'
                          }`}>
                            <span className="text-[8px] font-mono tracking-widest uppercase font-bold not-italic">
                              Frase Resaltada:
                            </span>
                            "{mark.highlightedPhrase}"
                          </div>
                        )}

                        <blockquote className="border-l border-white/10 pl-2.5 text-slate-450 italic line-clamp-3 text-[10.5px]">
                          "{mark.passage}"
                        </blockquote>
                        
                        <p className="text-slate-200 font-sans text-[11.5px] bg-[#0c0d10]/20 p-2 rounded border border-white/5 text-[11px] leading-relaxed">
                          {mark.note}
                        </p>
                      </div>

                      <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 border-t border-white/5 pt-2">
                        <span>Ref ID: {mark.id.substring(7, 13)}</span>
                        <button
                          onClick={() => handleDeleteBookmark(mark.id)}
                          className="text-red-500/60 hover:text-red-400 cursor-pointer flex items-center gap-1 text-[10px]"
                        >
                          <Trash className="w-3 h-3" />
                          <span>Prescindir</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-black/10 border border-dashed border-white/5 rounded-2xl py-8 text-center text-slate-500 text-xs">
                <span>No has estallado ninguna nota marginal aún. Roza un párrafo en el lector y pulsa "Estampar Nota" para registrar tus iluminaciones críticas.</span>
              </div>
            )}
          </div>

        </div>

      </div>
    )}

    {/* SUBTAB 2: PROMOCIÓN EDITORIAL (AUTHOR AD CREATOR & ADS GALLERY) */}
    {activeSubTab === 'ads_creator' && (
      <div className="grid md:grid-cols-12 gap-6 items-start">
        
        {/* Ad maker form Left Column */}
        <div className="md:col-span-12 lg:col-span-5 space-y-6">
          <div className="bg-[#111419] border border-white/5 rounded-2xl p-5 space-y-4 shadow-xl">
            <div className="space-y-1">
              <h3 className="font-serif text-sm font-bold text-slate-100 flex items-center gap-1.5">
                <Megaphone className="w-4 h-4 text-emerald-400" />
                <span>Crear Anuncio de Libro</span>
              </h3>
              <p className="text-[10px] text-slate-500">Diseña de forma rotativa publicidad de honor para tus cuadernos o borradores</p>
            </div>

            <form onSubmit={handleCreateAd} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="text-[10px] text-slate-400 font-mono block">Obra o Volumen a Promocionar</label>
                <input
                  type="text"
                  required
                  value={adTitle}
                  onChange={(e) => setAdTitle(e.target.value)}
                  placeholder="Ej. Memorias de un Relojero de Berna"
                  className="w-full bg-[#0c0d10] border border-white/5 p-3 rounded-xl text-slate-200 outline-none focus:border-emerald-500 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] text-slate-400 font-mono block">Eslogan o Gancho Literario</label>
                <textarea
                  required
                  rows={2}
                  value={adSlogan}
                  onChange={(e) => setAdSlogan(e.target.value)}
                  placeholder="Ej. El tiempo corre hacia atrás en los sótanos húmedos de la gran catedral..."
                  className="w-full bg-[#0c0d10] border border-white/5 p-3 rounded-xl text-slate-200 outline-none focus:border-emerald-500 transition-colors resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 font-mono block">Estética de la Tarjeta</label>
                  <select
                    value={adStyle}
                    onChange={(e) => setAdStyle(e.target.value as any)}
                    className="w-full bg-[#0c0d10] border border-white/5 p-2.5 rounded-xl text-slate-300 outline-none font-sans"
                  >
                    <option value="Rústica">Rústica</option>
                    <option value="Óleo">Óleo barroco</option>
                    <option value="Minimalista">Minimalista</option>
                    <option value="Pergamino">Pergamino Vintage</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 font-mono block">Imagen de Portada (Opcional)</label>
                  <input
                    type="text"
                    value={adCoverUrl}
                    onChange={(e) => setAdCoverUrl(e.target.value)}
                    placeholder="URL o dejar en blanco para aleatorio"
                    className="w-full bg-[#0c0d10] border border-white/5 p-2.5 rounded-xl text-slate-300 outline-none font-mono text-[10px]"
                  />
                </div>
              </div>

              <div className="bg-black/45 border-l-2 border-emerald-500 p-3 rounded-xl space-y-1 select-none">
                <div className="flex justify-between text-[10px] font-mono text-emerald-400 font-bold">
                  <span>Precio del Gremio por Patrocinio:</span>
                  <span>50 MargenCoins 🪙</span>
                </div>
                <p className="text-[9px] text-slate-500 leading-normal">
                  Tu anuncio se acoplará de inmediato a la galería de rotación global del ecosistema visible para todos los copistas.
                </p>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-stone-950 font-bold rounded-xl text-xs font-mono transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md active:scale-95"
              >
                <PlusCircle className="w-4 h-4 text-stone-950" />
                <span>Publicar Anuncio Literario</span>
              </button>
            </form>
          </div>

          {/* Live Interactive Preview block */}
          <div className="bg-black/20 border border-dashed border-white/5 rounded-2xl p-4 space-y-3.5">
            <span className="text-[9px] font-mono tracking-wider font-bold text-slate-400 block">PREVISUALIZACIÓN EN TIEMPO REAL:</span>
            <div className={`p-4 rounded-xl border flex flex-col justify-between space-y-3 shadow-md relative overflow-hidden h-40 ${
              adStyle === 'Óleo' ? 'bg-gradient-to-br from-violet-950/40 via-black to-slate-900 border-violet-500/10' :
              adStyle === 'Pergamino' ? 'bg-[#FAF6F0] border-[#E2D5C3] text-[#2C241E]' :
              adStyle === 'Minimalista' ? 'bg-[#0f1115] border-white/10 text-slate-300' :
              'bg-gradient-to-r from-emerald-950/20 to-stone-900 border-white/5 text-slate-200'
            }`}>
              <div className="flex gap-3">
                <div className="w-12 h-18 bg-stone-900 border border-white/5 rounded overflow-hidden flex-none">
                  <img 
                    src={adCoverUrl.trim() || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=150'} 
                    alt="preview" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="min-w-0 space-y-0.5 text-left">
                  <span className="text-[8px] font-mono tracking-widest uppercase bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded border border-white/5">
                    Borrador: Estilo {adStyle}
                  </span>
                  <strong className="text-xs font-serif font-bold block truncate mt-1">{adTitle || 'Libro sin Título'}</strong>
                  <p className="text-[10px] leading-relaxed line-clamp-2 italic text-slate-400 font-serif">"{adSlogan || 'Las palabras que todavía esperan nacer...'}"</p>
                </div>
              </div>
              <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 border-t border-white/5 pt-2">
                <span>Creador: {userRole === 'Escritor' ? 'Tu pluma' : 'Lector Invitado'}</span>
                <span className="text-emerald-500 font-bold">&#10084; 0 apreciaciones</span>
              </div>
            </div>
          </div>

        </div>

        {/* Book ad library Right Column */}
        <div className="md:col-span-12 lg:col-span-7 space-y-4">
          <div className="border-b border-white/5 pb-2">
            <span className="text-[9px] uppercase tracking-wider text-emerald-400 font-mono font-bold block mb-1">MÓDULO DE ANUNCIOS Y SERVICIOS</span>
            <h4 className="font-serif text-base text-slate-100 font-bold flex items-center gap-1.5">
              <Bookmark className="w-5 h-5 text-emerald-450" />
              <span>Galería de Promoción de Libros y Cuadernos</span>
            </h4>
            <p className="text-[10px] text-slate-500">Exposición rotativa bajo amparo de Berna para el fomento de creadores del ecosistema</p>
          </div>

          {/* SEARCH & FILTER CONTROLS FOR BOOK ADS */}
          <div className="bg-[#151920]/60 border border-white/5 rounded-2xl p-4.5 space-y-3.5 text-left shadow-md">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Buscar libro por título, autor o eslogan..."
                  value={searchBookQuery}
                  onChange={(e) => setSearchBookQuery(e.target.value)}
                  className="w-full bg-[#0c0d10] border border-white/5 pl-8 pr-3 py-1.5 rounded-xl text-xs text-slate-300 outline-none focus:border-emerald-500 font-sans"
                />
                <Eye className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2.5" />
              </div>
              {searchBookQuery && (
                <button
                  type="button"
                  onClick={() => setSearchBookQuery('')}
                  className="px-2.5 py-1.5 bg-white/5 hover:bg-white/10 rounded-xl text-[10px] text-slate-400 font-mono transition-colors cursor-pointer"
                >
                  Limpiar
                </button>
              )}
            </div>

            {/* Aesthetic style filters */}
            <div className="flex flex-wrap items-center gap-2 text-[10.5px] font-mono">
              <span className="text-slate-500">Estética:</span>
              {['Todos', 'Rústica', 'Óleo', 'Minimalista', 'Pergamino'].map((style) => (
                <button
                  key={style}
                  type="button"
                  onClick={() => setFilterBookStyle(style)}
                  className={`px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                    filterBookStyle === style
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 font-bold'
                      : 'bg-black/20 border-white/5 text-slate-450 hover:text-slate-350 hover:border-white/10'
                  }`}
                >
                  {style === 'Todos' ? 'Cualquier Estilo' : style}
                </button>
              ))}
            </div>
          </div>

          {/* Filtered mapping execution */}
          {(() => {
            const filteredBookAds = bookAds.filter((ad) => {
              const matchesStyle = filterBookStyle === 'Todos' || ad.style === filterBookStyle;
              const matchesQuery = 
                ad.bookTitle.toLowerCase().includes(searchBookQuery.toLowerCase()) ||
                ad.author.toLowerCase().includes(searchBookQuery.toLowerCase()) ||
                ad.slogan.toLowerCase().includes(searchBookQuery.toLowerCase());
              return matchesStyle && matchesQuery;
            });

            if (filteredBookAds.length === 0) {
              return (
                <div className="bg-black/10 border border-dashed border-white/5 rounded-2xl py-12 text-center text-slate-500 text-xs">
                  <span>Ninguna publicación coincide con los criterios de búsqueda o estilo seleccionados. Try clearing filters.</span>
                </div>
              );
            }

            return (
              <div className="grid sm:grid-cols-2 gap-4">
                {filteredBookAds.map((ad) => {
                  const isPergamino = ad.style === 'Pergamino';
                  return (
                    <div 
                      key={ad.id} 
                      className={`p-4 rounded-xl border flex flex-col justify-between space-y-4 shadow-xl relative overflow-hidden transition-all hover:scale-[1.01] ${
                        ad.style === 'Óleo' ? 'bg-gradient-to-br from-indigo-950/30 via-stone-950 to-stone-900 border-indigo-500/10' :
                        ad.style === 'Pergamino' ? 'bg-[#F9F5EE] border-[#DFD5C4] text-[#2D241D]' :
                        ad.style === 'Minimalista' ? 'bg-[#111419] border-white/5 text-slate-300' :
                        'bg-gradient-to-r from-emerald-950/20 to-stone-900 border-white/5 text-slate-200'
                      }`}
                    >
                      <div className="flex gap-3">
                        {/* Book Thumbnail */}
                        <div className="w-16 h-24 bg-stone-950 border border-white/5 rounded-lg overflow-hidden flex-none shadow-md">
                          <img 
                            src={ad.imageCover} 
                            alt={ad.bookTitle}
                            className="w-full h-full object-cover" 
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        {/* Info layout */}
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex justify-between items-center">
                            <span className={`text-[8px] font-mono tracking-widest uppercase px-1.5 py-0.5 rounded leading-none ${
                              isPergamino ? 'bg-[#DFD5C4]/40 text-[#2D241D] border-[#C3B7A1]/40 border' : 'bg-[#10b981]/15 text-emerald-400 border border-white/5'
                            }`}>
                              {ad.style}
                            </span>
                            <span className={`text-[9px] font-mono ${isPergamino ? 'text-stone-550' : 'text-slate-500'}`}>{ad.date}</span>
                          </div>
                          
                          <strong className="text-xs font-serif font-bold block truncate mt-1">{ad.bookTitle}</strong>
                          <p className={`text-[8.5px] font-mono ${isPergamino ? 'text-[#8A7968]' : 'text-slate-505'}`}>Por: {ad.author}</p>
                          
                          <blockquote className={`text-[10px] italic leading-normal line-clamp-3 pl-2 border-l border-white/10 ${
                            isPergamino ? 'text-stone-600 border-stone-300' : 'text-slate-400'
                          }`}>
                            "{ad.slogan}"
                          </blockquote>
                        </div>
                      </div>

                      <div className={`flex justify-between items-center text-[9px] font-mono pt-2.5 border-t ${
                        isPergamino ? 'border-[#DFD5C4]/40 text-stone-500' : 'border-white/5 text-slate-500'
                      }`}>
                        <span>Ref ID: AD-{ad.id.slice(-5)}</span>
                        <button
                          onClick={() => handleLikeAd(ad.id)}
                          className={`cursor-pointer flex items-center gap-1.5 text-[10px] font-bold transition-all active:scale-90 ${
                            isPergamino ? 'hover:text-red-700 text-stone-600' : 'hover:text-red-400 text-slate-400'
                          }`}
                        >
                          <Heart className="w-3.5 h-3.5 text-red-500 fill-red-505/20 hover:scale-110 transition-transform" />
                          <span>Apreciar ({ad.likes})</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })()}
        </div>

      </div>
    )}

    {/* SUBTAB 3: TABLÓN DE SERVICIOS PROFESSIONALS & BRAND BOARD */}
    {activeSubTab === 'ads_services' && (
      <div className="grid md:grid-cols-12 gap-6 items-start">
        
        {/* Brand alerts & submission form column */}
        <div className="md:col-span-12 lg:col-span-4 space-y-6">
          
          {/* Brand ads section */}
          <div className="bg-[#111419] border border-white/5 rounded-2xl p-5 space-y-4 shadow-xl">
            <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono font-bold block">🚨 ANUNCIOS OFICIALES DE LA MARCA</span>
            
            <div className="space-y-3 text-xs font-sans">
              {brandAds.map((alert) => (
                <div 
                  key={alert.id} 
                  className={`p-3.5 rounded-xl border space-y-1.5 ${
                    alert.urgency === 'high' 
                      ? 'bg-red-950/20 border-red-500/20 text-red-300' 
                      : 'bg-emerald-950/20 border-emerald-500/20 text-emerald-300'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-[9px] tracking-wider uppercase font-bold">Aviso del Gremio ({alert.date})</span>
                    <span className={`text-[8px] font-mono uppercase px-1.5 py-0.5 rounded ${
                      alert.urgency === 'high' ? 'bg-red-500/10 border border-red-500/20' : 'bg-emerald-500/10'
                    }`}>
                      {alert.urgency === 'high' ? 'Crítico' : 'Boletín'}
                    </span>
                  </div>
                  <strong className="font-serif text-sm block tracking-tight leading-snug">{alert.title}</strong>
                  <p className="text-[11px] leading-relaxed opacity-90">{alert.message}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Provider entry registration form */}
          <div className="bg-[#111419] border border-white/5 rounded-2xl p-5 space-y-4 shadow-xl">
            <div className="space-y-1">
              <h3 className="font-serif text-sm font-bold text-slate-100 flex items-center gap-1.5">
                <Edit3 className="w-4 h-4 text-emerald-450" />
                <span>Ofrecer mi Oficio</span>
              </h3>
              <p className="text-[10px] text-slate-550">¿Eres ilustrador, corrector de estilo o maquetador? Regístralo</p>
            </div>

            <form onSubmit={handleCreateServiceAd} className="space-y-3.5 text-xs">
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-mono block">Mi Nombre o Alias</label>
                <input
                  type="text"
                  required
                  value={providerName}
                  onChange={(e) => setProviderName(e.target.value)}
                  placeholder="Ej. Jerónimo Cincel de Cobre"
                  className="w-full bg-[#0c0d10] border border-white/5 p-2.5 rounded-xl text-slate-200 outline-none focus:border-emerald-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-mono block">Oficio Profesional</label>
                <select
                  value={providerRole}
                  onChange={(e) => setProviderRole(e.target.value)}
                  className="w-full bg-[#0c0d10] border border-white/5 p-2.5 rounded-xl text-slate-300 outline-none"
                >
                  <option value="Ilustrador de Portadas">Ilustrador de Portadas</option>
                  <option value="Corrector de Estilo">Corrector de Estilo</option>
                  <option value="Maquetador KDP">Maquetador KDP & Libros Físicos</option>
                  <option value="Asesor Jurídico de Berna">Asesor Jurídico de Berna</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-mono block">Eslogan de Llamado</label>
                <input
                  type="text"
                  required
                  value={providerSlogan}
                  onChange={(e) => setProviderSlogan(e.target.value)}
                  placeholder="Ej. Trazos épicos medievales para cubiertas góticas."
                  className="w-full bg-[#0c0d10] border border-white/5 p-2.5 rounded-xl text-slate-200 outline-none focus:border-emerald-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-mono block">Explicación Corta del Portfolio</label>
                <textarea
                  required
                  rows={2}
                  value={providerDesc}
                  onChange={(e) => setProviderDesc(e.target.value)}
                  placeholder="Describe tus métodos... Ej: Dibujo con tableta imitando madera tradicional."
                  className="w-full bg-[#0c0d10] border border-white/5 p-2.5 rounded-xl text-slate-200 outline-none focus:border-emerald-500 resize-none leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 font-mono block">Precio Reclamado</label>
                  <input
                    type="text"
                    value={providerPricing}
                    onChange={(e) => setProviderPricing(e.target.value)}
                    placeholder="Ej. 10 coins / página"
                    className="w-full bg-[#0c0d10] border border-white/5 p-2.5 rounded-xl text-slate-200 outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 font-mono block">Contacto / Dirección</label>
                  <input
                    type="email"
                    required
                    value={providerContact}
                    onChange={(e) => setProviderContact(e.target.value)}
                    placeholder="correo@margen.org"
                    className="w-full bg-[#0c0d10] border border-white/5 p-2.5 rounded-xl text-slate-200 outline-none focus:border-emerald-500 font-mono text-[10.5px]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-stone-950 font-bold rounded-xl text-xs font-mono transition-all cursor-pointer shadow-md active:scale-95"
              >
                Registrar mi Oficio
              </button>
            </form>
          </div>

        </div>

        {/* Service Directory listings Right Column */}
        <div className="md:col-span-12 lg:col-span-8 space-y-4">
          <div className="border-b border-white/5 pb-2">
            <span className="text-[9px] uppercase tracking-wider text-emerald-400 font-mono font-bold block mb-1">MÓDULO DE ANUNCIOS Y SERVICIOS</span>
            <h4 className="font-serif text-base text-slate-100 font-bold flex items-center gap-1.5">
              <Briefcase className="w-5 h-5 text-emerald-400" />
              <span>Gremio de Colaboradores de Notas al Margen</span>
            </h4>
            <p className="text-[10px] text-slate-500">Contacta y contrata maquetadores, ilustradores y correctores homologados por el Convenio de Berna</p>
          </div>

          {/* SEARCH & FILTER CONTROLS FOR SERVICE ADS */}
          <div className="bg-[#151920]/60 border border-white/5 rounded-2xl p-4.5 space-y-3.5 text-left shadow-md">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Buscar colaborador por nombre, oficio, lema, contacto..."
                  value={searchServiceQuery}
                  onChange={(e) => setSearchServiceQuery(e.target.value)}
                  className="w-full bg-[#0c0d10] border border-white/5 pl-8 pr-3 py-1.5 rounded-xl text-xs text-slate-300 outline-none focus:border-emerald-500 font-sans"
                />
                <Eye className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2.5" />
              </div>
              {searchServiceQuery && (
                <button
                  type="button"
                  onClick={() => setSearchServiceQuery('')}
                  className="px-2.5 py-1.5 bg-white/5 hover:bg-white/10 rounded-xl text-[10px] text-slate-400 font-mono transition-colors cursor-pointer"
                >
                  Limpiar
                </button>
              )}
            </div>

            {/* Role category filters */}
            <div className="flex flex-wrap items-center gap-2 text-[10.5px] font-mono">
              <span className="text-slate-500 font-medium">Especialidad:</span>
              {[
                { value: 'Todos', label: 'Todos' },
                { value: 'Ilustrador de Portadas', label: 'Ilustración' },
                { value: 'Corrector de Estilo', label: 'Corrección de Estilo' },
                { value: 'Maquetador KDP', label: 'Maquetación' },
                { value: 'Asesor Jurídico de Berna', label: 'Leyes/Asesorías' }
              ].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setFilterServiceRole(opt.value)}
                  className={`px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                    filterServiceRole === opt.value
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 font-bold'
                      : 'bg-black/20 border-white/5 text-slate-450 hover:text-slate-350 hover:border-white/10'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Filtered service mapping execution */}
          {(() => {
            const filteredServiceAds = serviceAds.filter((item) => {
              const matchesRole = filterServiceRole === 'Todos' || item.role === filterServiceRole;
              const matchesQuery = 
                item.provider.toLowerCase().includes(searchServiceQuery.toLowerCase()) ||
                item.role.toLowerCase().includes(searchServiceQuery.toLowerCase()) ||
                item.slogan.toLowerCase().includes(searchServiceQuery.toLowerCase()) ||
                item.description.toLowerCase().includes(searchServiceQuery.toLowerCase()) ||
                item.contact.toLowerCase().includes(searchServiceQuery.toLowerCase());
              return matchesRole && matchesQuery;
            });

            if (filteredServiceAds.length === 0) {
              return (
                <div className="bg-black/10 border border-dashed border-white/5 rounded-2xl py-12 text-center text-slate-500 text-xs">
                  <span>Ningún proveedor de oficio se ajusta a los criterios de búsqueda o especialidad seleccionados. Try clearing filters.</span>
                </div>
              );
            }

            return (
              <div className="grid sm:grid-cols-2 gap-4">
                {filteredServiceAds.map((item) => (
                  <div 
                    key={item.id} 
                    className="bg-[#111419] border border-white/5 p-5 rounded-2xl flex flex-col justify-between space-y-4 hover:border-emerald-500/25 transition-all shadow-xl text-left"
                  >
                    <div className="space-y-2">
                      <div className="flex justify-between items-start">
                        <div className="space-y-0.5">
                          <h5 className="font-serif text-sm text-slate-100 font-bold tracking-tight">{item.provider}</h5>
                          <span className="text-[9px] font-mono tracking-widest uppercase bg-emerald-500/15 text-emerald-400 border border-white/5 px-2 py-0.5 rounded leading-none">
                            {item.role}
                          </span>
                        </div>
                        <span className="text-[9px] text-slate-500 font-mono">{item.date}</span>
                      </div>

                      <p className="text-xs text-slate-300 font-bold font-serif leading-snug">"{item.slogan}"</p>
                      <p className="text-[11px] text-slate-400 leading-relaxed font-sans">{item.description}</p>
                      
                      <div className="bg-black/55 p-3 rounded-xl border border-white/5 space-y-1 text-[11px]">
                        <div className="flex justify-between items-center text-slate-400">
                          <span>Fondo de Honorarios Exigidos:</span>
                          <strong className="text-amber-500 font-mono">{item.pricing}</strong>
                        </div>
                        <div className="flex justify-between items-center text-slate-400 font-mono text-[9px]">
                          <span>Sello postal de Berna:</span>
                          <span className="text-emerald-400 truncate">{item.contact}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-2.5 border-t border-white/5 text-[10px] font-mono">
                      <span>Homologado con Cert. #{item.id.slice(-4)}</span>
                      <button
                        onClick={() => {
                          alert(`Propuesta enviada al buzón del gremio de "${item.provider}". Su servicio de ${item.role} se comunicará contigo vía ${item.contact}.`);
                        }}
                        className="cursor-pointer bg-[#1e232d] hover:bg-emerald-600 hover:text-stone-950 text-emerald-400 px-3 py-1 rounded-lg transition-all font-bold font-mono active:scale-95"
                      >
                        Solicitar Trato
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            );
          })()}
        </div>

      </div>
    )}

    {/* SUBTAB 4: AULA VIRTUAL (CREATIVE WRITING CLASSROOM) */}
    {activeSubTab === 'classroom' && (
      <div className="grid md:grid-cols-12 gap-6 items-start">
        
        {/* Practice workshops Left column */}
        <div className="md:col-span-12 lg:col-span-5 space-y-4">
          <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono font-bold block">🎓 SELECCIONA TALLER EN CURSO IMPARTIDO</span>
          
          <div className="space-y-3">
            {workshopsList.map((wk, index) => (
              <button
                key={wk.id}
                onClick={() => {
                  setActiveWorkshop(index);
                  setExerciseText('');
                }}
                className={`w-full p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col space-y-2.5 shadow-md ${
                  activeWorkshop === index 
                    ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300' 
                    : 'bg-[#111419] hover:bg-[#151921] border-white/5 text-slate-400'
                }`}
              >
                <div className="flex justify-between items-center w-full">
                  <span className="text-[8px] font-mono tracking-widest uppercase bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-white/5">
                    {wk.badge}
                  </span>
                  <span className="text-[9.5px] font-mono text-slate-550">Mentor: {wk.mentor}</span>
                </div>

                <h5 className="font-serif text-sm font-bold text-slate-100 tracking-tight leading-snug">{wk.title}</h5>
                <p className="text-[11px] leading-relaxed opacity-85 font-sans">{wk.objective}</p>
              </button>
            ))}
          </div>

          {/* Chat discussion window */}
          <div className="bg-[#111419] border border-white/5 rounded-2xl p-4.5 space-y-3 shadow-xl text-xs font-sans">
            <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider block font-bold">💬 DIÁLOGOS EN EL CLAUSTRO DE ESCRITORES</span>
            
            <div className="space-y-3 h-44 overflow-y-auto pr-1.5 scrollbar-thin scrollbar-thumb-white/5 scrollbar-track-transparent">
              <div className="space-y-1 bg-black/40 p-2.5 rounded-xl border border-white/5">
                <div className="flex justify-between font-mono text-[9px] text-slate-505">
                  <span className="text-emerald-400 font-bold">&bull; Eusebio Margenat</span>
                  <span>10:30 AM</span>
                </div>
                <p className="text-[10.5px] leading-relaxed text-slate-400">"Colegas, la sobre-adjetivación es una peste burguesa. El Sello de Berna recompensa la valentía del sustantivo desnudo."</p>
              </div>

              <div className="space-y-1 bg-black/40 p-2.5 rounded-xl border border-white/5">
                <div className="flex justify-between font-mono text-[9px] text-slate-505">
                  <span className="text-[#a78bfa] font-bold">&bull; Isolda Vance</span>
                  <span>Ayer</span>
                </div>
                <p className="text-[10.5px] leading-relaxed text-slate-400 font-serif">"Cuando dejes de nombrar el miedo de tu personaje, su sombra temblará con el doble de fuerza entre los interlineados."</p>
              </div>
            </div>
          </div>

        </div>

        {/* Active Workstation Submit Area Right Column */}
        <div className="md:col-span-12 lg:col-span-7 space-y-6">
          
          {/* Active exercise details */}
          <div className="bg-[#111419] border border-white/5 rounded-2xl p-5 space-y-4.5 shadow-xl font-sans text-xs">
            <div className="space-y-1">
              <span className="text-[9px] font-mono text-slate-500 uppercase bg-black/40 border border-white/5 px-2.5 py-0.5 rounded-md">Consigna de Evaluación</span>
              <h4 className="font-serif text-base text-slate-100 font-bold block mt-1">
                Tema: {workshopsList[activeWorkshop].title}
              </h4>
              <p className="text-[11px] text-slate-500">Prueba práctica e interactiva con tutor virtual de la academia</p>
            </div>

            <div className="bg-emerald-950/20 border border-emerald-900/30 p-4 rounded-xl space-y-1 text-[11.5px] text-emerald-400 border-l-2 border-emerald-550 leading-normal">
              <strong className="block font-mono text-[9.5px] uppercase tracking-widest font-bold">REGLA Y RETO ENVIADO:</strong>
              <p className="font-serif text-sm italic py-1.5 font-medium text-slate-100">"{workshopsList[activeWorkshop].prompt}"</p>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] text-slate-400 font-mono block font-bold uppercase">Tu Manuscrito/Ejercicio Literario:</label>
              <textarea
                rows={4}
                value={exerciseText}
                onChange={(e) => setExerciseText(e.target.value)}
                placeholder="Redacta pacientemente tu prosa aquí..."
                className="w-full bg-[#0c0d10] border border-white/5 p-4 text-xs font-serif rounded-xl text-slate-200 outline-none focus:border-emerald-500 leading-relaxed resize-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[11px] select-none">
              <span className="text-slate-550 font-mono">Recompensa Académica: <strong className="text-emerald-450">+15 MargenCoins 🪙</strong></span>
              <button
                type="button"
                onClick={handleClassroomSubmit}
                className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 text-stone-950 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer shadow-md active:scale-95 flex items-center gap-1.5 self-start"
              >
                <GraduationCap className="w-4 h-4 text-stone-950" />
                <span>Enviar al Consistorio de Tutores</span>
              </button>
            </div>
          </div>

          {/* Submissions feed list & Simulated evaluations */}
          <div className="space-y-4">
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-mono font-bold block">PIZARRA COLECTIVA DEL AULA & EVALUACIONES DE EXPERTOS</span>
            
            <div className="space-y-4">
              {studentEssays.length > 0 ? (
                studentEssays.map((essay) => (
                  <div key={essay.id} className="bg-[#111419] border border-white/5 p-5 rounded-2xl space-y-3.5 shadow-xl">
                    <div className="flex justify-between items-center pb-2.5 border-b border-white/5">
                      <div className="flex gap-2 items-center">
                        <span className="text-xs font-bold text-slate-200 font-serif">Autor: @{essay.studentName}</span>
                        <span className="text-[9px] font-mono text-slate-500">Enviado: {essay.date}</span>
                      </div>
                      <span className="text-[9px] font-mono text-emerald-400 font-bold bg-[#10b981]/15 px-2 py-0.5 rounded leading-none">
                        Evaluado
                      </span>
                    </div>

                    <div className="space-y-1.5 text-xs">
                      <span className="text-[9px] text-slate-500 font-mono block">PROSA ENTREGADA:</span>
                      <p className="text-slate-350 italic font-serif leading-relaxed text-[12px] bg-[#0c0d10]/20 p-3 rounded-xl border border-white/5">
                        "{essay.essayText}"
                      </p>
                    </div>

                    {essay.tutorFeedback && (
                      <div className="bg-[#fbbf24]/10 border border-[#fbbf24]/15 p-4 rounded-xl space-y-2 text-xs relative overflow-hidden text-[#fbbf24]">
                        <div className="flex gap-1.5 items-center font-bold">
                          <Sparkles className="w-4 h-4 text-[#fbbf24]" />
                          <span className="font-serif">Evaluación Crítica del Maestro del Consistorio:</span>
                        </div>
                        <p className="text-[11px] leading-relaxed italic font-serif opacity-95">"{essay.tutorFeedback}"</p>
                        <span className="absolute bottom-1 right-2 opacity-5 font-serif text-5xl select-none leading-none">APTO</span>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="bg-black/10 border border-dashed border-white/5 rounded-2xl py-8 text-center text-slate-500 text-xs">
                  <span>Ningún borrador en la pizarra todavía. Sé el primero del claustro en presentar tu escrito.</span>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    )}

    {/* SUBTAB 5: ESTATUTO DE REGULACIONES LEGALES */}
    {activeSubTab === 'legal' && (
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Certificate header shield block */}
        <div className="bg-[#111419] border border-white/5 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row items-center gap-5 justify-between relative overflow-hidden">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 bg-indigo-950/40 text-indigo-400 px-3 py-1 border border-indigo-900/40 rounded-full font-mono text-xs">
              <Scale className="w-3.5 h-3.5" />
              <span>Registro Regulatorio Unificado de Notas al Margen</span>
            </div>
            <h3 className="font-serif text-lg font-bold text-slate-100 uppercase tracking-tight">Custodia e Integridad de la Propiedad Intelectual</h3>
            <p className="text-[11px] text-slate-400 leading-normal max-w-xl">
              La Junta de Conservadores de Notas al Margen rige el ecosistema de acuerdo con el Convenio de Berna de 1886. Los estatutos legales a continuación son de cumplimiento obligatorio para todos los autores, copistas e ilustradores del gremio.
            </p>
          </div>
          
          <div className="flex flex-col items-center flex-none relative group select-none">
            <div className="w-16 h-16 rounded-full bg-emerald-900/20 border-2 border-emerald-500 flex items-center justify-center relative shadow-[0_0_15px_rgba(16,185,129,0.3)]">
              <Award className="w-8 h-8 text-emerald-400" />
            </div>
            <span className="text-[9px] font-mono uppercase tracking-widest text-emerald-400 font-bold mt-2">SELLO DE BERNA</span>
          </div>
        </div>

        {/* Legal administrator config board panel */}
        <div className="bg-[#111419] border border-white/5 rounded-2xl p-5 space-y-4 shadow-xl text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-3 pb-3">
            <div className="space-y-0.5">
              <h4 className="font-serif text-sm font-bold text-slate-100 flex items-center gap-1.5">
                <Scale className="w-4 h-4 text-indigo-400" />
                <span>Covenants Legales del Ecosistema Rector</span>
              </h4>
              <p className="text-[10px] text-slate-500">Manejo centralizado de términos constitucionales y licencias de honor corporativas</p>
            </div>

            {/* simulated administration toggle */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-slate-500">Rol: @{userRole} &bull;</span>
              <button
                onClick={() => {
                  setAdminModeActive(!adminModeActive);
                  // Prepopulate texts
                  setPillarTexts({
                    'pillar-1': legalPillars[0].content,
                    'pillar-2': legalPillars[1].content,
                    'pillar-3': legalPillars[2].content
                  });
                }}
                className={`px-3 py-1.5 rounded-xl text-[10px] font-mono transition-all cursor-pointer border ${
                  adminModeActive 
                    ? 'bg-amber-600 border-amber-500 text-stone-950 font-bold shadow-md' 
                    : 'bg-black/40 border-white/10 text-slate-450 hover:text-slate-200 hover:border-white/25'
                }`}
              >
                {adminModeActive ? 'Desactivar Edición' : 'Consola del Administrador (Editar Legales)'}
              </button>
            </div>
          </div>

          {/* Display / Editable columns */}
          <div className="space-y-6">
            {legalPillars.map((pillar) => {
              const isEditable = adminModeActive;
              return (
                <div key={pillar.id} className="bg-black/25 border border-white/5 rounded-2xl p-5 relative overflow-hidden hover:border-white/10 transition-all text-left">
                  
                  {/* Decorative back wax seal */}
                  <div className="absolute right-30 -bottom-10 opacity-5 select-none font-serif text-8xl font-bold">
                    BERNA
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h5 className="font-serif text-base text-slate-200 font-bold tracking-tight">
                        {pillar.title}
                      </h5>
                      <span className="text-[9px] font-mono text-emerald-400 bg-emerald-950/20 px-2 py-0.5 rounded uppercase tracking-wide leading-none border border-white/5">
                        Firmado
                      </span>
                    </div>

                    {isEditable ? (
                      <div className="space-y-2 pt-1 font-sans">
                        <label className="text-[10px] text-amber-505 font-mono block">Editar Contenido de Cláusulas Oficiales:</label>
                        <textarea
                          rows={4}
                          value={pillarTexts[pillar.id]}
                          onChange={(e) => setPillarTexts({
                            ...pillarTexts,
                            [pillar.id]: e.target.value
                          })}
                          className="w-full bg-[#0c0d10] border border-[#f59e0b]/30 p-3.5 text-xs text-slate-200 outline-none rounded-xl focus:border-amber-500 leading-relaxed resize-none font-serif"
                        />
                      </div>
                    ) : (
                      <p className="text-[12px] leading-relaxed text-slate-400 font-serif bg-black/15 p-3 rounded-lg">
                        {pillar.content}
                      </p>
                    )}

                  </div>
                </div>
              );
            })}
          </div>

          {/* Admin Save Bar */}
          {adminModeActive && (
            <div className="bg-amber-950/20 border border-amber-[#fbbf24]/15 p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-sans text-xs text-amber-300">
              <div className="space-y-0.5 text-left">
                <strong className="block font-mono text-[10px] text-amber-500 uppercase font-bold tracking-widest">Aprobación Concluyente:</strong>
                <span>Como administrador del ecosistema, tu estampación alterará los covenants legales de Notas al Margen de forma irreversible.</span>
              </div>

              <div className="flex gap-2 self-start sm:self-center">
                <button
                  type="button"
                  onClick={() => setAdminModeActive(false)}
                  className="px-3 py-1.5 text-slate-400 hover:text-slate-350 transition-colors cursor-pointer"
                >
                  Descartar Altera
                </button>
                <button
                  type="button"
                  onClick={handleSaveLegalPillars}
                  className="px-4 py-1.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold rounded-lg font-mono transition-colors cursor-pointer shadow-sm active:scale-95 text-stone-950"
                >
                  Sellar con Cuña y Guardar
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    )}

    {/* SUBTAB 6: BIBLIOTECA VIRTUAL */}
    {activeSubTab === 'library' && (
      <div className="space-y-6">
        {/* Banner with Sello */}
        <div className="bg-gradient-to-r from-emerald-950/20 via-stone-950 to-indigo-950/20 border border-white/5 rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-xl">
          <div className="space-y-1.5 text-left">
            <span className="text-[9px] uppercase tracking-wider text-emerald-400 font-mono font-bold block mb-1">CUSTODIA DE LECTORES DE BERNA</span>
            <h3 className="font-serif text-xl font-bold text-slate-100">Santuario Literario: Biblioteca de Notas al Margen</h3>
            <p className="text-xs text-slate-400 max-w-2xl font-sans">
              Explora y visualiza todos los manuscritos consolidados y reliquias de autores homologados. Configura tu sintonía favorita como música de fondo para una inmersión completa.
            </p>
          </div>
          
          <div className="flex gap-3 justify-start items-center">
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-center">
              <span className="text-[10px] uppercase font-mono text-emerald-400 block font-bold">TOTAL LIBROS</span>
              <strong className="text-lg font-serif text-slate-100">{allBooks.length}</strong>
            </div>
            <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-center">
              <span className="text-[10px] uppercase font-mono text-amber-400 block font-bold">COINS POR HOJA</span>
              <strong className="text-lg font-serif text-slate-100">10 🪙</strong>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT PANEL: Ranking & Filters (col-span-4) */}
          <div className="lg:col-span-4 space-y-6 text-left">
            
            {/* 🏆 RANKING PANEL */}
            <div className="bg-[#111419] border border-white/5 rounded-2xl p-5 space-y-4 shadow-xl">
              <div className="border-b border-white/5 pb-2.5 flex items-center justify-between">
                <h4 className="font-serif text-sm font-bold text-slate-100 flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-400" />
                  <span>Ranking del Lector Solitario</span>
                </h4>
                <span className="text-[9px] font-mono text-slate-500 uppercase">Clasificación de Obras</span>
              </div>

              <div className="space-y-3">
                {rankedBooks.slice(0, 5).map((book, idx) => {
                  const idKey = book.id || book.title;
                  const reads = bookReadCounts[idKey] || 0;
                  const genre = getBookGenre(book.id, book.title);
                  
                  // badge/color for podium
                  const podiumBadges = ["🥇", "🥈", "🥉", "🏅", "•"];
                  
                  return (
                    <div 
                      key={idKey}
                      onClick={() => {
                        setSelectedLibBook(book);
                        handleSimulateBookRead(book.id);
                      }}
                      className="p-3 rounded-xl bg-[#151920]/60 hover:bg-[#181d26] border border-white/5 hover:border-emerald-500/20 transition-all cursor-pointer flex gap-3 items-center group"
                    >
                      <span className="text-xl flex-none select-none w-6 text-center">
                        {podiumBadges[idx] || "•"}
                      </span>
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <strong className="text-xs font-serif text-slate-200 block truncate group-hover:text-emerald-400 transition-colors">
                          {book.title}
                        </strong>
                        <p className="text-[9px] font-mono text-slate-500 truncate">
                          Por: {book.author} | <span className="text-emerald-500/70">{genre}</span>
                        </p>
                      </div>
                      <div className="text-right flex-none">
                        <span className="font-mono text-xs font-bold text-amber-400 block">
                          {reads}
                        </span>
                        <span className="text-[8px] uppercase tracking-wider text-slate-500 block">lecturas</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 🔍 FILTERS PANEL */}
            <div className="bg-[#111419] border border-white/5 rounded-2xl p-5 space-y-4 shadow-xl">
              <div className="border-b border-white/5 pb-2 flex items-center justify-between">
                <h4 className="font-serif text-sm font-bold text-slate-100 flex items-center gap-2">
                  <Eye className="w-4 h-4 text-emerald-400" />
                  <span>Criterios de Segmentación</span>
                </h4>
                <button
                  onClick={() => {
                    setLibAuthorFilter('Todos');
                    setLibGenreFilter('Todos');
                    setLibSearchQuery('');
                  }}
                  className="text-[9px] font-mono text-emerald-400 hover:underline cursor-pointer"
                >
                  Reiniciar
                </button>
              </div>

              {/* Keyword Search */}
              <div className="space-y-1">
                <label className="text-[10px] font-mono text-slate-400 uppercase font-bold">Búsqueda Rápida</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Título, autor o fragmentos..."
                    value={libSearchQuery}
                    onChange={(e) => setLibSearchQuery(e.target.value)}
                    className="w-full bg-black/40 border border-white/5 pl-3 pr-3 py-2 rounded-xl text-xs text-slate-300 outline-none focus:border-emerald-500 font-sans"
                  />
                </div>
              </div>

              {/* Genre Filter */}
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-slate-400 uppercase font-bold block">Género Literario</label>
                <div className="flex flex-wrap gap-1">
                  {['Todos', 'Filosofía & Crítica', 'Poesía Lírica', 'Ficción Científica', 'Ficción Histórica', 'Narrativa Gótica', 'Narrativa General'].map((gen) => (
                    <button
                      key={gen}
                      onClick={() => setLibGenreFilter(gen)}
                      className={`px-2 py-1 text-[9.5px] font-mono rounded-lg border transition-all cursor-pointer ${
                        libGenreFilter === gen
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 font-bold'
                          : 'bg-black/20 border-white/5 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {gen}
                    </button>
                  ))}
                </div>
              </div>

              {/* Author Filter (Dynamic list) */}
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-slate-400 uppercase font-bold block">Filtro por Creador</label>
                <div className="flex flex-wrap gap-1">
                  {['Todos', ...new Set(allBooks.map(b => b.author).filter(Boolean))].map((auth) => (
                    <button
                      key={auth}
                      onClick={() => setLibAuthorFilter(auth)}
                      className={`px-2 py-1 text-[9.5px] font-mono rounded-lg border transition-all cursor-pointer ${
                        libAuthorFilter === auth
                          ? 'bg-amber-500/10 border-amber-500/30 text-amber-400 font-bold'
                          : 'bg-black/20 border-white/5 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {auth}
                    </button>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT PANEL: Immersive Stage & Book Catalog Grid (col-span-8) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* 🎻 IMMERSIVE PREVIEW READING STAGE */}
            {selectedLibBook ? (
              <div className="bg-[#111419] border-2 border-emerald-500/20 rounded-3xl p-5 sm:p-6 shadow-2xl text-left space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/2 rounded-full blur-3xl pointer-events-none" />
                
                {/* Header Info */}
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4 pb-4 border-b border-white/5">
                  <div className="flex gap-4">
                    <div className="w-14 h-20 rounded-lg bg-black border border-white/10 overflow-hidden flex-none shadow-md">
                      <img 
                        src={getBookCover(selectedLibBook.id)} 
                        alt="Book Art" 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="space-y-1">
                      <span className="px-2 py-0.5 rounded text-[8.5px] uppercase font-mono tracking-widest font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/10">
                        {getBookGenre(selectedLibBook.id, selectedLibBook.title)}
                      </span>
                      <h4 className="text-base sm:text-lg font-serif font-bold text-slate-100">{selectedLibBook.title}</h4>
                      <p className="text-[11px] text-slate-400 font-mono">Autoría: <span className="text-amber-400">{selectedLibBook.author}</span></p>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedLibBook(null)}
                    className="px-2.5 py-1.5 bg-white/5 hover:bg-white/10 rounded-xl text-[10px] text-slate-400 font-mono transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-3 h-3" />
                    <span>Cerrar Sala</span>
                  </button>
                </div>

                {/* 🎶 AMBIENT MUSIC COMPOSER CONTROLS */}
                <div className="p-4 bg-black/40 border border-white/5 rounded-2xl space-y-4">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-emerald-500/15 flex items-center justify-center text-emerald-400 animate-pulse">
                        <Music className="w-4 h-4" />
                      </div>
                      <div className="text-left">
                        <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest block font-bold">REPRODUCTOR DE CÁMARA</span>
                        <strong className="text-xs font-serif text-slate-200 block">
                          {bgMusic === 'none' ? 'Silencio Monacal' : 
                           bgMusic === 'chopin' ? 'Nocturno de Chopin Op. 9 (Piano)' : 
                           bgMusic === 'debussy' ? 'Claro de Luna (Sinfonía)' : 
                           bgMusic === 'monastery' ? 'Cánticos Gregorianos' : 
                           'Murmullo de Lluvia de Primavera'}
                        </strong>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={bgMusic}
                        onChange={(e) => setBgMusic(e.target.value as any)}
                        className="bg-[#151920] border border-white/10 text-xs text-slate-300 px-3 py-1.5 rounded-xl outline-none font-mono focus:border-emerald-500 cursor-pointer"
                      >
                        <option value="none">🔇 Sin música de fondo</option>
                        <option value="chopin">🎹 Chopin - Nocturno No. 2</option>
                        <option value="debussy">🎻 Debussy - Claro de Luna</option>
                        <option value="monastery">🕌 Cantos del Monasterio</option>
                        <option value="rain">🌧️ Lluvia y Teclados Cálidos</option>
                      </select>

                      {bgMusic !== 'none' && (
                        <button
                          type="button"
                          onClick={toggleMusicPlay}
                          className="p-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 transition-all cursor-pointer flex items-center justify-center"
                          title="Reproducir/Pausar música"
                        >
                          {isMusicPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Volume Bar & Audio waves */}
                  {bgMusic !== 'none' && (
                    <div className="flex items-center justify-between gap-6 pt-3 border-t border-white/5">
                      <div className="flex items-center gap-2 text-slate-400 flex-1 max-w-sm">
                        <VolumeX className="w-3.5 h-3.5 text-slate-500" />
                        <input
                          type="range"
                          min="0"
                          max="1"
                          step="0.01"
                          value={musicVolume}
                          onChange={(e) => setMusicVolume(parseFloat(e.target.value))}
                          className="w-full accent-emerald-500 h-1 bg-white/10 rounded-lg outline-none cursor-pointer"
                        />
                        <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-[10px] font-mono text-slate-500 w-8 text-right">{Math.round(musicVolume * 100)}%</span>
                      </div>

                      {/* Wave animates only when playing */}
                      <div className="flex gap-0.5 items-end h-4">
                        {[5, 12, 8, 14, 6, 11, 4, 9, 13, 7, 12, 10, 5].map((h, i) => (
                          <span 
                            key={i} 
                            style={{ height: isMusicPlaying ? `${h}px` : '2px', transition: 'height 0.25s' }} 
                            className="w-[1.5px] bg-emerald-500 rounded-full animate-pulse" 
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Immersive Text content */}
                <div className="bg-[#0b0c0f] border border-white/5 rounded-2.5xl p-6 sm:p-8 space-y-6 max-h-[380px] overflow-y-auto font-serif">
                  {selectedLibBook.content.map((pText, pIdx) => (
                    <p 
                      key={pIdx} 
                      className="text-slate-305 leading-relaxed text-sm tracking-normal text-justify"
                    >
                      {pText}
                    </p>
                  ))}
                </div>

                {/* Footer interactive buttons */}
                <div className="flex flex-wrap sm:flex-nowrap justify-between gap-4 pt-4 border-t border-white/5">
                  <div className="space-y-0.5 max-w-md">
                    <span className="font-mono text-[9px] uppercase text-emerald-400 block font-bold">ACCIONES CON MEMBRESÍA</span>
                    <p className="text-[11px] text-slate-400">Ref ID: {selectedLibBook.id || 'Custom'} &bull; Conéctate de forma segura y consolida el escalafón de lectura.</p>
                  </div>

                  <div className="flex gap-2 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={() => handleSimulateBookRead(selectedLibBook.id)}
                      className="flex-1 sm:flex-none cursor-pointer bg-emerald-600 hover:bg-emerald-500 py-2 px-4 rounded-xl text-stone-950 font-bold font-mono text-xs transition-transform active:scale-95 text-stone-950 shadow-md flex items-center justify-center gap-1.5"
                    >
                      <Zap className="w-3.5 h-3.5" />
                      <span>Registrar Lectura (+10 🪙)</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        // Switch active reader
                        setSelectedBook(selectedLibBook);
                        setActiveSubTab('reading');
                      }}
                      className="flex-1 sm:flex-none cursor-pointer bg-white/5 hover:bg-white/10 text-slate-200 py-2 px-4 rounded-xl font-mono text-xs transition-colors border border-white/5 flex items-center justify-center gap-1.5"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                      <span>Lector del Gabinete</span>
                    </button>
                  </div>
                </div>

              </div>
            ) : (
              <div className="bg-[#111419]/50 border border-dashed border-white/5 rounded-3xl p-10 py-16 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-slate-900/60 mx-auto flex items-center justify-center text-slate-400">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div className="space-y-1.5 max-w-md mx-auto">
                  <strong className="text-sm font-serif text-slate-300 block">Santuario del Lector Atento</strong>
                  <p className="text-xs text-slate-500 font-sans leading-relaxed">
                    Selecciona cualquier obra maestra del catálogo inferior para abrir el pergamino de lectura, sintonizar música instrumental sagrada y acumular MargenCoins en Notas al Margen.
                  </p>
                </div>
              </div>
            )}

            {/* CATALOGUE OF ALL BOOKS DISPLAY GRID */}
            <div className="space-y-4">
              <div className="border-b border-white/5 pb-2 text-left flex justify-between items-center">
                <span className="text-xs font-serif font-bold text-slate-350">
                  Catálogo Colectivo ({
                    allBooks.filter(b => {
                      const matchesGenre = libGenreFilter === 'Todos' || getBookGenre(b.id, b.title) === libGenreFilter;
                      const matchesAuthor = libAuthorFilter === 'Todos' || b.author === libAuthorFilter;
                      const matchesQuery = 
                        b.title.toLowerCase().includes(libSearchQuery.toLowerCase()) || 
                        b.author.toLowerCase().includes(libSearchQuery.toLowerCase()) ||
                        getBookGenre(b.id, b.title).toLowerCase().includes(libSearchQuery.toLowerCase());
                      return matchesGenre && matchesAuthor && matchesQuery;
                    }).length
                  })
                </span>
                <span className="text-[10px] font-mono text-slate-500">Filtrado Dinámico de Obras</span>
              </div>

              {/* Execution mapping */}
              {(() => {
                const filtered = allBooks.filter(b => {
                  const matchesGenre = libGenreFilter === 'Todos' || getBookGenre(b.id, b.title) === libGenreFilter;
                  const matchesAuthor = libAuthorFilter === 'Todos' || b.author === libAuthorFilter;
                  const matchesQuery = 
                    b.title.toLowerCase().includes(libSearchQuery.toLowerCase()) || 
                    b.author.toLowerCase().includes(libSearchQuery.toLowerCase()) ||
                    getBookGenre(b.id, b.title).toLowerCase().includes(libSearchQuery.toLowerCase());
                  return matchesGenre && matchesAuthor && matchesQuery;
                });

                if (filtered.length === 0) {
                  return (
                    <div className="bg-black/10 border border-dashed border-white/5 rounded-2xl py-12 text-center text-slate-500 text-xs">
                      <span>Ninguna obra coincide con tus criterios de filtros configurados en la biblioteca. Intenta restablecer los filtros de la izquierda.</span>
                    </div>
                  );
                }

                return (
                  <div className="grid sm:grid-cols-2 gap-4">
                    {filtered.map((book) => {
                      const idKey = book.id || book.title;
                      const reads = bookReadCounts[idKey] || 0;
                      const genre = getBookGenre(book.id, book.title);
                      
                      return (
                        <div 
                          key={idKey}
                          className="bg-[#111419] border border-white/5 p-4 rounded-2xl hover:border-emerald-500/20 transition-all shadow-md flex gap-4 text-left justify-between items-start animate-fade-in"
                        >
                          <div className="flex gap-3 flex-1 min-w-0">
                            {/* Book cover image preview */}
                            <div className="w-12 h-18 rounded bg-black border border-white/10 overflow-hidden flex-none shadow-sm relative group cursor-pointer"
                                 onClick={() => {
                                   setSelectedLibBook(book);
                                 }}>
                               <img 
                                src={getBookCover(book.id)} 
                                alt={book.title} 
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                referrerPolicy="no-referrer"
                              />
                            </div>

                            <div className="min-w-0 flex-1 space-y-1">
                              <span className="text-[8px] font-mono uppercase bg-black/60 px-1.5 py-0.5 rounded text-emerald-400">
                                {genre}
                              </span>
                              <h5 className="font-serif text-xs font-bold text-slate-200 truncate leading-snug">
                                {book.title}
                              </h5>
                              <p className="text-[9.5px] font-mono text-slate-500 truncate mt-0.5">Por: {book.author}</p>
                              
                              <div className="flex items-center gap-2 text-[9px] font-mono text-slate-500 pt-1">
                                <span>📖 {reads} leídos</span>
                                <span>&bull;</span>
                                <span>📝 {book.content.join(" ").split(" ").length} pals</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-col gap-1.5 self-center flex-none">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedLibBook(book);
                                handleSimulateBookRead(book.id);
                              }}
                              className="px-2.5 py-1 text-emerald-400 hover:text-stone-950 hover:bg-emerald-500 bg-emerald-500/10 font-mono text-[9px] font-bold rounded-lg transition-all cursor-pointer text-center"
                            >
                              Leer
                            </button>
                            
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedBook(book);
                                setActiveSubTab('reading');
                              }}
                              className="px-2.5 py-1 bg-[#151920] hover:bg-white/5 text-slate-400 hover:text-slate-200 font-mono text-[9px] rounded-lg transition-all cursor-pointer text-center border border-white/5"
                            >
                              Gabinete
                            </button>
                          </div>

                        </div>
                      );
                    })}
                  </div>
                );
              })()}
            </div>

          </div>
        </div>

      </div>
    )}

  </div>
);
}
