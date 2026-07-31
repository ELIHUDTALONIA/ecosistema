# Ecosistema Literario

Ecosistema es una experiencia web de lectura, escritura y publicación creativa construida con React, Vite, Express y Gemini. Integra un entorno editorial con feed social, blog, club de lectura, museo interactivo, podcast, tienda de recursos y herramientas de escritura asistida por IA.

## Características principales

- Feed social para publicar notas, comentarios y reposts
- Blog editorial con modo de lectura inmersivo
- Club de lectura con sesiones y tertulias
- Museo interactivo y gamificación de exploración
- Podcast y consola de carga de episodios
- Perfil de autor, portafolio y sistema de monedas internas
- Herramientas de escritura asistida con Gemini para ideas, tramas, personajes y corrección de estilo

## Stack técnico

- React 19 + TypeScript
- Vite para el frontend
- Express para el servidor local y rutas de API
- Tailwind CSS para la capa visual
- Lucide React y Motion para UI/animaciones
- Google GenAI para la integración con Gemini

## Requisitos

- Node.js 18 o superior
- npm 9 o superior

## Instalación

1. Clona el repositorio
2. Instala dependencias:
   ```bash
   npm install
   ```
3. Crea o edita el archivo [.env.local](.env.local) con tu clave de Gemini:
   ```env
   GEMINI_API_KEY=tu_clave_aqui
   ```
4. Inicia el entorno de desarrollo:
   ```bash
   npm run dev
   ```

La aplicación quedará disponible en el puerto 3000 por defecto.

## Scripts disponibles

- `npm run dev` — inicia el servidor de desarrollo
- `npm run build` — compila la app para producción
- `npm run start` — levanta la build generada
- `npm run lint` — valida tipos con TypeScript

## Estructura del proyecto

- `src/` — componentes, estilos y datos de la interfaz
- `src/components/` — módulos principales del ecosistema
- `src/data/` — contenido inicial y datos de ejemplo
- `server.ts` — servidor Express y rutas de IA
- `vite.config.ts` — configuración de Vite

## Integración con Gemini

El servidor expone rutas bajo `/api/workshop/*` para generar:

- ideas creativas
- tramas y estructuras narrativas
- perfiles de personajes
- correcciones de estilo

Si no se define una clave válida de Gemini, la aplicación usa un fallback de simulador para que la demo siga funcionando.

## Despliegue

Para producción se recomienda construir primero:

```bash
npm run build
```

y luego ejecutar:

```bash
npm start
```

## Notas

El proyecto está pensado como una experiencia editorial y narrativa, con un enfoque visual fuerte y una arquitectura modular para extender funcionalidades sin romper el flujo principal.
