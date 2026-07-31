import React, { useState, useEffect, useRef } from 'react';
import { PodcastEpisode } from '../types';
import { Play, Pause, Disc, ExternalLink, Headphones, Sparkles, Volume2, SkipForward, SkipBack, UploadCloud, X, Radio, FileAudio, Clock, Link } from 'lucide-react';
import { LogoPodcastNotasAlMargen } from './BrandingLogos';

interface PodcastPlayerProps {
  episodes: PodcastEpisode[];
  onAddEpisode?: (title: string, episodeNumber: number, duration: string, publishedAt: string, description: string, spotifyUrl: string) => void;
  userRole?: string;
}

export default function PodcastPlayer({ episodes, onAddEpisode, userRole }: PodcastPlayerProps) {
  const [activeEpId, setActiveEpId] = useState<string>(episodes[0]?.id || '');
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(15); // Simulated minutes played or % percentage

  const currentEpisode = episodes.find(e => e.id === activeEpId) || episodes[0];

  // Admin upload states
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newEpNum, setNewEpNum] = useState<number>(episodes.length + 1);
  const [newDuration, setNewDuration] = useState('28:45');
  const [newDescription, setNewDescription] = useState('');
  const [newSpotifyUrl, setNewSpotifyUrl] = useState('https://open.spotify.com/episode/');
  
  // Audio upload simulated state
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 0 : prev + 1));
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('audio/') || file.name.endsWith('.mp3') || file.name.endsWith('.wav') || file.name.endsWith('.m4a')) {
        setAudioFile(file);
        simulateUpload(file.name);
      } else {
        alert('Por favor, selecciona un archivo de audio válido (.mp3, .wav, .m4a)');
      }
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setAudioFile(file);
      simulateUpload(file.name);
    }
  };

  const simulateUpload = (fileName: string) => {
    setIsUploading(true);
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          return 100;
        }
        return prev + 10;
      });
    }, 150);
  };

  const handleSubmitEpisode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDescription) {
      alert('Favor de llenar todos los campos requeridos (*)');
      return;
    }
    
    const today = new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
    
    if (onAddEpisode) {
      onAddEpisode(
        newTitle,
        Number(newEpNum),
        newDuration,
        today,
        newDescription,
        newSpotifyUrl || 'https://open.spotify.com'
      );
    }

    // Set as active episode automatically
    // Finding the dynamic ID is simulated by ep- + timestamp in the handler
    // We can auto-set the active selection to the latest or keep it
    setNewTitle('');
    setNewEpNum(episodes.length + 2);
    setNewDescription('');
    setNewSpotifyUrl('https://open.spotify.com/episode/');
    setAudioFile(null);
    setUploadProgress(0);
    setShowAdminPanel(false);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto px-4 md:px-0">
      
      {/* Elegantly styled header section representing the Podcast (Image 4) */}
      <div className="bg-[var(--color-card-bg)] border border-[var(--color-soft-borders)]/60 rounded-2xl p-6 md:p-8 flex flex-col lg:flex-row items-center gap-8 justify-between shadow-[0_14px_36px_rgba(27,12,26,0.1)] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/5 rounded-full blur-2xl" />
        <div className="flex-1 space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-[10px] bg-[rgba(109,60,82,0.12)] text-[var(--color-gold-text)] border border-[var(--color-soft-borders)]/50 rounded-full px-3 py-1 font-mono uppercase tracking-wider font-semibold">
              Canal Oficial ✦ Estación Acústica
            </span>
          </div>
          <h2 className="text-3xl font-serif text-[var(--color-main-text)] font-bold tracking-tight">
            Notas al Margen Podcast
          </h2>
          <p className="text-[var(--color-secondary-text)] text-xs leading-relaxed max-w-xl font-sans">
            Sintoniza las pláticas más honestas e ingeniosas sobre el oficio de crear mundos con tinta. Acompaña a <strong className="text-[#B58B1B] font-serif font-semibold">Misael</strong> y a nuestro selecto grupo de comentaristas para desvelar anécdotas, debates y secretos literarios.
          </p>
          {userRole === 'Administrador' && (
            <div className="pt-2">
              <button
                onClick={() => setShowAdminPanel(!showAdminPanel)}
                className="bg-[linear-gradient(135deg,var(--color-primary-btn),var(--color-primary-btn-hover))] text-[var(--color-main-bg)] text-xs font-semibold py-2.5 px-4 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
              >
                <Radio className="w-4 h-4 text-amber-400 animate-pulse" />
                <span>{showAdminPanel ? 'Ocultar Consola de Carga' : 'Subir Nuevo Episodio / Contenido (Admin)'}</span>
              </button>
            </div>
          )}
        </div>

        {/* Dynamic hand-drawn whiteboard canvas representation */}
        <div className="w-[190px] sm:w-[240px] md:w-[260px] shrink-0">
          <LogoPodcastNotasAlMargen className="w-full" />
        </div>
      </div>

      {/* ADMIN PANEL CONTAINER */}
      {showAdminPanel && userRole === 'Administrador' && (
        <div className="bg-[var(--color-card-bg)] border-2 border-[var(--color-soft-borders)]/50 rounded-2xl p-6 md:p-8 space-y-6 shadow-[0_16px_44px_rgba(27,12,26,0.12)] animate-in fade-in duration-300">
          <div className="flex items-center justify-between border-b border-[#E2D5C3] pb-3">
            <div className="flex items-center gap-2">
              <div className="bg-amber-100 p-2 rounded-lg text-amber-700">
                <Radio className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#362E25]">Consola de Transmisión Al Margen</h3>
                <p className="text-[10px] uppercase font-mono text-stone-500 tracking-wider">Subir nuevo episodio acústico</p>
              </div>
            </div>
            <button 
              onClick={() => setShowAdminPanel(false)}
              className="text-stone-400 hover:text-stone-600 p-1 rounded-full hover:bg-stone-100 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleSubmitEpisode} className="grid md:grid-cols-2 gap-6 font-sans">
            {/* Left Hand: Metadata Inputs */}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#362E25] flex items-center gap-1">
                  <span>Título del Episodio *</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Episodio 6: Cien años de Macondo y realismo"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-[#FCFAF7] border border-[#E2D5C3] rounded-lg p-2.5 text-xs text-stone-850 outline-none focus:border-amber-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#362E25]">Número de Episodio *</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={newEpNum}
                    onChange={(e) => setNewEpNum(Number(e.target.value))}
                    className="w-full bg-[#FCFAF7] border border-[#E2D5C3] rounded-lg p-2.5 text-xs text-stone-850 outline-none focus:border-amber-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#362E25] flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-amber-600" />
                    <span>Duración *</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. 34:10"
                    value={newDuration}
                    onChange={(e) => setNewDuration(e.target.value)}
                    className="w-full bg-[#FCFAF7] border border-[#E2D5C3] rounded-lg p-2.5 text-xs text-stone-850 font-mono outline-none focus:border-amber-600"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#362E25] flex items-center gap-1">
                  <Link className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Enlace de Spotify / Web (Opcional)</span>
                </label>
                <input
                  type="url"
                  placeholder="https://open.spotify.com/episode/..."
                  value={newSpotifyUrl}
                  onChange={(e) => setNewSpotifyUrl(e.target.value)}
                  className="w-full bg-[#FCFAF7] border border-[#E2D5C3] rounded-lg p-2.5 text-xs text-stone-800 font-mono outline-none focus:border-amber-600"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#362E25]">Resumen / Sinopsis del Episodio *</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Hablamos detalladamente sobre las marcas marginales del autor..."
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full bg-[#FCFAF7] border border-[#E2D5C3] rounded-lg p-2.5 text-xs text-stone-850 outline-none focus:border-amber-600 resize-none leading-relaxed"
                />
              </div>
            </div>

            {/* Right Hand: Audio Upload (Drag & Drop + Simulator) */}
            <div className="flex flex-col justify-between space-y-4">
              <div className="space-y-1.5">
                <span className="text-xs font-bold text-[#362E25]">Carga de Pista Audio (.mp3, .wav)</span>
                
                {/* Drag and Drop Zone */}
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all h-[190px] ${
                    dragOver
                      ? 'border-amber-600 bg-amber-500/5'
                      : 'border-[#E2D5C3] bg-[#FCFAF7] hover:border-amber-600/60'
                  }`}
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileSelect}
                    accept="audio/*"
                    className="hidden"
                  />
                  
                  <UploadCloud className="w-10 h-10 text-amber-600 mb-2.5" />
                  
                  <p className="text-xs font-semibold text-stone-800">
                    Arrastra el archivo de audio aquí o haz clic para buscar
                  </p>
                  <p className="text-[10px] text-stone-500 mt-1">
                    Formatos compatibles: MP3, WAV, M4A (Max. 100MB)
                  </p>
                </div>
              </div>

              {/* Uploading progress simulator feedback */}
              {audioFile && (
                <div className="bg-[#FAF6F0] border border-[#E2D5C3]/60 p-3.5 rounded-xl space-y-2">
                  <div className="flex items-center justify-between text-xs font-sans">
                    <span className="font-semibold text-stone-850 truncate flex items-center gap-1.5">
                      <FileAudio className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>{audioFile.name}</span>
                    </span>
                    <span className="font-mono text-stone-600 text-[10px]">{uploadProgress}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-stone-200 rounded-full overflow-hidden">
                    <div
                      style={{ width: `${uploadProgress}%` }}
                      className="h-full bg-amber-600 rounded-full transition-all duration-150"
                    />
                  </div>
                  <p className="text-[10px] text-stone-500 italic">
                    {uploadProgress < 100 ? 'Procesando metadatos acústicos...' : '¡Pista de audio lista para su divulgación!'}
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setAudioFile(null);
                    setUploadProgress(0);
                    setShowAdminPanel(false);
                  }}
                  className="bg-stone-100 hover:bg-[#FAF6F0] border border-[#E2D5C3] text-stone-700 font-bold py-2 px-4 rounded-xl text-xs transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isUploading}
                  className={`bg-[#362E25] hover:bg-[#4D3B2C] text-white font-bold py-2 px-5 rounded-xl text-xs transition-all shadow-sm flex items-center gap-1.5 cursor-pointer ${
                    isUploading ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  <UploadCloud className="w-4 h-4 text-amber-400" />
                  <span>Publicar Ahora</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Dynamic Simulation Player Box */}
      {currentEpisode && (
        <div className="bg-gradient-to-br from-stone-900 to-zinc-950 border-2 border-stone-850 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-center shadow-lg">
          {/* Cover Vinyl art mockup */}
          <div className="relative w-36 h-36 shrink-0 bg-stone-950 border border-stone-800 rounded-lg flex items-center justify-center overflow-hidden shadow-inner group">
            <div className={`absolute w-32 h-32 rounded-full border-4 border-stone-800 bg-stone-900 flex items-center justify-center transition-transform duration-[6000ms] ease-linear ${
              isPlaying ? 'rotate-360 animate-spin' : ''
            }`}>
              <div className="w-10 h-10 rounded-full bg-amber-655 border border-stone-950 flex items-center justify-center">
                <Disc className="w-5 h-5 text-stone-950" />
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-2.5">
              <span className="text-[9px] font-mono font-bold bg-amber-600 text-stone-950 px-1 py-0.5 rounded">
                EP.{currentEpisode.episodeNumber}
              </span>
            </div>
          </div>

          {/* Sound bar detailed parameters */}
          <div className="flex-1 space-y-4 w-full font-sans">
            <div className="space-y-1 text-center md:text-left">
              <span className="text-[10px] bg-amber-100/10 text-amber-500 border border-amber-900/50 rounded-full px-2.5 py-0.5 font-mono uppercase tracking-widest inline-flex items-center gap-1">
                <Headphones className="w-3 h-3 text-amber-500" />
                <span>Podcast Transmitido en Spotify</span>
              </span>
              <h3 className="font-serif text-lg text-stone-100 font-bold leading-snug">
                {currentEpisode.title}
              </h3>
              <p className="text-[11px] text-stone-500 font-mono">
                Emitido {currentEpisode.publishedAt} &bull; Duración total: {currentEpisode.duration}
              </p>
            </div>

            {/* Audio wave simulation bars */}
            <div className="h-10 flex items-center justify-center md:justify-start gap-[3px] bg-stone-950/45 p-3 rounded-lg border border-stone-850/60 overflow-hidden relative">
              {Array.from({ length: 42 }).map((_, idx) => {
                // Random height generator that fluctuates if isPlaying
                const heightVal = isPlaying
                  ? Math.max(15, Math.round(10 + Math.sin(idx * 0.4 + progress) * 15 + Math.random() * 10))
                  : Math.max(5, Math.round(8 + Math.cos(idx * 0.6) * 6));

                return (
                  <span
                    key={idx}
                    style={{ height: `${heightVal}%` }}
                    className={`w-1 rounded transition-all duration-300 ${
                      isPlaying
                        ? idx / 42 < progress / 100
                          ? 'bg-amber-500'
                          : 'bg-stone-750'
                        : 'bg-stone-800'
                    }`}
                  />
                );
              })}
              {!isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[0.5px]">
                  <span className="text-[10px] text-stone-500 tracking-wider flex items-center gap-1">
                    <Volume2 className="w-3.5 h-3.5" /> Reproductor en pausa
                  </span>
                </div>
              )}
            </div>

            {/* Timings and buttons */}
            <div className="space-y-2">
              <div className="h-1.5 w-full bg-stone-950 rounded-full overflow-hidden border border-stone-850">
                <div
                  style={{ width: `${progress}%` }}
                  className="h-full bg-amber-500 rounded-full transition-all duration-300"
                />
              </div>

              <div className="flex justify-between items-center text-[10px] font-mono text-stone-500">
                <span>00:{progress.toString().padStart(2, '0')}</span>
                <span>{currentEpisode.duration}</span>
              </div>
            </div>

            {/* Interaction Row */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
              <div className="flex items-center gap-3">
                <button className="p-1.5 rounded-full hover:bg-stone-850 text-stone-500 hover:text-stone-300 transition-colors cursor-pointer">
                  <SkipBack className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="bg-amber-600 hover:bg-amber-500 text-stone-950 w-9 h-9 rounded-full flex items-center justify-center transition-transform hover:scale-105 shadow-md cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 fill-stone-950" />
                  ) : (
                    <Play className="w-4 h-4 fill-stone-950 ml-0.5" />
                  )}
                </button>
                <button className="p-1.5 rounded-full hover:bg-stone-850 text-stone-500 hover:text-stone-300 transition-colors cursor-pointer">
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>

              <a
                href={currentEpisode.spotifyUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-[#1DB954] hover:bg-[#1ed760] text-black text-xs font-bold py-2 px-4 rounded-full flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Escuchar Episodio en Spotify</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Playlist Grid section */}
      <div className="space-y-4">
        <h4 className="font-serif text-lg text-stone-100 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>Episodios Recomendados del Podcast</span>
        </h4>

        <div className="grid md:grid-cols-3 gap-5">
          {episodes.map((ep) => (
            <div
              key={ep.id}
              onClick={() => {
                setActiveEpId(ep.id);
                setProgress(12);
                setIsPlaying(false);
              }}
              className={`bg-stone-900 border rounded-xl p-5 hover:border-amber-900/50 transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
                activeEpId === ep.id
                  ? 'border-amber-600 bg-amber-955/5 ring-1 ring-amber-900/40'
                  : 'border-stone-850'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-[10px] font-mono text-amber-500">
                  <span>EPISODIO {ep.episodeNumber}</span>
                  <span>{ep.duration}</span>
                </div>
                <h5 className="font-serif font-bold text-sm text-stone-200 line-clamp-2 hover:text-amber-500 transition-colors">
                  {ep.title}
                </h5>
                <p className="text-xs text-stone-400 line-clamp-3 leading-relaxed font-sans">
                  {ep.description}
                </p>
              </div>

              <div className="flex items-center gap-1 text-[10px] text-stone-500 font-mono pt-3 border-t border-stone-800/60">
                <span>Fecha: {ep.publishedAt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
