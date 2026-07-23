import React, { useState, useEffect, useRef } from 'react';
import { Send, Users, MessageSquare, Sparkles, Share2, AlertCircle, RefreshCw, Feather, Flame } from 'lucide-react';

interface ChatMessage {
  id: string;
  senderName: string;
  senderHandle: string;
  senderAvatar: string;
  role: 'Escritor' | 'Lector' | 'Moderador';
  text: string;
  timestamp: string;
  sharedSnippet?: string;
  isAiReaction?: boolean;
}

interface WriterChatRoomProps {
  onEarnCoins: (amount: number, reason: string) => void;
  focusText: string; // Draft text from the Zen section
}

const DEFAULT_WRITERS = [
  {
    name: "Juan Rulfo de la Tinta",
    handle: "juan_rutilo",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
    role: "Escritor",
    theme: "La bruma y los murmullos"
  },
  {
    name: "Gabriel Al Margen",
    handle: "gabriel_sombras",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150",
    role: "Escritor",
    theme: "El fulgor de mariposas amarillas"
  },
  {
    name: "Víctor Crítico",
    handle: "critic_furioso",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    role: "Lector",
    theme: "Precisión y Convenio de Berna"
  },
  {
    name: "Sofía Cioran",
    handle: "sofista_vago",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
    role: "Escritor",
    theme: "Dudas y café amargo"
  }
];

// Seed message history to make the room vibrant
const SEED_MESSAGES: ChatMessage[] = [
  {
    id: "seed-1",
    senderName: "Gabriel Al Margen",
    senderHandle: "gabriel_sombras",
    senderAvatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150",
    role: "Escritor",
    text: "Escribir es como conjurar un fantasma en una tarde de bochorno tropical. ¿Alguien tiene algún fragmento que podamos analizar hoy?",
    timestamp: "10:32 AM"
  },
  {
    id: "seed-2",
    senderName: "Víctor Crítico",
    senderHandle: "critic_furioso",
    senderAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    role: "Lector",
    text: "Mejor que sean fragmentos pulidos. Aborrezco los adjetivos que no pagan peaje al sentido. Recuerden proteger sus ideas en el enmaquetor oficial antes de exponerlas en tertulias.",
    timestamp: "10:34 AM"
  },
  {
    id: "seed-3",
    senderName: "Juan Rulfo de la Tinta",
    senderHandle: "juan_rutilo",
    senderAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
    role: "Escritor",
    text: "En Comala no hay adjetivos solemnes, Víctor, solo murmullos que se mueren de sed. Sube algún borrador, amigo, aquí nadie muerde.",
    timestamp: "10:35 AM"
  },
  {
    id: "seed-4",
    senderName: "Sofía Cioran",
    senderHandle: "sofista_vago",
    senderAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
    role: "Escritor",
    text: "Yo sigo puliendo mi ensayo trágico. El café está helado y mis comas parecen hormigas ahogándose en tinta negra.",
    timestamp: "10:37 AM"
  }
];

const SPONTANEOUS_PROMPTS = [
  "¿Cómo resuelven el clímax de una novela cuando el protagonista descubre que el narrador es su antagonista?",
  "He estado experimentando con el ritmo libre en la prosa poética. ¿Creen que los saltos de línea benefician la tensión psicológica?",
  "¡Atención colegas! Acabo de registrar mi novela en el Convenio de Berna de Notas al Margen. Es un alivio legal indiscutible.",
  "¿Cuál es su arquetipo favorito a la hora de estructurar un worldbuilding? Yo prefiero los ecos de civilizaciones bajo el fango.",
  "Un café doble por favor para la tertulia. Las mentes están brillantes hoy.",
  "¿Alguien más experimenta con el sonido de la lluvia de fondo en el modo Zen? Se siente como escribir en la celda de un monje medieval."
];

