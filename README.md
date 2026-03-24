# 🚀 Remote Developer Job Board MVP

Encuentra tu próximo reto profesional en el mundo del desarrollo remoto de la manera más rápida y eficiente posible. Este tablero de ofertas está diseñado por y para desarrolladores que priorizan la autonomía y la flexibilidad laboral.

---

## 🌎 Para Usuarios y Profesionales en Búsqueda de Empleo

### ✨ Beneficios de este Tablero
- **Enfoque 100% Remoto:** Olvídate del ruido. Todas las ofertas filtradas son estrictamente remotas o mediante teletrabajo.
- **20 Perfiles Especializados:** Desde IA y Machine Learning hasta Desarrollo WordPress y Mobile. Cubrimos todo el espectro moderno de tecnología.
- **Información Directa:** Una interfaz minimalista "Developer-Centric" en Modo Oscuro (por defecto) para reducir la fatiga visual.
- **Exportación Amigable:** La tabla de resultados muestra los links completos de las ofertas, perfectos para ser copiados y pegados directamente en tu hoja de cálculo o Excel de seguimiento.

### 🛠️ Cómo Utilizar la Herramienta
1. **Selecciona tu Perfil:** Elige el rol tecnológico que mejor encaja con tus habilidades (ej: Full-Stack Developer, DevOps Engineer, etc.).
2. **Elige tu Seniority:** Filtra por nivel de experiencia (Junior, Mid, Senior).
3. **Busca:** Haz clic en el botón de búsqueda y obtendrás hasta 40 ofertas altamente relevantes recolectadas de LinkedIn, Indeed, Glassdoor y otros portales globales en tiempo real.
4. **Link Directo:** Haz clic en el texto azul de la oferta para ir directo al portal de aplicación oficial.

---

## 🛠️ Technical Documentation (Developer Section)

Esta aplicación es un MVP (Minimum Viable Product) desarrollado con las tecnologías más modernas de la industria, optimizado para alto rendimiento, SEO y una experiencia de usuario fluida.

### 🏗️ Tech Stack Detail
- **Frontend Core:** [Next.js 14+](https://nextjs.org/) (App Router) con **TypeScript** para un desarrollo tipado y seguro.
- **Styling UI:** [Tailwind CSS](https://tailwindcss.com/) & [Shadcn UI](https://ui.shadcn.com/). Componentes de diseño atómico y reutilizables.
- **Asynchronous State Management:** [TanStack Query (React Query) v5](https://tanstack.com/query/latest). Gestión eficiente de estados de carga, caché y re-petición de datos.
- **API Strategy:** Integración con **JSearch API (RapidAPI)** para agregar ofertas de LinkedIn, Glassdoor e Indeed en una sola llamada de baja latencia.
- **Architecture:** API Routes internas de Next.js (`/api/jobs/route.ts`) para manejo seguro de headers y prevención de bloqueos de tipo CORS.

### 🗂️ Project Structure
```text
src/
├── app/
│   ├── api/jobs/      # Backend logic for RapidAPI integration
│   ├── page.tsx       # Main Entry Point
│   └── layout.tsx     # Global Providers (React Query, Theme)
├── components/        # Isolated UI components (Select, Table, etc.)
└── hooks/             # Potential shared logic hooks
```

### ⚙️ Local Setup and Security
Para que la aplicación funcione en tu entorno local con datos reales, requiere una llave de JSearch RapidAPI.

1.  **Clona el repo:** `git clone [URL]`
2.  **Instala dependencias:** `npm install`
3.  **Variables de Entorno:** Crea un archivo `.env.local` en la raíz (Ignorado por Git por seguridad):
    ```env
    RAPIDAPI_KEY=your_private_api_key_from_rapidapi
    ```
4.  **Desarrollo:** `npm run dev`

### 🔒 Security Practices
- **Seguridad de API Keys:** Aplicamos la política de exclusión de `.env*` en el `.gitignore`. Nunca compartas tus llaves en archivos públicos.
- **Server-Side Masking:** Las peticiones a la API externa se realizan desde el servidor (`Next.js route handler`), de modo que el cliente nunca tiene acceso directo a la API Key de RapidAPI ni a los headers sensibles.
- **Hydration Bypass:** Implementado `suppressHydrationWarning` para garantizar compatibilidad con extensiones de navegador tipo Grammarly o traductores en ambientes de SSR.

---
*MVP Desarrollado como una solución ágil para agregación de empleos IT.*
