import React, { useState } from 'react';
import { BlogArticle, Comment } from '../types';
import { BookOpen, Calendar, Clock, Heart, MessageCircle, ChevronLeft, Send, Sparkles, X, Sliders, Type, ZoomIn, ZoomOut, Maximize2, Minimize2, Plus, AlertCircle, PenTool } from 'lucide-react';
import { LaTramaYElDramaLogo } from './BrandingLogos';

interface BlogSectionProps {
  articles: BlogArticle[];
  onLikeArticle: (articleId: string) => void;
  onAddBlogComment: (articleId: string, comment: string) => void;
  onAddArticle?: (title: string, excerpt: string, content: string, category: string, scheduledDate?: string) => void;
  userRole?: string;
}

export default function BlogSection({ articles, onLikeArticle, onAddBlogComment, onAddArticle, userRole }: BlogSectionProps) {
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');

  // Sello-posting states
  const [showWriteForm, setShowWriteForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Teoría Literaria');
  const [newExcerpt, setNewExcerpt] = useState('');
  const [newContent, setNewContent] = useState('');
  const [scheduledDate, setScheduledDate] = useState('');

  const handlePublishArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newExcerpt.trim() || !newContent.trim()) return;
    if (onAddArticle) {
      onAddArticle(newTitle, newExcerpt, newContent, newCategory, scheduledDate || undefined);
    }
    setNewTitle('');
    setNewExcerpt('');
    setNewContent('');
    setScheduledDate('');
    setShowWriteForm(false);
  };

  // Typographic states for reading mode
  const [isReadingMode, setIsReadingMode] = useState(false);
  const [fontSize, setFontSize] = useState<number>(18); // default comfortable reading size
  const [lineHeight, setLineHeight] = useState<number>(1.6); // interlineado
  const [readingTheme, setReadingTheme] = useState<'cozy-sepia' | 'dark-editorial' | 'clean-light'>('dark-editorial');
  const [fontFamily, setFontFamily] = useState<'serif' | 'sans' | 'mono'>('serif');

  const selectedArticle = articles.find(a => a.id === selectedArticleId);

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim() || !selectedArticleId) return;
    onAddBlogComment(selectedArticleId, commentText);
    setCommentText('');
  };

  if (selectedArticle) {
    return (
      <div className="max-w-3xl mx-auto bg-[var(--color-card-bg)] border border-[var(--color-soft-borders)]/60 rounded-xl overflow-hidden shadow-[0_16px_42px_rgba(27,12,26,0.12)]">
        {/* Back header */}
        <div className="bg-[var(--color-main-bg)] p-4 border-b border-[var(--color-soft-borders)]/60 flex flex-wrap gap-3 justify-between items-center">
          <button
            onClick={() => setSelectedArticleId(null)}
            className="flex items-center gap-1.5 text-xs text-[var(--color-secondary-text)] hover:text-[var(--color-gold-text)] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Volver a La Trama y el Drama</span>
          </button>
          
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsReadingMode(true)}
              className="flex items-center gap-1.5 text-xs font-bold text-[var(--color-gold-text)] hover:text-[var(--color-primary-btn-hover)] bg-[rgba(109,60,82,0.12)] border border-[var(--color-soft-borders)]/50 px-3 py-1.5 rounded-lg transition-all hover:scale-105 active:scale-95 cursor-pointer"
              title="Iniciar Modo de Lectura inmersivo a pantalla completa"
            >
              <BookOpen className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
              <span>Modo Lectura</span>
            </button>
            <span className="text-[10px] uppercase tracking-wider bg-amber-950 text-amber-400 px-2 py-0.5 rounded-md border border-amber-900/60 font-mono">
              {selectedArticle.category}
            </span>
          </div>
        </div>

        {/* IMMERSIVE READING MODE OVERLAY */}
        {isReadingMode && (
          <div 
            className={`fixed inset-0 z-[9999] overflow-y-auto min-h-screen flex flex-col transition-colors duration-300 ${
              readingTheme === 'cozy-sepia' ? 'bg-[#FAF4E8] text-[#3E2F1E]' :
              readingTheme === 'clean-light' ? 'bg-[#FCFCFC] text-[#191919]' :
              'bg-[#0C0F14] text-[#E2E8F0]'
            }`}
            style={{
              fontSize: `${fontSize}px`,
              lineHeight: lineHeight,
            }}
          >
            {/* Typographic Controls Bar */}
            <div className={`sticky top-0 z-50 border-b p-4 ${
              readingTheme === 'cozy-sepia' ? 'bg-[#FAF4E8]/95 border-[#EFE5D1]/80' :
              readingTheme === 'clean-light' ? 'bg-[#FCFCFC]/95 border-gray-200' :
              'bg-[#0C0F14]/95 border-white/5'
            } backdrop-blur shadow-sm`}>
              <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                
                {/* Back / Exit Button */}
                <button
                  onClick={() => setIsReadingMode(false)}
                  className={`flex items-center gap-1.5 text-xs font-bold font-sans px-3.5 py-2 rounded-xl transition-all cursor-pointer ${
                    readingTheme === 'cozy-sepia' ? 'bg-[#EAE0CD] hover:bg-[#DDD2BC] text-[#3E2F1E]' :
                    readingTheme === 'clean-light' ? 'bg-gray-100 hover:bg-gray-200 text-gray-850' :
                    'bg-white/5 hover:bg-white/10 text-white'
                  }`}
                >
                  <X className="w-4 h-4 text-amber-500" />
                  <span>Salir del Modo Lectura</span>
                </button>

                {/* Toolbar Title */}
                <div className="hidden lg:block text-xs font-serif font-bold text-center max-w-sm truncate opacity-75">
                  {selectedArticle.title}
                </div>

                {/* Dynamic Typographic HUD Controls */}
                <div className="flex flex-wrap items-center gap-3">
                  
                  {/* Font Selector */}
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5">
                    <Type className="w-3.5 h-3.5 opacity-60" />
                    <button 
                      onClick={() => setFontFamily('serif')}
                      className={`px-2 py-0.5 text-[10px] font-bold rounded cursor-pointer ${fontFamily === 'serif' ? 'bg-amber-500 text-stone-900 font-bold' : 'opacity-65 text-inherit'}`}
                    >
                      Serif
                    </button>
                    <button 
                      onClick={() => setFontFamily('sans')}
                      className={`px-2 py-0.5 text-[10px] font-bold rounded cursor-pointer ${fontFamily === 'sans' ? 'bg-amber-500 text-stone-900 font-bold' : 'opacity-65 text-inherit'}`}
                    >
                      Sans
                    </button>
                    <button 
                      onClick={() => setFontFamily('mono')}
                      className={`px-2 py-0.5 text-[10px] font-bold rounded cursor-pointer ${fontFamily === 'mono' ? 'bg-amber-500 text-stone-900 font-bold' : 'opacity-65 text-inherit'}`}
                    >
                      Mono
                    </button>
                  </div>

                  {/* Font Size Buttons */}
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5">
                    <span className="text-[10px] font-bold font-mono opacity-60">Letra</span>
                    <button 
                      onClick={() => setFontSize(prev => Math.max(14, prev - 2))}
                      className="w-5 h-5 rounded flex items-center justify-center bg-black/10 dark:bg-white/10 text-xs font-bold hover:scale-105 active:scale-95 cursor-pointer text-inherit"
                      title="Reducir letra"
                      type="button"
                    >
                      -
                    </button>
                    <span className="text-[10px] font-mono font-bold">{fontSize}px</span>
                    <button 
                      onClick={() => setFontSize(prev => Math.min(32, prev + 2))}
                      className="w-5 h-5 rounded flex items-center justify-center bg-black/10 dark:bg-white/10 text-xs font-bold hover:scale-105 active:scale-95 cursor-pointer text-inherit"
                      title="Aumentar letra"
                      type="button"
                    >
                      +
                    </button>
                  </div>

                  {/* Interlineado Spacing */}
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5">
                    <span className="text-[10px] font-bold font-mono opacity-60">Interlínea</span>
                    <button 
                      onClick={() => setLineHeight(1.3)}
                      className={`px-2 py-0.5 text-[10px] rounded cursor-pointer font-bold ${lineHeight === 1.3 ? 'bg-amber-500 text-stone-900' : 'opacity-65 text-inherit'}`}
                      title="Estrecho (1.3)"
                      type="button"
                    >
                      1.3
                    </button>
                    <button 
                      onClick={() => setLineHeight(1.6)}
                      className={`px-2 py-0.5 text-[10px] rounded cursor-pointer font-bold ${lineHeight === 1.6 ? 'bg-amber-500 text-stone-900' : 'opacity-65 text-inherit'}`}
                      title="Medio/Normal (1.6)"
                      type="button"
                    >
                      1.6
                    </button>
                    <button 
                      onClick={() => setLineHeight(2.1)}
                      className={`px-2 py-0.5 text-[10px] rounded cursor-pointer font-bold ${lineHeight === 2.1 ? 'bg-amber-500 text-stone-900' : 'opacity-65 text-inherit'}`}
                      title="Espacioso (2.1)"
                      type="button"
                    >
                      2.1
                    </button>
                  </div>

                  {/* Contrast Themes Selector */}
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5">
                    <button 
                      onClick={() => setReadingTheme('cozy-sepia')}
                      className={`w-4 h-4 rounded-full bg-[#FAF4E8] border border-stone-400 cursor-pointer ${readingTheme === 'cozy-sepia' ? 'ring-2 ring-amber-550 scale-110' : ''}`}
                      title="Tema Sepia"
                      type="button"
                    />
                    <button 
                      onClick={() => setReadingTheme('clean-light')}
                      className={`w-4 h-4 rounded-full bg-[#FCFCFC] border border-stone-200 cursor-pointer ${readingTheme === 'clean-light' ? 'ring-2 ring-amber-600 scale-110' : ''}`}
                      title="Tema Claro"
                      type="button"
                    />
                    <button 
                      onClick={() => setReadingTheme('dark-editorial')}
                      className={`w-4 h-4 rounded-full bg-[#0C1015] border border-white/20 cursor-pointer ${readingTheme === 'dark-editorial' ? 'ring-2 ring-amber-500 scale-110' : ''}`}
                      title="Tema Editorial Oscuro"
                      type="button"
                    />
                  </div>

                </div>

              </div>
            </div>

            {/* Reading Arena Card */}
            <div className="flex-1 py-12 px-6 md:px-12 max-w-3xl mx-auto space-y-8 select-text">
              
              {/* Meta details */}
              <div className="space-y-4 border-b border-black/10 dark:border-white/10 pb-6 text-center">
                <span className="inline-block px-3 py-1 text-[10px] uppercase tracking-wider bg-amber-500/10 text-amber-500 border border-amber-500/15 font-mono font-bold rounded-full">
                  {selectedArticle.category}
                </span>
                <h1 
                  className="font-serif leading-tight text-3xl md:text-4xl lg:text-4.5xl tracking-tight text-inherit"
                  style={{
                    fontFamily: fontFamily === 'serif' ? "'Cormorant Garamond', Georgia, serif" :
                                fontFamily === 'mono' ? "'JetBrains Mono', Courier, monospace" :
                                "'Inter', sans-serif"
                  }}
                >
                  {selectedArticle.title}
                </h1>
                <div className="flex justify-center flex-wrap items-center gap-4 text-xs opacity-60 font-mono text-inherit">
                  <span>Por {selectedArticle.author} ({selectedArticle.role})</span>
                  <span>&bull;</span>
                  <span>
                    {selectedArticle.scheduledDate ? (
                      <span className="text-amber-500 font-bold">🗓️ Programado: {new Date(selectedArticle.scheduledDate + 'T00:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    ) : (
                      selectedArticle.date
                    )}
                  </span>
                  <span>&bull;</span>
                  <span>{selectedArticle.readTime}</span>
                </div>
              </div>

              {/* Quote block */}
              <blockquote className="border-l-4 border-amber-500/30 pl-4 py-1.5 italic opacity-85 text-[1.1em] font-serif inline-block text-inherit">
                "{selectedArticle.excerpt}"
              </blockquote>

              {/* Real Book Content body */}
              <div 
                className="whitespace-pre-wrap leading-relaxed space-y-6 text-inherit"
                style={{
                  fontFamily: fontFamily === 'serif' ? "'Cormorant Garamond', Georgia, serif" :
                              fontFamily === 'mono' ? "'JetBrains Mono', Courier, monospace" :
                              "'Inter', sans-serif"
                }}
              >
                {selectedArticle.content}
              </div>

              {/* End sign */}
              <div className="pt-16 pb-8 text-center opacity-45 font-serif text-sm text-inherit">
                ✦ ✦ ✦<br />
                <span className="block mt-2 font-mono text-[9px] tracking-widest uppercase">FIN DEL ARTÍCULO - NOTAS AL MARGEN</span>
              </div>

            </div>
          </div>
        )}

        {/* Article Body */}
        <div className="p-6 md:p-8 space-y-6">
          <div className="space-y-4">
            <h1 className="font-serif text-2xl md:text-3.5xl text-stone-100 leading-tight">
              {selectedArticle.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs text-stone-500 font-mono">
              <span className="font-sans font-medium text-stone-300">{selectedArticle.author} ({selectedArticle.role})</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-stone-500" />
                {selectedArticle.scheduledDate ? (
                  <span className="text-amber-400 font-bold flex items-center gap-1">
                    Programado: {new Date(selectedArticle.scheduledDate + 'T00:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                ) : (
                  selectedArticle.date
                )}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {selectedArticle.readTime}
              </span>
            </div>
            <p className="text-stone-400 italic font-serif text-base border-l-2 border-stone-700 pl-4 py-1 leading-relaxed">
              &ldquo;{selectedArticle.excerpt}&rdquo;
            </p>
          </div>

          {/* Styled Content Area */}
          <div className="text-stone-300 font-serif text-md leading-relaxed whitespace-pre-wrap space-y-4 pt-4 border-t border-stone-800/50">
            {selectedArticle.content}
          </div>

          {/* Social Stats */}
          <div className="flex items-center gap-4 pt-6 border-t border-stone-800 text-stone-400 text-xs font-sans">
            <button
              onClick={() => onLikeArticle(selectedArticle.id)}
              className="flex items-center gap-1.5 hover:text-rose-500 transition-colors cursor-pointer"
            >
              <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
              <span>{selectedArticle.likes} Me gusta</span>
            </button>
            <span className="flex items-center gap-1.5 text-stone-500">
              <MessageCircle className="w-4 h-4" />
              <span>{selectedArticle.commentsList.length} Comentarios</span>
            </span>
          </div>

          {/* Comments section */}
          <div className="pt-6 border-t border-stone-800 space-y-4">
            <h3 className="font-sans font-bold text-sm text-stone-200">Rondas de Discusión en el Margen</h3>
            
            <form onSubmit={handleCommentSubmit} className="flex gap-2">
              <input
                type="text"
                placeholder="Aporta tu análisis o pregunta literaria..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="flex-1 bg-stone-950 border border-stone-800 focus:border-amber-600 rounded-lg py-2 px-3 text-sm text-stone-200 outline-none"
              />
              <button
                type="submit"
                className="bg-amber-600 hover:bg-amber-500 text-stone-950 font-sans font-bold text-xs py-2 px-4 rounded-lg flex items-center gap-1 transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Enviar</span>
              </button>
            </form>

            <div className="space-y-3">
              {selectedArticle.commentsList.map((c) => (
                <div key={c.id} className="flex gap-3 text-xs bg-stone-950/35 border border-stone-800/60 p-3.5 rounded-lg">
                  <img
                    src={c.avatar}
                    alt={c.author}
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-stone-200">{c.author}</span>
                      <span className="text-[10px] text-stone-500 font-mono">{c.timestamp}</span>
                    </div>
                    <p className="text-stone-300 font-sans leading-relaxed">{c.content}</p>
                  </div>
                </div>
              ))}
              {selectedArticle.commentsList.length === 0 && (
                <p className="text-xs text-stone-500 italic text-center py-4">No hay análisis para este post todavía. ¡Sé el primero en romper el hielo!</p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Elegantly styled header section representing El Club de la Trama y el Drama (Image 3) */}
      <div className="bg-[#FFFDFB] border border-[#E2D5C3] rounded-2xl p-6 md:p-8 flex flex-col lg:flex-row items-center gap-8 justify-between shadow-sm relative overflow-hidden max-w-5xl mx-auto">
        <div className="absolute top-0 left-0 w-32 h-32 bg-rose-400/5 rounded-full blur-2xl" />
        <div className="flex-1 space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-[10px] bg-[#FCECEB] text-[#DE7877] border border-[#DE7877]/30 rounded-full px-3 py-1 font-mono uppercase tracking-wider font-semibold">
              Prensa Oficial ✦ La Trama y el Drama
            </span>
          </div>
          <h2 className="text-3xl font-serif text-[#362E25] font-bold tracking-tight">
            Análisis, oficio y andanadas literarias
          </h2>
          <p className="text-[#54493D] text-xs leading-relaxed max-w-xl font-sans">
            Explora las columnas e hilos analíticos sobre teoría literaria, críticas respetuosas, andanzas editoriales y vivencias en el arte de esculpir palabras. Haz clic en cualquier entrega para iniciar una lectura enriquecedora.
          </p>
        </div>

        {/* Circular watercolor artwork decoration */}
        <div className="w-[180px] sm:w-[210px] md:w-[220px] shrink-0">
          <LaTramaYElDramaLogo className="w-full" />
        </div>
      </div>

      {onAddArticle && (
        <div className="max-w-5xl mx-auto px-4 md:px-0">
          {userRole === 'Administrador' ? (
            !showWriteForm ? (
              <div className="flex justify-start">
                <button
                  type="button"
                  onClick={() => setShowWriteForm(true)}
                  className="bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-95 cursor-pointer shadow-sm text-xs font-mono"
                >
                  <Plus className="w-4 h-4 text-stone-950" />
                  <span>Escribir en la Bitácora (Nueva Columna)</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handlePublishArticle} className="bg-stone-900 border border-stone-800 rounded-2xl p-5 space-y-4 shadow-xl">
                <div className="flex justify-between items-center border-b border-stone-800 pb-2">
                  <h3 className="font-serif text-sm font-bold text-stone-100 flex items-center gap-1.5">
                    <PenTool className="w-4 h-4 text-amber-500" />
                    <span>Redactar nueva columna literaria</span>
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowWriteForm(false)}
                    className="text-stone-400 hover:text-stone-200 p-1 rounded hover:bg-stone-800/80 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid md:grid-cols-4 gap-4">
                  <div className="md:col-span-2 space-y-1">
                    <label className="text-stone-400 text-[10px] font-mono uppercase tracking-wider block">Título de la Publicación *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej. La sombra de Rulfo y la polvareda de Comala..."
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      className="w-full bg-stone-950 border border-stone-800 focus:border-amber-600 outline-none rounded-lg p-2.5 text-xs text-stone-200"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-stone-400 text-[10px] font-mono uppercase tracking-wider block">Categoría *</label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="w-full bg-stone-950 border border-stone-800 focus:border-amber-600 outline-none rounded-lg p-2.5 text-xs text-stone-200"
                    >
                      <option value="Teoría Literaria">Teoría Literaria</option>
                      <option value="Oficio de Escribir">Oficio de Escribir</option>
                      <option value="Crítica Literaria">Crítica Literaria</option>
                      <option value="Vivencias Editoriales">Vivencias Editoriales</option>
                    </select>
                  </div>
                  <div className="space-y-1" id="article-scheduler-field">
                    <label className="text-stone-400 text-[10px] font-mono uppercase tracking-wider block flex items-center gap-1 text-amber-500">
                      <Calendar className="w-3 h-3 text-amber-500" />
                      <span>Programar Lanzamiento</span>
                    </label>
                    <input
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      value={scheduledDate}
                      onChange={(e) => setScheduledDate(e.target.value)}
                      className="w-full bg-stone-950 border border-stone-800 focus:border-amber-600 outline-none rounded-lg p-2.5 text-xs text-stone-300 font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-stone-400 text-[10px] font-mono uppercase tracking-wider block">Breve Resumen / Copete *</label>
                  <input
                    type="text"
                    required
                    placeholder="Una oración o frase atractiva de enganche para incitar a la lectura..."
                    value={newExcerpt}
                    onChange={(e) => setNewExcerpt(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 focus:border-amber-600 outline-none rounded-lg p-2.5 text-xs text-stone-300"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-stone-400 text-[10px] font-mono uppercase tracking-wider block">Cuerpo del Artículo *</label>
                  <textarea
                    required
                    rows={6}
                    placeholder="Crea el cuerpo de tu análisis literario para la bitacora de autores..."
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 focus:border-amber-600 outline-none rounded-lg p-2.5 text-xs text-stone-300 font-sans leading-relaxed"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowWriteForm(false)}
                    className="px-4 py-2 rounded-lg bg-stone-950 border border-stone-800 hover:bg-stone-900 text-stone-400 text-xs transition-colors cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="bg-amber-600 hover:bg-amber-500 text-stone-955 font-bold px-5 py-2 rounded-lg text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-stone-950" />
                    <span>Publicar Artículo (+15 MC)</span>
                  </button>
                </div>
              </form>
            )
          ) : (
            <div className="bg-stone-900/45 border border-stone-800/80 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-xl">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-stone-300 font-sans text-xs font-bold uppercase tracking-wider">Prensa Oficial Limitada</h4>
                  <p className="text-stone-500 text-[11px] font-sans">
                    Solo usuarios acreditados como <strong className="text-amber-500/90 font-medium">Administrador</strong> pueden redactar y programar columnas en La Trama y el Drama. Puedes cambiar tu rol en el menú <strong>Membresía & Identidad</strong>.
                  </p>
                </div>
              </div>
              <p className="text-[10px] font-mono whitespace-nowrap bg-stone-950 px-3 py-1.5 rounded-lg text-stone-400 border border-stone-800/50">
                Tu rol: {userRole || 'Lector / Escritor'}
              </p>
            </div>
          )}
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto px-4 md:px-0">
        {articles.map((article) => (
          <div
            key={article.id}
            onClick={() => setSelectedArticleId(article.id)}
            className="bg-stone-900 border border-stone-800/80 hover:border-amber-700/60 rounded-xl p-5 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div className="space-y-3">
              <div className="flex justify-between items-center flex-wrap gap-2">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[10px] font-mono tracking-wider font-semibold uppercase bg-stone-950 text-stone-400 px-2 py-0.5 rounded">
                    {article.category}
                  </span>
                  {article.scheduledDate && (
                    <span className="text-[9.5px] font-mono tracking-wider font-bold uppercase bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded flex items-center gap-1" title="Publicación Planificada / Programada">
                      <Calendar className="w-2.5 h-2.5" />
                      <span>Programado: {new Date(article.scheduledDate + 'T00:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    </span>
                  )}
                </div>
                <span className="text-xs text-stone-550 font-mono flex items-center gap-1">
                  <Clock className="w-3 h-3 text-stone-500" />
                  {article.readTime}
                </span>
              </div>
              <h3 className="font-serif text-lg text-stone-200 group-hover:text-amber-500 transition-colors line-clamp-2 leading-snug">
                {article.title}
              </h3>
              <p className="text-stone-400 font-sans text-xs line-clamp-3 leading-relaxed">
                {article.excerpt}
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 mt-4 border-t border-stone-800/60 text-xs text-stone-500 font-mono">
              <span className="font-sans text-stone-400">{article.author}</span>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1 hover:text-amber-500 transition-colors">
                  <Heart className="w-3.5 h-3.5 text-stone-500" /> {article.likes}
                </span>
                <span className="flex items-center gap-1">
                  <MessageCircle className="w-3.5 h-3.5 text-stone-500" /> {article.commentsList.length}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
