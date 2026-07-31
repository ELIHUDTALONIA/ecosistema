import React, { useState, useEffect } from 'react';
import { Post, Comment } from '../types';
import { MessageSquare, Heart, Send, PenTool, Share2, Award, User, UserPlus, UserMinus, Users, Check, X, Rss, ArrowRight } from 'lucide-react';

interface SocialFeedProps {
  posts: Post[];
  onAddPost: (content: string) => void;
  onLikePost: (postId: string) => void;
  onAddComment: (postId: string, commentContent: string) => void;
  userRole: Post['author']['role'];
  currentUserHandle?: string;
}

const SUGGESTED_AUTHORS = [
  {
    name: 'Sofía Loriente',
    handle: 'sofial_escritora',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    role: 'Escritor',
    bio: 'Poeta de la elipsis y tejedora de silencios al margen.'
  },
  {
    name: 'Daniel Santoro',
    handle: 'daniel_editor',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
    role: 'Editor',
    bio: 'Director editorial y guardián de la ley de Berna.'
  },
  {
    name: 'Ecos de Papel',
    handle: 'club_ecos',
    avatar: 'https://images.unsplash.com/photo-1513001900722-370f803f498d?auto=format&fit=crop&q=80&w=150',
    role: 'Editor',
    bio: 'Espacio de tertulias y encuentros literarios compartidos.'
  },
  {
    name: 'Clarice Lispector',
    handle: 'clarice_almargen',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    role: 'Escritor',
    bio: 'Exploradora de los instantes y el libre flujo de conciencia.'
  }
];

