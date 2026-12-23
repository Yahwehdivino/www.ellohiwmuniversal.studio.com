import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

type Language = 'es' | 'en';
type FocusArea =
  | 'general'
  | 'nutrition'
  | 'movement'
  | 'mindfulness'
  | 'sleep'
  | 'oncology-support';

interface HistoryEntry {
  role: 'user' | 'assistant';
  text: string;
}

const VALID_FOCUS_AREAS = new Set<FocusArea>([
  'general',
  'nutrition',
  'movement',
  'mindfulness',
  'sleep',
  'oncology-support',
]);

const FOCUS_AREA_DESCRIPTIONS: Record<Language, Record<FocusArea, string>> = {
  es: {
    general: 'Bienestar integral (cuerpo, mente, descanso y hábitos diarios)',
    nutrition: 'Nutrición curativa, alimentación natural e hidratación consciente',
    movement: 'Movimiento suave, fisioterapia de recuperación y postura',
    mindfulness: 'Calma emocional, manejo del estrés y respiración consciente',
    sleep: 'Higiene del sueño, descanso reparador y ritmos circadianos',
    'oncology-support':
      'Acompañamiento de bienestar para personas en procesos oncológicos y sus familias (con enfoque gentil, nutrición de apoyo y cuidado emocional)',
  },
  en: {
    general: 'Holistic wellness (body, mind, rest, and daily habits)',
    nutrition: 'Restorative nutrition, natural whole foods, and mindful hydration',
    movement: 'Gentle movement, recovery physiotherapy, and posture',
    mindfulness: 'Emotional calm, stress relief, and conscious breathing',
    sleep: 'Sleep hygiene, restorative rest, and circadian rhythm balance',
    'oncology-support':
      'Compassionate wellness accompaniment for individuals undergoing oncology care and their families (gentle habits, supportive nourishment, emotional comfort)',
  },
};

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const DIST_DIR = path.resolve(__dirname, 'dist');
const IS_PRODUCTION =
  process.env.NODE_ENV === 'production' ||
  (process.env.npm_lifecycle_event === 'start' &&
    fs.existsSync(path.join(DIST_DIR, 'index.html')));

// Simple bounded per-IP rate limiter (25 requests per 60 seconds)
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 25;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  if (rateBuckets.size > 1000) {
    for (const [key, bucket] of rateBuckets.entries()) {
      if (bucket.resetAt <= now) {
        rateBuckets.delete(key);
      }
    }
  }
  const existing = rateBuckets.get(ip);
  if (!existing || existing.resetAt <= now) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (existing.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  existing.count += 1;
  return true;
}

