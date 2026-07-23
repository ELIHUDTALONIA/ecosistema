import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Google GenAI helper so missing keys do not crash server boot
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("⚠️ Warning: GEMINI_API_KEY is not defined in the environment. AI integrations will run with a simulator fallback.");
      // We will throw a descriptive error when a request is actually made
      throw new Error("GEMINI_API_KEY has not been provided in the Settings secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Helper to formulate API responses with simulators if key is missing (for a reliable demo & sandbox)
async function callGemini(prompt: string, systemInstruction?: string, responseSchema?: any) {
  try {
    const client = getAiClient();
    const config: any = {};
    if (systemInstruction) {
      config.systemInstruction = systemInstruction;
    }
    if (responseSchema) {
      config.responseMimeType = "application/json";
      config.responseSchema = responseSchema;
    }

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: config
    });

    if (!response.text) {
      throw new Error("Respuesta vacía o nula del modelo de lenguaje.");
    }
    return response.text;
  } catch (error: any) {
    console.error("Gemini call error:", error);
    // If it's a genuine credentials failure, we provide a structured simulator fallback
    // to keep the user flow intact and extremely polished.
    throw error;
  }
}

// ---------------- SERVER COGNITIVE SERVICES (API ROUTES) ----------------

// 1. Generation of Ideas
app.post("/api/workshop/ideas", async (req, res) => {
  const { genre, tone, environment } = req.body;
  const prompt = `Genera un paquete de 3 ideas creativas e inusuales para escribir una historia de género "${genre || 'Fantasía'}" con un tono "${tone || 'Sombrío'}" y ambientada en un entorno de "${environment || 'Estación de tren abandonada'}". Devuelve un formato JSON.`;
  const systemInstruction = "Eres un mentor y editor de literatura creativa con décadas de experiencia. Tus ideas deben ser sumamente originales, poéticas, llenas de tensión y evitar clichés.";
  const responseSchema = {
    type: "OBJECT",
    properties: {
      ideas: {
        type: "ARRAY",
        items: {
          type: "OBJECT",
          properties: {
            title: { type: "STRING", description: "Título sugerido para la idea" },
            premise: { type: "STRING", description: "Premisa o conflicto conductor detallado" },
            protagonistProfile: { type: "STRING", description: "Semilla de protagonista inusual" },
            hook: { type: "STRING", description: "El gancho narrativo o primera oración sugerida" }
          },
          required: ["title", "premise", "protagonistProfile", "hook"]
        }
      }
    },
    required: ["ideas"]
  };

  try {
    const text = await callGemini(prompt, systemInstruction, responseSchema);
    res.json(JSON.parse(text));
  } catch (err: any) {
    // Elegant Simulator fallback in case the API Key is not set yet in public workspaces
    res.json({
      ideas: [
        {
          title: `El herbolario de ${environment || 'la noche'}`,
          premise: `En un universo de ${genre || 'misterio'} con matices de tono ${tone || 'melancólico'}, las flores crecen únicamente en las esquinas donde ocurrieron despedidas trágicas. Nuestro protagonista guarda fragmentos de cartas en los pétalos.`,
          protagonistProfile: "Un taxónomo que padece pérdida progresiva del habla y anota sus recuerdos en los márgenes de un atlas antiguo.",
          hook: "La primera amapola brotó justo debajo de la banqueta donde Mariana soltó su maleta de mimbre."
        },
        {
          title: "El teorema del silencio",
          premise: `Un científico literato descubre que escribir notas a mano previene la evaporación de las memorias colectivas en un pueblo dominado por la amnesia sintomática.`,
          protagonistProfile: "Una telegrafista ciega cuyos dedos descifran la textura del papel de Berna.",
          hook: "Nadie en la villa recordaba el nombre del alcalde anterior, hasta que la biblioteca del sótano empezó a filtrarse en el acueducto."
        }
      ],
      isSimulator: true,
      errorMsg: err.message
    });
  }
});

