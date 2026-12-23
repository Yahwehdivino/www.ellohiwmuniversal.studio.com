import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  HeartPulse,
  RefreshCw,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { WellnessChatMessage, WellnessFocusArea } from '../../types';

interface WellnessAssistantWidgetProps {
  variant: 'public' | 'panel';
}

interface FocusTabSpec {
  id: WellnessFocusArea;
  labelEs: string;
  labelEn: string;
  promptsEs: string[];
  promptsEn: string[];
}

const FOCUS_TABS: FocusTabSpec[] = [
  {
    id: 'general',
    labelEs: 'Bienestar integral',
    labelEn: 'Holistic Wellness',
    promptsEs: [
      '¿Cómo diseñar una rutina diaria equilibrada entre energía física, calma mental y descanso?',
      '¿Qué hábitos sencillos fortalecen el sistema inmunológico de forma natural?',
      '¿Cómo integrar pausas conscientes durante una jornada laboral intensa?',
    ],
    promptsEn: [
      'How can I build a balanced daily routine for physical energy, mental calm, and rest?',
      'What simple daily habits naturally support overall immune resilience?',
      'How can I integrate restorative mindfulness pauses into a busy workday?',
    ],
  },
  {
    id: 'nutrition',
    labelEs: 'Nutrición curativa',
    labelEn: 'Healing Nutrition',
    promptsEs: [
      '¿Qué alimentos frescos y antiinflamatorios recomiendas para comidas curativas diarias?',
      'Sugiere un menú ligero y nutritivo de un día para recuperar vitalidad',
      '¿Qué infusiones naturales e hidratación apoyan mejor la digestión y energía?',
    ],
    promptsEn: [
      'Which fresh, anti-inflammatory whole foods are ideal for daily healing meals?',
      'Suggest a gentle, nutrient-rich one-day meal plan to support vitality',
      'What natural herbal infusions and hydration habits best support digestion?',
    ],
  },
  {
    id: 'movement',
    labelEs: 'Fisioterapia y movilidad',
    labelEn: 'Movement & Rehab',
    promptsEs: [
      '¿Qué estiramientos suaves matutinos ayudan a recuperar movilidad sin fatiga?',
      '¿Cómo cuidar la postura y aliviar tensión cervical después de estar sentado?',
      'Ideas de caminatas breves y ejercicios respiratorios para retomar actividad física',
    ],
    promptsEn: [
      'What gentle morning stretches help restore mobility without overexertion?',
      'How can I protect posture and ease neck/shoulder tension while working?',
      'Ideas for short restorative walks paired with breathing to rebuild stamina',
    ],
  },
  {
    id: 'mindfulness',
    labelEs: 'Calma emocional',
    labelEn: 'Emotional Calm',
    promptsEs: [
      'Guíame en un ejercicio breve de respiración para reducir la ansiedad en 3 minutos',
      '¿Cómo cultivar gratitud y serenidad emocional en momentos de incertidumbre?',
      'Estrategias prácticas para liberar sobrecarga mental al terminar el día',
    ],
    promptsEn: [
      'Guide me through a 3-minute breathing practice to calm acute stress',
      'How can I nurture emotional serenity and gratitude during challenging weeks?',
      'Practical evening habits to release mental overload after work',
    ],
  },
  {
    id: 'sleep',
    labelEs: 'Sueño reparador',
    labelEn: 'Restorative Sleep',
    promptsEs: [
      '¿Qué rutina nocturna de 30 minutos ayuda a conciliar un sueño profundo?',
      '¿Cómo regular la exposición a pantallas y luz por la noche para descansar mejor?',
      '¿Qué bebidas o cenas ligeras favorecen el descanso nocturno sin pesadez?',
    ],
    promptsEn: [
      'What 30-minute wind-down routine helps support deep, restorative sleep?',
      'How should I adjust evening screen and light habits for better rest?',
      'What light evening snacks or herbal teas support peaceful sleep?',
    ],
  },
  {
    id: 'oncology-support',
    labelEs: 'Apoyo oncológico y familiar',
    labelEn: 'Oncology & Family Care',
    promptsEs: [
      '¿Cómo acompañar emocionalmente con calidez y respeto a una mujer o niño en tratamiento?',
      'Sugerencias suaves de confort, música y alegría cotidiana en procesos de recuperación',
      'Ideas de comidas suaves y apetitosas cuando hay fatiga durante la recuperación',
    ],
    promptsEn: [
      'How can families gently support a woman or child emotionally during treatment?',
      'Simple ideas for comfort, music, and everyday joy during recovery days',
      'Gentle, appetizing meal suggestions when fatigue reduces appetite',
    ],
  },
];