export default function SocialFeed({ posts, onAddPost, onLikePost, onAddComment, userRole, currentUserHandle = 'autor_almargen' }: SocialFeedProps) {
  const [newPostContent, setNewPostContent] = useState('');
  const [activeCommentId, setActiveCommentId] = useState<string | null>(null);
  const [commentInputs, setCommentInputs] = useState<{ [key: string]: string }>({});
  
  // Follow State loaded & persisted
  const [followedHandles, setFollowedHandles] = useState<string[]>(() => {
    const saved = localStorage.getItem('nam_followed_users');
    return saved ? JSON.parse(saved) : ['sofial_escritora', 'daniel_editor']; // Pre-populate some so feed has starting connections
  });

  // Feed Filter Tab (all vs following-only)
  const [feedFilter, setFeedFilter] = useState<'all' | 'following'>('all');

  // Repost / Share Modal State
  const [sharingPost, setSharingPost] = useState<Post | null>(null);
  const [shareCommentary, setShareCommentary] = useState('');

  // Persist followed accounts
  useEffect(() => {
    localStorage.setItem('nam_followed_users', JSON.stringify(followedHandles));
  }, [followedHandles]);

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;
    onAddPost(newPostContent);
    setNewPostContent('');
  };

  const handleCommentSubmit = (postId: string) => {
    const text = commentInputs[postId] || '';
    if (!text.trim()) return;
    onAddComment(postId, text);
    setCommentInputs(prev => ({ ...prev, [postId]: '' }));
  };

  const handleToggleFollow = (handle: string) => {
    if (handle === currentUserHandle) return; // Prevent self follow
    if (followedHandles.includes(handle)) {
      setFollowedHandles(prev => prev.filter(h => h !== handle));
    } else {
      setFollowedHandles(prev => [...prev, handle]);
    }
  };

  // Shared posts use a unique format:
  // COMPARTIDO_DE|handle|name|avatar|role||content||commentary
  const handleShareSubmit = () => {
    if (!sharingPost) return;
    const author = sharingPost.author;
    
    type AuthorRole = Post['author']['role'];
    // If the post being shared is already a repost, extract the true original to avoid multiple deep nesting
    let originalHandle = author.handle;
    let originalName = author.name;
    let originalAvatar = author.avatar;
    let originalRole: AuthorRole = author.role;
    let originalContent = sharingPost.content;

    if (sharingPost.content.startsWith('COMPARTIDO_DE|')) {
      try {
        const parts = sharingPost.content.split('||');
        const headerParts = parts[0].split('|');
        originalHandle = headerParts[1];
        originalName = headerParts[2];
        originalAvatar = headerParts[3];
        originalRole = headerParts[4] as AuthorRole;
        originalContent = parts[1];
      } catch (err) {
        console.error('Error nesting repost', err);
      }
    }

    const payload = `COMPARTIDO_DE|${originalHandle}|${originalName}|${originalAvatar}|${originalRole}||${originalContent}||${shareCommentary}`;
    onAddPost(payload);
    
    // Reset and close
    setSharingPost(null);
    setShareCommentary('');
  };

  // Helper to parse repost content
  const parseRepost = (postContent: string) => {
    const isRepost = postContent.startsWith('COMPARTIDO_DE|');
    if (!isRepost) {
      return { isRepost: false, originalPost: null, commentary: postContent };
    }

    try {
      const parts = postContent.split('||');
      const headerParts = parts[0].split('|');
      return {
        isRepost: true,
        commentary: parts[2] || '',
        originalPost: {
          handle: headerParts[1],
          name: headerParts[2],
          avatar: headerParts[3],
          role: headerParts[4],
          content: parts[1]
        }
      };
    } catch (err) {
      return { isRepost: false, originalPost: null, commentary: postContent };
    }
  };

  // Filter posts based on tab
  const filteredPosts = posts.filter(post => {
    if (feedFilter === 'all') return true;
    
    // Check if the author is followed
    const authorHandle = post.author.handle;
    if (followedHandles.includes(authorHandle)) return true;

    // Or check if it is a repost of a followed user
    const parsed = parseRepost(post.content);
    if (parsed.isRepost && parsed.originalPost && followedHandles.includes(parsed.originalPost.handle)) {
      return true;
    }

    return false;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-0">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Main Feed Column */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Create Post Form */}
          <div className="bg-[var(--color-card-bg)] border border-[var(--color-soft-borders)]/60 rounded-xl p-5 shadow-[0_12px_30px_rgba(27,12,26,0.08)]">
            <h3 className="text-[var(--color-main-text)] font-sans font-medium text-sm flex items-center gap-2 mb-3">
              <PenTool className="w-4 h-4 text-[var(--color-gold-text)]" />
              <span>Escribe una nota al margen para la comunidad</span>
            </h3>
            <form onSubmit={handlePostSubmit} className="space-y-3">
              <textarea
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                placeholder="¿En qué estás pensando hoy? Comparte fragmentos de tu manuscrito, dudas estilísticas o recomendaciones..."
                className="w-full min-h-[100px] bg-[var(--color-main-bg)] text-[var(--color-main-text)] border border-[var(--color-soft-borders)]/70 focus:border-[var(--color-primary-btn)] focus:ring-1 focus:ring-[var(--color-primary-btn)] rounded-lg p-3 text-sm resize-none outline-none transition-all placeholder:text-[var(--color-secondary-text)]"
              />
              <div className="flex justify-between items-center pt-2 border-t border-[var(--color-soft-borders)]/60">
                <span className="text-xs text-[var(--color-secondary-text)]">
                  Por cada publicación sumas <strong className="text-[var(--color-gold-text)] font-medium">5 MargenCoins 🪙</strong>
                </span>
                <button
                  type="submit"
                  className="bg-[linear-gradient(135deg,var(--color-primary-btn),var(--color-primary-btn-hover))] text-[var(--color-main-bg)] font-sans font-bold text-xs py-2 px-4 rounded-md transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Publicar</span>
                </button>
              </div>
            </form>
          </div>

          {/* Tab Filter Selectors */}
          <div className="flex items-center justify-between border-b border-[var(--color-soft-borders)]/60 pb-2">
            <div className="flex gap-2">
              <button
                onClick={() => setFeedFilter('all')}
                className={`py-1.5 px-3 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                  feedFilter === 'all'
                    ? 'bg-[rgba(109,60,82,0.14)] text-[var(--color-gold-text)] border border-[var(--color-soft-borders)]/50'
                    : 'text-[var(--color-secondary-text)] hover:text-[var(--color-main-text)] border border-transparent'
                }`}
              >
                <Rss className="w-3.5 h-3.5" />
                <span>Todas las Notas</span>
              </button>
              <button
                onClick={() => setFeedFilter('following')}
                className={`py-1.5 px-3 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                  feedFilter === 'following'
                    ? 'bg-[rgba(109,60,82,0.14)] text-[var(--color-gold-text)] border border-[var(--color-soft-borders)]/50'
                    : 'text-[var(--color-secondary-text)] hover:text-[var(--color-main-text)] border border-transparent'
                }`}
                id="filter-following-btn"
              >
                <Users className="w-3.5 h-3.5" />
                <span>Margen de Conexiones ({followedHandles.length})</span>
              </button>
            </div>
            <span className="text-[10px] font-mono text-stone-500 hidden sm:inline">
              Filtro: {feedFilter === 'all' ? 'Completo' : 'Solo seguidos'}
            </span>
          </div>

          {/* Posts Feed */}
          <div className="space-y-4">
            {filteredPosts.length > 0 ? (
              filteredPosts.map((post) => {
                const parsed = parseRepost(post.content);
                const isUserPost = post.author.handle === currentUserHandle;

                return (
                  <div key={post.id} className="bg-[var(--color-card-bg)] border border-[var(--color-soft-borders)]/60 rounded-xl p-5 shadow-[0_10px_28px_rgba(27,12,26,0.08)] space-y-4 transition-all hover:border-[var(--color-soft-borders)]/80">
                    
                    {/* Header */}
                    <div className="flex justify-between items-start">
                      <div className="flex gap-3">
                        <img
                          src={post.author.avatar}
                          alt={post.author.name}
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 rounded-full object-cover border border-stone-800"
                        />
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-sans font-semibold text-sm text-stone-200">{post.author.name}</span>
                            <span className="text-[9px] bg-stone-800 text-amber-500 font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider">
                              {post.author.role}
                            </span>

                            {/* Follow Button */}
                            {!isUserPost && (
                              <button
                                onClick={() => handleToggleFollow(post.author.handle)}
                                className={`text-[10.5px] font-mono font-semibold px-2 py-0.5 rounded-full border transition-all cursor-pointer ${
                                  followedHandles.includes(post.author.handle)
                                    ? 'bg-emerald-950/40 text-emerald-400 border-emerald-800/50 hover:bg-emerald-950/80'
                                    : 'bg-stone-800 hover:bg-stone-700 text-stone-300 border-transparent hover:text-white'
                                }`}
                                title={followedHandles.includes(post.author.handle) ? 'Dejar de seguir' : 'Seguir autor'}
                              >
                                {followedHandles.includes(post.author.handle) ? (
                                  <span className="flex items-center gap-0.5">
                                    <Check className="w-2.5 h-2.5" />
                                    <span>Siguiendo</span>
                                  </span>
                                ) : (
                                  <span className="flex items-center gap-0.5">
                                    <UserPlus className="w-2.5 h-2.5" />
                                    <span>Seguir</span>
                                  </span>
                                )}
                              </button>
                            )}
                          </div>
                          <p className="text-xs text-stone-500 font-mono">@{post.author.handle}</p>
                        </div>
                      </div>
                      <span className="text-xs text-stone-500 font-mono">{post.timestamp}</span>
                    </div>

                    {/* Content (with smart Render for Repost Quote Cards) */}
                    <div className="space-y-3">
                      {/* Sharer's Optional Commentary */}
                      {parsed.commentary && (
                        <p className="text-stone-300 font-sans text-sm leading-relaxed whitespace-pre-wrap">
                          {parsed.commentary}
                        </p>
                      )}

                      {/* Original Nesting Repost Card */}
                      {parsed.isRepost && parsed.originalPost && (
                        <div className="bg-stone-950/60 border-l-2 border-amber-600/60 border border-stone-800/60 rounded-xl p-4 space-y-2 mt-3 shadow-inner">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              <img
                                src={parsed.originalPost.avatar}
                                alt={parsed.originalPost.name}
                                referrerPolicy="no-referrer"
                                className="w-6 h-6 rounded-full object-cover border border-stone-800"
                              />
                              <div className="flex flex-col sm:flex-row sm:items-center sm:gap-1.5">
                                <span className="font-sans font-semibold text-xs text-stone-300">{parsed.originalPost.name}</span>
                                <span className="text-[10px] text-stone-500 font-mono hidden sm:inline">@{parsed.originalPost.handle}</span>
                              </div>
                            </div>
                            <span className="text-[9px] font-mono text-stone-600 uppercase bg-stone-900 border border-stone-800/80 px-1.5 py-0.5 rounded">
                              {parsed.originalPost.role}
                            </span>
                          </div>
                          <p className="text-xs text-stone-400 font-sans leading-relaxed italic pl-1 border-stone-800">
                            "{parsed.originalPost.content}"
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-6 pt-2 border-t border-stone-800/40 text-stone-400 text-xs">
                      <button
                        onClick={() => onLikePost(post.id)}
                        className={`flex items-center gap-1.5 transition-colors cursor-pointer py-1 ${
                          post.likedByMe ? 'text-rose-500 font-semibold' : 'hover:text-rose-400'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${post.likedByMe ? 'fill-rose-500' : ''}`} />
                        <span>{post.likes} Me gusta</span>
                      </button>

                      <button
                        onClick={() => setActiveCommentId(activeCommentId === post.id ? null : post.id)}
                        className="flex items-center gap-1.5 hover:text-amber-500 transition-colors cursor-pointer py-1"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>{post.comments.length} Comentarios</span>
                      </button>

                      {/* Interactive Share button */}
                      <button 
                        onClick={() => {
                          setSharingPost(post);
                          setShareCommentary('');
                        }}
                        className="flex items-center gap-1.5 hover:text-amber-400 hover:bg-stone-800/40 px-2 py-1 rounded transition-colors cursor-pointer ml-auto text-stone-400 font-mono text-[11px]"
                      >
                        <Share2 className="w-3.5 h-3.5 text-amber-500/75" />
                        <span>Compartir texto</span>
                      </button>
                    </div>

                    {/* Comments Thread Area */}
                    {activeCommentId === post.id && (
                      <div className="pt-4 border-t border-stone-800 space-y-4 bg-stone-950/40 -mx-5 -mb-5 p-5 rounded-b-xl">
                        {post.comments.length > 0 ? (
                          <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                            {post.comments.map((comm) => (
                              <div key={comm.id} className="flex gap-2.5 items-start text-xs text-stone-300">
                                <img
                                  src={comm.avatar}
                                  alt={comm.author}
                                  referrerPolicy="no-referrer"
                                  className="w-7 h-7 rounded-full object-cover border border-stone-800"
                                />
                                <div className="bg-stone-900 border border-stone-800 rounded-lg p-2.5 flex-1">
                                  <div className="flex justify-between items-center mb-1">
                                    <span className="font-semibold text-stone-200">{comm.author}</span>
                                    <span className="text-[10px] text-stone-500">{comm.timestamp}</span>
                                  </div>
                                  <p className="text-stone-300 font-sans leading-relaxed">{comm.content}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-xs text-stone-500 italic text-center py-2">
                            Aún no hay anotaciones en el margen. ¡Escribe el primero!
                          </p>
                        )}

                        {/* Add Comment Input */}
                        <div className="flex gap-2 text-xs pt-1">
                          <input
                            type="text"
                            value={commentInputs[post.id] || ''}
                            onChange={(e) => {
                              const text = e.target.value;
                              setCommentInputs(prev => ({ ...prev, [post.id]: text }));
                            }}
                            placeholder="Escribe tu réplica en el margen..."
                            className="flex-1 bg-stone-900 border border-stone-800 focus:border-amber-600 rounded-lg py-2 px-3 text-stone-100 outline-none"
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') handleCommentSubmit(post.id);
                            }}
                          />
                          <button
                            onClick={() => handleCommentSubmit(post.id)}
                            className="bg-zinc-800 hover:bg-zinc-700 text-stone-200 p-2 rounded-lg transition-colors cursor-pointer"
                          >
                            <Send className="w-4 h-4 text-amber-500" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="bg-stone-900/60 border border-stone-800 rounded-xl p-8 text-center space-y-4">
                <Users className="w-8 h-8 text-amber-500/50 mx-auto" />
                <div className="max-w-md mx-auto space-y-1">
                  <h4 className="text-stone-300 font-sans font-medium text-sm">Margen de conexiones vacío</h4>
                  <p className="text-stone-500 text-xs">
                    Actualmente no sigues a autores que hayan publicado posts, o no has añadido conexiones. ¡Descubre y sigue escritores a la derecha!
                  </p>
                </div>
                <button
                  onClick={() => setFeedFilter('all')}
                  className="bg-stone-800 hover:bg-stone-700 border border-stone-700 text-stone-300 font-mono text-xs py-1.5 px-4 rounded-lg transition-colors cursor-pointer"
                >
                  Ver todas las notas
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar suggestions column */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Followings Summary Card */}
          <div className="bg-stone-900 border border-stone-800 rounded-xl p-5 shadow-sm space-y-4">
            <h4 className="text-stone-300 font-sans font-medium text-xs uppercase tracking-wider text-amber-500/90 border-b border-stone-850 pb-2 flex items-center justify-between">
              <span>Tus Conexiones</span>
              <span className="text-[10px] bg-stone-950 px-2 py-0.5 rounded text-stone-400 font-mono">
                {followedHandles.length} Siguiendo
              </span>
            </h4>
            
            {followedHandles.length > 0 ? (
              <div className="space-y-3">
                {SUGGESTED_AUTHORS.filter(auth => followedHandles.includes(auth.handle)).map(followed => (
                  <div key={followed.handle} className="flex justify-between items-center text-xs">
                    <div className="flex items-center gap-2">
                      <img src={followed.avatar} alt={followed.name} className="w-7 h-7 rounded-full object-cover border border-stone-800" />
                      <div>
                        <p className="font-semibold text-stone-300">{followed.name}</p>
                        <p className="text-[10px] text-stone-500 font-mono">@{followed.handle}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleToggleFollow(followed.handle)}
                      className="text-[10px] font-mono text-rose-400/80 hover:text-rose-400 hover:bg-rose-500/5 px-2 py-1 rounded transition-colors cursor-pointer"
                    >
                      Dejar de seguir
                    </button>
                  </div>
                ))}
                {/* Fallback for others that might be custom followed */}
                {followedHandles.filter(h => !SUGGESTED_AUTHORS.some(item => item.handle === h)).map(h => (
                  <div key={h} className="flex justify-between items-center text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold text-[10px] border border-amber-500/20">
                        {h.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-stone-300">@{h}</p>
                        <p className="text-[9px] text-stone-550 font-mono">Autor comunitario</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleToggleFollow(h)}
                      className="text-[10px] font-mono text-rose-400/80 hover:text-rose-400 hover:bg-rose-500/5 px-2 py-1 rounded transition-colors cursor-pointer"
                    >
                      Dejar de seguir
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-stone-550 italic leading-relaxed py-2">
                Aún no sigues a nadie. Usa el botón "+ Seguir" en las publicaciones de la comunidad o mira las sugerencias de abajo.
              </p>
            )}
          </div>

          {/* Suggested Authors Carousel/Card */}
          <div className="bg-stone-900 border border-stone-800 rounded-xl p-5 shadow-sm space-y-4">
            <h4 className="text-stone-300 font-sans font-medium text-xs uppercase tracking-wider text-amber-500/90 border-b border-stone-850 pb-2">
              Autores Recomendados
            </h4>
            <div className="space-y-4">
              {SUGGESTED_AUTHORS.filter(auth => auth.handle !== currentUserHandle).map((author) => {
                const isFollowing = followedHandles.includes(author.handle);
                return (
                  <div key={author.handle} className="space-y-2 border-b border-stone-850 pb-3 last:border-b-0 last:pb-0">
                    <div className="flex justify-between items-start">
                      <div className="flex gap-2">
                        <img
                          src={author.avatar}
                          alt={author.name}
                          className="w-8 h-8 rounded-full object-cover border border-stone-800"
                        />
                        <div>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="font-semibold text-xs text-stone-200">{author.name}</span>
                            <span className="text-[8px] bg-stone-950 text-stone-400 border border-stone-800 px-1 py-0.2 rounded font-mono uppercase tracking-tight">
                              {author.role}
                            </span>
                          </div>
                          <span className="text-[10px] text-stone-500 font-mono">@{author.handle}</span>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => handleToggleFollow(author.handle)}
                        className={`text-[9.5px] font-mono font-semibold px-2 py-1 rounded-md border cursor-pointer transition-all ${
                          isFollowing
                            ? 'bg-emerald-950/20 text-emerald-400 border-emerald-900/40 hover:bg-rose-950/10 hover:text-rose-400 hover:border-rose-900/30'
                            : 'bg-amber-600 hover:bg-amber-500 text-stone-950 border-transparent font-sans'
                        }`}
                      >
                        {isFollowing ? '✓ Siguiendo' : 'Seguir'}
                      </button>
                    </div>
                    <p className="text-[10.5px] text-stone-400 leading-normal pl-1 border-l-2 border-stone-800 italic">
                      {author.bio}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>

      {/* Sharing / Repost Modal */}
      {sharingPost && (
        <div className="fixed inset-0 bg-stone-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-stone-900 border border-stone-800 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl relative">
            
            {/* Close Button */}
            <button
              onClick={() => {
                setSharingPost(null);
                setShareCommentary('');
              }}
              className="absolute top-4 right-4 text-stone-500 hover:text-stone-300 transition-colors p-1"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Title */}
            <div className="space-y-1">
              <h3 className="text-stone-200 font-sans font-semibold text-base flex items-center gap-2">
                <Share2 className="w-4 h-4 text-amber-500" />
                <span>Compartir texto al margen</span>
              </h3>
              <p className="text-stone-500 text-xs font-mono">
                Añade tu análisis o cita complementaria a la comunidad de "Notas al margen"
              </p>
            </div>

            {/* Original Post Preview */}
            <div className="bg-stone-950/70 border border-stone-800/80 rounded-xl p-4 space-y-2">
              <div className="flex items-center gap-2">
                <img
                  src={sharingPost.author.avatar}
                  alt={sharingPost.author.name}
                  className="w-6 h-6 rounded-full object-cover border border-stone-800"
                />
                <span className="font-sans font-semibold text-xs text-stone-300">{sharingPost.author.name}</span>
                <span className="text-[10px] text-stone-500 font-mono">@{sharingPost.author.handle}</span>
              </div>
              
              {/* If it was already a repost, extract commentary and original block for cleaner view */}
              {sharingPost.content.startsWith('COMPARTIDO_DE|') ? (
                (() => {
                  const nested = parseRepost(sharingPost.content);
                  return (
                    <div className="space-y-2">
                      {nested.commentary && (
                        <p className="text-xs text-stone-400 italic">"{nested.commentary}"</p>
                      )}
                      {nested.originalPost && (
                        <div className="bg-stone-900/60 border-l border-amber-600/50 p-2 text-[10.5px] rounded text-stone-500">
                          Recomienza de @{nested.originalPost.handle}: "{nested.originalPost.content.substring(0, 80)}..."
                        </div>
                      )}
                    </div>
                  );
                })()
              ) : (
                <p className="text-xs text-stone-400 line-clamp-3 leading-relaxed">
                  "{sharingPost.content}"
                </p>
              )}
            </div>

            {/* User Commentary Input */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase tracking-wider text-stone-400 block">Tu Análisis / Comentario (Opcional)</label>
              <textarea
                value={shareCommentary}
                onChange={(e) => setShareCommentary(e.target.value)}
                placeholder="Añade tu propia perspectiva o por qué recomiendas leer este fragmento..."
                className="w-full min-h-[90px] bg-stone-950 text-stone-200 border border-stone-800 focus:border-amber-600 focus:ring-1 focus:ring-amber-600 rounded-xl p-3 text-sm resize-none outline-none transition-all placeholder:text-stone-600"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => {
                  setSharingPost(null);
                  setShareCommentary('');
                }}
                className="bg-stone-950 hover:bg-stone-850 border border-stone-800 hover:border-stone-700 text-stone-300 font-mono text-xs py-2 px-4 rounded-lg transition-colors cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={handleShareSubmit}
                className="bg-amber-600 hover:bg-amber-500 text-stone-955 font-sans font-bold text-xs py-2 px-5 rounded-lg transition-colors flex items-center gap-1.5 shadow-sm cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Compartir Ahora</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