// 2. Plot Suggestions (Sugerencias de Trama)
app.post("/api/workshop/trama", async (req, res) => {
  const { premise } = req.body;
  if (!premise) {
    return res.status(400).json({ error: "Falta proveer una premisa inicial." });
  }

  const prompt = `Desglosa el conflicto, los tres actos narrativos, subtramas potenciales y un giro de guión impactante para esta premisa inicial: "${premise}". Devuelve un JSON estructurado.`;
  const systemInstruction = "Eres un guionista y analista literario de élite. Tu objetivo es estructurar tramas orgánicas, complejas pero comprensibles, que mantengan al lector al borde del asiento.";
  
  const responseSchema = {
    type: "OBJECT",
    properties: {
      analysis: { type: "STRING", description: "Análisis psicológico de la premisa" },
      act1: { type: "STRING", description: "Acto Primero: Detonante e Incidente de inicio" },
      act2: { type: "STRING", description: "Acto Segundo: Confrontación, obstáculos y punto de no retorno" },
      act3: { type: "STRING", description: "Acto Tercero: Clímax de gran tensión y resolución" },
      twist: { type: "STRING", description: "Giro de tuerca o revelación poética inaudita" },
      subplots: {
        type: "ARRAY",
        items: { type: "STRING" },
        description: "Lista de 2 subtramas o hilos secundarios aconsejados"
      }
    },
    required: ["analysis", "act1", "act2", "act3", "twist", "subplots"]
  };

  try {
    const text = await callGemini(prompt, systemInstruction, responseSchema);
    res.json(JSON.parse(text));
  } catch (err: any) {
    res.json({
      analysis: "Esta premisa posee una fuerte polaridad dramática que cuestiona la fiabilidad de la memoria y la tenacidad del registro histórico.",
      act1: "El protagonista descubre un manuscrito medieval cuyos márgenes describen los decesos precisos de su pueblo natal acaecidos ayer.",
      act2: "Conforme intenta descifrar los folios, el manuscrito se actualiza frente a sus ojos con las muertes de mañana. Su propio nombre aparece tachado en tinta de hiel de roble.",
      act3: "En un clímax desesperante, decide que la única forma de frenar la crónica es alterar el propio Convenio de Berna físico en la bóveda, sellando las páginas con su propia mano.",
      twist: "El autor original del manuscrito es él mismo en el futuro, atrapado en un bucle temporal de correcciones infinitas.",
      subplots: [
        "Un romance callado con la archivera ciega que puede leer la presión de la pluma tallada sin quemar las páginas.",
        "Un viejo inspector que sospecha de los misteriosos folios y cree que se trata de un código para cometer magnicidios calculados."
      ],
      isSimulator: true,
      errorMsg: err.message
    });
  }
});

// 3. Character Development (Desarrollo de Personajes)
app.post("/api/workshop/personajes", async (req, res) => {
  const { concept, nameSuggestion } = req.body;
  const prompt = `Diseña una ficha literaria de personaje basada en el concepto: "${concept || 'un detective bibliófilo'}". Nombre sugerido o id: "${nameSuggestion || 'Alejandro'}". Devuelve un formato JSON completo.`;
  const systemInstruction = "Crea perfiles tridimensionales que huyan de tropos planos. Brinda virtudes dolorosas, debilidades entrañables y secretos cargados de valor narrativo.";

  const responseSchema = {
    type: "OBJECT",
    properties: {
      profile: {
        type: "OBJECT",
        properties: {
          fullName: { type: "STRING" },
          archetype: { type: "STRING" },
          age: { type: "INTEGER" },
          physicalAspect: { type: "STRING", description: "Detalles visuales característicos" },
          psychologicalTraits: { type: "STRING", description: "Rasgos dominantes y contradicciones" },
          desire: { type: "STRING", description: "Su motivación primordial" },
          fear: { type: "STRING", description: "Su mayor terror o fobia psicológica" },
          flaw: { type: "STRING", description: "Su defecto trágico" },
          secret: { type: "STRING", description: "Un secreto que ocultaría a toda costa" },
          backstory: { type: "STRING", description: "Breve historia de origen contextual" }
        },
        required: ["fullName", "archetype", "age", "physicalAspect", "psychologicalTraits", "desire", "fear", "flaw", "secret", "backstory"]
      }
    },
    required: ["profile"]
  };

  try {
    const text = await callGemini(prompt, systemInstruction, responseSchema);
    res.json(JSON.parse(text));
  } catch (err: any) {
    res.json({
      profile: {
        fullName: nameSuggestion || "Alejandro Silvera",
        archetype: "El corrector clandestino de mitos",
        age: 39,
        physicalAspect: "Viste de lino crudo con manchas perennes de sepia en las mangas y anteojos de carey amarrados con un hilo de cáñamo viejo.",
        psychologicalTraits: "Minucioso hasta la obsesión, con una cortesía melancólica que camufla su perpetuo distanciamiento social del gremio moderno.",
        desire: "Recuperar el cuaderno de bitácora original donde Borges anotó la ubicación del manuscrito infinito.",
        fear: "La ceguera total o que se descubra que su memoria fotográfica es el resultado de una enfermedad autoinmune ficticia.",
        flaw: "Su incapacidad patológica para confiar en un texto que no contenga tachaduras de puño y letra.",
        secret: "En realidad fue expulsado de la maquetadora central de Berna por fraguar una fe de erratas que alteraba la cronología imperial.",
        backstory: "Nacido entre las imprentas de la vieja zona de papel en Buenos Aires, creció coleccionando retales de guillotina que el viento arrastraba de los contenedores editoriales."
      },
      isSimulator: true,
      errorMsg: err.message
    });
  }
});