export default function WriterChatRoom({ onEarnCoins, focusText }: WriterChatRoomProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem('notas_al_margen_chat_history');
    return saved ? JSON.parse(saved) : SEED_MESSAGES;
  });

  const [inputText, setInputText] = useState('');
  const [activeWriter, setActiveWriter] = useState<typeof DEFAULT_WRITERS[0] | null>(null);
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [activeUsersCount, setActiveUsersCount] = useState(4);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load current user details
  const [currentUser] = useState(() => {
    const saved = localStorage.getItem('notas_al_margen_user_profile_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          name: parsed.name || "Escritor Novel",
          username: parsed.username || "autor_al_margen",
          avatar: parsed.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150",
          role: (parsed.role as 'Escritor' | 'Lector' | 'Moderador') || "Escritor"
        };
      } catch (e) {
        // ignore
      }
    }
    return {
      name: "Escritor Novel",
      username: "autor_al_margen",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150",
      role: "Escritor" as const
    };
  });

  // Save chat history
  useEffect(() => {
    localStorage.setItem('notas_al_margen_chat_history', JSON.stringify(messages));
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Scroll to bottom once on mount
  useEffect(() => {
    scrollToBottom();
  }, []);

  // Simulate spontaneous writers talk
  useEffect(() => {
    const interval = setInterval(() => {
      // 20% chance of random message arriving from one of the other writers
      if (Math.random() > 0.8 && !isAiTyping) {
        const randomWriter = DEFAULT_WRITERS[Math.floor(Math.random() * DEFAULT_WRITERS.length)];
        const randomText = SPONTANEOUS_PROMPTS[Math.floor(Math.random() * SPONTANEOUS_PROMPTS.length)];
        
        const spontaneousMsg: ChatMessage = {
          id: 'spont-' + Date.now(),
          senderName: randomWriter.name,
          senderHandle: randomWriter.handle,
          senderAvatar: randomWriter.avatar,
          role: randomWriter.role as any,
          text: randomText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages(prev => [...prev, spontaneousMsg]);
        
        // Update user active counter slightly to simulate variance
        setActiveUsersCount(prev => Math.max(3, Math.min(7, prev + (Math.random() > 0.5 ? 1 : -1))));
      }
    }, 15000);

    return () => clearInterval(interval);
  }, [isAiTyping]);

  // Request group feedback via backend /api/workshop/chat-critique
  const triggerAiResponse = async (snippetText: string) => {
    setIsAiTyping(true);
    // Randomly choose a writer to respond
    const selectedWriter = DEFAULT_WRITERS[Math.floor(Math.random() * DEFAULT_WRITERS.length)];
    setActiveWriter(selectedWriter);

    try {
      const response = await fetch('/api/workshop/chat-critique', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          snippet: snippetText,
          persona: `@${selectedWriter.handle} - ${selectedWriter.name} (${selectedWriter.role})`,
          senderName: currentUser.name
        })
      });

      if (!response.ok) {
        throw new Error("Chat api failed");
      }

      const data = await response.json();

      setIsAiTyping(false);
      setActiveWriter(null);

      const responseMsg: ChatMessage = {
        id: 'reply-' + Date.now(),
        senderName: selectedWriter.name,
        senderHandle: selectedWriter.handle,
        senderAvatar: selectedWriter.avatar,
        role: selectedWriter.role as any,
        text: data.comment,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isAiReaction: true
      };

      setMessages(prev => [...prev, responseMsg]);

      // Trigger custom toast notification from AI critique!
      const toastEvent = new CustomEvent('nam_add_toast', {
        detail: {
          title: `Crítica de @${selectedWriter.handle} ✍️`,
          message: `${selectedWriter.name} comentó tu fragmento en la tertulia.`,
          type: 'success'
        }
      });
      window.dispatchEvent(toastEvent);

      // Award coin for engaging in literary critique sandbox
      onEarnCoins(5, `Intercambio de crítica y feedback literario en la tertulia grupal 🪙`);

    } catch (err) {
      console.error(err);
      setIsAiTyping(false);
      setActiveWriter(null);
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg: ChatMessage = {
      id: 'user-' + Date.now(),
      senderName: currentUser.name,
      senderHandle: currentUser.username,
      senderAvatar: currentUser.avatar,
      role: currentUser.role,
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');

    // Trigger AI reaction randomly if they ask a question or write enough text
    const textLower = inputText.toLowerCase();
    if (textLower.includes('?') || textLower.includes('opin') || textLower.includes('critica') || textLower.includes('que tal') || inputText.length > 40) {
      setTimeout(() => {
        triggerAiResponse(inputText);
      }, 1500 + Math.random() * 1500);
    }
  };

  // Shared snippet from the Zen practice
  const handleShareZenDraft = () => {
    if (!focusText || !focusText.trim()) return;

    const snippetText = focusText.trim();
    const truncatedText = snippetText.length > 500 ? snippetText.substring(0, 500) + '...' : snippetText;

    const shareMsg: ChatMessage = {
      id: 'share-' + Date.now(),
      senderName: currentUser.name,
      senderHandle: currentUser.username,
      senderAvatar: currentUser.avatar,
      role: currentUser.role,
      text: `He escrito este borrador en mi cabina zen de inmersión y me gustaría recibir feedback de la tertulia:`,
      sharedSnippet: truncatedText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, shareMsg]);

    // Fast AI Reaction is guaranteed on shared snippets
    setTimeout(() => {
      triggerAiResponse(truncatedText);
    }, 2000);
  };

  const handleClearHistory = () => {
    if (window.confirm('¿Deseas vaciar el registro histórico de la tertulia?')) {
      setMessages(SEED_MESSAGES);
      localStorage.removeItem('notas_al_margen_chat_history');
    }
  };

  return (
    <div className="bg-[#111419] border border-white/5 rounded-2xl overflow-hidden flex flex-col md:grid md:grid-cols-4 md:h-[680px]" id="writer-chat-room">
      
      {/* Sidebar - Writers Info & Status */}
      <div className="md:col-span-1 border-b md:border-b-0 md:border-r border-white/5 p-4 bg-black/20 flex flex-col justify-between space-y-4">
        
        <div className="space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-white/5">
            <Users className="w-4 h-4 text-amber-500" />
            <h3 className="font-serif text-sm font-semibold text-slate-250">La Tertulia Literaria</h3>
            <span className="ml-auto bg-amber-500/10 text-amber-500 border border-amber-500/20 text-[9px] px-1.5 py-0.5 rounded-full font-mono">
              {activeUsersCount} Online
            </span>
          </div>

          <p className="text-[11px] text-slate-400 font-sans leading-relaxed">
            Un espacio en tiempo real donde poetas, narradores y críticos confrontan ideas bajo las reglas del Convenio de Berna.
          </p>

          <div className="space-y-2.5 pt-1">
            <p className="text-[10px] uppercase font-mono tracking-wider text-slate-500">Comunidad Conectada:</p>
            {DEFAULT_WRITERS.map(writer => (
              <div key={writer.handle} className="flex items-center gap-2 group p-1.5 rounded-xl transition-colors hover:bg-white/5">
                <div className="relative">
                  <img 
                    src={writer.avatar} 
                    alt={writer.name} 
                    className="w-7 h-7 rounded-lg object-cover border border-white/10"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 bg-green-500 rounded-full border border-[#111419]" />
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <p className="text-[11px] text-slate-200 font-bold leading-none">{writer.name}</p>
                  </div>
                  <p className="text-[9px] text-slate-500 font-mono">@{writer.handle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating Draft Action */}
        <div className="bg-black/30 p-3 rounded-xl border border-white/5 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[9px] uppercase font-mono tracking-wider text-amber-500 font-bold flex items-center gap-1">
              <Feather className="w-3 h-3" /> Cabina Zen
            </span>
            <span className="text-[9px] text-slate-500 font-mono">
              {focusText.trim() === '' ? 'Vacía' : `${focusText.trim().split(/\s+/).length} palabras`}
            </span>
          </div>
          <p className="text-[10px] text-slate-400 font-sans leading-normal">
            Puedes compartir al instante lo que estés escribiendo en tu práctica de escritura zen para recibir comentarios.
          </p>
          <button
            onClick={handleShareZenDraft}
            disabled={!focusText || !focusText.trim()}
            className={`w-full py-1.5 px-3 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
              focusText.trim() !== ''
                ? 'bg-amber-600 hover:bg-amber-500 text-stone-950 shadow-md active:scale-95'
                : 'bg-stone-900 border border-white/5 text-slate-600 cursor-not-allowed'
            }`}
          >
            <Share2 className="w-3.5 h-3.5" />
            Compartir Fragmento Activo
          </button>
        </div>
      </div>

      {/* Chat logs feed area */}
      <div className="md:col-span-3 flex flex-col h-[400px] md:h-full justify-between bg-[#111419]/50">
        
        {/* Header toolbar */}
        <div className="border-b border-white/5 p-3.5 flex items-center justify-between px-5 bg-black/10">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-slate-400" />
            <span className="text-xs font-serif font-bold text-slate-200">Foro de Opinión & Escrutinio Crítico</span>
          </div>

          <button
            onClick={handleClearHistory}
            className="text-[10px] font-mono text-slate-500 hover:text-red-400 transition-colors cursor-pointer"
          >
            Vaciar historial
          </button>
        </div>

        {/* Message feed list */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
          {messages.map((msg) => {
            const isMe = msg.senderHandle === currentUser.username;
            return (
              <div 
                key={msg.id} 
                className={`flex gap-3 max-w-[85%] ${isMe ? 'ml-auto flex-row-reverse' : ''}`}
              >
                {/* Avatar */}
                <div className="flex-shrink-0">
                  <img 
                    src={msg.senderAvatar} 
                    alt={msg.senderName} 
                    className="w-8 h-8 rounded-lg object-cover border border-white/10"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Bubble */}
                <div className="space-y-1">
                  <div className={`flex items-center gap-1.5 text-[10px] ${isMe ? 'justify-end' : ''}`}>
                    <span className="font-bold text-slate-300">{msg.senderName}</span>
                    <span className="text-slate-500 font-mono text-[9px]">@{msg.senderHandle}</span>
                    {msg.isAiReaction && (
                      <span className="bg-amber-500/10 text-amber-500 border border-amber-500/20 px-1 py-0.2 rounded text-[8px] font-bold">
                        Crítico IA
                      </span>
                    )}
                    <span className="text-slate-650 text-[9px] font-mono">{msg.timestamp}</span>
                  </div>

                  <div className={`p-3 rounded-2xl text-xs space-y-2 leading-relaxed ${
                    isMe 
                      ? 'bg-amber-600/10 border border-amber-500/20 text-slate-100 rounded-tr-none' 
                      : 'bg-black/30 border border-white/5 text-slate-200 rounded-tl-none'
                  }`}>
                    <p className="whitespace-pre-line">{msg.text}</p>

                    {/* Render Shared text snippet block */}
                    {msg.sharedSnippet && (
                      <div className="mt-2 p-3 bg-stone-950/80 border-l-2 border-amber-500 rounded-r-xl font-serif text-[11px] text-amber-100/90 italic leading-relaxed whitespace-pre-line shadow-inner max-w-xl">
                        &ldquo; {msg.sharedSnippet} &rdquo;
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* AI Typing loading indicator */}
          {isAiTyping && (
            <div className="flex gap-3 max-w-[80%]">
              <div className="flex-shrink-0">
                <img 
                  src={activeWriter?.avatar || "https://images.unsplash.com/photo-1544005313-94ddf0286df2"} 
                  alt="Typing avatar" 
                  className="w-8 h-8 rounded-lg object-cover border border-white/10"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-[10px]">
                  <span className="font-bold text-slate-300">{activeWriter?.name} escardando...</span>
                  <span className="text-slate-500 font-mono">@{activeWriter?.handle}</span>
                </div>
                <div className="p-3 bg-black/30 border border-white/5 rounded-2xl rounded-tl-none flex items-center gap-1 py-4 px-5">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce" />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Footer input form */}
        <form onSubmit={handleSendMessage} className="p-4 border-t border-white/5 bg-black/10 flex gap-2">
          <input
            type="text"
            placeholder="Pregúntale a la tertulia o escribe tu crítica filosófica..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 bg-black/40 border border-white/5 rounded-xl px-4 py-2.5 text-slate-100 text-xs focus:outline-none focus:border-amber-500 transition-colors placeholder:text-slate-650"
          />
          <button
            type="submit"
            disabled={!inputText.trim()}
            className="px-4 py-2.5 bg-amber-600 hover:bg-amber-500 disabled:opacity-50 disabled:hover:bg-amber-600 text-stone-950 text-xs font-bold rounded-xl flex items-center justify-center gap-1 shadow-md transition-all active:scale-95 cursor-pointer shrink-0"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Enviar</span>
          </button>
        </form>

      </div>

    </div>
  );
}