function renderFormattedAssistantText(text: string) {
  const lines = text.split(/\r?\n/);
  const blocks: React.ReactNode[] = [];
  let bulletBuffer: string[] = [];

  const flushBullets = (keyPrefix: string) => {
    if (bulletBuffer.length === 0) return;
    blocks.push(
      <ul key={keyPrefix} className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed">
        {bulletBuffer.map((item, idx) => (
          <li key={`${keyPrefix}-${idx}`}>{item}</li>
        ))}
      </ul>
    );
    bulletBuffer = [];
  };

  lines.forEach((rawLine, index) => {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      flushBullets(`ul-${index}`);
      return;
    }
    const bulletMatch = trimmed.match(/^([-*•]|\d+\.)\s+(.*)$/);
    if (bulletMatch) {
      bulletBuffer.push(bulletMatch[2].replace(/\*\*/g, ''));
    } else {
      flushBullets(`ul-before-${index}`);
      const cleanParagraph = trimmed.replace(/\*\*/g, '');
      blocks.push(
        <p key={`p-${index}`} className="text-sm leading-relaxed">
          {cleanParagraph}
        </p>
      );
    }
  });
  flushBullets('ul-end');

  return <div className="space-y-2">{blocks}</div>;
}

export function WellnessAssistantWidget({ variant }: WellnessAssistantWidgetProps) {
  const { language, t } = useApp();
  const [focusArea, setFocusArea] = useState<WellnessFocusArea>('general');
  const [messages, setMessages] = useState<WellnessChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastPrompt, setLastPrompt] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const feedRef = useRef<HTMLDivElement | null>(null);

  const activeTab = FOCUS_TABS.find((tab) => tab.id === focusArea) || FOCUS_TABS[0];
  const suggestedPrompts = language === 'es' ? activeTab.promptsEs : activeTab.promptsEn;

  useEffect(() => {
    if (!feedRef.current) return;
    feedRef.current.scrollTop = feedRef.current.scrollHeight;
  }, [messages, isLoading]);

  const submitQuery = async (promptText: string, appendUserMessage = true) => {
    const trimmed = promptText.trim();
    if (trimmed.length < 2 || isLoading) return;

    setErrorMessage(null);
    setLastPrompt(trimmed);

    const historyPayload = messages.slice(-8).map((m) => ({
      role: m.role,
      text: m.text,
    }));

    if (appendUserMessage) {
      const userMsg: WellnessChatMessage = {
        id: `usr-${Date.now()}`,
        role: 'user',
        text: trimmed,
        focusArea,
        timestamp: new Date().toLocaleTimeString(language === 'es' ? 'es-ES' : 'en-US', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };
      setMessages((prev) => [...prev, userMsg]);
      setInputValue('');
    }

    setIsLoading(true);
    try {
      const response = await fetch('/api/wellness-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          language,
          focusArea,
          source: variant,
          history: historyPayload,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
      };

      if (!response.ok || !data.reply) {
        setErrorMessage(
          data.error ||
            (language === 'es'
              ? 'No fue posible obtener respuesta del asistente en este momento.'
              : 'Unable to retrieve a response from the assistant right now.')
        );
        return;
      }

      const assistantMsg: WellnessChatMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        text: data.reply,
        focusArea,
        timestamp: new Date().toLocaleTimeString(language === 'es' ? 'es-ES' : 'en-US', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      setErrorMessage(
        language === 'es'
          ? 'Error de conexión con el servidor de bienestar. Verifique la red e inténtelo nuevamente.'
          : 'Connection error reaching the wellness server. Please check your network and retry.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void submitQuery(inputValue, true);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void submitQuery(inputValue, true);
    }
  };

  const handleCopy = async (msg: WellnessChatMessage) => {
    try {
      await navigator.clipboard.writeText(msg.text);
      setCopiedId(msg.id);
      window.setTimeout(() => setCopiedId((curr) => (curr === msg.id ? null : curr)), 2000);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  const handleResetChat = () => {
    setMessages([]);
    setErrorMessage(null);
    setLastPrompt(null);
  };

  return (
    <div
      id={variant === 'public' ? 'asistente-bienestar' : undefined}
      className={`rounded-2xl overflow-hidden surface-card-gold ${
        variant === 'public' ? 'scroll-mt-24' : ''
      }`}
    >
      {/* Top Bar */}
      <div className="p-5 sm:p-7 border-b border-[#061A40]/12 dark:border-[#D99A24]/25 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-[#8A5510] dark:text-[#FFD86A]">
            <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t('wellnessAi.kicker')}</span>
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#061A40] dark:text-[#F7F4E8]">
            {t('wellnessAi.title')}
          </h3>
          <p className="text-sm text-[#2B3D5E] dark:text-[#C9CCD0] leading-relaxed">
            {t('wellnessAi.subtitle')}
          </p>
        </div>

        {messages.length > 0 && (
          <button
            type="button"
            onClick={handleResetChat}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#061A40]/18 dark:border-[#D99A24]/40 bg-[#FCFBF6]/80 dark:bg-[#041330]/80 hover:border-[#D99A24] text-xs font-medium text-[#061A40] dark:text-[#F7F4E8] transition-corporate whitespace-nowrap cursor-pointer self-start lg:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#8A5510] dark:text-[#FFD86A]" aria-hidden="true" />
            <span>{t('wellnessAi.clearChat')}</span>
          </button>
        )}
      </div>

      {/* Focus Area Selector Tabs (Clean Hairline Tabs) */}
      <div className="px-5 sm:px-7 pt-3 border-b border-[#061A40]/10 dark:border-[#D99A24]/20 bg-[#EFECE0]/55 dark:bg-[#041330]/60">
        <div
          role="tablist"
          aria-label={
            language === 'es'
              ? 'Áreas de bienestar y salud integral'
              : 'Holistic health and wellness focus areas'
          }
          className="flex flex-wrap items-center gap-x-5 gap-y-2"
        >
          {FOCUS_TABS.map((tab) => {
            const isSelected = tab.id === focusArea;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setFocusArea(tab.id)}
                className={`pb-3 text-xs sm:text-[13px] font-medium border-b-2 transition-corporate cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'border-[#D99A24] text-[#061A40] dark:text-[#FFD86A]'
                    : 'border-transparent text-[#536480] dark:text-[#C9CCD0] hover:text-[#061A40] dark:hover:text-[#F7F4E8]'
                }`}
              >
                {language === 'es' ? tab.labelEs : tab.labelEn}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Workspace: Conversation Stream + Guided Prompts */}
      <div className="p-5 sm:p-7 space-y-5">
        {/* Conversation Feed */}
        <div
          ref={feedRef}
          aria-live="polite"
          className={`${
            variant === 'panel' ? 'min-h-[300px] max-h-[460px]' : 'min-h-[240px] max-h-[400px]'
          } overflow-y-auto rounded-xl border border-[#061A40]/12 dark:border-[#D99A24]/25 bg-[#FCFBF6]/85 dark:bg-[#041330]/85 p-4 sm:p-5 space-y-4`}
        >
          {messages.length === 0 ? (
            <div className="h-full flex flex-col justify-between gap-5 py-2">
              <div className="flex items-start gap-3.5 max-w-2xl">
                <div className="w-10 h-10 rounded-xl bg-[#06489A] border border-[#D99A24]/60 flex items-center justify-center shrink-0">
                  <HeartPulse className="w-5 h-5 text-[#FFD86A]" aria-hidden="true" />
                </div>
                <div className="space-y-1.5">
                  <p className="font-display text-sm sm:text-base font-semibold text-[#061A40] dark:text-[#F7F4E8]">
                    {language === 'es'
                      ? `Modo activo: ${activeTab.labelEs}`
                      : `Active focus: ${activeTab.labelEn}`}
                  </p>
                  <p className="text-xs sm:text-sm text-[#2B3D5E] dark:text-[#C9CCD0] leading-relaxed">
                    {language === 'es'
                      ? 'Seleccione una consulta sugerida o escriba su pregunta abajo para recibir orientación práctica personalizada.'
                      : 'Choose a suggested question or type your own inquiry below to receive tailored practical wellness guidance.'}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#8A5510] dark:text-[#FFD86A]">
                  {t('wellnessAi.suggestedLabel')}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {suggestedPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      disabled={isLoading}
                      onClick={() => void submitQuery(prompt, true)}
                      className="text-left rounded-xl p-3.5 border border-[#061A40]/12 dark:border-[#D99A24]/30 bg-[#F7F4E8]/85 dark:bg-[#061A40]/90 hover:border-[#D99A24] text-xs leading-relaxed text-[#061A40] dark:text-[#E2E6EE] transition-corporate cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[92%] sm:max-w-[82%] rounded-xl px-4 py-3.5 space-y-2 ${
                      isUser
                        ? 'bg-[#06489A] text-[#F7F4E8] border border-[#D99A24]/50'
                        : 'bg-[#F7F4E8] dark:bg-[#071D46] text-[#061A40] dark:text-[#F7F4E8] border border-[#061A40]/12 dark:border-[#D99A24]/35'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4 text-[11px]">
                      <span
                        className={`font-medium ${
                          isUser ? 'text-[#FFD86A]' : 'text-[#8A5510] dark:text-[#FFD86A]'
                        }`}
                      >
                        {isUser
                          ? language === 'es'
                            ? 'Su consulta'
                            : 'Your inquiry'
                          : 'ELLOHIWM EssenceTech IA'}
                      </span>
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-mono-tabular ${
                            isUser ? 'text-[#C9CCD0]' : 'text-[#536480] dark:text-[#98A9C4]'
                          }`}
                        >
                          {msg.timestamp}
                        </span>
                        {!isUser && (
                          <button
                            type="button"
                            onClick={() => void handleCopy(msg)}
                            aria-label={t('wellnessAi.copy')}
                            className="inline-flex items-center gap-1 text-[11px] text-[#536480] dark:text-[#C9CCD0] hover:text-[#061A40] dark:hover:text-[#FFD86A] cursor-pointer"
                          >
                            {copiedId === msg.id ? (
                              <>
                                <Check className="w-3 h-3 text-[#487A35] dark:text-[#86C46D]" />
                                <span>{t('wellnessAi.copied')}</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span className="hidden sm:inline">{t('wellnessAi.copy')}</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>

                    {isUser ? (
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                    ) : (
                      renderFormattedAssistantText(msg.text)
                    )}
                  </div>
                </div>
              );
            })
          )}

          {isLoading && (
            <div className="flex items-start">
              <div className="rounded-xl px-4 py-3 border border-[#D99A24]/35 bg-[#F7F4E8] dark:bg-[#071D46] text-xs text-[#2B3D5E] dark:text-[#FFD86A] inline-flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>{t('wellnessAi.sending')}</span>
              </div>
            </div>
          )}
        </div>

        {/* Inline Suggested Prompts Strip once chat is active */}
        {messages.length > 0 && !isLoading && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-medium text-[#536480] dark:text-[#98A9C4] mr-1">
              {t('wellnessAi.suggestedLabel')}:
            </span>
            {suggestedPrompts.slice(0, 2).map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => void submitQuery(prompt, true)}
                className="text-left px-3 py-1.5 rounded-lg border border-[#061A40]/15 dark:border-[#D99A24]/30 hover:border-[#D99A24] text-xs text-[#2B3D5E] dark:text-[#E2E6EE] transition-corporate cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        {/* Error Alert (transparently surfaced, never masked) */}
        {errorMessage && (
          <div
            role="alert"
            className="rounded-xl px-4 py-3 border border-red-500/40 bg-red-500/10 text-xs sm:text-sm text-red-700 dark:text-red-200 flex flex-wrap items-center justify-between gap-3"
          >
            <span>{errorMessage}</span>
            {lastPrompt && (
              <button
                type="button"
                onClick={() => void submitQuery(lastPrompt, false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-400/50 hover:bg-red-500/20 text-xs font-medium cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('wellnessAi.retry')}</span>
              </button>
            )}
          </div>
        )}

        {/* Query Form */}
        <form onSubmit={handleFormSubmit} className="space-y-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <label htmlFor={`wellness-ai-input-${variant}`} className="sr-only">
              {t('wellnessAi.placeholder')}
            </label>
            <textarea
              id={`wellness-ai-input-${variant}`}
              rows={2}
              maxLength={1500}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={t('wellnessAi.placeholder')}
              disabled={isLoading}
              className="flex-1 rounded-xl px-4 py-3 text-sm bg-[#FCFBF6] dark:bg-[#041330] border border-[#061A40]/20 dark:border-[#D99A24]/35 text-[#061A40] dark:text-[#F7F4E8] placeholder:text-[#536480]/75 dark:placeholder:text-[#98A9C4]/75 focus:outline-none focus:border-[#D99A24] resize-none"
            />
            <button
              type="submit"
              disabled={isLoading || inputValue.trim().length < 2}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] sm:self-end rounded-xl bg-[#06489A] hover:bg-[#0874D5] disabled:opacity-50 disabled:cursor-not-allowed text-[#F7F4E8] text-xs sm:text-sm font-medium border border-[#D99A24]/60 transition-corporate whitespace-nowrap cursor-pointer"
            >
              <Send className="w-4 h-4 text-[#FFD86A]" aria-hidden="true" />
              <span>{t('wellnessAi.send')}</span>
            </button>
          </div>

          {/* Disclaimer & Character Count */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-[#536480] dark:text-[#98A9C4]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#8A5510] dark:text-[#FFD86A] shrink-0" aria-hidden="true" />
              <span>{t('wellnessAi.disclaimer')}</span>
            </span>
            <span className="font-mono-tabular shrink-0">{inputValue.length} / 1500</span>
          </div>
        </form>
      </div>
    </div>
  );
}