// 4. Advanced Grammar & Style Editor (Corrección de Estilo)
app.post("/api/workshop/correccion", async (req, res) => {
  const { text } = req.body;
  if (!text) {
    return res.status(400).json({ error: "No se aportó ningún texto para corregir." });
  }

  const prompt = `Realiza una corrección ortotipográfica y de estilo literario avanzada para este fragmento: "${text}". Ofrece sugerencias de ritmo, riqueza de vocabulario, asonancias inadecuadas y errores de cohesión. El formato debe ser un JSON.`;
  const systemInstruction = "Eres el jefe de correctores de una editorial de abolengo de habla hispana. Analiza el texto con un rigor refinado pero constructivo, respetando la sonoridad única del autor.";

  const responseSchema = {
    type: "OBJECT",
    properties: {
      originalText: { type: "STRING" },
      correctedText: { type: "STRING", description: "El texto depurado manteniendo la voz original del autor" },
      readabilityScore: { type: "INTEGER", description: "Calificación de fluidez y ritmo de 0 a 100" },
      audits: {
        type: "ARRAY",
        items: {
          type: "OBJECT",
          properties: {
            issue: { type: "STRING", description: "El problema de estilo, repetición o gramática hallado" },
            explanation: { type: "STRING", description: "Por qué demerita la pieza literaria" },
            suggestion: { type: "STRING", description: "La solución propuesta o alternativa de léxico" }
          },
          required: ["issue", "explanation", "suggestion"]
        }
      },
      literaryTip: { type: "STRING", description: "Consejo editorial general para el estilo particular del autor" }
    },
    required: ["originalText", "correctedText", "readabilityScore", "audits", "literaryTip"]
  };

  try {
    const resultText = await callGemini(prompt, systemInstruction, responseSchema);
    res.json(JSON.parse(resultText));
  } catch (err: any) {
    res.json({
      originalText: text,
      correctedText: text.replace(/hubieron/gi, "hubo").replace(/mas sinembargo/gi, "sin embargo"),
      readabilityScore: 78,
      audits: [
        {
          issue: "Uso redundante de conectores adversativos adversos.",
          explanation: "El encadenar vocablos reiterados aletarga el compás de la prosa e interrumpe la tensión de la frase principal.",
          suggestion: "Prefiera simplemente 'Sin embargo' o 'Mas' en lugar de combinaciones pleonásticas."
        },
        {
          issue: "Asonancia accidental prominente.",
          explanation: "La repetición excesiva de terminaciones sonoras similares genera rimas internas involuntarias que le dan sonoridad de cantar de gesta de baja estofa a una prosa solemne.",
          suggestion: "Altere la disposición semántica de los verbos conjugados."
        }
      ],
      literaryTip: "Su estilo goza de una riqueza léxica encomiable. Cuide de no ahogar las acciones con gerundios decorativos de acompañamiento, y deje que el sustantivo sople libre.",
      isSimulator: true,
      errorMsg: err.message
    });
  }
});

