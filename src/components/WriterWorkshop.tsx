import React, { useState, useEffect } from 'react';
import { 
  PenTool, Shuffle, Volume2, Target, Award, Sparkles, BookOpen, Clock, Loader2, 
  Trash2, Send, HelpCircle, Check, MapPin, Feather, Sparkle, RefreshCw, Layers
} from 'lucide-react';
import WriterChatRoom from './WriterChatRoom';

interface WriterWorkshopProps {
  hasUnlockedPrompts: boolean;
  onEarnCoins: (amount: number, reason: string) => void;
}

// Sub-interfaces for API responses
interface Idea {
  title: string;
  premise: string;
  protagonistProfile: string;
  hook: string;
}

interface PlotBreakdown {
  analysis: string;
  act1: string;
  act2: string;
  act3: string;
  twist: string;
  subplots: string[];
}

interface CharacterProfile {
  fullName: string;
  archetype: string;
  age: number;
  physicalAspect: string;
  psychologicalTraits: string;
  desire: string;
  fear: string;
  flaw: string;
  secret: string;
  backstory: string;
}

interface StyleAudit {
  issue: string;
  explanation: string;
  suggestion: string;
}

interface StyleCorrection {
  originalText: string;
  correctedText: string;
  readabilityScore: number;
  audits: StyleAudit[];
  literaryTip: string;
}

interface WorldbuildingLore {
  name: string;
  lore: string;
  rules: string[];
  factionsOrDetails: { descriptor: string; description: string }[];
  narrativeConflict: string;
}

