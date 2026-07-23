import React from 'react';

// 1. NOTES AL MARGEN: Shield logo with quill pen, stars, book, and creative symbols on warm textured paper style.
export function LogoNotasAlMargen({ className = "w-full max-w-[450px]" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center justify-center select-none ${className}`}>
      <svg viewBox="0 0 560 310" fill="none" className="w-full h-auto drop-shadow-sm transition-all duration-500 ease-in-out hover:scale-[1.01]" xmlns="http://www.w3.org/2000/svg">
        {/* Warm parchment paper background mimicking the premium feel of the uploaded image */}
        <rect width="560" height="310" rx="12" fill="#FAF6F0" stroke="#E6DFD5" strokeWidth="1" />
        
        {/* Subtle decorative background noise or texture feel (radial gradient simulating light play) */}
        <radialGradient id="paper-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDFB" />
          <stop offset="100%" stopColor="#F5EFE5" />
        </radialGradient>
        <rect x="2" y="2" width="556" height="306" rx="10" fill="url(#paper-grad)" opacity="0.8" />

        {/* --- CREST / SHIELD DOUBLE CONTRE-BORDURE --- */}
        {/* Left hand-drawn outline of the shield */}
        <path d="M 200,68 C 200,68 185,74 175,80 C 160,88 152,98 152,112 L 152,192 C 152,228 190,256 240,268 C 290,256 328,228 328,192 L 328,150" stroke="#25201D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        {/* Inner parallel thin contour of the shield */}
        <path d="M 201,73 C 201,73 189,78 180,84 C 168,91 157,100 157,112 L 157,190 C 157,222 192,248 238,260 C 284,248 322,222 322,190 L 322,156" stroke="#25201D" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />

        {/* Top left slope of shield */}
        <path d="M 152,112 C 162,106 185,95 210,91 C 225,88 235,90 240,91" stroke="#25201D" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M 157,112 C 166,108 187,98 211,95 C 224,93 232,94 236,95" stroke="#25201D" strokeWidth="0.8" strokeLinecap="round" opacity="0.7" />

        {/* --- DETAILED QUILL (FEATHER) PEN ON THE RIGHT --- */}
        {/* Quill Shaft (stem in dark charcoal) */}
        <path d="M 240,210 C 248,190 258,150 280,118 C 295,96 312,78 328,68 C 334,64 340,61 345,59 C 347,58 350,57 353,56 C 354,55 356,54 358,54 C 361,53 363,52 364,52" stroke="#25201D" strokeWidth="2.2" strokeLinecap="round" />
        
        {/* Main Vane of the feather - sleek dual wing outlined in charcoal with paper-white fill */}
        {/* Left/outer sweep */}
        <path d="M 364,52 C 345,59 328,75 311,92 C 292,112 280,135 272,156 C 265,172 260,188 259,195 C 255,190 253,180 255,172 C 259,152 269,130 282,110 C 298,87 318,68 340,54 Z" fill="#FFFFFF" stroke="#25201D" strokeWidth="1.5" strokeLinejoin="round" />
        
        {/* Right/inner sweep (lower) */}
        <path d="M 364,52 C 358,62 346,80 330,98 C 312,120 295,142 284,164 C 278,175 275,185 273,191 C 270,185 271,174 275,162 C 283,142 296,122 312,102 C 328,82 344,66 358,54 Z" fill="#FFFFFF" stroke="#25201D" strokeWidth="1" strokeLinejoin="round" />
        
        {/* Subtle decorative barb cuts in the feather */}
        <path d="M 328,74 L 320,78 M 312,88 L 302,94 M 296,110 L 285,116 M 282,130 L 272,136 M 274,152 L 264,158 M 346,80 L 354,78 M 332,98 L 340,95 M 314,120 L 321,117" stroke="#25201D" strokeWidth="1" strokeLinecap="round" />

        {/* --- TOP REGION SYMBOLS --- */}
        {/* Open Book (Top Left) */}
        <g transform="translate(196, 95)" stroke="#25201D" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 0,6 Q 6,2 12,5 Q 18,2 24,6 L 24,14 Q 18,10 12,13 Q 6,10 0,14 Z" />
          <path d="M 12,5 L 12,13" />
        </g>
        
        {/* Retro Podcast Microphone (Top Center) */}
        <g transform="translate(236, 88)" stroke="#25201D" strokeWidth="1.5" fill="none" strokeLinecap="round">
          <rect x="2.5" y="2" width="7" height="11" rx="3.5" strokeWidth="1.5" />
          {/* Grille line */}
          <line x1="2.5" y1="7.5" x2="9.5" y2="7.5" strokeWidth="1" />
          {/* Stand cradle */}
          <path d="M 0,7.5 T 0,10.5 Q 0,14 6,14 T 12,10.5 M 6,14 L 6,17.5" />
          <line x1="2" y1="17.5" x2="10" y2="17.5" strokeWidth="1.5" />
        </g>

        {/* --- TOP RIGHT DECORATIVE SYMBOLS (OUTSIDE CREST) --- */}
        {/* Elegant Orange-Gold Asterisk/Star (8-point) */}
        <g transform="translate(348, 100)" stroke="#A27B5C" strokeWidth="1.5" strokeLinecap="round">
          <line x1="0" y1="-5" x2="0" y2="5" />
          <line x1="-5" y1="0" x2="5" y2="0" />
          <line x1="-3.5" y1="-3.5" x2="3.5" y2="3.5" />
          <line x1="-3.5" y1="3.5" x2="3.5" y2="-3.5" />
          {/* Subtle dots in the gold star center */}
          <circle cx="0" cy="0" r="1.2" fill="#FAF6F0" stroke="#A27B5C" strokeWidth="0.8" />
        </g>
        
        {/* Minimal outline star */}
        <path d="M 364,115 L 366.2,118.4 L 370.2,118.7 L 367.1,121.2 L 368.1,125 L 364,122.9 L 359.9,125 L 360.9,121.2 L 357.8,118.7 L 361.8,118.4 Z" stroke="#25201D" strokeWidth="1" fill="none" strokeLinejoin="round" />

        {/* --- HANDWRITTEN "mi Margen" CURSIVE SCRAWL (Gold/Brown) --- */}
        <g transform="translate(290, 120)">
          {/* Elegant script text simulating handwriting */}
          <text x="35" y="10" fill="#A27B5C" style={{ fontFamily: "'Alex Brush', 'La Belle Aurore', 'Brush Script MT', cursive", fontSize: "16px", fontStyle: "italic", fontWeight: "600" }}>mi</text>
          <text x="36" y="24" fill="#A27B5C" style={{ fontFamily: "'Alex Brush', 'La Belle Aurore', 'Brush Script MT', cursive", fontSize: "17px", fontStyle: "italic", fontWeight: "600" }}>Margen</text>
          {/* Scribbled swirl under calligraphy */}
          <path d="M -12,23 Q 15,22 28,18 T 46,24 H 74" stroke="#A27B5C" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.8" />
        </g>

        {/* --- OVERLAPPING MAIN TEXT REGION --- */}
        {/* "NOTAS" - Crisp Serif with Letter-Spacing */}
        <text 
          x="115" 
          y="152" 
          fill="#25201D" 
          className="font-bold tracking-[0.14em]"
          style={{ fontFamily: "'Cormorant Garamond', 'Cinzel', Georgia, serif", fontSize: "40px" }}
        >
          NOTAS
        </text>

        {/* "AL MARGEN" - Classic Serif */}
        <text 
          x="125" 
          y="188" 
          fill="#25201D" 
          className="font-bold tracking-[0.08em]"
          style={{ fontFamily: "'Cormorant Garamond', 'Cinzel', Georgia, serif", fontSize: "36px" }}
        >
          AL MARGEN
        </text>

        {/* "ECOSISTEMA LITERARIO Y CREATIVO" - Clean Small Grotesque/Slab */}
        <text 
          x="128" 
          y="207" 
          fill="#25201D" 
          className="font-bold tracking-[0.17em]"
          style={{ fontFamily: "'Space Grotesk', 'Inter', system-ui, sans-serif", fontSize: "9.2px" }}
        >
          ECOSISTEMA LITERARIO Y CREATIVO
        </text>

        {/* Elegant vertical separator rule on the right of the text (in Gold-Brown) */}
        <line x1="362" y1="128" x2="362" y2="208" stroke="#A27B5C" strokeWidth="1.8" strokeLinecap="round" />

        {/* --- BOTTOM REGION SYMBOLS --- */}
        {/* Open Book (Bottom Left) */}
        <g transform="translate(200, 222)" stroke="#25201D" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 0,5 Q 5,2 10,4.5 Q 15,2 20,5 L 20,12.5 Q 15,9.5 10,12 Q 5,9.5 0,12.5 Z" />
          <line x1="10" y1="4.5" x2="10" y2="12" />
        </g>

        {/* Small podcast microphone icon (Bottom Center) */}
        <g transform="translate(231, 230)" stroke="#25201D" strokeWidth="1.5" fill="none" strokeLinecap="round">
          <rect x="2" y="1" width="5.5" height="8" rx="2.7" strokeWidth="1.2" />
          <path d="M 0,5 Q 0,10.5 4.7,10.5 T 9.4,5 M 4.7,10.5 L 4.7,13" />
          <line x1="2" y1="13" x2="7.5" y2="13" strokeWidth="1.5" />
        </g>

        {/* Phone/Message bubble with small icon (Bottom Right) */}
        <g transform="translate(262, 222)" stroke="#25201D" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Rounded outline device or bubble with comment lines */}
          <rect x="0" y="0" width="11" height="15" rx="2.2" />
          {/* Small message button/bubble in center */}
          <circle cx="5.5" cy="5.5" r="1.8" fill="#A27B5C" stroke="#A27B5C" strokeWidth="0.2" />
          <line x1="3.5" y1="11" x2="7.5" y2="11" strokeWidth="1" />
        </g>

        {/* Concentric crescent swash lines hugging the bottom point of the shield */}
        <path d="M 172,217 C 185,248 210,268 240,282 C 270,268 295,248 308,217" stroke="#25201D" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M 179,222 C 190,251 213,270 240,287 C 267,270 290,251 301,222" stroke="#25201D" strokeWidth="0.8" strokeLinecap="round" opacity="0.7" />
      </svg>
    </div>
  );
}

// 2. ECOS DE PAPEL: Watercolor-style round badge or decorative card matching fairytale elf-fairy and books.
export function EcosDePapelLogo({ className = "w-full max-w-[400px]", layout = "full" }: { className?: string, layout?: "full" | "circular" }) {
  return (
    <div className={`flex flex-col items-center justify-center bg-transparent rounded-3xl ${className}`}>
      {layout === "circular" ? (
        // Circular emblem version
        <svg viewBox="0 0 400 400" className="w-full h-auto drop-shadow-md select-none">
          {/* Ambient Watercolor Splatter Backdrop */}
          <circle cx="200" cy="200" r="185" fill="#FAF6F0" />
          <path d="M120 100 C80 180, 110 320, 200 340 C290 320, 320 200, 280 120 C240 80, 160 80, 120 100 Z" fill="#F3EBD3" opacity="0.3" filter="blur(8px)" />
          
          {/* Double Gold Circle Borders */}
          <circle cx="200" cy="200" r="180" stroke="#C59B27" strokeWidth="2.5" fill="none" />
          <circle cx="200" cy="200" r="174" stroke="#FFF" strokeWidth="1.5" fill="none" opacity="0.9" />
          <circle cx="200" cy="200" r="171" stroke="#D1B87D" strokeWidth="1" strokeDasharray="4 2" fill="none" />

          {/* Fairy Tale Leaf Wreaths */}
          <g stroke="#8A9C84" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.8">
            {/* Left branch */}
            <path d="M75 280 C60 210, 80 150, 110 110" />
            <path d="M70 240 C55 235, 50 220, 60 215 C70 210, 75 225, 70 240 M73 200 C60 195, 58 180, 68 175 M80 160 C70 150, 75 140, 85 145" fill="#A5B59F" />
            {/* Right branch */}
            <path d="M325 280 C340 210, 320 150, 290 110" />
            <path d="M330 240 C345 235, 350 220, 340 215 C330 210, 325 225, 330 240 M327 200 C340 195, 342 180, 332 175 M320 160 C330 150, 325 140, 315 145" fill="#A5B59F" />
          </g>

          {/* Sparkles */}
          <g fill="#C59B27">
            <path d="M120 75 L122 80 L127 81 L122 83 L120 88 L118 83 L113 81 L118 80 Z" />
            <path d="M280 75 L282 80 L287 81 L282 83 L280 88 L278 83 L273 81 L278 80 Z" />
            <circle cx="105" cy="180" r="2.5" opacity="0.6" />
            <circle cx="295" cy="185" r="2.5" opacity="0.6" />
          </g>

          {/* Text: ECOS */}
          <text 
            x="200" 
            y="112" 
            textAnchor="middle" 
            fill="#362E25" 
            className="text-[44px] font-bold tracking-[0.06em]"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            ECOS
          </text>
          
          {/* Text: de papel in handwritten fluid script */}
          <text 
            x="200" 
            y="148" 
            textAnchor="middle" 
            fill="#C59B27" 
            className="text-[36px]"
            style={{ fontFamily: "'Alex Brush', cursive" }}
          >
            de papel
          </text>

          {/* Divider Banner label with dots */}
          <g transform="translate(100, 160)">
            <rect x="0" y="0" width="200" height="18" rx="4" fill="#FAF6F0" opacity="0.9" stroke="#E6D7C3" strokeWidth="0.8" />
            <circle cx="12" cy="9" r="3.5" fill="#C59B27" />
            <text x="100" y="13" textAnchor="middle" fill="#6B5C50" className="text-[9px] font-bold tracking-[0.15em] uppercase font-sans">
              CLUB DE LECTURA
            </text>
            <circle cx="188" cy="9" r="3.5" fill="#C59B27" />
          </g>

          {/* Stack of books and reading elf illustration */}
          <g transform="translate(145, 190)">
            {/* Dark wood table line */}
            <path d="M-40 142 L150 142" stroke="#E6D7C3" strokeWidth="2" strokeLinecap="round" />
            
            {/* Book Stack */}
            {/* Book 1 - Teal Base */}
            <rect x="10" y="112" width="90" height="20" rx="3" fill="#A5B59F" stroke="#8A9C84" strokeWidth="1" />
            <line x1="20" y1="112" x2="20" y2="132" stroke="#8A9C84" strokeWidth="1" />
            <rect x="25" y="117" width="70" height="10" rx="1" fill="#FAF6F0" stroke="#8A9C84" strokeWidth="0.5" />
            
            {/* Book 2 - Warm Rose */}
            <rect x="15" y="94" width="80" height="18" rx="3" fill="#DE7877" stroke="#C96362" strokeWidth="1" />
            <line x1="25" y1="94" x2="25" y2="112" stroke="#C96362" strokeWidth="1" />
            
            {/* Book 3 - Yellow-Gold Cream */}
            <rect x="12" y="78" width="85" height="16" rx="2" fill="#EAD59E" stroke="#C59B27" strokeWidth="1" />
            <line x1="22" y1="78" x2="22" y2="94" stroke="#C59B27" strokeWidth="1" />

            {/* Book 4 - Light Blue-lilac */}
            <rect x="18" y="64" width="75" height="14" rx="2" fill="#C2B8D9" stroke="#9A8CBC" strokeWidth="1" />
            <line x1="26" y1="64" x2="26" y2="78" stroke="#9A8CBC" strokeWidth="1" />

            {/* Open book on top of stack */}
            <path d="M55 64 Q35 55, 15 64 V48 Q35 40, 55 48 Z" fill="#F9F6EF" stroke="#4D3B2C" strokeWidth="1.2" />
            <path d="M55 64 Q75 55, 95 64 V48 Q75 40, 55 48 Z" fill="#F9F6EF" stroke="#4D3B2C" strokeWidth="1.2" />
            <path d="M55 48 V64" stroke="#4D3B2C" strokeWidth="1.2" />
            <path d="M22 51 Q35 46, 48 51 M22 55 Q35 50, 48 55 M59 51 Q72 46, 88 51 M59 55 Q72 50, 88 55" stroke="#6B5C50" strokeWidth="0.8" strokeDasharray="2 1" />

            {/* Cute Little Reading Elf sitting nearby */}
            <g transform="translate(-10, 60)">
              {/* Elf Wings */}
              <path d="M-12 10 C-22 5, -30 20, -18 35 C-12 25, -10 15, -12 10 Z" fill="#EAD59E" opacity="0.8" />
              <path d="M-12 22 C-18 20, -22 30, -14 38 C-10 32, -10 26, -12 22 Z" fill="#EAD59E" opacity="0.6" />
              {/* Cute little pink wing heart */}
              <path d="M-22 18 C-25 15, -28 18, -25 21 L-22 24 L-19 21 C-16 18, -19 15, -22 18 Z" fill="#DE7877" opacity="0.8" />
              
              {/* Body / Gown */}
              <path d="M-8 32 L-15 55 L2 55 L-4 32 Z" fill="#7FAAA4" />
              {/* Bare feet */}
              <ellipse cx="-12" cy="57" rx="5" ry="3.5" fill="#ECCBB2" />
              <ellipse cx="-3" cy="57" rx="5" ry="3.5" fill="#ECCBB2" />
              
              {/* Head */}
              <circle cx="-5" cy="18" r="9" fill="#ECCBB2" />
              {/* Dark curly hair flowing */}
              <path d="M-15 15 C-18 25, -12 38, -6 38 C2 38, 5 25, 3 15 C3 5, -12 5, -15 15 Z" fill="#362E25" />
              {/* Cute Elf Pointy Ears */}
              <path d="M-14 18 C-19 16, -20 12, -14 14" stroke="#ECCBB2" fill="#ECCBB2" strokeWidth="1.5" />
              {/* Cute reading face: closed eyes profile or focus */}
              <path d="M-4 19 Q-5 21, -6 19 M-1 19 Q-2 21, -3 19" stroke="#362E25" strokeWidth="1" fill="none" />
              <ellipse cx="-5.5" cy="21.2" rx="1.5" ry="1" fill="#DE7877" opacity="0.6" />
              <ellipse cx="-2.5" cy="21.2" rx="1.5" ry="1" fill="#DE7877" opacity="0.6" />
              
              {/* Miniature open Book held in hands */}
              <path d="M-11 38 Q-8 32, -5 36 V48 L-11 44 Z" fill="#FFFDFB" stroke="#362E25" strokeWidth="0.8" />
              <path d="M-5 36 Q-2 32, 1 38 V44 L-5 48 Z" fill="#FFFDFB" stroke="#362E25" strokeWidth="0.8" />
              <path d="M-8 39 Q-5 37, -2 39" stroke="#362E25" strokeWidth="0.5" />
            </g>
          </g>

          {/* Micro Brand Bottom Logo */}
          <g transform="translate(160, 355) scale(0.16)">
            <path d="M250 15 C335 15, 360 30, 360 85 C360 145, 290 195, 250 205 C210 195, 140 145, 140 85 C140 30, 165 15, 250 15 Z" stroke="#362E25" strokeWidth="3" fill="#FFF" />
            <text x="250" y="115" textAnchor="middle" fill="#3D3023" style={{ fontSize: "36px", fontWeight: "bold" }}>NOTAS AL MARGEN</text>
          </g>
        </svg>
      ) : (
        // Full Squared Backdrop version, matching Image 1
        <div className="w-full relative border-[3px] border-double border-[#C59B27] p-8 bg-[#FAF6F0] rounded-2xl flex flex-col items-center justify-center space-y-4 shadow-xl">
          {/* Sparkly corner overlays */}
          <span className="absolute top-2 left-2 text-[#C59B27] font-serif text-sm">✦</span>
          <span className="absolute top-2 right-2 text-[#C59B27] font-serif text-sm">✦</span>
          <span className="absolute bottom-2 left-2 text-[#C59B27] font-serif text-sm">✦</span>
          <span className="absolute bottom-2 right-2 text-[#C59B27] font-serif text-sm">✦</span>

          {/* Header Title Accent */}
          <div className="flex items-center gap-3 py-1.5 px-4 bg-[#FFFDFB] border border-[#E6D7C3] rounded-full text-[10px] text-[#6B5C50] font-bold tracking-[0.25em] uppercase font-sans">
            <span className="text-[#C59B27]">●</span> CLUB DE LECTURA <span className="text-[#C59B27]">●</span>
          </div>

          <div className="flex flex-col items-center">
            <h2 className="text-[#362E25] font-bold text-5xl tracking-wide select-none filter drop-shadow-sm" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
              ECOS
            </h2>
            <p className="text-[#C59B27] text-4xl mt-1 leading-none select-none" style={{ fontFamily: "'Alex Brush', cursive" }}>
              de papel
            </p>
          </div>

          {/* Core Graphic Rendering of sitting Reader Elf */}
          <div className="w-[180px] h-[180px] my-2 select-none">
            <svg viewBox="0 0 160 160" className="w-full h-full">
              {/* Stack of colorful watercolor-toned books */}
              <rect x="35" y="105" width="90" height="20" rx="3" fill="#A5B59F" stroke="#8A9C84" strokeWidth="1" />
              <rect x="40" y="87" width="80" height="18" rx="3" fill="#DE7877" stroke="#C96362" strokeWidth="1" />
              <rect x="37" y="71" width="85" height="16" rx="2" fill="#EAD59E" stroke="#C59B27" strokeWidth="1" />
              <rect x="43" y="57" width="73" height="14" rx="2" fill="#C2B8D9" stroke="#9A8CBC" strokeWidth="1" />
              {/* Open book on top of stack */}
              <path d="M80 57 Q60 48, 40 57 V41 Q60 33, 80 41 Z" fill="#FFFDFB" stroke="#4D3B2C" strokeWidth="1.2" />
              <path d="M80 57 Q100 48, 120 57 V41 Q100 33, 80 41 Z" fill="#FFFDFB" stroke="#4D3B2C" strokeWidth="1.2" />
              <path d="M80 41 V57" stroke="#4D3B2C" strokeWidth="1.2" />

              {/* Fairy/Elf Reader */}
              <g transform="translate(15, 52) scale(0.9)">
                {/* Elf Wings with heart */}
                <path d="M-10 10 C-22 5, -30 20, -18 35 C-12 25, -10 15, -10 10 Z" fill="#EAD59E" opacity="0.8" />
                <path d="M-10 22 C-18 20, -22 30, -14 38 C-10 32, -10 26, -10 22 Z" fill="#EAD59E" opacity="0.6" />
                <path d="M-21 17 C-24 14, -27 17, -24 20 L-21 23 L-18 20 C-15 17, -18 14, -21 17 Z" fill="#DE7877" opacity="0.8" />
                
                {/* Gown & Body */}
                <path d="M-8 32 L-15 55 L2 55 L-4 32 Z" fill="#7FAAA4" />
                {/* Face & Pointy Ear */}
                <circle cx="-5" cy="18" r="9" fill="#ECCBB2" />
                <path d="M-15 15 C-18 25, -12 38, -6 38 C2 38, 5 25, 3 15 C3 5, -12 5, -15 15 Z" fill="#362E25" />
                <path d="M-14 18 C-19 16, -20 12, -14 14" stroke="#ECCBB2" fill="#ECCBB2" strokeWidth="1.5" />
                <path d="M-4 19 Q-5 21, -6 19 M-1 19 Q-2 21, -3 19" stroke="#362E25" strokeWidth="1" fill="none" />
                <circle cx="-5.5" cy="21" r="1" fill="#DE7877" opacity="0.6" />
                <circle cx="-2.5" cy="21" r="1" fill="#DE7877" opacity="0.6" />

                {/* Handheld book */}
                <path d="M-11 38 Q-8 32, -5 36 V48 L-11 44 Z" fill="#FFFDFB" stroke="#362E25" strokeWidth="0.8" />
                <path d="M-5 36 Q-2 32, 1 38 V44 L-5 48 Z" fill="#FFFDFB" stroke="#362E25" strokeWidth="0.8" />
              </g>
            </svg>
          </div>

          <p className="text-[#C59B27] text-3xl font-serif select-none" style={{ fontFamily: "'Alex Brush', cursive" }}>
            sueÃ±a
          </p>

          <div className="flex items-center gap-2 pt-2 border-t border-[#E6D7C3] w-full justify-center opacity-85">
            {/* Small emblem label */}
            <span className="text-[10px] font-bold text-[#54493D] font-mono tracking-wider uppercase">NOTAS AL MARGEN &bull; CREATIVO</span>
          </div>
        </div>
      )}
    </div>
  );
}

// 3. LA TRAMA Y EL DRAMA: Watercolor-themed circular banner loaded with teacups, books, lantern, rose cursive text.
export function LaTramaYElDramaLogo({ className = "w-full max-w-[400px]" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center justify-center p-4 bg-transparent select-none ${className}`}>
      <svg viewBox="0 0 400 400" className="w-full h-auto drop-shadow-md">
        {/* Soft Watercolor Circle Backdrop */}
        <circle cx="200" cy="200" r="185" fill="#FAF6F0" />
        <circle cx="200" cy="200" r="182" fill="#FDF7EA" opacity="0.6" />
        <circle cx="200" cy="200" r="180" stroke="#EAD59E" strokeWidth="2.5" fill="none" />
        
        {/* Watercolor greenery branches wrapping around the circle */}
        <g stroke="#97A685" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.75">
          {/* Left eucalyptus string */}
          <path d="M70 260 C55 200, 60 140, 85 90" />
          <path d="M64 240 Q52 232, 58 222 M71 210 Q61 200, 66 190 M78 170 Q68 160, 72 150 M82 130 Q70 120, 75 110" fill="#BCCFB8" />
          
          {/* Right eucalyptus string */}
          <path d="M333 260 C348 200, 342 140, 317 90" />
          <path d="M337 240 Q349 232, 343 222 M331 210 Q341 200, 335 190 M324 170 Q334 160, 329 150 M319 130 Q331 120, 326 110" fill="#BCCFB8" />
        </g>

        {/* Handlettered branding title "El Club de la trama y el drama" in fluid Calligraphy Rose script */}
        <text 
          x="200" 
          y="95" 
          textAnchor="middle" 
          fill="#DE7877" 
          className="text-[41px] font-semibold"
          style={{ fontFamily: "'Alex Brush', cursive" }}
        >
          El Club
        </text>
        <text 
          x="200" 
          y="136" 
          textAnchor="middle" 
          fill="#DE7877" 
          className="text-[34px]"
          style={{ fontFamily: "'Alex Brush', cursive" }}
        >
          de la trama
        </text>
        <text 
          x="200" 
          y="180" 
          textAnchor="middle" 
          fill="#DE7877" 
          className="text-[36px] tracking-wide"
          style={{ fontFamily: "'Alex Brush', cursive" }}
        >
          y el drama
        </text>

        {/* Dynamic hand-drawn line underline */}
        <path d="M120 196 Q200 190, 280 196 M230 199 C255 199, 275 198, 290 201" stroke="#DE7877" strokeWidth="1.5" strokeLinecap="round" fill="none" />

        {/* Watercolor layout pile at the bottom */}
        <g transform="translate(100, 210)">
          {/* Cozy table board */}
          <path d="M-80 135 L280 135" stroke="#E6D7C3" strokeWidth="2.5" strokeLinecap="round" />

          {/* Book Stack LEFT (Peach, Yellow, Lavender-indigo) */}
          {/* Lavender/indigo book */}
          <rect x="-40" y="85" width="105" height="24" rx="2" fill="#BACED6" stroke="#9BB2BB" strokeWidth="1" />
          <line x1="-30" y1="85" x2="-30" y2="109" stroke="#9BB2BB" strokeWidth="1" />
          {/* Yellow/Golden book */}
          <rect x="-35" y="67" width="95" height="18" rx="2" fill="#EAD59E" stroke="#C59B27" strokeWidth="1" />
          <line x1="-25" y1="67" x2="-25" y2="85" stroke="#C59B27" strokeWidth="1" />
          {/* Peach book on top with flower */}
          <rect x="-30" y="52" width="85" height="15" rx="1.5" fill="#DE7877" stroke="#C96362" strokeWidth="1" />
          <line x1="-21" y1="52" x2="-21" y2="67" stroke="#C96362" strokeWidth="1" />
          {/* Wild Rose Flower sitting on top of the peach book */}
          <circle cx="12" cy="46" r="6" fill="#FCECEB" stroke="#DE7877" strokeWidth="0.8" />
          <circle cx="8" cy="42" r="4" fill="#FCECEB" stroke="#DE7877" strokeWidth="0.8" />
          <circle cx="16" cy="42" r="4" fill="#FCECEB" stroke="#DE7877" strokeWidth="0.8" />
          <circle cx="16" cy="50" r="4" fill="#FCECEB" stroke="#DE7877" strokeWidth="0.8" />
          <circle cx="8" cy="50" r="4" fill="#FCECEB" stroke="#DE7877" strokeWidth="0.8" />
          <circle cx="12" cy="46" r="2" fill="#EAD59E" />
          <path d="M-10 52 C-15 42, -1 46, -1 52 Z" fill="#8A9C84" opacity="0.6" />

          {/* Red Reading Glasses on book stack */}
          <g transform="translate(-18, 107) scale(0.7)">
            <ellipse cx="12" cy="12" rx="14" ry="10" fill="none" stroke="#A73332" strokeWidth="2.5" />
            <ellipse cx="44" cy="12" rx="14" ry="10" fill="none" stroke="#A73332" strokeWidth="2.5" />
            <path d="M26 12 Q28 8, 30 12" stroke="#A73332" strokeWidth="2" fill="none" />
            <path d="M-2 12 Q-10 6, -14 2" stroke="#A73332" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            {/* Heart reflection in glass */}
            <path d="M12 12 L14 14 L16 12 Z" fill="#DE7877" opacity="0.5" />
          </g>

          {/* Scribe ink pot with feather pen next to books */}
          <g transform="translate(48, 105)">
            <rect x="0" y="10" width="18" height="18" rx="3" fill="#1A1510" stroke="#362E25" strokeWidth="1" />
            <ellipse cx="9" cy="10" rx="6" ry="2.5" fill="#C59B27" />
            {/* Ink bottle neck */}
            <line x1="9" y1="5" x2="9" y2="10" stroke="#362E25" strokeWidth="1" />
            {/* Quill feather sitting in it */}
            <path d="M11 6 Q30 -25, 42 -35 M11 6 C15 -5, 25 -20, 39 -30 C30 -15, 20 -2, 11 6 Z" stroke="#362E25" strokeWidth="1" fill="#FFFDFB" />
          </g>

          {/* Cozy Floral Teacups on the right side */}
          {/* Cup 1 - Mint green floral tea cup */}
          <g transform="translate(115, 100)">
            <ellipse cx="0" cy="0" rx="20" ry="10" fill="#BACED6" stroke="#8CB0BF" strokeWidth="1.2" />
            <path d="M-20 0 C-20 18, 20 18, 20 0 Z" fill="#FFFDFB" stroke="#8CB0BF" strokeWidth="1.2" />
            {/* Loop Handle */}
            <path d="M19 -4 C26 -6, 26 10, 18 8" stroke="#8CB0BF" strokeWidth="1.8" fill="none" />
            {/* Floral pattern details */}
            <circle cx="-5" cy="5" r="2.5" fill="#DE7877" />
            <circle cx="5" cy="6" r="2.5" fill="#DE7877" />
            <ellipse cx="0" cy="-2" rx="16" ry="6" fill="#A47D68" /> {/* Steamy hot tea inside */}
            {/* Saucer */}
            <path d="M-28 6 C-22 18, 22 18, 28 6 H-28 Z" fill="#BACED6" stroke="#8CB0BF" strokeWidth="1" />
          </g>
          {/* Steams floating */}
          <path d="M102 75 Q106 65, 103 55 M115 78 Q118 68, 114 58" stroke="#C59B27" strokeWidth="0.8" strokeLinecap="round" strokeDasharray="3 3" fill="none" opacity="0.6" />

          {/* Pink Starry Lantern far right */}
          <g transform="translate(160, 48)">
            {/* Cap/roof */}
            <polygon points="12,0 2,12 22,12" fill="#E89694" stroke="#DE7877" strokeWidth="1" />
            {/* Golden hanging ring */}
            <circle cx="12" cy="-4" r="5" fill="none" stroke="#C59B27" strokeWidth="1.5" />
            
            {/* Lantern frame body */}
            <rect x="2" y="12" width="20" height="42" rx="2.5" fill="#FFFDFB" stroke="#DE7877" strokeWidth="1" />
            {/* Star light inside glowing */}
            <circle cx="12" cy="33" r="7" fill="#FFF2CC" filter="blur(1px)" />
            <polygon points="12,25 14,31 20,33 14,35 12,41 10,35 4,33 10,31" fill="#EAD59E" />
            
            {/* Golden frame legs */}
            <line x1="2" y1="12" x2="2" y2="54" stroke="#DE7877" strokeWidth="1.5" />
            <line x1="22" y1="12" x2="22" y2="54" stroke="#DE7877" strokeWidth="1.5" />
            <line x1="12" y1="12" x2="12" y2="54" stroke="#DE7877" strokeWidth="0.8" opacity="0.4" />
            <rect x="0" y="54" width="24" height="4" fill="#E89694" stroke="#DE7877" strokeWidth="1" />
          </g>
        </g>

        {/* Micro brand tag at the bottom */}
        <g transform="translate(170, 368) scale(0.12)">
          <path d="M250 15 C335 15, 360 30, 360 85 C360 145, 290 195, 250 205 C210 195, 140 145, 140 85 C140 30, 165 15, 250 15 Z" stroke="#362E25" strokeWidth="3.5" fill="#FAF6F0" />
          <text x="250" y="120" textAnchor="middle" fill="#3D3023" style={{ fontSize: "32px", fontWeight: "bold" }}>NOTAS AL MARGEN</text>
        </g>
      </svg>
    </div>
  );
}