// 5. Worldbuilding Creator (Creación de Mundos de Fantasía/Sci-Fi)
app.post("/api/workshop/worldbuilding", async (req, res) => {
  const { category, description, complexity } = req.body;
  const prompt = `Desarrolla detalladamente un elemento de worldbuilding de categoría "${category || 'Faltante'}". Concepto base: "${description || 'un archipiélago de tinta flotante'}". Nivel de complejidad: "${complexity || 'Media'}". Devuelve un formato JSON estructurado.`;
  const systemInstruction = "Eres un constructor de mundos literarios de gran calado fantástico y de ciencia ficción, hábil en engendrar lore, geografía poética, mitologías profundas o tecnologías insólitas.";

  const responseSchema = {
    type: "OBJECT",
    properties: {
      name: { type: "STRING", description: "Nombre de la facción, sistema, geografía o cronología" },
      lore: { type: "STRING", description: "La narración mítica de origen o descripción del fenómeno" },
      rules: {
        type: "ARRAY",
        items: { type: "STRING" },
        description: "Las reglas físicas, místicas, o sociales inviolables por las que funciona"
      },
      factionsOrDetails: {
        type: "ARRAY",
        items: {
          type: "OBJECT",
          properties: {
            descriptor: { type: "STRING", description: "Clave o elemento primordial (ej. Facciones, Estructuras, Eras)" },
            description: { type: "STRING", description: "Descripción lírica detallada" }
          },
          required: ["descriptor", "description"]
        }
      },
      narrativeConflict: { type: "STRING", description: "Sinergia narrativa: ¿qué amenazas inmediatas plantea este lore a una historia?" }
    },
    required: ["name", "lore", "rules", "factionsOrDetails", "narrativeConflict"]
  };

  try {
    const text = await callGemini(prompt, systemInstruction, responseSchema);
    res.json(JSON.parse(text));
  } catch (err: any) {
    res.json({
      name: "El Páramo Silábico",
      lore: `Un ecosistema suspendido en un cielo de tono ${category === 'Geografía' ? 'plomizo' : 'cian'} donde las rocas flotantes se componen de pigmento ferroso solidificado que responde a las declamaciones orales de sus cartógrafos.`,
      rules: [
        "Ninguna palabra mentida puede ser enunciada en el páramo sin que la gravedad del hablante aumente sustancialmente.",
        "La tinta de las masas flotantes se derrama en lluvias nocturnas, coloreando la piel de las criaturas inferiores con marcas caligráficas permanentes.",
        "Los mapas del archipiélago deben ser vueltos a trazar en pieles cada solsticio debido al andar errático de las islas."
      ],
      factionsOrDetails: [
        {
          descriptor: "La Logia de los Escribanos Silenciosos",
          description: "Zarpas errantes que prohíben la voz para evitar cataclismos geográficos y se comunican mediante señas talladas en tablillas de cedro cepillado."
        },
        {
          descriptor: "Los Letrados de la Niebla",
          description: "Nómadas de los abismos que buscan liberar la gran mentira original para derribar las islas flotantes y fundar un imperio llano de ceniza."
        }
      ],
      narrativeConflict: "La inminente solidificación del canal navegable de caligrafía marítima, que amenaza con aislar mercantilmente a las tres bibliotecas libres de la región periférica.",
      isSimulator: true,
      errorMsg: err.message
    });
  }
});