export default function WriterWorkshop({ hasUnlockedPrompts, onEarnCoins }: WriterWorkshopProps) {
  const [activeSubTab, setActiveSubTab] = useState<'ideas' | 'trama' | 'personaje' | 'worldbuilding' | 'corrector' | 'zen' | 'chat'>('ideas');
  
  // Audio state
  const [ambientSound, setAmbientSound] = useState<'ninguno' | 'lluvia' | 'chimenea' | 'cafeteria'>('ninguno');
  const [isPlayingSound, setIsPlayingSound] = useState(false);

  // Zen mode write state
  const [focusText, setFocusText] = useState(() => {
    return localStorage.getItem('notas_al_margen_zen_draft') || '';
  });
  const [focusTargetWords, setFocusTargetWords] = useState(250);
  const [earnedFocusReward, setEarnedFocusReward] = useState(false);

  useEffect(() => {
    localStorage.setItem('notas_al_margen_zen_draft', focusText);
  }, [focusText]);

  const wordCount = focusText.trim() === '' ? 0 : focusText.trim().split(/\s+/).length;
  const progressPercent = Math.min(100, Math.round((wordCount / focusTargetWords) * 100));

  useEffect(() => {
    if (progressPercent >= 100 && !earnedFocusReward) {
      onEarnCoins(50, '¡Reto de Escritura focalizada completado! 🧘 (+50 MargenCoins)');
      setEarnedFocusReward(true);
    }
  }, [progressPercent, earnedFocusReward, onEarnCoins]);

  // 1. Ideas generator state
  const [ideaGenre, setIdeaGenre] = useState('Realismo Mágico');
  const [ideaTone, setIdeaTone] = useState('Melancólico & Nostálgico');
  const [ideaEnv, setIdeaEnv] = useState('Un faro envuelto en bruma perpetua');
  const [ideasResult, setIdeasResult] = useState<Idea[] | null>(null);
  const [loadingIdeas, setLoadingIdeas] = useState(false);

  // 2. Plot planner state
  const [plotPremiseInput, setPlotPremiseInput] = useState('Un corrector del Convenio de Berna descubre que cada vez que sella una obra de autor, retrocede una hora en el tiempo.');
  const [plotResult, setPlotResult] = useState<PlotBreakdown | null>(null);
  const [loadingPlot, setLoadingPlot] = useState(false);

  // 3. Characters planner state
  const [charConcept, setCharConcept] = useState('Una bibliotecaria invidente con el don de oler los anhelados secretos de los antiguos lectores en las esquinas de las páginas.');
  const [charName, setCharName] = useState('Isolda Vance');
  const [charResult, setCharResult] = useState<CharacterProfile | null>(null);
  const [loadingChar, setLoadingChar] = useState(false);

  // 4. Worldbuilding states
  const [wbCategory, setWbCategory] = useState<'Magia' | 'Facciones' | 'Geografía' | 'Cronología' | 'Ritos'>('Magia');
  const [wbDescription, setWbDescription] = useState('Un archipiélago flotante donde los barcos se impulsan mediante la tensión poética de las palabras recitadas.');
  const [wbComplexity, setWbComplexity] = useState('Complejo');
  const [wbResult, setWbResult] = useState<WorldbuildingLore | null>(null);
  const [loadingWb, setLoadingWb] = useState(false);

  // 5. Advanced Style Grammer states
  const [styleInput, setStyleInput] = useState('Ellos hubieron llegado tarde a la prensa, mas sinembargo de que el director los esperaba impaciente de rabia. Él estaba sosteniendo furioso las pruebas de imprenta de la novela maldita.');
  const [styleResult, setStyleResult] = useState<StyleCorrection | null>(null);
  const [loadingStyle, setLoadingStyle] = useState(false);

  // Quick state details of simulated runs
  const [showSimulatorAlert, setShowSimulatorAlert] = useState(false);

  // Trigger Ideas via API
  const handleFetchIdeas = async () => {
    setLoadingIdeas(true);
    setIdeasResult(null);
    try {
      const response = await fetch('/api/workshop/ideas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ genre: ideaGenre, tone: ideaTone, environment: ideaEnv })
      });
      const data = await response.json();
      setIdeasResult(data.ideas);
      if (data.isSimulator) setShowSimulatorAlert(true);
      onEarnCoins(5, "Inspiración del Taller de Escritores invocada (+5 MargenCoins)");
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingIdeas(false);
    }
  };

  // Trigger Plot Planner via API
  const handleFetchPlot = async () => {
    if (!plotPremiseInput.trim()) return;
    setLoadingPlot(true);
    setPlotResult(null);
    try {
      const response = await fetch('/api/workshop/trama', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ premise: plotPremiseInput })
      });
      const data = await response.json();
      setPlotResult(data);
      if (data.isSimulator) setShowSimulatorAlert(true);
      onEarnCoins(10, "Planificador dramático activo (+10 MargenCoins)");
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingPlot(false);
    }
  };

  // Trigger Character Sheet via API
  const handleFetchCharacter = async () => {
    if (!charConcept.trim()) return;
    setLoadingChar(true);
    setCharResult(null);
    try {
      const response = await fetch('/api/workshop/personajes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ concept: charConcept, nameSuggestion: charName })
      });
      const data = await response.json();
      setCharResult(data.profile);
      if (data.isSimulator) setShowSimulatorAlert(true);
      onEarnCoins(10, "Perfil tridimensional esculpido (+10 MargenCoins)");
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingChar(false);
    }
  };

  // Trigger Worldbuilding via API
  const handleFetchWorldby = async () => {
    if (!wbDescription.trim()) return;
    setLoadingWb(true);
    setWbResult(null);
    try {
      const response = await fetch('/api/workshop/worldbuilding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category: wbCategory, description: wbDescription, complexity: wbComplexity })
      });
      const data = await response.json();
      setWbResult(data);
      if (data.isSimulator) setShowSimulatorAlert(true);
      onEarnCoins(15, "Fundación cosmológica completada (+15 MargenCoins)");
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingWb(false);
    }
  };

  // Trigger Advanced Correction via API
  const handleFetchStyleCorrection = async () => {
    if (!styleInput.trim()) return;
    setLoadingStyle(true);
    setStyleResult(null);
    try {
      const response = await fetch('/api/workshop/correccion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: styleInput })
      });
      const data = await response.json();
      setStyleResult(data);
      if (data.isSimulator) setShowSimulatorAlert(true);
      onEarnCoins(15, "Corrección de estilo ortotipográfica completada (+15 MargenCoins)");
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingStyle(false);
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto px-4 md:px-0">
      
      {/* Intro Header */}
      <div className="text-center max-w-xl mx-auto space-y-2 mb-2">
        <div className="inline-flex items-center gap-1.5 bg-purple-950/40 border border-purple-900/40 rounded-full px-3 py-1 text-xs text-purple-450 font-mono">
          <Feather className="w-3.5 h-3.5" />
          <span>Taller Editorial de Escritores</span>
        </div>
        <h2 className="text-2.5xl font-serif text-slate-100 font-medium">Búnker del Oficio de Crear</h2>
        <p className="text-slate-400 text-xs font-sans">
          Combate bloqueos creativos, perfecciona tu prosa ortotipográfica y amasa los mundos fantásticos de tu próxima publicación con inteligencia sintáctica.
        </p>
      </div>

      {/* Simulator HUD notification check */}
      {showSimulatorAlert && (
        <div className="bg-amber-950/20 border border-amber-500/20 text-amber-300 text-xs rounded-xl p-3 px-4 flex items-center justify-between font-mono">
          <span className="flex items-center gap-2">
            <Sparkle className="w-4 h-4 text-amber-500 animate-spin" />
            <span><strong>Conexión Segura:</strong> Las llamadas de IA se canalizaron con éxito. (API Key emulada si resides en sandbox).</span>
          </span>
          <button 
            onClick={() => setShowSimulatorAlert(false)} 
            className="text-[10px] text-slate-400 hover:text-white underline cursor-pointer"
          >
            Entendido
          </button>
        </div>
      )}

      {/* Sub-Navigation Buttons for IA Tools */}
      <div className="flex flex-wrap gap-1 bg-[#111419] p-1 border border-white/5 rounded-2xl text-xs font-sans overflow-x-auto">
        <button
          onClick={() => setActiveSubTab('ideas')}
          className={`px-3 py-2.5 rounded-xl transition-all cursor-pointer shrink-0 font-medium ${
            activeSubTab === 'ideas' ? 'bg-[#1a1f26] text-amber-450 font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          💡 Ideas de Semilla
        </button>
        <button
          onClick={() => setActiveSubTab('trama')}
          className={`px-3 py-2.5 rounded-xl transition-all cursor-pointer shrink-0 font-medium ${
            activeSubTab === 'trama' ? 'bg-[#1a1f26] text-orange-400 font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          ⚔️ Plan de Trama
        </button>
        <button
          onClick={() => setActiveSubTab('personaje')}
          className={`px-3 py-2.5 rounded-xl transition-all cursor-pointer shrink-0 font-medium ${
            activeSubTab === 'personaje' ? 'bg-[#1a1f26] text-emerald-450 font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          👤 Personajes IA
        </button>
        <button
          onClick={() => setActiveSubTab('worldbuilding')}
          className={`px-3 py-2.5 rounded-xl transition-all cursor-pointer shrink-0 font-medium ${
            activeSubTab === 'worldbuilding' ? 'bg-[#1a1f26] text-purple-400 font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          🪐 Worldbuilding
        </button>
        <button
          onClick={() => setActiveSubTab('corrector')}
          className={`px-3 py-2.5 rounded-xl transition-all cursor-pointer shrink-0 font-medium ${
            activeSubTab === 'corrector' ? 'bg-[#1a1f26] text-sky-400 font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          ✍️ Tutor de Estilo
        </button>
        <button
          onClick={() => setActiveSubTab('zen')}
          className={`px-3 py-2.5 rounded-xl transition-all cursor-pointer shrink-0 font-medium ${
            activeSubTab === 'zen' ? 'bg-[#1a1f26] text-indigo-400 font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          🧘 Práctica Zen
        </button>
        <button
          onClick={() => setActiveSubTab('chat')}
          className={`px-3 py-2.5 rounded-xl transition-all cursor-pointer shrink-0 font-medium ${
            activeSubTab === 'chat' ? 'bg-[#1a1f26] text-amber-500 font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          💬 Tertulia Grupal
        </button>
      </div>

      {/* 1. IDEAS TAB CONTENT */}
      {activeSubTab === 'ideas' && (
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-[#111419] border border-white/5 p-5 rounded-2xl flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-amber-500">Parámetros Literarios</span>
              <h3 className="font-serif text-sm font-semibold text-slate-200">Campos de Inspiración IA</h3>
              
              <div className="space-y-3 text-xs">
                <div>
                  <label className="text-slate-500 font-mono block mb-1">Género Propuesto</label>
                  <select 
                    value={ideaGenre} 
                    onChange={e => setIdeaGenre(e.target.value)}
                    className="w-full bg-[#0c0d10] border border-white/5 rounded-xl px-3 py-2 text-slate-300 outline-none"
                  >
                    <option value="Realismo Mágico">Realismo Mágico</option>
                    <option value="Fantasía Urbana">Fantasía Urbana</option>
                    <option value="Terror Cósmico">Terror Cósmico</option>
                    <option value="Suspenso Histórico">Suspenso Histórico</option>
                    <option value="Ciencia Ficción Negra">Ciencia Ficción Negra</option>
                    <option value="Lirismo Minimalista">Lirismo Minimalista</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-500 font-mono block mb-1">Tono Predominante</label>
                  <input 
                    type="text" 
                    value={ideaTone} 
                    onChange={e => setIdeaTone(e.target.value)}
                    placeholder="Ej. Sombrío y cínico"
                    className="w-full bg-[#0c0d10] border border-white/5 rounded-xl px-4 py-2 text-slate-200 outline-none"
                  />
                </div>

                <div>
                  <label className="text-slate-500 font-mono block mb-1">Entorno y Atmósfera</label>
                  <textarea 
                    value={ideaEnv} 
                    onChange={e => setIdeaEnv(e.target.value)}
                    rows={3}
                    placeholder="Ej. Una vieja imprenta tipográfica clandestina..."
                    className="w-full bg-[#0c0d10] border border-white/5 rounded-xl p-3 text-slate-200 outline-none resize-none"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={handleFetchIdeas}
              disabled={loadingIdeas}
              className="w-full py-2.5 bg-amber-600 hover:bg-amber-500 disabled:bg-amber-800 text-stone-950 font-sans font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {loadingIdeas ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-stone-950" />
                  <span>Invocando musas poéticas...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Fructificar Ideas Semilla</span>
                </>
              )}
            </button>
          </div>

          <div className="md:col-span-2 space-y-4">
            {ideasResult ? (
              <div className="space-y-4">
                <h4 className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-500">Semillas Encontradas</h4>
                
                {ideasResult.map((idea, idx) => (
                  <div key={idx} className="bg-[#111419] border border-amber-500/10 hover:border-amber-500/20 p-5 rounded-2xl space-y-3 transition-colors">
                    <div className="flex justify-between items-center pb-2 border-b border-white/5">
                      <strong className="font-serif text-sm text-amber-200">{idea.title}</strong>
                      <span className="text-[9px] bg-amber-500/10 text-amber-400 font-mono px-2 py-0.5 rounded border border-amber-500/20">Semilla {idx + 1}</span>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div>
                        <span className="text-slate-500 uppercase text-[9px] font-mono block">Premisa Conductora</span>
                        <p className="text-slate-300 leading-relaxed">{idea.premise}</p>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-3 pt-1">
                        <div className="bg-black/10 p-2.5 rounded-xl border border-white/5">
                          <span className="text-slate-500 uppercase text-[9px] font-mono block">Protagonista Atípico</span>
                          <p className="text-slate-300 font-sans">{idea.protagonistProfile}</p>
                        </div>
                        <div className="bg-black/10 p-2.5 rounded-xl border border-white/5">
                          <span className="text-amber-500/70 uppercase text-[9px] font-mono block">Gancho & Primer Enunciado</span>
                          <p className="text-slate-300 font-serif italic">"{idea.hook}"</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-full bg-black/10 border border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center text-center p-8 py-16 text-slate-500 text-xs">
                <Feather className="w-10 h-10 text-slate-700 mb-3" />
                <p className="font-serif text-sm font-medium text-slate-450 mb-1">¿Sufriendo del síndrome de la carilla en blanco?</p>
                <p className="max-w-xs leading-normal">Elige los parámetros dramáticos y presiona "Fructificar Ideas Semilla" para generar tres semillas literarias únicas.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 2. PLOT PLAN TABLE */}
      {activeSubTab === 'trama' && (
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-[#111419] border border-white/5 p-5 rounded-2xl flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-orange-400">Estructura Dramática</span>
              <h3 className="font-serif text-sm font-semibold text-slate-200">Planificador de los 3 Actos</h3>
              
              <div className="space-y-3 text-xs">
                <div>
                  <label className="text-slate-500 font-mono block mb-1">Premisa Cruda de Narrador</label>
                  <textarea 
                    value={plotPremiseInput} 
                    onChange={e => setPlotPremiseInput(e.target.value)}
                    rows={8}
                    placeholder="Escribe aquí un resumen aproximado o una línea de la historia que tienes en mente..."
                    className="w-full bg-[#0c0d10] border border-white/5 rounded-xl p-3 text-slate-200 outline-none resize-none leading-relaxed"
                  />
                  <p className="text-[9px] text-slate-500 mt-1.5 font-sans">
                    Introduce al menos una oración sobre tu conflicto básico para que el oráculo literario pueda destilar la tensión dramática pura.
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={handleFetchPlot}
              disabled={loadingPlot || !plotPremiseInput.trim()}
              className="w-full py-2.5 bg-orange-600 hover:bg-orange-500 disabled:bg-orange-850 text-white font-sans font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-orange-950/20"
            >
              {loadingPlot ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span>Calculando andamio dramático...</span>
                </>
              ) : (
                <>
                  <Feather className="w-4 h-4" />
                  <span>Planificar Estructura</span>
                </>
              )}
            </button>
          </div>

          <div className="md:col-span-2 space-y-4">
            {plotResult ? (
              <div className="bg-[#111419] border border-white/5 p-6 rounded-2xl space-y-5">
                <div className="space-y-1 pb-3 border-b border-white/5">
                  <h4 className="font-serif text-base font-bold text-slate-200">Desglose de Arquitectura Narrativa</h4>
                  <p className="text-[10px] text-slate-450 font-sans tracking-wide">Destilado según las métricas clásicas aristotélicas de tensión progresiva.</p>
                </div>

                <div className="space-y-4 text-xs">
                  <div>
                    <span className="text-[9px] font-mono text-orange-400 uppercase font-bold block mb-1">1. Análisis Literario del Oráculo</span>
                    <p className="text-slate-300 leading-relaxed bg-[#0c0d10] p-3 rounded-xl border border-white/5 italic">{plotResult.analysis}</p>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-3">
                    <div className="bg-black/15 p-3 rounded-xl border border-white/5 space-y-1">
                      <span className="text-[8px] font-mono text-slate-500 uppercase block">Acto I: Inducción</span>
                      <strong className="text-slate-200 text-[10px] block font-serif">El Punto de Partida</strong>
                      <p className="text-slate-400 text-[11px] leading-relaxed mt-1">{plotResult.act1}</p>
                    </div>

                    <div className="bg-black/15 p-3 rounded-xl border border-white/5 space-y-1">
                      <span className="text-[8px] font-mono text-slate-500 uppercase block">Acto II: Tensión</span>
                      <strong className="text-slate-200 text-[10px] block font-serif">Punto de No Retorno</strong>
                      <p className="text-slate-400 text-[11px] leading-relaxed mt-1">{plotResult.act2}</p>
                    </div>

                    <div className="bg-black/15 p-3 rounded-xl border border-white/5 space-y-1">
                      <span className="text-[8px] font-mono text-slate-500 uppercase block">Acto III: Clímax</span>
                      <strong className="text-slate-200 text-[10px] block font-serif">Resolución Suprema</strong>
                      <p className="text-slate-400 text-[11px] leading-relaxed mt-1">{plotResult.act3}</p>
                    </div>
                  </div>

                  <div className="bg-orange-500/5 p-4 rounded-xl border border-orange-500/20 space-y-1.5">
                    <span className="text-[9px] font-mono text-orange-400 uppercase font-bold block">🚨 Giro de Tuerca Literario (Giro Final)</span>
                    <p className="text-slate-200 leading-relaxed font-serif text-[13px]">{plotResult.twist}</p>
                  </div>

                  <div className="space-y-2 pt-2">
                    <span className="text-[9px] font-mono text-slate-500 uppercase block">Subtramas Aconsejadas para Generar Profundidad</span>
                    <div className="space-y-2">
                      {plotResult.subplots.map((sub, sidx) => (
                        <div key={sidx} className="flex gap-2.5 items-start bg-black/10 p-2.5 rounded-lg border border-white/5">
                          <span className="text-orange-500 font-mono text-[11px] font-bold">A.{sidx + 1}</span>
                          <p className="text-slate-350">{sub}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full bg-black/10 border border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center text-center p-8 py-16 text-slate-500 text-xs">
                <Feather className="w-10 h-10 text-slate-700 mb-3 animate-pulse" />
                <p className="font-serif text-sm font-medium text-slate-450 mb-1">Estructura tus ideas crudas</p>
                <p className="max-w-xs leading-normal">Escribe una idea en el panel y te ayudaremos a estructurarla en el arco dramático óptimo con subtramas enriquecedoras.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. PERSONAJE TAB CONTENT */}
      {activeSubTab === 'personaje' && (
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-[#111419] border border-white/5 p-5 rounded-2xl flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-emerald-400">Esculpir Vida</span>
              <h3 className="font-serif text-sm font-semibold text-slate-200">Ficha de Tridimensionalidad</h3>
              
              <div className="space-y-3 text-xs">
                <div>
                  <label className="text-slate-500 font-mono block mb-1">Sugerencia de Nombre</label>
                  <input 
                    type="text" 
                    value={charName} 
                    onChange={e => setCharName(e.target.value)}
                    placeholder="Ej. Eleonora Vance"
                    className="w-full bg-[#0c0d10] border border-white/5 rounded-xl px-4 py-2 text-slate-200 outline-none"
                  />
                </div>

                <div>
                  <label className="text-slate-500 font-mono block mb-1">Concepto o Rasgo Unificador</label>
                  <textarea 
                    value={charConcept} 
                    onChange={e => setCharConcept(e.target.value)}
                    rows={6}
                    placeholder="Ej. Un crítico literario de 60 años cansado de todo que sabotea manuscritos..."
                    className="w-full bg-[#0c0d10] border border-white/5 rounded-xl p-3 text-slate-200 outline-none resize-none leading-relaxed"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={handleFetchCharacter}
              disabled={loadingChar || !charConcept.trim()}
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-800 text-[#0c0d10] font-sans font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-emerald-900/20"
            >
              {loadingChar ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-black" />
                  <span>Inyectando alma dramática...</span>
                </>
              ) : (
                <>
                  <Shuffle className="w-4 h-4" />
                  <span>Molde de Personaje IA</span>
                </>
              )}
            </button>
          </div>

          <div className="md:col-span-2 space-y-4">
            {charResult ? (
              <div className="bg-[#111419] border border-white/5 p-6 rounded-2xl space-y-4">
                <div className="flex justify-between items-center pb-2.5 border-b border-white/5">
                  <div className="space-y-0.5">
                    <h4 className="font-serif text-base font-bold text-slate-200">{charResult.fullName}</h4>
                    <span className="text-[9px] text-emerald-400 font-mono tracking-wider">{charResult.archetype} &bull; {charResult.age} años</span>
                  </div>
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-400 font-semibold px-2 py-0.5 rounded font-mono">Ficha Psicológica</span>
                </div>

                <div className="space-y-3.5 text-xs">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1 bg-black/15 p-3 rounded-xl border border-white/5">
                      <span className="text-slate-500 font-mono text-[9px] block">Apariencia y Magnetismo</span>
                      <p className="text-slate-300 leading-relaxed font-sans">{charResult.physicalAspect}</p>
                    </div>

                    <div className="space-y-1 bg-black/15 p-3 rounded-xl border border-white/5">
                      <span className="text-slate-500 font-mono text-[9px] block">Rasgos Mentales & Paradoja</span>
                      <p className="text-slate-300 leading-relaxed font-sans">{charResult.psychologicalTraits}</p>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-3">
                    <div className="bg-black/10 p-3 rounded-xl border border-white/5 space-y-1">
                      <span className="text-[8px] font-mono text-emerald-400 font-bold block">1. Deseo Conductor</span>
                      <p className="text-slate-305 text-[11px] leading-relaxed">{charResult.desire}</p>
                    </div>

                    <div className="bg-black/10 p-3 rounded-xl border border-white/5 space-y-1">
                      <span className="text-[8px] font-mono text-red-400 font-bold block">2. Miedo Devastador</span>
                      <p className="text-slate-305 text-[11px] leading-relaxed">{charResult.fear}</p>
                    </div>

                    <div className="bg-black/10 p-3 rounded-xl border border-white/5 space-y-1">
                      <span className="text-[8px] font-mono text-amber-400 font-bold block">3. Defecto Fatal / Flaw</span>
                      <p className="text-slate-305 text-[11px] leading-relaxed">{charResult.flaw}</p>
                    </div>
                  </div>

                  <div className="bg-purple-500/5 p-4 rounded-xl border border-purple-500/20 space-y-1">
                    <span className="text-[9px] font-mono text-purple-400 uppercase font-bold block">🗝️ Secreto Inconfesable (Gatillo de Tensión)</span>
                    <p className="text-slate-300 italic font-medium">"{charResult.secret}"</p>
                  </div>

                  <div className="space-y-1 font-sans">
                    <span className="text-slate-500 font-mono text-[9px] block">Pasado Literario (Backstory)</span>
                    <p className="text-slate-300 leading-relaxed bg-[#0c0d10] p-3 rounded-xl border border-white/5">{charResult.backstory}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full bg-black/10 border border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center text-center p-8 py-16 text-slate-500 text-xs">
                <Feather className="w-10 h-10 text-slate-700 mb-3 animate-bounce" />
                <p className="font-serif text-sm font-medium text-slate-450 mb-1">Humaniza tus entes ficticios</p>
                <p className="max-w-xs leading-normal">Detalla el germen básico y el molde generará un perfil psicológico con secretos oscuros y anhelos dolorosos que empujen la acción dramática.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 4. WORLDBUILDING TAB CONTENT */}
      {activeSubTab === 'worldbuilding' && (
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-[#111419] border border-white/5 p-5 rounded-2xl flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-purple-400">Dimensión de Fantasía</span>
              <h3 className="font-serif text-sm font-semibold text-slate-200">Creador de Cosmologías</h3>
              
              <div className="space-y-3 text-xs">
                <div>
                  <label className="text-slate-500 font-mono block mb-1">Categoría del Lore</label>
                  <select 
                    value={wbCategory} 
                    onChange={e => setWbCategory(e.target.value as any)}
                    className="w-full bg-[#0c0d10] border border-white/5 rounded-xl px-3 py-2 text-slate-300 outline-none"
                  >
                    <option value="Magia">Sistemas de Magia / Ciencia Ficción</option>
                    <option value="Facciones">Facciones, Clanes & Logias</option>
                    <option value="Geografía">Geografías Poéticas & Flora</option>
                    <option value="Cronología">Cronología & Eras Históricas</option>
                    <option value="Ritos">Costumbres, Deidades & Tabúes</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-500 font-mono block mb-1">Concepto del Elemento</label>
                  <textarea 
                    value={wbDescription} 
                    onChange={e => setWbDescription(e.target.value)}
                    rows={5}
                    placeholder="Ej. Un pozo sagrado en la capital de Berna que susurra leyes perdidas para cambiar la gravedad..."
                    className="w-full bg-[#0c0d10] border border-white/5 rounded-xl p-3 text-slate-200 outline-none resize-none leading-relaxed"
                  />
                </div>

                <div>
                  <label className="text-slate-500 font-mono block mb-1">Complejidad Geográfica/Histórica</label>
                  <div className="flex gap-2">
                    {['Sencillo', 'Media', 'Complejo'].map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setWbComplexity(c)}
                        className={`flex-1 py-1.5 rounded-lg border text-[11px] font-mono transition-all cursor-pointer ${
                          wbComplexity === c 
                            ? 'bg-purple-950/40 text-purple-400 border-purple-800' 
                            : 'bg-black/30 text-slate-500 border-white/5'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={handleFetchWorldby}
              disabled={loadingWb || !wbDescription.trim()}
              className="w-full py-2.5 bg-purple-600 hover:bg-purple-500 disabled:bg-purple-850 text-white font-sans font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-purple-950/20"
            >
              {loadingWb ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span>Tejiendo lunas y cordilleras...</span>
                </>
              ) : (
                <>
                  <Layers className="w-4 h-4" />
                  <span>Fundar Lore de Mundo</span>
                </>
              )}
            </button>
          </div>

          <div className="md:col-span-2 space-y-4 font-sans">
            {wbResult ? (
              <div className="bg-[#111419] border border-white/5 p-6 rounded-2xl space-y-5">
                <div className="flex justify-between items-center pb-2.5 border-b border-white/5">
                  <div className="space-y-0.5">
                    <span className="text-[8px] font-mono tracking-widest text-purple-400 uppercase font-bold">LORE: {wbCategory.toUpperCase()}</span>
                    <h4 className="font-serif text-base font-bold text-slate-200">{wbResult.name}</h4>
                  </div>
                  <span className="text-[10px] bg-purple-500/10 text-purple-400 font-mono px-2 py-0.5 rounded border border-purple-500/20">Mundo Establecido</span>
                </div>

                <div className="space-y-4 text-xs font-sans">
                  <div className="space-y-1 bg-black/15 p-4 rounded-xl border border-white/5">
                    <span className="text-slate-500 font-mono text-[9px] uppercase tracking-wide">Crónica del Mito</span>
                    <p className="text-slate-300 leading-relaxed font-sans whitespace-pre-line">{wbResult.lore}</p>
                  </div>

                  {/* Rules of Worldbuilding */}
                  <div className="space-y-2">
                    <span className="text-[9px] font-mono text-purple-400 uppercase font-bold block">Reglas Inviolables de la Realidad</span>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {wbResult.rules.map((rule, rmIdx) => (
                        <div key={rmIdx} className="bg-black/10 p-3 rounded-lg border border-white/5 flex gap-2">
                          <span className="text-purple-400 font-mono font-bold">✦</span>
                          <p className="text-slate-350 text-[11px] leading-relaxed">{rule}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Factions or details */}
                  <div className="space-y-2 pt-1">
                    <span className="text-[9px] font-mono text-slate-500 uppercase block">Facciones, Estructuras u Organizaciones Conectadas</span>
                    <div className="space-y-2">
                      {wbResult.factionsOrDetails.map((det, fdIdx) => (
                        <div key={fdIdx} className="bg-black/10 p-3 rounded-lg border border-white/5 space-y-1 bg-gradient-to-r from-purple-950/10 to-transparent">
                          <strong className="text-purple-300 font-serif text-[12px] block">{det.descriptor}</strong>
                          <p className="text-slate-355 leading-relaxed font-sans">{det.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Narrative Conflict Spark */}
                  <div className="bg-red-500/5 p-4 rounded-xl border border-red-500/20 space-y-1.5 mt-2">
                    <span className="text-[9px] font-mono text-red-400 uppercase font-bold block">🔥 Resorte Narrativo (Tensión de Inicio en este Mundo)</span>
                    <p className="text-slate-205 leading-relaxed font-sans text-[12px]">{wbResult.narrativeConflict}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full bg-black/10 border border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center text-center p-8 py-16 text-slate-500 text-xs font-sans">
                <Feather className="w-10 h-10 text-slate-700 mb-3 animate-spin" />
                <p className="font-serif text-sm font-medium text-slate-450 mb-1">Funda la mitología de tu saga</p>
                <p className="max-w-xs leading-normal">Introduce un elemento central y la IA moldeará un lore asombroso con facciones, leyes físicas y puntos de fricción dramáticos listos para explotar en el texto.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 5. STYLE & GRAMMER REPAIR */}
      {activeSubTab === 'corrector' && (
        <div className="grid md:grid-cols-2 gap-6 font-sans">
          {/* Left panel write & edit */}
          <div className="bg-[#111419] border border-white/5 p-5 rounded-2xl flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-sky-400">Gabinete Editorial</span>
              <h3 className="font-serif text-sm font-semibold text-slate-200">Asistente de Estilo & Ortotipografía</h3>
              <p className="text-slate-450 text-xs">Pega tu borrador con dudas o giros imprecisos. El tutor analizará el ritmo, gerundios redundantes, pleonasmos y asonancias.</p>
              
              <div className="space-y-1 text-xs">
                <textarea 
                  value={styleInput} 
                  onChange={e => setStyleInput(e.target.value)}
                  rows={10}
                  placeholder="Se sentaban allí mudos mientras el viento soplaba furioso arrastrando las hojas..."
                  className="w-full bg-[#0c0d10] border border-white/5 rounded-xl p-4 text-slate-250 outline-none resize-none leading-relaxed font-serif text-sm"
                />
              </div>
            </div>

            <button
              onClick={handleFetchStyleCorrection}
              disabled={loadingStyle || !styleInput.trim()}
              className="w-full py-2.5 bg-sky-600 hover:bg-sky-500 disabled:bg-sky-850 text-[#0c0d10] font-sans font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-sky-950/20"
            >
              {loadingStyle ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-black" />
                  <span>Depurando la prosa de autor...</span>
                </>
              ) : (
                <>
                  Feather
                  <span>Pasar Prueba Ortotipográfica</span>
                </>
              )}
            </button>
          </div>

          {/* Right panel reports */}
          <div className="space-y-4 text-xs font-sans">
            {styleResult ? (
              <div className="bg-[#111419] border border-white/5 p-5 rounded-2xl space-y-4">
                <div className="flex justify-between items-center pb-2.5 border-b border-white/5">
                  <div>
                    <h4 className="font-serif text-sm font-bold text-slate-200">Resultado de la Auditoría Editorial</h4>
                    <span className="text-[9px] text-slate-400">Puntaje de Legibilidad y Ritmo: <strong>{styleResult.readabilityScore}/100</strong></span>
                  </div>
                  <span className="text-[10px] bg-sky-500/10 text-sky-400 font-semibold px-2 py-0.5 rounded font-mono">Borrador Depurado</span>
                </div>

                <div className="space-y-4 text-xs leading-relaxed">
                  {/* Original vs corrected text */}
                  <div className="space-y-2">
                    <span className="text-[9px] font-mono text-slate-500 uppercase block">Texto Recomendado y Pulido</span>
                    <p className="text-slate-200 font-serif text-[13px] bg-black/25 p-3.5 rounded-xl border border-white/5 leading-relaxed italic">
                      "{styleResult.correctedText}"
                    </p>
                  </div>

                  {/* Style suggestions list */}
                  <div className="space-y-2.5 pt-1">
                    <span className="text-[9px] font-mono text-sky-400 uppercase font-bold block">Tijera Editorial (Análisis de Fallas)</span>
                    <div className="space-y-2">
                      {styleResult.audits.map((item, idx) => (
                        <div key={idx} className="bg-black/15 p-3 rounded-xl border border-white/5 space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-red-400 rounded-full" />
                            <strong className="text-slate-300 font-medium text-[11px]">{item.issue}</strong>
                          </div>
                          <p className="text-slate-400 text-[11px] leading-relaxed pl-3.5">{item.explanation}</p>
                          <p className="text-emerald-400 text-[11px] font-medium pl-3.5">🎯 Sugerencia: {item.suggestion}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* General Tip */}
                  <div className="bg-sky-500/5 p-3.5 rounded-xl border border-sky-500/20 space-y-1">
                    <span className="text-[9px] font-mono text-sky-400 uppercase font-bold block">Consejo para tu Pluma</span>
                    <p className="text-slate-300 italic">{styleResult.literaryTip}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full bg-black/10 border border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center text-center p-8 py-16 text-slate-500 text-xs">
                <Feather className="w-10 h-10 text-slate-700 mb-3 animate-pulse" />
                <p className="font-serif text-sm font-medium text-slate-450 mb-1">Auditoría tipográfica y estilística</p>
                <p className="max-w-xs leading-normal">Pega tus párrafos en disputa literaria. Nuestro tutor evaluará la musicalidad, vicios del léxico y los pulirá sin herir tu sello personal.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 6. ZEN practice writing mode */}
      {activeSubTab === 'zen' && (
        <div className="bg-[#111419] border border-white/5 rounded-2xl p-5 md:p-6 space-y-6">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between pb-3 border-b border-white/5">
            <div className="space-y-1">
              <h3 className="font-serif text-lg text-slate-100 flex items-center gap-1.5">
                <Volume2 className="w-5 h-5 text-indigo-400 animate-pulse" />
                <span>Zona de Inmersión Zen al Margen</span>
              </h3>
              <p className="text-xs text-slate-450">
                Escribe libre del ruido exterior. Configura un reproductor acústico simulado y alcancen juntos tu meta diaria de palabras.
              </p>
            </div>

            {/* Ambient Sound selectors */}
            <div className="flex gap-2 font-sans text-xs">
              <span className="text-slate-500 self-center text-[10px] uppercase font-mono mr-1">Sonidos Temáticos:</span>
              <button
                onClick={() => {
                  setAmbientSound('lluvia');
                  setIsPlayingSound(true);
                }}
                className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                  ambientSound === 'lluvia' && isPlayingSound
                    ? 'bg-indigo-950/60 text-indigo-300 border border-indigo-700/60 font-semibold'
                    : 'bg-black/35 text-slate-450 border border-white/5 hover:bg-black/60'
                }`}
              >
                🌧️ Lluvia
              </button>
              <button
                onClick={() => {
                  setAmbientSound('chimenea');
                  setIsPlayingSound(true);
                }}
                className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                  ambientSound === 'chimenea' && isPlayingSound
                    ? 'bg-orange-950/60 text-orange-400 border border-orange-850 font-semibold'
                    : 'bg-black/35 text-slate-450 border border-white/5 hover:bg-black/60'
                }`}
              >
                🪵 Fuego
              </button>
              <button
                onClick={() => {
                  setAmbientSound('cafeteria');
                  setIsPlayingSound(true);
                }}
                className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                  ambientSound === 'cafeteria' && isPlayingSound
                    ? 'bg-amber-955 text-amber-300 border border-amber-900/60 font-semibold'
                    : 'bg-black/35 text-slate-450 border border-white/5 hover:bg-black/60'
                }`}
              >
                ☕ Cafetería
              </button>
              {isPlayingSound && (
                <button
                  onClick={() => setIsPlayingSound(false)}
                  className="bg-red-950 text-red-400 px-2.5 py-1.5 rounded-xl text-[11px] font-bold border border-red-900/10 font-mono transition-colors cursor-pointer"
                >
                  Pausa
                </button>
              )}
            </div>
          </div>

          {isPlayingSound && (
            <div className="bg-black/40 p-2.5 rounded-xl text-xs text-slate-400 flex items-center justify-between font-mono px-4 border border-white/5">
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" />
                <span>
                  Reproduciendo acústica simulada:{' '}
                  <strong className="text-amber-500">
                    {ambientSound === 'lluvia' && 'Llovizna suave de mayo sobre vidrieras medievales'}
                    {ambientSound === 'chimenea' && 'Crepitar sutil de ramas de abeto seco'}
                    {ambientSound === 'cafeteria' && 'Rumor de murmullos perdidos en las mesas literarias'}
                  </strong>
                </span>
              </span>
              <span className="text-slate-600">Simulación Activa v12</span>
            </div>
          )}

          {/* Core Writing Area */}
          <div className="space-y-4">
            <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center bg-black/40 p-3.5 rounded-xl border border-white/5">
              <div className="flex items-center gap-1.5 text-xs text-slate-400 font-sans">
                <Target className="w-4 h-4 text-orange-500" />
                <span>Objetivo Escrito:</span>
                <input
                  type="number"
                  min="20"
                  max="10000"
                  value={focusTargetWords}
                  onChange={(e) => {
                    setFocusTargetWords(Number(e.target.value));
                    setEarnedFocusReward(false);
                  }}
                  className="w-16 bg-[#0c0d10] border border-white/5 rounded px-2 py-0.5 text-slate-100 font-mono focus:border-amber-500 text-center outline-none"
                />
                <span>palabras</span>
              </div>

              <div className="flex gap-6 font-mono text-xs">
                <div>
                  <span className="text-slate-500 text-[10px] uppercase block">Palabras</span>
                  <span className="text-slate-200 font-bold">{wordCount} / {focusTargetWords}</span>
                </div>
                <div>
                  <span className="text-slate-500 text-[10px] uppercase block">Meta</span>
                  <span className="text-amber-500 font-bold">{progressPercent}%</span>
                </div>
              </div>
            </div>

            <textarea
              value={focusText}
              onChange={(e) => setFocusText(e.target.value)}
              placeholder="Desconéctate del universo entero, enciende tu ruido blanco medieval y plasma tus versos sin censura..."
              className="w-full min-h-[220px] bg-black/30 text-slate-200 font-serif text-sm border border-white/5 focus:border-amber-600 p-5 rounded-2xl resize-none outline-none transition-all placeholder:text-slate-650 shadow-inner leading-relaxed"
            />

            <div className="h-2 w-full bg-black/40 rounded-full overflow-hidden border border-white/5">
              <div
                style={{ width: `${progressPercent}%` }}
                className={`h-full transition-all duration-300 ${
                  progressPercent >= 100 ? 'bg-emerald-500' : 'bg-orange-500'
                }`}
              />
            </div>

            {progressPercent >= 100 && (
              <div className="bg-emerald-950/20 text-emerald-400 font-mono text-xs rounded-xl border border-emerald-900/30 p-4 flex items-center gap-2.5 justify-center">
                <Award className="w-5 h-5 text-emerald-400" />
                <span>
                  <strong>¡Musa satisfecha!</strong> Has escrito un borrador de prosa zen de más de <strong className="font-bold">{focusTargetWords} palabras</strong>. Se sumaron <strong className="font-bold">50 MargenCoins</strong> a tu cartera.
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 7. Chat Room Section */}
      {activeSubTab === 'chat' && (
        <WriterChatRoom 
          onEarnCoins={onEarnCoins}
          focusText={focusText}
        />
      )}
    </div>
  );
}