// 4. NOTAS AL MARGEN PODCAST: Lined paper sketch-collage aesthetic representing hosts, crow, magic book, fairy, Misael speech, and lucky 3697.
export function LogoPodcastNotasAlMargen({ className = "w-full max-w-[550px]" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center justify-center p-2 select-none ${className}`}>
      <svg viewBox="0 0 600 600" fill="none" className="w-full h-auto drop-shadow-lg rounded-2xl bg-[#FAF6F0] border border-[#E5D7C3] p-1">
        {/* Notebook Lined Paper Backdrop Pattern */}
        <rect width="600" height="600" rx="14" fill="#FCFAF6" />
        
        {/* Warm crumpled paper shadows/creases */}
        <path d="M 0 100 Q 150 110, 300 90 T 600 110" stroke="#EFE9DC" strokeWidth="1" fill="none" />
        <path d="M 0 320 Q 200 300, 400 330 T 600 310" stroke="#EFE9DC" strokeWidth="1" fill="none" />
        <path d="M 0 510 Q 250 530, 420 500 T 600 520" stroke="#EFE9DC" strokeWidth="1" fill="none" opacity="0.8" />
        
        {/* Horizontal Blue lines representation */}
        <g stroke="#DFF0F5" strokeWidth="1.2">
          {Array.from({ length: 22 }).map((_, idx) => (
            <line key={idx} x1="0" y1={40 + idx * 25} x2="600" y2={40 + idx * 25} />
          ))}
        </g>
        
        {/* Twin vertical red notebook margin lines */}
        <line x1="75" y1="0" x2="75" y2="600" stroke="#FCE8E6" strokeWidth="1.5" />
        <line x1="78" y1="0" x2="78" y2="600" stroke="#FCE8E6" strokeWidth="0.8" />

        {/* Vintage red postage-stamp or polaroid corner attachment clip */}
        <g transform="translate(42, 25) rotate(-15)">
          <path d="M -15 -18 L 15 -18 L 22 20 L -10 24 Z" fill="#C76362" stroke="#AB4E4D" strokeWidth="1" />
          <circle cx="2" cy="2" r="3.5" fill="#FAF6F0" />
        </g>

        {/* Top-Right Decorative Hearts, Pins & Lucky numeric stamp 3697 */}
        <g transform="translate(500, 40)">
          {/* Heart drawing */}
          <path d="M 20 5 C 15 0, 8 2, 8 8 C 8 15, 20 25, 20 25 C 20 25, 32 15, 32 8 C 32 2, 25 0, 20 5 Z" fill="#AB4E4D" opacity="0.9" />
          {/* Numbers 3697 in stamped typewriter style */}
          <g transform="translate(-15, 28)">
            <rect x="0" y="0" width="62" height="24" rx="3" fill="#E6D7C3" opacity="0.4" stroke="#D3C3B1" strokeWidth="0.8" />
            <text x="31" y="17" textAnchor="middle" fill="#AB4E4D" className="text-sm font-bold font-mono tracking-widest">
              3697
            </text>
          </g>
        </g>

        {/* Main Header Title Handwriting (Whiteboard grunge look) */}
        <g transform="translate(300, 115)">
          {/* Underline scribble */}
          <path d="M -180 30 Q -10 25, 170 28 M -130 35 Q 20 31, 140 33" stroke="#C76362" strokeWidth="2.5" strokeLinecap="round" />
          <text 
            x="0" 
            y="-25" 
            textAnchor="middle" 
            fill="#2C241E" 
            className="text-[44px] tracking-wide font-extrabold"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            notas
          </text>
          <text 
            x="0" 
            y="20" 
            textAnchor="middle" 
            fill="#2C241E" 
            className="text-[48px] tracking-wider font-extrabold font-serif"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            al margen
          </text>
          <path d="M 125 -42 L 140 -20 L 150 -55" stroke="#C76362" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>

        {/* Paper airplane flight path */}
        <path d="M 60 180 Q 110 140, 180 180 T 260 170" stroke="#3D3023" strokeWidth="1" strokeDasharray="3 3" fill="none" opacity="0.5" />
        {/* Small folded airplane */}
        <polygon points="55,175 40,183 45,178" fill="none" stroke="#3D3023" strokeWidth="1" />

        {/* Two Host Characters at Table */}
        <g transform="translate(50, 240)">
          {/* Table Background Base */}
          <rect x="-10" y="240" width="520" height="15" rx="5" fill="#3D3023" stroke="#2C241E" strokeWidth="2" />
          
          {/* Left Host: Curly Haired Brunette Girl */}
          <g transform="translate(100, 30)">
            {/* Clothes: green shirt */}
            <path d="M -20 180 C -40 180, -60 215, -60 215 L 75 215 C 75 215, 60 180, 25 180 Z" fill="#768870" stroke="#5C6E56" strokeWidth="2" />
            
            {/* Neck */}
            <rect x="-2" y="150" width="16" height="32" fill="#ECCBB2" />
            
            {/* Crown of Hair (curly silhouette, very full) */}
            <g fill="#2C241E">
              <circle cx="8" cy="85" r="41" />
              <circle cx="-16" cy="72" r="35" />
              <circle cx="28" cy="74" r="33" />
              <circle cx="-28" cy="100" r="30" />
              <circle cx="34" cy="105" r="28" />
              <circle cx="-22" cy="135" r="28" />
              <circle cx="26" cy="138" r="28" />
              <circle cx="-4" cy="55" r="30" />
              <circle cx="-10" cy="155" r="22" />
              <circle cx="16" cy="158" r="22" />
            </g>

            {/* Hand holding mug */}
            <path d="M -5 185 C -15 210, 20 210, 15 185" fill="none" stroke="#ECCBB2" strokeWidth="8" strokeLinecap="round" />
            
            {/* Coffee Mug */}
            <rect x="2" y="190" width="30" height="26" rx="4" fill="#FFFDFB" stroke="#D3C3B1" strokeWidth="1.5" />
            <path d="M 32 195 C 38 195, 38 211, 32 211" fill="none" stroke="#D3C3B1" strokeWidth="2" />
            
            {/* Face */}
            <circle cx="5" cy="115" r="34" fill="#ECCBB2" />
            
            {/* Front curly bangs overlapping face */}
            <g fill="#2C241E">
              <path d="M -28 92 C -15 80, -5 95, -12 105 Z" />
              <path d="M -12 85 C 0 80, 10 95, 2 105 Z" />
              <path d="M 12 88 C 25 80, 32 95, 24 105 Z" />
            </g>

            {/* Eyes, Nose, gorgeous smile with tooth gap */}
            <ellipse cx="-6" cy="112" rx="4" ry="4" fill="#2C241E" />
            <ellipse cx="16" cy="112" rx="4" ry="4" fill="#2C241E" />
            <ellipse cx="-6" cy="110" rx="1.5" ry="1.5" fill="#FAF6F0" />
            <ellipse cx="16" cy="110" rx="1.5" ry="1.5" fill="#FAF6F0" />
            
            {/* Cheeks */}
            <ellipse cx="-16" cy="122" rx="5" ry="3" fill="#DE7877" opacity="0.6" />
            <ellipse cx="23" cy="122" rx="5" ry="3" fill="#DE7877" opacity="0.6" />

            {/* Joyful Animated Smile */}
            <path d="M -5 125 Q 5 140, 17 125" stroke="#2C241E" strokeWidth="2" fill="none" />
            
            {/* Eyebrows */}
            <path d="M -12 103 Q -7 98, -1 103" stroke="#2C241E" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <path d="M 8 103 Q 14 98, 20 103" stroke="#2C241E" strokeWidth="2.5" strokeLinecap="round" fill="none" />

            {/* Left Host Microphone Setup */}
            <g transform="translate(-40, 140)">
              {/* Stand */}
              <line x1="0" y1="75" x2="0" y2="45" stroke="#6B5C50" strokeWidth="3" />
              <line x1="-15" y1="45" x2="15" y2="45" stroke="#6B5C50" strokeWidth="2" />
              {/* Silver mic */}
              <rect x="-8" y="22" width="16" height="23" rx="8" fill="#ECE0D2" stroke="#3D3023" strokeWidth="1.5" />
              <line x1="-8" y1="33" x2="8" y2="33" stroke="#3D3023" strokeWidth="1" />
              
              {/* The Crow/Raven Sitting on the Microphone Arm */}
              <g transform="translate(-21, -11) scale(0.9)">
                {/* Crow Tail */}
                <path d="M -15 30 L -12 40 L -6 32 Z" fill="#1E232A" />
                {/* Body ellipse */}
                <ellipse cx="2" cy="15" rx="15" ry="11" fill="#1E232A" />
                {/* Wing */}
                <path d="M -3 10 C -12 12, -8 24, 6 22 Z" fill="#101317" />
                {/* Head */}
                <circle cx="15" cy="5" r="7.5" fill="#1E232A" />
                {/* Sharp beak */}
                <polygon points="21,3 34,7 21,9" fill="#101317" />
                {/* Small intelligent eye */}
                <circle cx="15" cy="4" r="1.5" fill="#C59B27" />
                <circle cx="15" cy="4" r="0.6" fill="#000" />
                {/* Claws gripping stand */}
                <line x1="-2" y1="26" x2="-2" y2="31" stroke="#101317" strokeWidth="1.5" />
                <line x1="6" y1="26" x2="6" y2="31" stroke="#101317" strokeWidth="1.5" />
              </g>
            </g>
          </g>
          
          {/* Right Host: Friendly Misael speaking with hand gestures */}
          <g transform="translate(300, 30)">
            {/* Teal-blue shirt */}
            <path d="M -25 180 C -55 180, -70 215, -70 215 L 60 215 C 60 215, 55 180, 20 180 Z" fill="#507fa3" stroke="#345c7a" strokeWidth="2" />
            {/* Inner white shirt */}
            <polygon points="-8,180 8,180 0,205" fill="#FFFDFB" />
            
            {/* Neck */}
            <rect x="-6" y="152" width="14" height="30" fill="#ECCBB2" />
            
            {/* Face */}
            <circle cx="1" cy="118" r="32" fill="#ECCBB2" />
            
            {/* Hair: Slick styled dark brown hair cut */}
            <path d="M -33 115 C -35 90, -10 82, 10 86 C 30 89, 35 106, 28 116 C 32 94, 5 90, -18 96 C -28 98, -32 108, -33 115 Z" fill="#2C241E" />
            <path d="M -32 110 Q -10 75, 24 95 Q 35 110, 24 120" stroke="#2C241E" strokeWidth="4" strokeLinecap="round" fill="none" />
            
            {/* Eyes smiling, nose, big expressive talking mouth */}
            <ellipse cx="-8" cy="115" rx="3.5" ry="3.5" fill="#2C241E" />
            <ellipse cx="14" cy="115" rx="3.5" ry="3.5" fill="#2C241E" />
            <path d="M 2 115 L 2 121" stroke="#2C241E" strokeWidth="2.2" strokeLinecap="round" />
            
            {/* Cheeks */}
            <ellipse cx="-16" cy="123" rx="4.5" ry="2.5" fill="#DE7877" opacity="0.5" />
            <ellipse cx="20" cy="123" rx="4.5" ry="2.5" fill="#DE7877" opacity="0.5" />

            {/* Happy talking mouth */}
            <path d="M -10 126 Q 2 143, 14 126 Z" fill="#2C241E" stroke="#2C241E" strokeWidth="1" />
            <path d="M -6 127 Q 2 131, 10 127" fill="#FAF6F0" /> {/* Teeth */}
            
            {/* Left animated speaker hand gesture */}
            <g transform="translate(-75, 175) rotate(-10)">
              <path d="M 0 0 C -15 2, -25 -25, -5 -15" fill="none" stroke="#ECCBB2" strokeWidth="7" strokeLinecap="round" />
              <circle cx="-6" cy="-12" r="3.5" fill="#ECCBB2" />
              <circle cx="-14" cy="-5" r="3" fill="#ECCBB2" />
            </g>

            {/* Right Mic setup */}
            <g transform="translate(45, 140)">
              <line x1="0" y1="75" x2="0" y2="45" stroke="#6B5C50" strokeWidth="3" />
              <line x1="-15" y1="45" x2="15" y2="45" stroke="#6B5C50" strokeWidth="2" />
              <rect x="-8" y="22" width="16" height="23" rx="8" fill="#ECE0D2" stroke="#3D3023" strokeWidth="1.5" />
              <line x1="-8" y1="33" x2="8" y2="33" stroke="#3D3023" strokeWidth="1" />
            </g>
          </g>

          {/* Large open central ancient book on table (Image central piece) */}
          <g transform="translate(145, 195)">
            {/* Cover of book layout */}
            <path d="M -22 45 L 242 45 L 235 5 L -15 5 Z" fill="#8E7C6E" stroke="#54493D" strokeWidth="1.5" />
            {/* Book pages */}
            <path d="M -15 40 Q 50 25, 110 40 Q 170 25, 230 40 L 230 5 Q 170 -10, 110 5 Q 50 -10, -15 5 Z" fill="#FFFDFB" stroke="#2C241E" strokeWidth="1.5" />
            {/* Book spine line division */}
            <line x1="110" y1="5" x2="110" y2="40" stroke="#3D3023" strokeWidth="2" />
            
            {/* Small book ribbons protruding */}
            <path d="M 30 40 L 35 48 L 42 41" fill="#C59B27" />
            <path d="M 180 40 L 185 49 L 192 41" fill="#DE7877" />
            
            {/* Handwritten Quote in the open book: "!Misael, esto no es platino, es oro literario! ☺" */}
            <text x="45" y="16" fill="#3D3023" className="text-[7.5px] font-bold tracking-tight">
              ¡Misael,
            </text>
            <text x="40" y="25" fill="#3D3023" className="text-[7.5px] font-bold tracking-tight">
              esto no es
            </text>
            <text x="40" y="34" fill="#3D3023" className="text-[7.5px] font-bold tracking-tight">
              platino,
            </text>

            <text x="122" y="16" fill="#3D3023" className="text-[7.5px] font-bold tracking-tight">
              es oro
            </text>
            <text x="122" y="25" fill="#C59B27" className="text-[7.5px] font-extrabold tracking-tight">
              literario! ☺
            </text>
            
            {/* Pseudo pages line text */}
            <line x1="122" y1="32" x2="215" y2="32" stroke="#D3C3B1" strokeWidth="0.8" />
            <line x1="122" y1="36" x2="195" y2="36" stroke="#D3C3B1" strokeWidth="0.8" />
          </g>

          {/* Bottom Left decorative element: Ink horn flask */}
          <g transform="translate(10, 195) rotate(-15)">
            <path d="M 0 45 C 5 25, 25 15, 35 30 C 25 35, 10 38, 0 45 Z" fill="#F4EBE3" stroke="#2C241E" strokeWidth="1.5" />
            <rect x="30" y="24" width="8" height="10" rx="1" fill="#6B5C50" />
          </g>

          {/* Bottom Right Sitting Reading Fairy (representing little elf from Image 1 and bottom right of Image 4) */}
          <g transform="translate(435, 140) scale(0.9)">
            {/* Magical butterfly wings */}
            <path d="M -10 10 C -25 -2, -32 15, -15 30" fill="none" stroke="#DE7877" strokeWidth="1.5" />
            <path d="M -15 25 C -25 22, -28 32, -12 36" fill="none" stroke="#DE7877" strokeWidth="1" />
            {/* Wing color fills */}
            <ellipse cx="-16" cy="12" rx="8" ry="6" fill="#FCECEB" opacity="0.8" />
            <ellipse cx="-16" cy="28" rx="6" ry="4" fill="#FCECEB" opacity="0.6" />
            
            {/* Gown */}
            <path d="M -5 32 L -12 55 L 4 55 L -1 32 Z" fill="#8A9C84" />
            {/* Face/curly brown hair */}
            <circle cx="0" cy="18" r="9" fill="#ECCBB2" />
            <path d="M -8 15 C -12 25, -6 34, 0 34 C 6 34, 10 25, 8 15 Z" fill="#3D3023" />
            {/* Wings shining circles */}
            <circle cx="-18" cy="10" r="1.5" fill="#C59B27" />
            {/* Little open book on lap */}
            <path d="M -8 40 Q -5 36, -2 40 L 4 45 L -8 48 Z" fill="#FFFDFB" stroke="#2C241E" strokeWidth="0.8" />
          </g>
        </g>
        
        {/* Floating audio podcast badge */}
        <g transform="translate(300, 545)">
          <rect x="-110" y="-12" width="220" height="24" rx="12" fill="#3D3023" stroke="#C59B27" strokeWidth="1" />
          <text x="0" y="4" textAnchor="middle" fill="#FAF6F0" className="text-[10px] font-bold font-mono tracking-widest uppercase">
            🎙️ EPISODIO ESPECIAL DISPONIBLE
          </text>
        </g>
      </svg>
    </div>
  );
}