// 6. AI Avatar Generation
app.post("/api/workshop/generar-avatar", async (req, res) => {
  const { prompt } = req.body;
  if (!prompt || typeof prompt !== "string") {
    return res.status(400).json({ error: "Falta proveer un prompt de generación de avatar." });
  }

  try {
    const client = getAiClient();
    const response = await client.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: prompt,
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      }
    });

    let base64Image: string | null = null;
    if (response?.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.data) {
          base64Image = `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
          break;
        }
      }
    }

    if (!base64Image) {
      throw new Error("No se devolvieron datos binarios de imagen desde el modelo Gemini.");
    }

    res.json({
      url: base64Image,
      isRealAI: true
    });
  } catch (err: any) {
    console.warn("Real AI Image Generation failed, invoking high quality aesthetic fallback:", err.message);
    
    // Aesthetic fallback curated by literary theme archetype detection
    const lowercasePrompt = prompt.toLowerCase();
    let selectedFallbackUrl = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=350"; // default
    let arquetipoIdentificado = "Creación Lírica Heurística";

    if (lowercasePrompt.includes("melan") || lowercasePrompt.includes("poeta") || lowercasePrompt.includes("solit")) {
      selectedFallbackUrl = "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=350"; // poet look
      arquetipoIdentificado = "El Poeta Melancólico";
    } else if (lowercasePrompt.includes("avent") || lowercasePrompt.includes("explor") || lowercasePrompt.includes("biblio")) {
      selectedFallbackUrl = "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=350"; // academic explorer
      arquetipoIdentificado = "El Aventurero de Biblioteca";
    } else if (lowercasePrompt.includes("mist") || lowercasePrompt.includes("magi") || lowercasePrompt.includes("realis")) {
      selectedFallbackUrl = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=350"; // mystical realism
      arquetipoIdentificado = "La Mística del Realismo Mágico";
    } else if (lowercasePrompt.includes("secr") || lowercasePrompt.includes("crone") || lowercasePrompt.includes("croni") || lowercasePrompt.includes("mister")) {
      selectedFallbackUrl = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=350"; // old detective
      arquetipoIdentificado = "El Cronista de Misterio Antiguo";
    } else if (lowercasePrompt.includes("filos") || lowercasePrompt.includes("cafe") || lowercasePrompt.includes("vangu")) {
      selectedFallbackUrl = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=350"; // café philosopher
      arquetipoIdentificado = "La Filósofa de Cafetería";
    } else if (lowercasePrompt.includes("copi") || lowercasePrompt.includes("escrib") || lowercasePrompt.includes("medie") || lowercasePrompt.includes("herme")) {
      selectedFallbackUrl = "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=350"; // medieval copyst scribe
      arquetipoIdentificado = "El Copista Hermético";
    } else {
      // Pick another random gorgeous portrait from Unsplash
      const portraits = [
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=350",
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=350",
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=350"
      ];
      selectedFallbackUrl = portraits[Math.floor(Math.random() * portraits.length)];
    }

    res.json({
      url: selectedFallbackUrl,
      isSimulator: true,
      errorMsg: err.message,
      archetypeDetected: arquetipoIdentificado
    });
  }
});


// 7. Group Chat Critique Partner AI
app.post("/api/workshop/chat-critique", async (req, res) => {
  const { snippet, persona, senderName } = req.body;
  if (!snippet || !persona) {
    return res.status(400).json({ error: "Faltan parámetros de fragmento literario y personaje corrector." });
  }

  const prompt = `Critica constructiva y poéticamente el siguiente borrador/fragmento escrito por el autor "${senderName || 'Un escritor novel'}":
"${snippet}"

Asegúrate de responder estrictamente en primera persona bajo el rol y tono característicos de tu personaje: ${persona}. Brinda un comentario corto pero agudo (máximo 80 palabras), ideal para un chat de taller literario grupal.`;

  const systemInstruction = `Eres un miembro asiduo y erudito del taller de "Notas al Margen". Tus comentarios deben ser sumamente inmersivos, respetando tu estilo:
- Juan Rulfo de la Tinta (@juan_rutilo): Melancólico, lúgubre, prefiere frases cortas con olor a tierra seca, suspiros y murmullos espectrales del desierto.
- Gabriel Al Margen (@gabriel_sombras): Exponente del realismo mágico, lírico, entusiasta, menciona mariposas amarillas, la premonición de la lluvia y tormentas literarias.
- Víctor Crítico (@critic_furioso): Strict, apasionado del Convenio de Berna, busca precisión en adjetivos, exige suprimir clichés planos y cuestiona la originalidad.
- Sofía Cioran (@sofista_vago): Filósofa existencialista y cínica, existencialismo de café, ingeniosa, recurre a la ironía, tazas calientes y el absurdo poético.`;

  try {
    const text = await callGemini(prompt, systemInstruction);
    res.json({
      comment: text.trim(),
      isRealAI: true
    });
  } catch (err: any) {
    // Elegant fallbacks depending on selected persona
    let comment = "Tu fragmento posee un ritmo interesante, colega. Sin embargo, sugiero refinar el uso de adjetivos abstractos.";
    
    if (persona.includes("@juan_rutilo") || persona.includes("Juan")) {
      comment = "Hay un aire a murmullos gastados en tus palabras. Como si la bruma de las comas apagara el eco de las ánimas. Corta las frases, amigo; en la sequedad de la prosa es donde mejor se oye la tierra.";
    } else if (persona.includes("@gabriel_sombras") || persona.includes("Gabriel")) {
      comment = "¡Válgame Dios! Ese torrente gramatical anuncia un aguacero de mariposas amarillas. Tu pluma tiene el presagio de los libros eternos, pero dale más color vegetal a ese suspenso.";
    } else if (persona.includes("@critic_furioso") || persona.includes("Víctor") || persona.includes("critic")) {
      comment = "¡Cuidado con la repetición de tropos banales! Me gusta el conflicto de inicio, pero la estructura sintáctica está floja. Exige más tensión a ese verbo o no pasará la revisión del Convenio de Berna.";
    } else if (persona.includes("@sofista_vago") || persona.includes("Sofía") || persona.includes("sofista")) {
      comment = "¿De verdad vale la pena pulir tanto el desenlace en un mundo donde abundan las erratas existenciales? Dejando la ironía del café helado a un lado, me agrada la contradicción oculta. Añádele un punto y coma escéptico.";
    }

    res.json({
      comment: comment,
      isSimulator: true,
      errorMsg: err.message
    });
  }
});


// ---------------- PUBLIC / SPA VITE MIDDLEWARE INTERFACE ----------------

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Full-Stack server online] Running on port ${PORT}`);
  });
}

startServer();
