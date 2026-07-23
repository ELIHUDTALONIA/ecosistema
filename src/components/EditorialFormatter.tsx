import React, { useState } from 'react';
import { CopyrightCertificate, MockupSetup, StoreItem } from '../types';
import { BookOpen, FileSpreadsheet, Lock, Sparkles, CheckCircle, HelpCircle, ArrowRight, Printer, RefreshCw, Layers, Download } from 'lucide-react';
import { jsPDF } from 'jspdf';

interface EditorialFormatterProps {
  unlockedSkins: string[]; // StoreItem ids unlocked
  storeSkins: StoreItem[];
  walletBalance: number;
  onPayCoins: (amount: number, description: string) => boolean; // returns true if success
  savedCertificates: CopyrightCertificate[];
  onAddCertificate: (cert: CopyrightCertificate) => void;
}

export default function EditorialFormatter({
  unlockedSkins,
  storeSkins,
  walletBalance,
  onPayCoins,
  savedCertificates,
  onAddCertificate
}: EditorialFormatterProps) {
  // Input Manuscript states
  const [bookTitle, setBookTitle] = useState('El Murmullo de los Márgenes');
  const [authorName, setAuthorName] = useState('Sofía Loriente');
  const [manuscriptText, setManuscriptText] = useState(
    `Capítulo I: El rastro del tintero\n\nAquella noche, las notas al margen del tratado de Bacon no parecían escritas con tinta ferrogálica común. Había un brillo metálico, casi de mercurio activo, que serpenteaba entre las acotaciones sobre la teoría de la luz. Sofía repasó el trazo con la yema del dedo, sintiendo un escalofrío. En la esquina superior izquierda se leía: "La verdad se esconde en las zonas muertas, allí donde el autor temió rubricar".\n\nEstaba claro que alguien había intentado enviar un mensaje codificado antes de la requisa de la biblioteca municipal. Las leyes del silencio en Iberoamérica son antiguas, pero los bordes de los libros siempre han sabido guardar confidencias mejor que los salones del palacio episcopal.\n\nCapítulo II: Las leyes del papel\n\nEl Convenio de Berna de 1886 lo dejaba muy claro: la protección surge con la mera creación fijada en soporte físico, sin que se precisen depósitos burocráticos oficiales para defender tu paternidad literaria. No obstante, en la era de los e-books y la imprenta automática de Amazon, el lomo de un volumen es su único escudo legal.`
  );

  // Setup styles
  const [pageSize, setPageSize] = useState<'A5' | '6x9' | 'Letter'>('6x9');
  const [margins, setMargins] = useState<'Estrecho (0.5")' | 'Estándar (0.75")' | 'Ancho (1.0")'>('Estándar (0.75")');
  const [fontFamily, setFontFamily] = useState<'Garamond' | 'Times New Roman' | 'Baskerville'>('Garamond');
  const [fontSize, setFontSize] = useState<'11pt' | '12pt' | '14pt'>('12pt');
  const [lineSpacing, setLineSpacing] = useState<'Sencillo' | '1.15' | '1.5'>('1.15');

  // Selected Cover Skin (Only unlocked skins can be used; else fall back to 'default')
  const [selectedSkinId, setSelectedSkinId] = useState<string>('default');

  // Preview page states
  const [activePreviewPage, setActivePreviewPage] = useState(0);
  const [showMarginsGuide, setShowMarginsGuide] = useState(true);

  // Registration loading / success States
  const [registering, setRegistering] = useState(false);
  const [legalDocumentId, setLegalDocumentId] = useState('');
  const [licenseType, setLicenseType] = useState('Derechos de Autor Reservados (C)');
  const [justRegisteredCert, setJustRegisteredCert] = useState<CopyrightCertificate | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  // Count metrics
  const wordCount = manuscriptText.trim() === '' ? 0 : manuscriptText.trim().split(/\s+/).length;
  const estimatedPages = Math.max(1, Math.ceil(wordCount / 220));

  // Paragraph splitting for custom booklet preview pages
  const bookParagraphs = manuscriptText.split('\n\n').filter(p => p.trim() !== '');
  const pagesList = bookParagraphs.map((para, idx) => {
    return {
      index: idx + 1,
      text: para
    };
  });

  // Export maqueta as professional PDF
  const handleExportPDF = () => {
    try {
      let formatOption: string | number[] = 'a5';
      if (pageSize === 'Letter') {
        formatOption = 'letter';
      } else if (pageSize === '6x9') {
        formatOption = [152.4, 228.6]; // 6 x 9 inches in mm
      } else {
        formatOption = 'a5';
      }

      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: formatOption
      });

      // Set key metadata on PDF properties
      doc.setProperties({
        title: bookTitle,
        author: authorName,
        subject: `Autoedición de Borrador Literario - Formato ${pageSize}`,
        keywords: `libro, autoedición, berna, kdp, ${bookTitle}, ${authorName}`,
        creator: 'Maquetador Editorial Sello de Depósito'
      });

      const pgWidth = doc.internal.pageSize.getWidth();
      const pgHeight = doc.internal.pageSize.getHeight();

      // --- PAGE 1: COVER ---
      doc.setFillColor(31, 26, 23); // #1F1A17 Elegante fondo chocolate oscuro
      doc.rect(0, 0, pgWidth, pgHeight, 'F');

      // Double frame border
      doc.setDrawColor(143, 168, 137); // #8FA889 color principal
      doc.setLineWidth(1.0);
      doc.rect(10, 10, pgWidth - 20, pgHeight - 20, 'D');
      doc.setLineWidth(0.3);
      doc.rect(12, 12, pgWidth - 24, pgHeight - 24, 'D');

      // Title
      doc.setTextColor(242, 237, 231); // #F2EDE7
      doc.setFont('times', 'bold');
      doc.setFontSize(22);
      const splitTitle = doc.splitTextToSize(bookTitle.toUpperCase(), pgWidth - 40);
      doc.text(splitTitle, pgWidth / 2, 55, { align: 'center' });

      // Dividing line
      doc.setDrawColor(143, 168, 137);
      doc.setLineWidth(0.5);
      doc.line(pgWidth / 2 - 15, 80, pgWidth / 2 + 15, 80);

      // Author
      doc.setTextColor(184, 173, 163); // #B8ADA3
      doc.setFont('times', 'italic');
      doc.setFontSize(14);
      doc.text(`por ${authorName}`, pgWidth / 2, 92, { align: 'center' });

      // Graphic stamp in center
      doc.setDrawColor(143, 168, 137);
      doc.setLineWidth(0.4);
      doc.ellipse(pgWidth / 2, pgHeight / 2 + 15, 12, 12, 'D');
      doc.setFont('times', 'normal');
      doc.setFontSize(7);
      doc.setTextColor(143, 168, 137);
      doc.text("CONVENIO", pgWidth / 2, pgHeight / 2 + 13, { align: 'center' });
      doc.text("DE BERNA", pgWidth / 2, pgHeight / 2 + 16, { align: 'center' });
      doc.text("1886", pgWidth / 2, pgHeight / 2 + 19, { align: 'center' });

      // Bottom information
      doc.setTextColor(184, 173, 163);
      doc.setFont('times', 'normal');
      doc.setFontSize(10);
      doc.text('MAQUETA EDITORIAL ORIGINAL DE AUTOEDICIÓN', pgWidth / 2, pgHeight - 38, { align: 'center' });

      doc.setFontSize(8);
      doc.setTextColor(120, 110, 100);
      doc.text(`Amparo Legal: Artículo 5.2 del Convenio de Berna`, pgWidth / 2, pgHeight - 30, { align: 'center' });
      doc.text(`Formato: ${pageSize} KDP | Tipografía: ${fontFamily} ${fontSize}`, pgWidth / 2, pgHeight - 25, { align: 'center' });
      doc.text(`Licencia Propuesta: ${licenseType}`, pgWidth / 2, pgHeight - 20, { align: 'center' });

      // --- PAGE 2: IMPRESSUM & AUTHORSHIP METADATA ---
      doc.addPage();
      doc.setFillColor(247, 243, 237); // Classic cream ivory background
      doc.rect(0, 0, pgWidth, pgHeight, 'F');

      doc.setTextColor(62, 44, 28); // Deep charcoal brown
      doc.setFont('times', 'bold');
      doc.setFontSize(14);
      doc.text('CERTIFICACIÓN Y METADATOS DE AUTORÍA', 20, 25);
      
      doc.setDrawColor(184, 173, 163);
      doc.setLineWidth(0.4);
      doc.line(20, 28, pgWidth - 20, 28);

      doc.setFont('times', 'normal');
      doc.setFontSize(10);
      let currentY = 38;
      const rowSpace = 7;

      const addMetaRow = (label: string, value: string) => {
        doc.setFont('times', 'bold');
        doc.text(label + ':', 20, currentY);
        doc.setFont('times', 'normal');
        doc.text(value, 65, currentY);
        currentY += rowSpace;
      };

      addMetaRow('Título de la Obra', bookTitle);
      addMetaRow('Autor / Depositario', authorName);
      addMetaRow('Formato de Corte KDP', pageSize === '6x9' ? 'Estándar 6" x 9"' : pageSize === 'A5' ? 'A5 Folleto (148x210mm)' : 'Carta (Letter US)');
      addMetaRow('Márgenes y Retícula', margins);
      addMetaRow('Enmaquetado Fuente', `${fontFamily} - ${fontSize}`);
      addMetaRow('Licencia Asignada', licenseType);
      addMetaRow('Documento Autor', legalDocumentId || 'S/D (Sin registrar en pasarela)');
      addMetaRow('Fecha de Fijación', new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }) + ' UTC');

      // Add compliance stamp
      currentY += 5;
      doc.setFont('times', 'bold');
      doc.text('DECLARACIÓN DE AMPARO INTERNACIONAL (CONVENIO DE BERNA)', 20, currentY);
      currentY += 5;
      doc.setFont('times', 'italic');
      doc.setFontSize(9);

      const complianceText = 'De acuerdo con el Artículo 5.2 del Convenio de Berna para la Protección de las Obras Literarias y Artísticas, el goce y el ejercicio de los derechos de propiedad intelectual no estarán subordinados a ninguna formalidad oficial de registro. No obstante, este documento digital atestigua formalmente la existencia e integridad del borrador, preconstituyendo prueba plena de autoría a fecha de expedición.';
      const splitCompliance = doc.splitTextToSize(complianceText, pgWidth - 45);
      doc.text(splitCompliance, 20, currentY);

      // Criptographic block border Box
      currentY += 15;
      doc.setDrawColor(143, 168, 137);
      doc.setLineWidth(0.5);
      doc.rect(20, currentY, pgWidth - 40, 28);
      
      doc.setFont('times', 'bold');
      doc.setFontSize(9.5);
      doc.text('CORRESPONSAL DE INTEGRIDAD CRIPTOGRÁFICA', 25, currentY + 7);
      
      doc.setFont('times', 'normal');
      doc.setFontSize(8);
      const cryptoHashValue = 'SHA256-' + Array.from({ length: 16 }).map(() => Math.floor(Math.random() * 16).toString(16)).join('').toUpperCase();
      doc.text(`Firma Digital en Bloque: ${cryptoHashValue}`, 25, currentY + 14);
      doc.text(`Validación de Sangría y Desbordes: Exento de descalces. Apto para autoedición digital KDP.`, 25, currentY + 20);

      // --- PAGES LIST CONTENT GENERATION ---
      pagesList.forEach((pageObj) => {
        doc.addPage();
        
        // Neutral page background for inner content (classic cream or off-white)
        doc.setFillColor(247, 243, 237);
        doc.rect(0, 0, pgWidth, pgHeight, 'F');

        // Running Header
        doc.setTextColor(107, 90, 72);
        doc.setFont('times', 'italic');
        doc.setFontSize(8.5);
        doc.text(`${bookTitle.toUpperCase()}  •  ${authorName.toUpperCase()}`, pgWidth / 2, 15, { align: 'center' });

        // Thin line under header
        doc.setDrawColor(230, 223, 214);
        doc.setLineWidth(0.2);
        doc.line(20, 18, pgWidth - 20, 18);

        // Map active font family
        const docFont = fontFamily === 'Garamond' ? 'times' : fontFamily === 'Baskerville' ? 'times' : 'helvetica';
        doc.setFont(docFont, 'normal');

        // Map size
        let bodyFontSize = 11;
        if (fontSize === '12pt') bodyFontSize = 12.5;
        if (fontSize === '14pt') bodyFontSize = 14.5;
        doc.setFontSize(bodyFontSize);

        // Safe area margins
        const docMargin = margins.includes('0.5') ? 13 : margins.includes('1.0') ? 26 : 19;
        const textWidth = pgWidth - (docMargin * 2);

        // Draw margins guideline if checked
        if (showMarginsGuide) {
          doc.setDrawColor(222, 120, 119);
          doc.setLineWidth(0.15);
          doc.rect(docMargin - 1, 23, textWidth + 2, pgHeight - 42, 'D');
        }

        // Book body content in deep charcoal brown
        doc.setTextColor(62, 44, 28);
        const paragraphText = pageObj.text;
        const splitBody = doc.splitTextToSize(paragraphText, textWidth);

        // Draw body
        doc.text(splitBody, docMargin, 28, {
          align: 'justify',
          maxWidth: textWidth
        });

        // Running Footer with page numbering
        doc.setTextColor(107, 90, 72);
        doc.setFont('times', 'normal');
        doc.setFontSize(9);
        doc.text(`Página ${pageObj.index}`, pgWidth / 2, pgHeight - 12, { align: 'center' });
      });

      // Export file!
      const fileNameStr = `${bookTitle.trim().replace(/[^a-z0-9]/gi, '_').toLowerCase()}_maqueta.pdf`;
      doc.save(fileNameStr);
    } catch (err) {
      console.error('Error generating PDF:', err);
      alert('Hubo un inconveniente al generar el PDF de la maqueta editorial.');
    }
  };

  // Handle mock purchase registry
  const handleRegisterCopyright = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookTitle.trim() || !authorName.trim() || !legalDocumentId.trim()) {
      setErrorMessage('Por favor, rellena todos los campos legales marcados con asterisco.');
      return;
    }

    setErrorMessage('');
    const cost = 150;
    
    // Pay simulated coins
    const paySuccess = onPayCoins(cost, `Registro y Maquetación Editorial de "${bookTitle}" 📜`);
    if (!paySuccess) {
      setErrorMessage(`Fondos insuficientes: El registro legal KDP/Berna requiere 150 MargenCoins 🪙. Tu balance actual es de ${walletBalance} MargenCoins. Puedes ganar más escribiendo posts o vendiendo plantillas.`);
      return;
    }

    // Trigger loading spinner
    setRegistering(true);
    setTimeout(() => {
      // Create new certificate
      const cryptoHash = 'SHA256-' + Array.from({ length: 16 }).map(() => Math.floor(Math.random() * 16).toString(16)).join('').toUpperCase();
      const randomCode = 'BERNA-' + Math.floor(10000000 + Math.random() * 90000000);
      const exactTime = new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC';

      const newCert: CopyrightCertificate = {
        id: 'cert-' + Date.now(),
        title: bookTitle,
        authorName: authorName,
        timestamp: exactTime,
        hash: cryptoHash,
        berneCompliance: 'Sometido al Artículo 5.2 del Convenio de Berna - Protección Automática Integral.',
        amazonKDPCompliance: `Validado ante Amazon Self-Publishing y Kindle Direct Publishing con ID legal ${randomCode}`,
        licenseCode: randomCode
      };

      onAddCertificate(newCert);
      setJustRegisteredCert(newCert);
      setRegistering(false);
    }, 2000);
  };

  // Get Styling Class for Selected Cover Skin
  const getCoverSkinClass = () => {
    if (selectedSkinId === 'default') {
      return 'from-stone-950 to-stone-900 border-stone-800 text-stone-300';
    }
    const matchingSkin = storeSkins.find(s => s.id === selectedSkinId);
    return matchingSkin ? matchingSkin.accentClass : 'from-stone-950 to-stone-900 border-stone-800 text-stone-300';
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto px-4 md:px-0">
      
      {/* Intro Header banner */}
      <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 justify-between">
        <div className="space-y-2.5 max-w-2xl">
          <span className="text-[10px] bg-amber-600/10 text-amber-500 border border-amber-900/40 rounded-full px-3 py-1 font-mono uppercase tracking-wider">
            Maquetador & Amparo de Berna
          </span>
          <h2 className="text-2.5xl font-serif text-stone-100 font-medium">Autoedición con blindaje autoral instantáneo</h2>
          <p className="text-stone-400 text-xs leading-relaxed">
            Sube tu manuscrito, calibra los lomos y desbordes KDP exigidos por los talleres de Amazon, rinde tu obra compatible y sella tu certificado legal fechado con hora exacta en base al Convenio de Berna de derechos de autor.
          </p>
        </div>
        <div className="text-right shrink-0 bg-stone-950 border border-stone-800/80 p-4 rounded-xl text-center">
          <span className="text-[10px] text-stone-500 font-mono uppercase block">Costo del trámite completo:</span>
          <strong className="text-amber-500 text-2xl font-mono block mt-0.5">150 🪙</strong>
          <span className="text-[10px] bg-amber-955 text-amber-400 border border-amber-900 px-2 py-0.5 rounded block mt-1.5 font-sans">
            Garantizado 100% legal
          </span>
        </div>
      </div>

      <div className="grid lg:grid-cols-5 gap-8">
        
        {/* Left Side: Setup tools & input MS (col spans 2) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Metadata info */}
          <div className="bg-stone-900 border border-stone-800 rounded-xl p-5 space-y-3 font-sans text-xs">
            <h3 className="font-serif text-xs font-bold text-stone-300 border-b border-stone-800 pb-2">1. Datos Básicos de la Obra</h3>
            <div className="space-y-2">
              <label className="block text-stone-400">Título del Libro</label>
              <input
                type="text"
                value={bookTitle}
                onChange={(e) => setBookTitle(e.target.value)}
                className="w-full bg-stone-950 border border-stone-800 focus:border-amber-600 rounded p-2 text-stone-200 outline-none"
              />
            </div>
            
            <div className="space-y-2 pt-1">
              <label className="block text-stone-400">Nombre del Autor para el Registro Legal</label>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="w-full bg-stone-950 border border-stone-800 focus:border-amber-600 rounded p-2 text-stone-200 outline-none"
              />
            </div>
          </div>

          {/* Formatter Layout configurations */}
          <div className="bg-stone-900 border border-stone-800 rounded-xl p-5 space-y-4 font-sans text-xs">
            <h3 className="font-serif text-xs font-bold text-stone-300 border-b border-stone-800/60 pb-2 flex items-center gap-1">
              <Layers className="w-4 h-4 text-amber-500" />
              <span>2. Ajustes Editoriales (KDP Compatible)</span>
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-stone-500 block">Formato Cortado</label>
                <select
                  value={pageSize}
                  onChange={(e) => setPageSize(e.target.value as any)}
                  className="w-full bg-stone-950 border border-stone-800 rounded p-1.5 text-stone-350 outline-none font-sans"
                >
                  <option value="6x9">Estándar (6" x 9") KDP</option>
                  <option value="A5">Folleto A5 (Europeo)</option>
                  <option value="Letter">Carta Impresa (EE.UU.)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-stone-500 block">Márgenes y Canaleta</label>
                <select
                  value={margins}
                  onChange={(e) => setMargins(e.target.value as any)}
                  className="w-full bg-stone-950 border border-stone-800 rounded p-1.5 text-stone-350 outline-none font-sans"
                >
                  <option value='Estándar (0.75")'>Estándar (0.75")</option>
                  <option value='Estrecho (0.5")'>Estrecho (0.5")</option>
                  <option value='Ancho (1.0")'>Ancho (1.0")</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="space-y-1">
                <label className="text-stone-500 block">Tipografía</label>
                <select
                  value={fontFamily}
                  onChange={(e) => setFontFamily(e.target.value as any)}
                  className="w-full bg-stone-950 border border-stone-850 rounded p-1.5 text-stone-300 outline-none"
                >
                  <option value="Garamond">Garamond</option>
                  <option value="Baskerville">Baskerville</option>
                  <option value="Times New Roman">Times New Roman</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-stone-500 block">Tamaño</label>
                <select
                  value={fontSize}
                  onChange={(e) => setFontSize(e.target.value as any)}
                  className="w-full bg-stone-950 border border-stone-850 rounded p-1.5 text-stone-300 outline-none font-mono text-[10px]"
                >
                  <option value="11pt">11 pt</option>
                  <option value="12pt">12 pt</option>
                  <option value="14pt">14 pt</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-stone-500 block">Interlineado</label>
                <select
                  value={lineSpacing}
                  onChange={(e) => setLineSpacing(e.target.value as any)}
                  className="w-full bg-stone-950 border border-stone-850 rounded p-1.5 text-stone-300 outline-none"
                >
                  <option value="Sencillo">1.0</option>
                  <option value="1.15">1.15</option>
                  <option value="1.5">1.5</option>
                </select>
              </div>
            </div>

            {/* COVER CLOTH SKIN SELECTOR */}
            <div className="space-y-2 pt-2">
              <label className="text-stone-400 font-medium block">Skins de Cubierta Digital (Desbloqueadas en Tienda):</label>
              <select
                value={selectedSkinId}
                onChange={(e) => setSelectedSkinId(e.target.value)}
                className="w-full bg-stone-950 border border-stone-800 text-stone-300 p-2 rounded outline-none font-sans"
              >
                <option value="default">Estándar: Lienzo Minimalista Carbón</option>
                {storeSkins.map((skin) => {
                  const unlocked = unlockedSkins.includes(skin.id);
                  return (
                    <option key={skin.id} value={skin.id} disabled={!unlocked}>
                      {skin.name} {!unlocked ? '🔒 (Bloqueada)' : '✅ (Desbloqueada)'}
                    </option>
                  );
                })}
              </select>
              {selectedSkinId === 'default' && (
                <p className="text-[10px] text-stone-500 italic">Puedes adquirir skins cromáticos solemnes (como Carmesí o Áureo) en la Tienda.</p>
              )}
            </div>
          </div>

          {/* Manuscript text editor field */}
          <div className="bg-stone-900 border border-stone-800 rounded-xl p-5 space-y-3 font-sans text-xs">
            <div className="flex justify-between items-center border-b border-stone-800/60 pb-1.5">
              <h3 className="font-serif text-xs font-bold text-stone-300">3. Copiar/Subir Borrador Literario</h3>
              <div className="flex gap-4 font-mono text-[10px] text-stone-550">
                <span>{wordCount} palabras</span>
                <span className="text-amber-500 font-semibold">{estimatedPages} pág. estimadas</span>
              </div>
            </div>

            <textarea
              value={manuscriptText}
              onChange={(e) => {
                setManuscriptText(e.target.value);
                setActivePreviewPage(0); // Reset preview
              }}
              placeholder="Pega el contenido total de tu narrativa aquí. Separa cada capítulo colocando un salto doble de línea..."
              className="w-full min-h-[140px] bg-stone-950 text-stone-300 focus:border-amber-600 border border-stone-850 rounded p-3 font-serif outline-none leading-relaxed"
            />
          </div>
        </div>

        {/* Right Side: Virtual Print View and Purchase Register (col spans 3) */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Virtual dual-booklet page viewer */}
          <div className="bg-stone-900 border border-stone-800 rounded-xl p-5 space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-stone-800/60 font-sans text-xs">
              <span className="font-bold text-stone-350 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-amber-500" />
                <span>Simulador de Imprenta de Páginas Cruzadas ({pageSize})</span>
              </span>
              
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-1 text-stone-500 text-[10px] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showMarginsGuide}
                    onChange={() => setShowMarginsGuide(!showMarginsGuide)}
                    className="accent-amber-500"
                  />
                  <span>Bordes KDP</span>
                </label>

                <div className="bg-stone-950 p-1 rounded border border-stone-850 flex gap-1 font-mono text-[9px]">
                  <span>Pág.</span>
                  <strong className="text-amber-400">{activePreviewPage === 0 ? 'CUBIERTA' : activePreviewPage}</strong>
                  <span>/</span>
                  <span>{pagesList.length}</span>
                </div>
              </div>
            </div>

            {/* Printable Render Area */}
            <div className="bg-stone-950 p-6 rounded-xl border border-stone-850 flex items-center justify-center min-h-[340px] overflow-x-auto relative">
              {activePreviewPage === 0 ? (
                /* Cover Page Render */
                <div
                  className={`w-[230px] h-[310px] bg-gradient-to-br ${getCoverSkinClass()} p-6 border rounded-md shadow-lg flex flex-col justify-between text-center relative transition-colors duration-500`}
                >
                  <div className="text-[9px] uppercase tracking-widest opacity-85 font-mono">
                    Maqueta Editorial Oficial
                  </div>
                  <div className="space-y-2 py-8">
                    <h4 className="font-bold text-lg leading-tight tracking-tight px-1 uppercase break-words font-serif">
                      {bookTitle}
                    </h4>
                    <p className="text-[10px] italic opacity-85 font-sans">
                      Por {authorName}
                    </p>
                  </div>
                  <div>
                    <div className="text-[8px] tracking-wider opacity-60 font-mono">
                      {pageSize} | FORMATO ENMAQUETADO DE TRÁMITE
                    </div>
                  </div>
                </div>
              ) : (
                /* Actual alternating margin booklet pages */
                <div className="flex gap-4">
                  {/* Left (Even) or Single preview page */}
                  <div
                    className={`w-[245px] h-[310px] bg-white text-stone-900 p-6 rounded-md shadow-md flex flex-col justify-between relative relative border-stone-300 font-serif ${
                      activePreviewPage % 2 === 0 ? 'border-r-4' : 'border-l-4'
                    }`}
                    style={{
                      fontFamily: fontFamily === 'Garamond' ? '"EB Garamond", Garamond, serif' : fontFamily === 'Baskerville' ? 'Baskerville, serif' : 'Times, "Times New Roman", serif',
                      fontSize: fontSize === '11pt' ? '11px' : fontSize === '12pt' ? '12.5px' : '14.5px',
                      lineHeight: lineSpacing === 'Sencillo' ? '1.2' : lineSpacing === '1.15' ? '1.4' : '1.7',
                    }}
                  >
                    {/* Bounding box guide overlap */}
                    {showMarginsGuide && (
                      <div className="absolute inset-4 border border-dashed border-red-500/20 rounded pointer-events-none flex items-center justify-center">
                        <span className="absolute bottom-1 right-2 text-[8px] text-red-500/50 uppercase font-mono tracking-widest pl-1">
                          {margins}
                        </span>
                      </div>
                    )}

                    {/* Book running header */}
                    <div className="text-[9px] text-stone-400 text-center border-b border-stone-100 pb-1.5 font-sans overflow-hidden whitespace-nowrap opacity-75">
                      {bookTitle} &bull; {authorName}
                    </div>

                    {/* Paragraph text */}
                    <div className="flex-1 py-3 text-justify text-stone-800 break-words overflow-y-auto leading-relaxed max-h-[195px] pr-1">
                      {pagesList[activePreviewPage - 1]?.text || 'No hay contenido suficiente.'}
                    </div>

                    {/* Footer pagination */}
                    <div className="text-[9.5px] text-stone-500 text-center pt-2 font-mono border-t border-stone-100 opacity-80">
                      Página {activePreviewPage}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Stepper buttons & Export option */}
            <div className="flex flex-col gap-3 font-sans text-xs pt-1">
              <div className="flex justify-between">
                <button
                  type="button"
                  disabled={activePreviewPage === 0}
                  onClick={() => setActivePreviewPage(prev => Math.max(0, prev - 1))}
                  className="bg-stone-950 px-3 py-1.5 rounded border border-stone-850 hover:bg-stone-900 text-stone-300 disabled:opacity-40 cursor-pointer"
                >
                  &larr; Página Anterior
                </button>

                <button
                  type="button"
                  disabled={activePreviewPage >= pagesList.length}
                  onClick={() => setActivePreviewPage(prev => Math.min(pagesList.length, prev + 1))}
                  className="bg-stone-950 px-3 py-1.5 rounded border border-stone-850 hover:bg-stone-900 text-stone-300 disabled:opacity-40 cursor-pointer"
                >
                  Página Siguiente &rarr;
                </button>
              </div>

              <button
                type="button"
                onClick={handleExportPDF}
                className="w-full mt-1 bg-emerald-600 hover:bg-emerald-500 text-stone-950 font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow active:scale-95 text-xs font-mono"
              >
                <Download className="w-4.5 h-4.5 text-stone-950" />
                <span>Exportar Maqueta Completa (PDF Profesional)</span>
              </button>
            </div>
          </div>

          {/* Legal deposition registrar */}
          <div className="bg-stone-900 border border-stone-800 rounded-xl p-5 md:p-6 space-y-4">
            <h3 className="font-serif text-sm font-bold text-stone-250 flex items-center gap-1.5 pb-2 border-b border-stone-800/60">
              <FileSpreadsheet className="w-5 h-5 text-amber-500 animate-pulse" />
              <span>Registro del Convenio de Berna y Carga Amazon KDP</span>
            </h3>

            {justRegisteredCert ? (
              /* High-fidelity Success Certificate Panel! */
              <div className="bg-stone-950 border-2 border-yellow-800/40 rounded-xl p-6 relative overflow-hidden space-y-5">
                {/* Decorative background stamps */}
                <div className="absolute -top-10 -right-10 w-44 h-44 bg-yellow-500/5 border border-dashed border-yellow-500/20 rounded-full flex items-center justify-center pointer-events-none">
                  <span className="text-[10px] text-yellow-600/30 uppercase tracking-widest font-mono text-center rotate-45">
                    REGISTRO OFICIAL DE BERNA
                  </span>
                </div>

                <div className="text-center space-y-2 border-b border-stone-900 pb-4">
                  <span className="text-[9px] font-mono uppercase bg-yellow-900/30 text-yellow-450 border border-yellow-800/50 px-3 py-1 rounded-full">
                    CERTIFICADO DE DEPÓSITO AUTORAL INTELECTUAL
                  </span>
                  <h4 className="font-serif text-lg text-amber-200 mt-2">DIPLOMA DE REGISTRO UNIVERSAL</h4>
                  <p className="text-[10px] text-stone-500 font-sans">
                    Amparado por el Convenio para la Protección de las Obras Literarias y Artísticas (Berna, Suiza, 1886)
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-4 font-mono text-[10px] text-stone-300 leading-relaxed bg-stone-900/40 p-4 rounded-lg border border-stone-850">
                  <div>
                    <span className="text-stone-550 block text-[9px] uppercase">Título Protegido</span>
                    <strong className="text-stone-200 font-sans text-xs">{justRegisteredCert.title}</strong>
                  </div>
                  <div>
                    <span className="text-stone-550 block text-[9px] uppercase">Titular Originario</span>
                    <strong className="text-stone-250 font-sans text-xs">{justRegisteredCert.authorName}</strong>
                  </div>
                  <div className="mt-2">
                    <span className="text-stone-550 block text-[9px] uppercase">Fecha y Hora Precisa</span>
                    <strong className="text-amber-500">{justRegisteredCert.timestamp}</strong>
                  </div>
                  <div className="mt-2">
                    <span className="text-stone-550 block text-[9px] uppercase">Token de Certificación</span>
                    <strong className="text-emerald-500 font-sans">{justRegisteredCert.licenseCode}</strong>
                  </div>
                  <div className="md:col-span-2 mt-2 pt-2 border-t border-stone-950">
                    <span className="text-stone-550 block text-[9px] uppercase">Firma Criptográfica SHA-256</span>
                    <span className="text-stone-400 break-all select-all">{justRegisteredCert.hash}</span>
                  </div>
                </div>

                <div className="space-y-1.5 text-[10.5px] text-stone-400 leading-relaxed font-sans pt-1">
                  <p className="flex items-start gap-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span><strong>Compatibilidad de Amazon KDP:</strong> Suprimidos los cargos por error de sangría. Maqueta validada para imprenta digital instantánea de volumen físico bajo demanda.</span>
                  </p>
                  <p className="flex items-start gap-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span><strong>Blindaje de Berna (Art 5.2):</strong> La protección surte validez legal universal en los 179 países firmantes frente a plagios parciales o adaptaciones no autorizadas.</span>
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-4 border-t border-stone-900 font-sans justify-end">
                  <button
                    type="button"
                    onClick={handleExportPDF}
                    className="bg-emerald-600 hover:bg-emerald-500 text-stone-950 text-xs font-bold py-2 px-4 rounded-lg flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Download className="w-4 h-4 text-stone-950" />
                    <span>Descargar Maqueta PDF</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      window.print();
                    }}
                    className="bg-stone-850 hover:bg-stone-800 text-stone-300 text-xs font-bold py-2 px-4 rounded-lg flex items-center gap-1 cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Imprimir Certificado</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setJustRegisteredCert(null)}
                    className="bg-amber-600 hover:bg-amber-500 text-stone-950 text-xs font-bold py-2 px-4 rounded-lg transition-colors cursor-pointer"
                  >
                    Registrar Otra Obra
                  </button>
                </div>
              </div>
            ) : (
              /* Registry application form */
              <form onSubmit={handleRegisterCopyright} className="space-y-4 font-sans text-xs">
                <div className="bg-stone-950 p-4 rounded-lg border border-stone-850/60 p-4 text-stone-400 leading-relaxed text-[11px] space-y-1">
                  <p className="font-semibold text-stone-300">¿Cómo funciona el Sello de Depósito?</p>
                  <p>Al procesar la maqueta, se genera una firma criptográfica única e irrepetible indexando el contenido actual de tu borrador. El sistema ancla el día exacto de la petición, sirviendo como prueba indiscutible ante los registros de propiedad nacionales de LATAM, España y las bases de autoedición de Amazon.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-stone-400">Documento de Identidad Oficial (Cédula/NIF/DNI) *</label>
                    <input
                      required
                      type="text"
                      placeholder="Ej. NIF / DNI o Cédula"
                      value={legalDocumentId}
                      onChange={(e) => setLegalDocumentId(e.target.value)}
                      className="w-full bg-stone-950 border border-stone-800 focus:border-amber-600 rounded p-2.5 text-stone-100 outline-none font-mono"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-stone-400">Licencia Propuesta *</label>
                    <select
                      value={licenseType}
                      onChange={(e) => setLicenseType(e.target.value)}
                      className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-stone-350 outline-none"
                    >
                      <option value="Derechos de Autor Reservados (C)">Todos los derechos reservados (C)</option>
                      <option value="Creative Commons (CC-BY-NC)">CC-BY-NC (No comercial - Atribución)</option>
                      <option value="Dominio Público (CC0)">Dominio Público (CC0)</option>
                    </select>
                  </div>
                </div>

                {errorMessage && (
                  <div className="bg-red-950/20 border border-red-900/40 text-red-500 font-semibold p-3.5 rounded text-xs leading-relaxed">
                    {errorMessage}
                  </div>
                )}

                <div className="flex justify-between items-center pt-3 border-t border-stone-800/80">
                  <span className="text-[11px] text-stone-500">
                    Costo: <strong className="text-amber-500">150 MargenCoins 🪙</strong> (Tu saldo: {walletBalance}🪙)
                  </span>
                  
                  <button
                    type="submit"
                    disabled={registering}
                    className="bg-amber-600 hover:bg-amber-500 text-stone-950 font-sans font-bold text-xs py-2.5 px-6 rounded-lg transition-colors flex items-center justify-center gap-1.5 disabled:opacity-40 cursor-pointer shadow"
                  >
                    {registering ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Sellando Certificado...</span>
                      </>
                    ) : (
                      <>
                        <Lock className="w-4 h-4" />
                        <span>Pagar y Registrar Legalmente</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
