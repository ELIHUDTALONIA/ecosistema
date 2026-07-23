import React, { useState } from 'react';
import { LibraryResource } from '../types';
import { FileDown, Search, FolderClosed, PlusCircle, Sparkles, CheckCircle, AlertCircle, X, Sliders, Type, BookOpen } from 'lucide-react';

interface CommunityLibraryProps {
  resources: LibraryResource[];
  walletBalance: number;
  onDownloadResource: (resourceId: string, cost: number) => boolean; // returns success if can afford
  onAddResource: (res: Omit<LibraryResource, 'id' | 'downloadCount'>) => void;
}

export default function CommunityLibrary({ resources, walletBalance, onDownloadResource, onAddResource }: CommunityLibraryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'Todos' | 'Plantillas' | 'Guías KDP' | 'Contratos' | 'Manuales'>('Todos');
  const [showAddModal, setShowAddModal] = useState(false);

  // New resource States
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newFileCat, setNewFileCat] = useState<'Plantillas' | 'Guías KDP' | 'Contratos' | 'Manuales'>('Plantillas');
  const [newSize, setNewSize] = useState('1.5 MB');
  const [newCost, setNewCost] = useState(0);

  // Message displays
  const [downloadMsg, setDownloadMsg] = useState<{ text: string; error: boolean } | null>(null);

  // Interactive Reading Mode states
  const [readingResource, setReadingResource] = useState<LibraryResource | null>(null);
  const [fontSize, setFontSize] = useState<number>(18);
  const [lineHeight, setLineHeight] = useState<number>(1.65);
  const [readingTheme, setReadingTheme] = useState<'cozy-sepia' | 'dark-editorial' | 'clean-light'>('dark-editorial');
  const [fontFamily, setFontFamily] = useState<'serif' | 'sans' | 'mono'>('serif');

  // Generator of rich text simulations based on resource title & category
  const getResourceReadingContent = (res: LibraryResource) => {
    if (res.category === 'Contratos') {
      return `CONTRATO MODELO DE CO-EDICIÓN Y DERECHOS DIGITALES DE AUTOR INDEPENDIENTE
(Licencia Oficial "Notas al Margen" - Versión 4.5.1)

REUNIDOS:
De una parte, el AUTOR / ESCRITOR FIRMANTE, actuando bajo su pseudónimo literario registrado en el ecosistema, con residencia virtual en los foros activos del Margen.
Y de otra parte, la COOPERATIVA LITERARIA NOTAS AL MARGEN, con personería para el fomento, arbitraje y distribución descentralizada de obras de celulosa.

EXPONEN Y CONVIENEN:

ARTÍCULO PRIMERO - DECLARACIÓN DE INTENCIONES
El autor pone a disposición de la comunidad un borrador inédito con el objeto de que sea corregido, maquetado y enriquecido por la asamblea de críticos, editores y lectores devotos. Se prohíbe explícitamente el uso de algoritmos opacos de inteligencia o reescritura comercial sin firma criptográfica del autor original.

ARTÍCULO SEGUNDO - FINANCIACIÓN EN MARGENCOINS (MC)
Cada lector o mecenas que descargue o anote la obra aportará el coste estipulado en MargenCoins (MC) que irá a la cartera directa del creador para el canje de licencias de maquetación avanzada o compra en la Tienda Cultural. El Consejo de Notas al Margen retiene un 0% de comisión corporativa, amparándose en el principio de Libre Circulación de la Riqueza Literaria.

ARTÍCULO TERCERO - EL SELLO EDITORIAL AUTÓNOMO
La obra resultante de la co-creación podrá portar el emblema del Consejo y será catalogada como "De Conservación Protegida" contra el mercado masivo de libros de saldo. Se estimula a los intervinientes a registrar la firma definitiva bajo el Convenio Unificado de Berna.

ARTÍCULO CUARTO - DE LA RESOLUCIÓN DE DISPUTAS Y DRAMAS
Cualquier controversia gramatical o argumental intratable será sometida al arbitraje del Gabinete Rector Administrativo, cuyo fallo será vinculante en un plazo no mayor a tres lunas.`;
    }
    if (res.category === 'Guías KDP') {
      return `GUÍA PRÁCTICA: AUTOEDICIÓN PROFESIONAL CON AMAZON KDP Y NOTAS AL MARGEN
(Para autores rebeldes e imprentas libres)

INTRODUCCIÓN: El mercado globalizado de la edición exige que el autor domine toda la cadena de valor: diseño, tipografía, exportación y distribución. No delegues tu tipografía a terceros aburridos.

SECCIÓN I: CONFIGURACIÓN MÁGICA DE LOS MÁRGENES (THE MARGIN)
En un libro físico de 6x9 pulgadas (15x23 cm) con más de 100 páginas, la sangría de corte es el elemento más crítico. 
- Margen Interior (Gutter/Medianil): Debe ser de al menos 0.75 pulgadas (1.9 cm) para evitar que el texto se hunda en la encuadernación.
- Margen Exterior: 0.5 pulgadas o más. Una regla de oro de Notas al Margen es dejar espacio suficiente para que el pulgar del lector ávido descanse sin tapar los caracteres.
- Margen Superior e Inferior: 0.6 pulgadas para albergar de forma elegante los folios explicativos y encabezados de capítulo.

SECCIÓN II: CONTROL FÍSICO DE TIPOGRAFÍAS DE INCRUSTACIÓN
Al generar tu PDF final, debes asegurarte que todas las fuentes estén incrustadas (Embed Fonts). Amazon KDP rechazará cualquier archivo que utilice fuentes dinámicas desamparadas o que carezca de métricas de glifos completas.
Reiteramos el uso de fuentes clásicas con serifas amplias (como Garamond, Baskerville u Outfit para un aire contemporáneo) que alivien la fatiga y proporcionen un contraste ideal.

SECCIÓN III: EL SECRETO DEL CONTENIDO CONVERTIDO
- El interlineado ideal para novelas oscila entre 1.4 y 1.6 veces el tamaño del cuerpo de la letra.
- Nunca uses justificación forzada al 100% que genere "ríos de blanco" o "callejones" tipográficos molestos en tu obra, ya que rompen el flujo lector natural.
- El aserrín editorial y la viruta de celulosa del Convenio de Berna certifican que una página limpia estimula las reseñas positivas en un 40%.`;
    }
    if (res.category === 'Plantillas') {
      return `PLANTILLA MAESTRA DE MAQUETACIÓN EDITORIAL (NORMA INTERNACIONAL 6x9)
[Hoja de estilo preparada para autores independientes y talleres cooperativos]

ESTRUCTURA DE DOCUMENTO:

*** PORTADA INTERIOR (PÁGINA DERECHA) ***
[Título de la Obra en estilo display, 32pt]
[Nombre del Escritor y Firma @usuario, 14pt]
[Logotipo de Notas al Margen - Colección Ópalo]

*** PÁGINA DE DERECHOS DE AUTOR (PÁGINA REVERSO - IZQUIERDA) ***
Todos los derechos reservados conforme a la Licencia Berna Unificada IP-88.
Queda permitida la reproducción analógica de pasajes siempre que se cite la firma del creador.
Edición digital custodiada bajo el amparo de la Cooperativa de MargenCoins de Notas al Margen.

*** DEDICATORIA ***
"A los que escriben por la noche y leen bajo las cobijas, protegiendo las palabras de la prisa industrial."

*** PREÁMBULO TIPOGRÁFICO DE PRUEBA ***
"Al principio, las palabras escritas con sangre de caracol desprendían un vaho púrpura que hacía desmayar a los escribanos públicos de Berna... Ciertos poetas juraban que de las testas de los papiros brotaban pequeñas espinas capaces de rasgar el labio del coleccionista imprudente."

*** INSTRUCCIONES DE USO ***
Copia y pega este esquema directamente en tu procesador predilecto. Los estilos de párrafo están adaptados para sangrías precisas de la primera línea de cada capítulo. Es aconsejable iniciar con letras capitulares decorativas para insuflarle un espíritu artesanal y único a la entrega.`;
    }
    return `MANUAL TÉCNICO COMPLETO: EL ARTE DE ESCULPIR PALABRAS AL MARGEN
(Consejos del Consejo de Autores sobre Estética del Libro de Colección)

CAPÍTULO I - LA LUZ DE LA SINTAXIS
Toda frase es una celda por donde debe cruzar el aire. Los adjetivos actúan como la hiedra en los muros viejos: si los dejas crecer en exceso, asfixiarán los pilares de la acción y sepultarán en la sombra los verbos principales de tu trama.
- Utiliza estructuras potentes con verbos de movimiento.
- Evita el adverbio terminado en "-mente" en más de dos ocasiones por carilla.
- Cuida el ritmo de tus frases: alterna períodos cortos y secos con largos períodos subordinados para simular los latidos de un espíritu inquieto.

CAPÍTULO II - EL DISEÑO Y LA EXPERIENCIA DEL LECTOR
El lector devoto es un co-creador de tu obra literaria. Si abrumas su mirada con bloques de texto asfixiantes y fuentes monótonas de diseño genérico, truncarás la comunión sagrada de la lectura. Es por ello que proveemos este "Modo Lectura" con tipografías y contrastes adaptables. Una buena lectura requiere:
- Un tamaño de fuente de al menos 16 píxeles para descanso visual.
- Colores cálidos de contraste que eviten la radiación de espectros de luz azul perjudiciales.
- Un interlineado espacioso que permita realizar apuntes imaginarios o físicos en las notas al margen del texto.

CAPÍTULO III - LA ECONOMÍA DE LAS MARGENCOINS
Aportar análisis en la prensa oficial o donar maquetas a la biblioteca alimenta la riqueza común. Usa tu capital con discernimiento y patrocina a autores noveles que dejen su impronta en las rondas de discusión. `;
  };

  const filteredResources = resources.filter((res) => {
    const matchesSearch = res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          res.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'Todos' || res.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleDownload = (res: LibraryResource) => {
    const success = onDownloadResource(res.id, res.coinsCost);
    if (success) {
      setDownloadMsg({
        text: `📥 Iniciando descarga de "${res.title}" (${res.fileSize}). ${res.coinsCost > 0 ? `Deducidas ${res.coinsCost} MargenCoins.` : 'Descarga gratuita exitosa.'}`,
        error: false
      });
    } else {
      setDownloadMsg({
        text: `❌ Insuficientes MargenCoins. Necesitas ${res.coinsCost}🪙 y solo tienes ${walletBalance}🪙 en tu cartera.`,
        error: true
      });
    }

    // Auto dismiss
    setTimeout(() => {
      setDownloadMsg(null);
    }, 5000);
  };

  const handleCreateResourceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDesc) return;
    onAddResource({
      title: newTitle,
      description: newDesc,
      category: newFileCat,
      fileSize: newSize,
      author: 'Tú (Autor Al Margen)',
      coinsCost: newCost
    });

    setNewTitle('');
    setNewDesc('');
    setNewCost(0);
    setShowAddModal(false);

    setDownloadMsg({
      text: '🎉 ¡Recurso subido exitosamente a la Biblioteca! Has ganado 40 MargenCoins 🪙 por patrocinar recursos culturales.',
      error: false
    });
    setTimeout(() => setDownloadMsg(null), 5000);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto px-4 md:px-0">
      
      {/* Search and Category block */}
      <div className="bg-stone-900 border border-stone-850 rounded-xl p-5 md:p-6 space-y-4">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
          <div className="space-y-1">
            <h3 className="font-serif text-lg text-stone-100 flex items-center gap-2">
              <FolderClosed className="w-5 h-5 text-amber-500" />
              <span>Biblioteca Comunitaria de Recursos</span>
            </h3>
            <p className="text-xs text-stone-400">
              Modelos contractuales, guías técnicas, hojas de estilo KDP y manuales de autoedición con derechos internacionales.
            </p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="bg-amber-600 hover:bg-amber-500 text-stone-950 font-sans font-bold text-xs py-2.5 px-4 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Colaborar con un Recurso (+40 🪙)</span>
          </button>
        </div>

        {/* Input & Categories slider */}
        <div className="flex flex-col md:flex-row gap-4 pt-2">
          {/* Search bar */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-500 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Buscar directivas, maquetas, contratos jurídicos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-stone-950 text-xs border border-stone-800 rounded-lg pl-9 pr-4 py-3 text-stone-250 outline-none focus:border-amber-600 placeholder:text-stone-605"
            />
          </div>

          {/* Categorías filters */}
          <div className="flex flex-wrap gap-1.5 shrink-0 font-sans text-xs">
            {(['Todos', 'Plantillas', 'Guías KDP', 'Contratos', 'Manuales'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-2 rounded-lg border transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-amber-655 text-amber-200 border-amber-600/55 font-bold'
                    : 'bg-stone-950 border-stone-850 hover:bg-stone-900 text-stone-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Warning/Success toasts */}
      {downloadMsg && (
        <div
          className={`p-4 rounded-lg font-mono text-xs flex items-center gap-2 border ${
            downloadMsg.error
              ? 'bg-rose-950/20 border-rose-900/45 text-rose-450'
              : 'bg-emerald-950/20 border-emerald-900/40 text-emerald-400'
          }`}
        >
          {downloadMsg.error ? (
            <AlertCircle className="w-5 h-5 shrink-0 text-rose-400" />
          ) : (
            <CheckCircle className="w-5 h-5 shrink-0 text-emerald-400" />
          )}
          <span>{downloadMsg.text}</span>
        </div>
      )}

      {/* Downloads Grid */}
      <div className="grid md:grid-cols-2 gap-5">
        {filteredResources.map((res) => (
          <div
            key={res.id}
            className="bg-stone-900 border border-stone-800 rounded-xl p-5 hover:border-stone-750 transition-all flex flex-col justify-between space-y-4 shadow-sm"
          >
            <div className="space-y-2.5">
              <div className="flex justify-between items-start">
                <span className="text-[9px] font-mono tracking-widest font-bold uppercase bg-stone-950 text-stone-400 px-2 py-0.5 rounded border border-stone-800/40">
                  {res.category}
                </span>
                <span className="text-[10px] text-stone-500 font-mono">
                  {res.fileSize}
                </span>
              </div>

              <h4 className="font-serif font-bold text-sm text-stone-200 leading-snug">
                {res.title}
              </h4>
              <p className="text-xs text-stone-400 leading-relaxed font-sans">
                {res.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-stone-800/60 font-sans">
              <div className="text-[11px] text-stone-500 font-mono">
                <span>Por {res.author}</span>
                <span className="block mt-0.5 text-[10px]">Descargado {res.downloadCount} veces</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setReadingResource(res)}
                  className="py-2 px-3 rounded-lg text-xs font-bold bg-amber-500/10 border border-amber-500/20 text-amber-400 hover:bg-amber-500/20 hover:text-amber-300 transition-colors cursor-pointer flex items-center gap-1 shadow-sm"
                  title="Leer previsualización interactiva de este documento en Modo Lectura"
                >
                  <BookOpen className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                  <span>Modo Lectura</span>
                </button>

                <button
                  onClick={() => handleDownload(res)}
                  className={`py-2 px-3.5 rounded-lg text-xs font-bold font-sans flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm ${
                    res.coinsCost === 0
                      ? 'bg-[#1e232b] border border-stone-800 text-stone-300 hover:bg-stone-800'
                      : 'bg-amber-600 hover:bg-amber-500 text-stone-950'
                  }`}
                >
                  <FileDown className="w-3.5 h-3.5" />
                  <span>
                    {res.coinsCost === 0 ? 'Gratis' : `${res.coinsCost} 🪙`}
                  </span>
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredResources.length === 0 && (
          <div className="md:col-span-2 text-center py-12 bg-stone-900/40 border border-stone-850 border-dashed rounded-xl">
            <p className="text-sm text-stone-500 italic">No se hallaron guías o plantillas que coincidan con tus términos.</p>
          </div>
        )}
      </div>

      {/* DIALOG ADD RESOURCE */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-stone-900 border border-stone-800 rounded-xl p-6 max-w-md w-full space-y-4">
            <div className="flex items-center gap-1.5 pb-2 border-b border-stone-800">
              <Sparkles className="w-4 h-4 text-emerald-500" />
              <h3 className="font-serif text-base text-stone-100">Contribuir Recurso de Autor</h3>
            </div>
            <p className="text-xs text-stone-400">
              Comparte una plantilla hecha por ti y tus colegas. Ganarás <strong className="text-emerald-500">40 MargenCoins 🪙</strong> instantáneas.
            </p>

            <form onSubmit={handleCreateResourceSubmit} className="space-y-3 font-sans text-xs">
              <div className="space-y-1">
                <label className="block text-stone-400 font-medium">Título del Archivo *</label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Checkpoint de revisión gramatical final"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 rounded p-2.5 text-stone-100 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="block text-stone-400 font-medium">Categoría *</label>
                  <select
                    value={newFileCat}
                    onChange={(e) => setNewFileCat(e.target.value as any)}
                    className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 outline-none"
                  >
                    <option value="Plantillas">Plantillas</option>
                    <option value="Guías KDP">Guías KDP</option>
                    <option value="Contratos">Contratos</option>
                    <option value="Manuales">Manuales</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="block text-stone-400 font-medium">Tamaño del PDF</label>
                  <input
                    type="text"
                    value={newSize}
                    onChange={(e) => setNewSize(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-stone-400 font-medium">Costo de descarga en MargenCoins (0 para libre)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={newCost}
                  onChange={(e) => setNewCost(Number(e.target.value))}
                  className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-stone-400 font-medium">Breve explicación del valor técnico del recurso *</label>
                <textarea
                  required
                  placeholder="Explica detalladamente para qué sirve este PDF..."
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full min-h-[70px] bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 outline-none resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="bg-stone-800 hover:bg-stone-705 text-stone-300 py-2 px-4 rounded transition-colors cursor-pointer font-bold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-500 text-stone-950 font-bold py-2 px-4 rounded transition-colors cursor-pointer"
                >
                  Subir y Recibir 40 🪙
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* IMMERSIVE READING MODE OVERLAY FOR LIBRARY DOCUMENTS */}
      {readingResource && (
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
                onClick={() => setReadingResource(null)}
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
                {readingResource.title}
              </div>

              {/* Dynamic Typographic HUD Controls */}
              <div className="flex flex-wrap items-center gap-3">
                
                {/* Font Selector */}
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 font-sans">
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
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 font-sans">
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
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 font-sans">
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
                    onClick={() => setLineHeight(1.65)}
                    className={`px-2 py-0.5 text-[10px] rounded cursor-pointer font-bold ${lineHeight === 1.65 ? 'bg-amber-500 text-stone-900' : 'opacity-65 text-inherit'}`}
                    title="Medio/Normal (1.65)"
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
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 font-sans">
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
                {readingResource.category} &bull; {readingResource.fileSize}
              </span>
              <h1 
                className="font-serif leading-tight text-3xl md:text-4xl lg:text-4.5xl tracking-tight text-inherit"
                style={{
                  fontFamily: fontFamily === 'serif' ? "'Cormorant Garamond', Georgia, serif" :
                              fontFamily === 'mono' ? "'JetBrains Mono', Courier, monospace" :
                              "'Inter', sans-serif"
                }}
              >
                {readingResource.title}
              </h1>
              <div className="flex justify-center flex-wrap items-center gap-4 text-xs opacity-60 font-mono text-inherit">
                <span>Aportado por {readingResource.author}</span>
                <span>&bull;</span>
                <span>Descargado {readingResource.downloadCount} veces</span>
              </div>
            </div>

            {/* Sinopsis */}
            <div className="p-4 bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 rounded-xl font-sans text-xs italic text-inherit">
              <strong className="block not-italic font-bold text-[10px] uppercase tracking-wider text-amber-500 mb-1">Sinopsis del Recurso:</strong>
              "{readingResource.description}"
            </div>

            {/* Simulated Content Body */}
            <div 
              className="whitespacingwhitespace-pre-wrap leading-relaxed space-y-6 text-inherit pt-4 border-t border-black/10 dark:border-white/10"
              style={{
                fontFamily: fontFamily === 'serif' ? "'Cormorant Garamond', Georgia, serif" :
                            fontFamily === 'mono' ? "'JetBrains Mono', Courier, monospace" :
                            "'Inter', sans-serif",
                whiteSpace: 'pre-wrap'
              }}
            >
              {getResourceReadingContent(readingResource)}
            </div>

            {/* End sign */}
            <div className="pt-16 pb-8 text-center opacity-45 font-serif text-sm text-inherit">
              ✦ ✦ ✦<br />
              <span className="block mt-2 font-mono text-[9px] tracking-widest uppercase">FIN DEL RECURSO - COOPERATIVA AL MARGEN</span>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
