import React, { useState } from 'react';
import { MuseumPiece } from '../types';
import { Landmark, Compass, Award, Scroll, BookMarked, HelpCircle, ArrowRight, RotateCcw } from 'lucide-react';

interface InteractiveMuseumProps {
  pieces: MuseumPiece[];
  onEarnCoins: (amount: number, reason: string) => void;
}

export default function InteractiveMuseum({ pieces, onEarnCoins }: InteractiveMuseumProps) {
  const [activePieceId, setActivePieceId] = useState<string>(pieces[0]?.id || '');
  const selectedPiece = pieces.find(p => p.id === activePieceId);

  // Quiz States
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState({ monje: 0, romantico: 0, genil: 0 });
  const [quizFinished, setQuizFinished] = useState(false);
  const [earnedBonus, setEarnedBonus] = useState(false);

  const QUIZ_QUESTIONS = [
    {
      q: 'Cuando encuentras una errata tipográfica o una frase torpe en una novela física...',
      options: [
        { text: 'Saco un bolígrafo rojo, de trazo fino, para marcar la corrección sintáctica exacta.', type: 'monje' },
        { text: 'Anoto una exclamación cargada de ironía o dibujo una cara consternada.', type: 'romantico' },
        { text: 'Pienso en cómo reescribiría todo el argumento físico y anoto una teoría alternativa compacta.', type: 'genil' }
      ]
    },
    {
      q: '¿Qué tipo de cuaderno o espacio prefieres para reflexionar mientras lees?',
      options: [
        { text: 'El propio borde en blanco de la hoja, preferiblemente con letra minúscula.', type: 'monje' },
        { text: 'Cualquier papel que tenga a mano, servilletas o cuadernos revueltos de poesía.', type: 'romantico' },
        { text: 'Un sistema críptico de símbolos y flechas que solo yo logro interpretar.', type: 'genil' }
      ]
    },
    {
      q: 'Si tuvieras que dejar una nota que perdure 300 años, ¿sobre qué versaría?',
      options: [
        { text: 'Una traducción u aclaración de un modismo extinto para salvar el entendimiento.', type: 'monje' },
        { text: 'Una confesión febril de amor o un reproche estético al estilo del autor.', type: 'romantico' },
        { text: 'Un axioma matemático o una paradoja que desafíe la lógica del futuro lector.', type: 'genil' }
      ]
    }
  ];

  const handleAnswerSelect = (type: string) => {
    setScores(prev => ({
      ...prev,
      [type === 'monje' ? 'monje' : type === 'romantico' ? 'romantico' : 'genil']: prev[type as keyof typeof prev] + 1
    }));

    if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setQuizFinished(true);
      if (!earnedBonus) {
        onEarnCoins(30, 'Superado test de Personalidad del Margen en el Museo 🏺');
        setEarnedBonus(true);
      }
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScores({ monje: 0, romantico: 0, genil: 0 });
    setQuizFinished(false);
  };

  const getResults = () => {
    const { monje, romantico, genil } = scores;
    if (monje >= romantico && monje >= genil) {
      return {
        title: 'El Monje Scriptorium 📜',
        desc: 'Eres el guardián de la pulcritud y el rigor filológico. Anotas los márgenes con glosas de traducción, correcciones gramaticales y notas al pie espontáneas. San Millán de la Cogolla y los copistas medievales estarían orgullosos de tu meticulosa constancia silenciosa.'
      };
    } else if (romantico >= monje && romantico >= genil) {
      return {
        title: 'El Romántico Obsesivo 💜',
        desc: 'Para ti, leer es un diálogo apasionado, casi una discusión de taberna. Tus márgenes se pueblan de corazones, signos de exclamación exasperados y réplicas sentimentales. Eres el digno heredero de Samuel Taylor Coleridge, para quien el libro físico era arcilla maleable.'
      };
    } else {
      return {
        title: 'El Genio Críptico (Estilo Pierre de Fermat) 📐',
        desc: 'Tus notas al margen son legendarias... ¡y frustrantes! Guardas razonamientos brillantes, fórmulas ingeniosas e intuiciones colosales que nunca llegas a transcribir del todo porque, obviamente, la hoja en blanco es "demasiado pequeña" para contener tu genialidad.'
      };
    }
  };

  const result = getResults();

  return (
    <div className="space-y-8 max-w-6xl mx-auto px-4 md:px-0">
      
      {/* Intro Header */}
      <div className="text-center max-w-xl mx-auto space-y-2 mb-2">
        <div className="inline-flex items-center gap-1 bg-yellow-950 border border-yellow-905/40 rounded-full px-3 py-1 text-xs text-yellow-500 font-mono">
          <Landmark className="w-3.5 h-3.5" />
          <span>Museo de la Marginalia</span>
        </div>
        <h2 className="text-2.5xl font-serif text-stone-100 font-medium">Bordes que cambiaron el rumbo de las ideas</h2>
        <p className="text-stone-400 text-xs font-sans">
          Explora los manuscritos originales y anotaciones espontáneas más trascendentales de la historia, depositadas en los márgenes de libros icónicos.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 items-start">
        {/* Pieces Selector Bar */}
        <div className="bg-stone-900 border border-stone-850 rounded-xl p-4 space-y-3">
          <h3 className="font-sans font-bold text-xs text-stone-300 uppercase tracking-wider flex items-center gap-1 px-1">
            <Compass className="w-4 h-4 text-amber-500" />
            <span>Galería del Museo</span>
          </h3>
          <div className="space-y-2 font-sans text-xs">
            {pieces.map((piece) => (
              <button
                key={piece.id}
                onClick={() => setActivePieceId(piece.id)}
                className={`w-full text-left p-3 rounded-lg border transition-all cursor-pointer block ${
                  activePieceId === piece.id
                    ? 'bg-amber-950/20 border-amber-600/60 text-amber-300 font-semibold'
                    : 'bg-stone-950 border-stone-850 hover:border-amber-900/50 text-stone-400'
                }`}
              >
                <span className="block font-serif text-stone-200">{piece.title}</span>
                <span className="text-[10px] text-stone-500 font-mono mt-0.5 block">{piece.period}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Piece Details Panel */}
        {selectedPiece && (
          <div className="md:col-span-2 bg-stone-900 border border-stone-800 rounded-xl overflow-hidden shadow-md">
            {/* Display header photo */}
            <div className="relative h-44 overflow-hidden border-b border-stone-800">
              <img
                src={selectedPiece.imageUrl}
                alt={selectedPiece.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover brightness-50"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900 to-transparent flex items-end p-5">
                <div>
                  <span className="text-[9px] bg-amber-600/20 text-amber-400 font-mono border border-amber-800/40 px-2 py-0.5 rounded uppercase">
                    Pieza Curatorizada
                  </span>
                  <h3 className="font-serif text-xl text-stone-100 font-bold mt-1.5">{selectedPiece.title}</h3>
                </div>
              </div>
            </div>

            {/* Explanations */}
            <div className="p-6 md:p-8 space-y-5">
              <div className="grid md:grid-cols-2 gap-4 text-xs font-sans">
                <div className="space-y-1">
                  <span className="text-stone-500 block uppercase text-[9px] font-mono">Autor principal del volumen</span>
                  <strong className="text-stone-250 text-sm">{selectedPiece.author}</strong>
                </div>
                <div className="space-y-1">
                  <span className="text-stone-500 block uppercase text-[9px] font-mono">Período / Época</span>
                  <strong className="text-stone-250 text-sm">{selectedPiece.period}</strong>
                </div>
              </div>

              {/* Detailed description */}
              <p className="text-stone-300 font-sans text-xs leading-relaxed">
                {selectedPiece.description}
              </p>

              {/* Holographic Interactive Margin render */}
              <div className="bg-stone-950 rounded-xl p-5 border border-stone-850 space-y-3 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2 text-stone-800 pointer-events-none">
                  <Scroll className="w-12 h-12 opacity-15" />
                </div>
                
                <span className="text-[9px] text-amber-500 font-bold tracking-widest uppercase block border-b border-stone-800/40 pb-1 flex items-center gap-1.5">
                  <BookMarked className="w-3 h-3 text-amber-500" />
                  <span>Extracto del Texto Clásico</span>
                </span>
                <p className="font-serif text-xs italic text-stone-400 pl-3 border-l-2 border-stone-750">
                  {selectedPiece.annotatedExcerpt}
                </p>

                <div className="mt-4 pt-3 border-t border-stone-900">
                  <span className="text-[9px] text-purple-400 font-bold tracking-widest uppercase block mb-1">
                    Nota Original al Margen o Garabato:
                  </span>
                  <p className="font-serif text-xs font-semibold text-amber-300 leading-relaxed bg-amber-955/20 border border-amber-900/40 rounded p-2.5">
                    &ldquo;{selectedPiece.marginaliaNote}&rdquo;
                  </p>
                </div>
              </div>

              {/* Curator appraisal */}
              <div className="bg-stone-950 p-4 rounded-lg border border-stone-850/60">
                <span className="text-[10px] text-stone-550 font-bold uppercase tracking-wider block mb-1">Anotación del Conservador del Museo:</span>
                <p className="text-stone-400 font-sans text-xs leading-relaxed">
                  {selectedPiece.curatorNote}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* QUIZ SECTION: Descubre tu alter ego literario */}
      <div className="bg-gradient-to-r from-stone-900 to-zinc-950 border border-stone-800 rounded-xl p-6 md:p-8 space-y-6">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center pb-4 border-b border-stone-800/60">
          <div className="space-y-1">
            <h3 className="font-serif text-lg text-stone-100 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-amber-550" />
              <span>Cuestionario Interactivo: Descubre tu Tipo de Escritor del Margen</span>
            </h3>
            <p className="text-xs text-stone-400">
              ¿Eres un meticuloso depurador medieval, un dramático romántico, o un indescifrable criptógrafo aficionado?
            </p>
          </div>
          <span className="bg-amber-900/20 text-amber-400 font-mono text-[10px] uppercase border border-amber-800/30 px-3 py-1 rounded-full shrink-0">
            Recompensa: +30 🪙 MargenCoins
          </span>
        </div>

        {!quizFinished ? (
          <div className="space-y-4 max-w-2xl">
            <div className="flex justify-between text-xs font-mono text-stone-500">
              <span>Pregunta {currentQuestion + 1} de {QUIZ_QUESTIONS.length}</span>
              <div className="flex gap-1">
                {QUIZ_QUESTIONS.map((_, idx) => (
                  <span
                    key={idx}
                    className={`w-3 h-1.5 rounded-full ${
                      idx === currentQuestion ? 'bg-amber-500' : idx < currentQuestion ? 'bg-amber-900/60' : 'bg-stone-800'
                    }`}
                  />
                ))}
              </div>
            </div>

            <p className="font-serif text-sm md:text-base text-stone-200">
              {QUIZ_QUESTIONS[currentQuestion].q}
            </p>

            <div className="space-y-2.5 font-sans pt-2">
              {QUIZ_QUESTIONS[currentQuestion].options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswerSelect(opt.type)}
                  className="w-full text-left p-3.5 rounded-lg border border-stone-800 bg-stone-950 hover:bg-stone-900 hover:border-amber-700/50 transition-all text-xs text-stone-300 flex items-center justify-between group cursor-pointer"
                >
                  <span>{opt.text}</span>
                  <ArrowRight className="w-4 h-4 text-stone-700 group-hover:text-amber-505 transition-colors opacity-0 group-hover:opacity-100 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4 max-w-2xl bg-stone-950/60 border border-stone-800 rounded-xl p-5 flex flex-col md:flex-row gap-5 items-center justify-between">
            <div className="space-y-2 flex-1">
              <span className="text-[10px] text-amber-500 font-mono uppercase tracking-wider block">Resultado de Personalidad literaria:</span>
              <h4 className="font-serif text-lg text-amber-200 uppercase font-bold">{result.title}</h4>
              <p className="text-xs text-stone-300 leading-relaxed font-sans">{result.desc}</p>
              
              <div className="bg-amber-950/20 text-amber-400 font-mono text-[10px] rounded p-2 border border-amber-900/30 inline-block mt-3">
                🎉 ¡Has recibido <strong className="font-bold">30 MargenCoins 🪙</strong> por explorar tu genio interior!
              </div>
            </div>

            <button
              onClick={resetQuiz}
              className="mt-4 md:mt-0 bg-stone-800 hover:bg-stone-705 text-stone-300 font-sans font-bold text-xs py-2 px-3.5 rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Repetir Test</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
