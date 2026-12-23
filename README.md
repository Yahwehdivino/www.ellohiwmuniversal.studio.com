# JOURNEY ELLOHIWM® — UNIVERSAL ESSENCE CORPORATION

Plataforma web corporativa oficial asociada a **https://www.ellohiwmuniversal.studio.com** (*Squarespace Profile ID: `69ba479c0819913c6e5ab3cd`*).

## Estructura del Proyecto

```text
├── index.html                   # Metadatos SEO, OpenGraph, Twitter Cards y JSON-LD
├── server.ts                    # Servidor Express full-stack (API Gemini + SPA en producción)
├── vite.config.ts               # Compilación Vite, code-splitting y copia de recursos estáticos
├── firebase-applet-config.json  # Configuración del proyecto Firebase (Auth + Firestore)
├── firestore.rules              # Reglas de seguridad basadas en roles (RBAC)
├── public/
│   ├── manifest.webmanifest     # Manifiesto de aplicación web
│   ├── robots.txt               # Reglas de indexación
│   ├── sitemap.xml              # Mapa del sitio oficial
│   └── assets/                  # Emblema corporativo oficial
└── src/
    ├── App.tsx                  # Enrutador público / acceso privado / panel administrativo
    ├── config/                  # Marca, carta institucional, manifiesto, i18n (ES/EN) y datos base
    ├── context/                 # Estado global (idioma, tema, alto contraste, sesión Firebase)
    ├── utils/                   # Motor de audio ambiental Web Audio API (melodías, cuencos, naturaleza)
    └── components/
        ├── public/              # Secciones públicas del portal informativo y reproductor ambiental
        ├── three/               # Fondo 5D y visor 3D WebGL del emblema oficial
        ├── auth/                # Inicio de sesión seguro con Firebase Auth
        └── admin/               # Panel privado modular (CMS, documentos, proyectos, bandeja, ajustes)
```

## Variables de Entorno

Copie `.env.example` y configure las variables requeridas en su entorno de despliegue:

- `GEMINI_API_KEY`: Clave del servidor para el Asistente Virtual de Bienestar (`POST /api/wellness-assistant`).
- `APP_URL`: URL pública de despliegue (por ejemplo, `https://www.ellohiwmuniversal.studio.com`).
- `PORT`: Puerto HTTP del servidor (por defecto `3000`).

## Comandos de Producción

```bash
# 1. Instalar dependencias
npm install

# 2. Verificar tipos TypeScript
npm run lint

# 3. Compilar la plataforma web para producción (genera dist/)
npm run build

# 4. Iniciar el servidor web en producción
NODE_ENV=production npm start
```

## Salud y Verificación

- `GET /api/health` responde con estado JSON (`{ "ok": true, "domain": "www.ellohiwmuniversal.studio.com" }`).
- En producción, el servidor sirve `dist/` con cabeceras de seguridad estándar, caché optimizada para recursos compilados y respaldo SPA para cualquier ruta web.