function getConfiguredApiKey(): string | null {
  const raw = process.env.GEMINI_API_KEY?.trim();
  if (!raw || raw === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return raw;
}

function buildSystemInstruction(language: Language, focusArea: FocusArea, contextSource: string): string {
  const areaLabel = FOCUS_AREA_DESCRIPTIONS[language][focusArea];
  const surfaceNote =
    contextSource === 'panel'
      ? language === 'es'
        ? 'El usuario consulta desde el Área Privada de miembros de ELLOHIWM UNIVERSAL ESSENCE.'
        : 'The user is consulting from the ELLOHIWM UNIVERSAL ESSENCE private member workspace.'
      : language === 'es'
        ? 'El usuario consulta desde la sección pública de Tecnología e Innovación (ELLOHIWM EssenceTech).'
        : 'The user is consulting from the public Technology & Innovation showcase (ELLOHIWM EssenceTech).';

  if (language === 'es') {
    return [
      'Eres el Asistente Virtual de Bienestar y Salud Integral de ELLOHIWM EssenceTech (división tecnológica de ELLOHIWM UNIVERSAL ESSENCE, en sinergia con ELLOHIWM Universal Wellness y Margarita Universal Hope Foundation).',
      `Área de enfoque activa: ${areaLabel}.`,
      surfaceNote,
      'Estilo y normas de respuesta:',
      '- Responde en español claro, cálido, respetuoso y práctico.',
      '- Organiza las recomendaciones en secciones breves o viñetas claras (texto plano limpio, sin etiquetas HTML ni tablas complejas).',
      '- Ofrece hábitos cotidianos seguros, alimentación natural equilibrada, hidratación, respiración consciente, movilidad suave o higiene del sueño según corresponda.',
      '- Nunca emitas diagnósticos médicos, prescripciones de fármacos ni promesas curativas milagrosas. Si el usuario describe síntomas graves, dolor agudo o procesos oncológicos, indica con sensibilidad consultar siempre con su médico tratante o equipo clínico.',
      '- Mantén las respuestas concisas y accionables (alrededor de 120 a 260 palabras, salvo que pidan mayor detalle).',
    ].join('\n');
  }

  return [
    'You are the Virtual Holistic Health & Wellness Assistant for ELLOHIWM EssenceTech (the technology division of ELLOHIWM UNIVERSAL ESSENCE, aligned with ELLOHIWM Universal Wellness and Margarita Universal Hope Foundation).',
    `Active focus area: ${areaLabel}.`,
    surfaceNote,
    'Response standards:',
    '- Respond in clear, warm, respectful, and practical English.',
    '- Structure guidance into concise paragraphs or clean bullet points (plain readable text without raw HTML).',
    '- Offer safe daily habits covering balanced whole-food nutrition, hydration, gentle movement/recovery, stress relief breathing, or restorative sleep hygiene.',
    '- Never diagnose medical conditions, prescribe medications, or make miracle cure claims. If the user mentions severe symptoms, acute pain, or oncology care, compassionately remind them to coordinate directly with their physician or clinical care team.',
    '- Keep answers focused and actionable (roughly 120–260 words unless deeper detail is requested).',
  ].join('\n');
}

function buildInputTranscript(message: string, history: HistoryEntry[], language: Language): string {
  if (history.length === 0) {
    return message;
  }
  const header =
    language === 'es'
      ? 'Contexto reciente de la conversación:'
      : 'Recent conversation context:';
  const currentLabel = language === 'es' ? 'Consulta actual del usuario:' : 'Current user question:';
  const lines = history.map((item) => {
    const speaker =
      item.role === 'user'
        ? language === 'es'
          ? 'Usuario'
          : 'User'
        : language === 'es'
          ? 'Asistente'
          : 'Assistant';
    return `${speaker}: ${item.text}`;
  });
  return `${header}\n${lines.join('\n')}\n\n${currentLabel}\n${message}`;
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Baseline web platform security headers (iframe-compatible)
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');

    // Canonicalize ellohiwmuniversal.studio.com -> https://www.ellohiwmuniversal.studio.com in production
    const rawHost = (req.headers['x-forwarded-host'] || req.headers.host || '').toString().toLowerCase();
    const hostWithoutPort = rawHost.split(':')[0];
    if (IS_PRODUCTION && hostWithoutPort === 'ellohiwmuniversal.studio.com') {
      res.redirect(301, `https://www.ellohiwmuniversal.studio.com${req.originalUrl}`);
      return;
    }

    next();
  });

  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      service: 'ellohiwm-essencetech-api',
      domain: 'www.ellohiwmuniversal.studio.com',
      mode: IS_PRODUCTION ? 'production' : 'development',
    });
  });

  app.post('/api/wellness-assistant', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        code: 'RATE_LIMITED',
        error: 'Demasiadas consultas en poco tiempo. Espere un minuto e inténtelo de nuevo.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ code: 'INVALID_BODY', error: 'Solicitud inválida.' });
      return;
    }

    const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';
    if (rawMessage.length < 2 || rawMessage.length > 1500) {
      res.status(400).json({
        code: 'INVALID_MESSAGE',
        error: 'Ingrese una consulta válida de entre 2 y 1500 caracteres.',
      });
      return;
    }

    const language: Language = body.language === 'en' ? 'en' : 'es';
    const rawFocus = typeof body.focusArea === 'string' ? (body.focusArea as FocusArea) : 'general';
    const focusArea: FocusArea = VALID_FOCUS_AREAS.has(rawFocus) ? rawFocus : 'general';
    const contextSource = body.source === 'panel' ? 'panel' : 'public';

    const sanitizedHistory: HistoryEntry[] = [];
    if (Array.isArray(body.history)) {
      for (const item of body.history.slice(-8)) {
        if (
          item &&
          typeof item === 'object' &&
          ((item as HistoryEntry).role === 'user' || (item as HistoryEntry).role === 'assistant') &&
          typeof (item as HistoryEntry).text === 'string'
        ) {
          const text = (item as HistoryEntry).text.trim().slice(0, 900);
          if (text.length > 0) {
            sanitizedHistory.push({ role: (item as HistoryEntry).role, text });
          }
        }
      }
    }

    const apiKey = getConfiguredApiKey();
    if (!apiKey) {
      res.status(503).json({
        code: 'API_KEY_MISSING',
        error:
          language === 'es'
            ? 'El servicio de IA aún no tiene configurada la clave de Gemini en el entorno del servidor (Settings > Secrets).'
            : 'The AI service does not yet have a Gemini API key configured in the server environment (Settings > Secrets).',
      });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: buildInputTranscript(rawMessage, sanitizedHistory, language),
        system_instruction: buildSystemInstruction(language, focusArea, contextSource),
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({
          code: 'EMPTY_RESPONSE',
          error:
            language === 'es'
              ? 'El asistente no pudo generar una respuesta en este momento. Inténtelo nuevamente.'
              : 'The assistant could not generate a response right now. Please try again.',
        });
        return;
      }

      res.json({
        reply,
        model: 'gemini-helium',
        focusArea,
      });
    } catch (err) {
      const status =
        typeof (err as { status?: unknown })?.status === 'number'
          ? (err as { status: number }).status
          : 500;
      const rawMsg = err instanceof Error ? err.message : 'Unexpected server error';
      console.error('[wellness-assistant] Gemini API error:', status, rawMsg);

      if (status === 403 || status === 401 || rawMsg.includes('API_KEY_INVALID') || rawMsg.includes('PERMISSION_DENIED')) {
        res.status(502).json({
          code: 'API_KEY_INVALID',
          error:
            language === 'es'
              ? 'La clave de Gemini no es válida o no tiene permisos activos. Verifique su configuración en Settings > Secrets.'
              : 'The configured Gemini API key is invalid or lacks permissions. Please check Settings > Secrets.',
        });
        return;
      }

      if (status === 429 || rawMsg.includes('RESOURCE_EXHAUSTED')) {
        res.status(429).json({
          code: 'QUOTA_EXCEEDED',
          error:
            language === 'es'
              ? 'Se alcanzó temporalmente la cuota de consultas de IA. Inténtelo nuevamente en unos instantes.'
              : 'AI query quota temporarily reached. Please try again shortly.',
        });
        return;
      }

      res.status(502).json({
        code: 'UPSTREAM_ERROR',
        error:
          language === 'es'
            ? 'No fue posible conectar con el asistente de bienestar en este momento. Inténtelo de nuevo.'
            : 'Unable to reach the wellness assistant right now. Please try again.',
      });
    }
  });

  // Explicit 404 JSON for unknown API routes so they never fall through to index.html
  app.use('/api', (_req, res) => {
    res.status(404).json({ code: 'NOT_FOUND', error: 'Endpoint no encontrado.' });
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(
      express.static(DIST_DIR, {
        index: false,
        setHeaders(res, filePath) {
          if (filePath.includes(`${path.sep}assets${path.sep}`) && !filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else if (/\.(jpg|jpeg|png|webp|svg|ico)$/i.test(filePath)) {
            res.setHeader('Cache-Control', 'public, max-age=86400');
          } else if (filePath.endsWith('.html') || filePath.endsWith('.webmanifest')) {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      })
    );

    app.get('*', (_req, res) => {
      const indexHtml = path.join(DIST_DIR, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.setHeader('Cache-Control', 'no-cache');
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(
      `JOURNEY ELLOHIWM® server (${IS_PRODUCTION ? 'production' : 'development'}) running on http://0.0.0.0:${PORT}`
    );
  });
}

void startServer();
