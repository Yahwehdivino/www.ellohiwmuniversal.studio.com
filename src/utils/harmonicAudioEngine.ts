export type NatureSoundType = 'none' | 'ocean' | 'river' | 'rain';
export type AmbientTrackCategory = 'harmonic' | 'bowls' | 'nature';
export type AmbientTrackMode = 'harmonic' | 'bowls' | 'ocean' | 'river' | 'rain';

export interface AmbientMelodyTrack {
  id: string;
  index: string;
  category: AmbientTrackCategory;
  mode: AmbientTrackMode;
  bowlStyle?: 'bronze' | 'crystal' | 'temple';
  titleEs: string;
  titleEn: string;
  tuningLabel: string;
  moodEs: string;
  moodEn: string;
  divisionRef: string;
  padFrequencies: number[];
  melodyScale: number[];
  arpeggioPattern: number[];
  stepIntervalMs: number;
  baseCutoffHz: number;
  reverbFeedback: number;
}

export const AMBIENT_MELODY_TRACKS: AmbientMelodyTrack[] = [
  {
    id: 'aurum-sanctuary',
    index: '01',
    category: 'harmonic',
    mode: 'harmonic',
    titleEs: 'Santuario Áureo',
    titleEn: 'Golden Sanctuary',
    tuningLabel: '432 Hz',
    moodEs: 'Serenidad y calma',
    moodEn: 'Serenity & calm',
    divisionRef: 'Universal Wellness',
    padFrequencies: [171.56, 257.34, 343.12, 432.0],
    melodyScale: [343.12, 385.14, 432.0, 514.68, 577.71, 686.24, 770.28, 864.0],
    arpeggioPattern: [0, 2, 4, 5, 3, 2, 6, 4, 1, 3, 5, 7],
    stepIntervalMs: 3100,
    baseCutoffHz: 680,
    reverbFeedback: 0.44,
  },
  {
    id: 'celestial-bloom',
    index: '02',
    category: 'harmonic',
    mode: 'harmonic',
    titleEs: 'Flor Celestial',
    titleEn: 'Celestial Bloom',
    tuningLabel: '528 Hz',
    moodEs: 'Armonía y bienestar',
    moodEn: 'Harmony & well-being',
    divisionRef: 'Divine Maison',
    padFrequencies: [132.0, 198.0, 264.0, 330.0],
    melodyScale: [264.0, 297.0, 330.0, 396.0, 495.0, 528.0, 594.0, 660.0],
    arpeggioPattern: [0, 2, 5, 3, 4, 5, 7, 6, 3, 2, 5, 0],
    stepIntervalMs: 2650,
    baseCutoffHz: 840,
    reverbFeedback: 0.48,
  },
  {
    id: 'miracles-hearth',
    index: '03',
    category: 'harmonic',
    mode: 'harmonic',
    titleEs: 'Luz de Esperanza',
    titleEn: 'Light of Hope',
    tuningLabel: '396 Hz',
    moodEs: 'Compasión y paz',
    moodEn: 'Compassion & peace',
    divisionRef: 'Margarita Hope Foundation',
    padFrequencies: [99.0, 148.5, 198.0, 247.5],
    melodyScale: [198.0, 222.75, 247.5, 297.0, 371.25, 396.0, 445.5, 495.0],
    arpeggioPattern: [0, 3, 2, 5, 4, 3, 6, 5, 2, 1, 3, 0],
    stepIntervalMs: 3450,
    baseCutoffHz: 560,
    reverbFeedback: 0.46,
  },
  {
    id: 'aeterlum-horizon',
    index: '04',
    category: 'harmonic',
    mode: 'harmonic',
    titleEs: 'Horizonte Aeterlum',
    titleEn: 'Aeterlum Horizon',
    tuningLabel: '639 Hz',
    moodEs: 'Claridad y enfoque',
    moodEn: 'Clarity & focus',
    divisionRef: 'ELLOHIWM Aeterlum',
    padFrequencies: [146.83, 220.0, 293.66, 329.63],
    melodyScale: [293.66, 329.63, 349.23, 440.0, 523.25, 587.33, 639.0, 783.99],
    arpeggioPattern: [0, 3, 5, 6, 4, 3, 1, 5, 7, 6, 3, 2],
    stepIntervalMs: 2900,
    baseCutoffHz: 760,
    reverbFeedback: 0.5,
  },
  {
    id: 'tibetan-temple-bowls',
    index: '05',
    category: 'bowls',
    mode: 'bowls',
    bowlStyle: 'bronze',
    titleEs: 'Cuencos Tibetanos · Templo',
    titleEn: 'Tibetan Bowls · Deep Temple',
    tuningLabel: '174 Hz',
    moodEs: 'Resonancia profunda y descanso',
    moodEn: 'Deep bronze resonance & rest',
    divisionRef: 'Universal Wellness',
    padFrequencies: [108.0, 174.0],
    melodyScale: [174.0, 216.0, 256.0, 288.0, 324.0, 384.0],
    arpeggioPattern: [0, 2, 1, 4, 3, 0, 5, 2],
    stepIntervalMs: 6200,
    baseCutoffHz: 520,
    reverbFeedback: 0.58,
  },
  {
    id: 'crystal-quartz-bowls',
    index: '06',
    category: 'bowls',
    mode: 'bowls',
    bowlStyle: 'crystal',
    titleEs: 'Cuencos de Cuarzo y Luz',
    titleEn: 'Crystal Quartz Bowls',
    tuningLabel: '432 Hz',
    moodEs: 'Equilibrio y meditación',
    moodEn: 'Balance & meditation',
    divisionRef: 'Universal Wellness',
    padFrequencies: [144.0, 216.0],
    melodyScale: [216.0, 256.87, 288.0, 324.0, 385.14, 432.0],
    arpeggioPattern: [0, 3, 2, 5, 4, 1, 3, 0],
    stepIntervalMs: 5600,
    baseCutoffHz: 680,
    reverbFeedback: 0.6,
  },
  {
    id: 'dawn-sound-bath',
    index: '07',
    category: 'bowls',
    mode: 'bowls',
    bowlStyle: 'temple',
    titleEs: 'Baño Sonoro del Alba',
    titleEn: 'Dawn Sound Bath',
    tuningLabel: '528 Hz',
    moodEs: 'Renovación y bienestar profundo',
    moodEn: 'Renewal & deep well-being',
    divisionRef: 'ELLOHIWM Aeterlum',
    padFrequencies: [132.0, 198.0],
    melodyScale: [198.0, 264.0, 297.0, 330.0, 396.0, 528.0],
    arpeggioPattern: [0, 1, 3, 4, 2, 5, 4, 1],
    stepIntervalMs: 6500,
    baseCutoffHz: 600,
    reverbFeedback: 0.62,
  },
  {
    id: 'ocean-waves',
    index: '08',
    category: 'nature',
    mode: 'ocean',
    titleEs: 'Olas del Mar',
    titleEn: 'Ocean Waves',
    tuningLabel: 'Naturaleza',
    moodEs: 'Oleaje oceánico relajante',
    moodEn: 'Soothing coastal surf',
    divisionRef: 'Universal Wellness',
    padFrequencies: [],
    melodyScale: [],
    arpeggioPattern: [],
    stepIntervalMs: 0,
    baseCutoffHz: 620,
    reverbFeedback: 0.35,
  },
  {
    id: 'serene-river',
    index: '09',
    category: 'nature',
    mode: 'river',
    titleEs: 'Río Sereno',
    titleEn: 'Serene River',
    tuningLabel: 'Naturaleza',
    moodEs: 'Corriente de agua cristalina',
    moodEn: 'Gentle flowing stream',
    divisionRef: 'Universal Wellness',
    padFrequencies: [],
    melodyScale: [],
    arpeggioPattern: [],
    stepIntervalMs: 0,
    baseCutoffHz: 720,
    reverbFeedback: 0.35,
  },
  {
    id: 'forest-rain',
    index: '10',
    category: 'nature',
    mode: 'rain',
    titleEs: 'Lluvia en el Bosque',
    titleEn: 'Gentle Forest Rain',
    tuningLabel: 'Naturaleza',
    moodEs: 'Lluvia cálida y brisa serena',
    moodEn: 'Warm rain & calm breeze',
    divisionRef: 'Universal Wellness',
    padFrequencies: [],
    melodyScale: [],
    arpeggioPattern: [],
    stepIntervalMs: 0,
    baseCutoffHz: 740,
    reverbFeedback: 0.36,
  },
];

interface PadVoice {
  osc: OscillatorNode;
  subOsc: OscillatorNode;
  gain: GainNode;
}

interface NatureVoiceGraph {
  kind: 'ocean' | 'river' | 'rain';
  sources: AudioScheduledSourceNode[];
  nodes: AudioNode[];
  outGain: GainNode;
  dropTimer?: number;
}

function createStereoPinkNoiseBuffer(ctx: AudioContext, durationSec = 8): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const frameCount = Math.floor(sampleRate * durationSec);
  const buffer = ctx.createBuffer(2, frameCount, sampleRate);

  for (let channel = 0; channel < 2; channel += 1) {
    const data = buffer.getChannelData(channel);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;

    for (let i = 0; i < frameCount; i += 1) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.969 * b2 + white * 0.153852;
      b3 = 0.8665 * b3 + white * 0.3104856;
      b4 = 0.55 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.016898;
      const pink = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.055;
      b6 = white * 0.115926;
      data[i] = pink;
    }

    const fadeSamples = Math.floor(sampleRate * 0.15);
    for (let i = 0; i < fadeSamples; i += 1) {
      const ratio = i / fadeSamples;
      const tailIdx = frameCount - fadeSamples + i;
      data[i] = data[i] * ratio + data[tailIdx] * (1 - ratio);
    }
  }

  return buffer;
}

export class HarmonicAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private padFilter: BiquadFilterNode | null = null;
  private delayLeft: DelayNode | null = null;
  private delayRight: DelayNode | null = null;
  private feedbackLeft: GainNode | null = null;
  private feedbackRight: GainNode | null = null;
  private lfoOsc: OscillatorNode | null = null;
  private lfoGain: GainNode | null = null;
  private pinkNoiseBuffer: AudioBuffer | null = null;

  private padVoices: PadVoice[] = [];
  private natureGraph: NatureVoiceGraph | null = null;
  private melodyTimer: number | null = null;
  private fadeStopTimer: number | null = null;

  private activeTrack: AmbientMelodyTrack = AMBIENT_MELODY_TRACKS[0];
  private natureBlend: NatureSoundType = 'none';
  private stepIndex = 0;
  private playing = false;
  private volume = 0.45;
  private muted = false;
  private frequencyBuffer: Uint8Array<ArrayBuffer> | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      const ctx = new AudioCtx();
      this.ctx = ctx;

      const masterGain = ctx.createGain();
      masterGain.gain.value = 0.0001;

      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.82;

      const padFilter = ctx.createBiquadFilter();
      padFilter.type = 'lowpass';
      padFilter.frequency.value = this.activeTrack.baseCutoffHz;
      padFilter.Q.value = 0.85;

      // Lush stereo cross-fed sanctuary hall delay
      const delayLeft = ctx.createDelay(1.4);
      const delayRight = ctx.createDelay(1.4);
      delayLeft.delayTime.value = 0.39;
      delayRight.delayTime.value = 0.57;

      const feedbackLeft = ctx.createGain();
      const feedbackRight = ctx.createGain();
      feedbackLeft.gain.value = this.activeTrack.reverbFeedback;
      feedbackRight.gain.value = this.activeTrack.reverbFeedback;

      const delayDamping = ctx.createBiquadFilter();
      delayDamping.type = 'lowpass';
      delayDamping.frequency.value = 1850;

      const wetGain = ctx.createGain();
      wetGain.gain.value = 0.36;

      delayLeft.connect(feedbackLeft);
      feedbackLeft.connect(delayDamping);
      delayDamping.connect(delayRight);

      delayRight.connect(feedbackRight);
      feedbackRight.connect(delayLeft);

      delayLeft.connect(wetGain);
      delayRight.connect(wetGain);

      // Slow organic breathing filter modulation (~12.5s cycle)
      const lfoOsc = ctx.createOscillator();
      lfoOsc.type = 'sine';
      lfoOsc.frequency.value = 0.08;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 150;
      lfoOsc.connect(lfoGain);
      lfoGain.connect(padFilter.frequency);
      lfoOsc.start();

      padFilter.connect(masterGain);
      padFilter.connect(delayLeft);
      wetGain.connect(masterGain);

      masterGain.connect(analyser);
      analyser.connect(ctx.destination);

      this.masterGain = masterGain;
      this.analyser = analyser;
      this.padFilter = padFilter;
      this.delayLeft = delayLeft;
      this.delayRight = delayRight;
      this.feedbackLeft = feedbackLeft;
      this.feedbackRight = feedbackRight;
      this.lfoOsc = lfoOsc;
      this.lfoGain = lfoGain;
      this.pinkNoiseBuffer = createStereoPinkNoiseBuffer(ctx, 8);
      this.frequencyBuffer = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
    }

    return this.ctx;
  }

  private getEffectiveGain(): number {
    if (this.muted) return 0.0001;
    const clamped = Math.max(0, Math.min(1, this.volume));
    return Math.max(0.0001, clamped * clamped * 0.48);
  }

  private clearPadVoices(immediate = false): void {
    const ctx = this.ctx;
    const voices = this.padVoices;
    this.padVoices = [];

    if (!ctx) return;
    const now = ctx.currentTime;

    for (const voice of voices) {
      try {
        voice.gain.gain.cancelScheduledValues(now);
        voice.gain.gain.setValueAtTime(Math.max(voice.gain.gain.value, 0.0001), now);
        if (immediate) {
          voice.osc.stop();
          voice.subOsc.stop();
          voice.osc.disconnect();
          voice.subOsc.disconnect();
          voice.gain.disconnect();
        } else {
          voice.gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
          window.setTimeout(() => {
            try {
              voice.osc.stop();
              voice.subOsc.stop();
              voice.osc.disconnect();
              voice.subOsc.disconnect();
              voice.gain.disconnect();
            } catch {
              // Ignore already stopped oscillators
            }
          }, 620);
        }
      } catch {
        // Ignore teardown errors
      }
    }
  }

  private clearNatureGraph(immediate = false): void {
    const ctx = this.ctx;
    const graph = this.natureGraph;
    this.natureGraph = null;
    if (!ctx || !graph) return;

    if (graph.dropTimer !== undefined) {
      window.clearInterval(graph.dropTimer);
    }

    const now = ctx.currentTime;
    try {
      graph.outGain.gain.cancelScheduledValues(now);
      graph.outGain.gain.setValueAtTime(Math.max(graph.outGain.gain.value, 0.0001), now);
      if (immediate) {
        graph.sources.forEach((src) => {
          try {
            src.stop();
          } catch {
            // Ignore
          }
        });
        graph.nodes.forEach((node) => {
          try {
            node.disconnect();
          } catch {
            // Ignore
          }
        });
      } else {
        graph.outGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
        window.setTimeout(() => {
          graph.sources.forEach((src) => {
            try {
              src.stop();
            } catch {
              // Ignore
            }
          });
          graph.nodes.forEach((node) => {
            try {
              node.disconnect();
            } catch {
              // Ignore
            }
          });
        }, 620);
      }
    } catch {
      // Ignore cleanup errors
    }
  }

  private startOceanGraph(targetGain: number): void {
    const ctx = this.ctx;
    const masterGain = this.masterGain;
    const buffer = this.pinkNoiseBuffer;
    if (!ctx || !masterGain || !buffer) return;

    const now = ctx.currentTime;

    const bodySrc = ctx.createBufferSource();
    bodySrc.buffer = buffer;
    bodySrc.loop = true;

    const surfFilter = ctx.createBiquadFilter();
    surfFilter.type = 'lowpass';
    surfFilter.frequency.value = 390;
    surfFilter.Q.value = 0.7;

    const swellGain = ctx.createGain();
    swellGain.gain.value = 0.55;

    const waveLfo = ctx.createOscillator();
    waveLfo.type = 'sine';
    waveLfo.frequency.value = 0.095;

    const waveFilterDepth = ctx.createGain();
    waveFilterDepth.gain.value = 260;

    const waveAmpDepth = ctx.createGain();
    waveAmpDepth.gain.value = 0.34;

    waveLfo.connect(waveFilterDepth);
    waveFilterDepth.connect(surfFilter.frequency);
    waveLfo.connect(waveAmpDepth);
    waveAmpDepth.connect(swellGain.gain);

    const tideLfo = ctx.createOscillator();
    tideLfo.type = 'sine';
    tideLfo.frequency.value = 0.041;
    const tideFilterDepth = ctx.createGain();
    tideFilterDepth.gain.value = 120;
    tideLfo.connect(tideFilterDepth);
    tideFilterDepth.connect(surfFilter.frequency);

    const foamFilter = ctx.createBiquadFilter();
    foamFilter.type = 'bandpass';
    foamFilter.frequency.value = 1150;
    foamFilter.Q.value = 0.9;

    const foamGain = ctx.createGain();
    foamGain.gain.value = 0.14;

    const foamLfoDepth = ctx.createGain();
    foamLfoDepth.gain.value = 0.11;
    waveLfo.connect(foamLfoDepth);
    foamLfoDepth.connect(foamGain.gain);

    const outGain = ctx.createGain();
    outGain.gain.setValueAtTime(0.0001, now);
    outGain.gain.exponentialRampToValueAtTime(Math.max(0.0001, targetGain), now + 1.2);

    bodySrc.connect(surfFilter);
    surfFilter.connect(swellGain);
    swellGain.connect(outGain);

    bodySrc.connect(foamFilter);
    foamFilter.connect(foamGain);
    foamGain.connect(outGain);

    outGain.connect(masterGain);

    bodySrc.start(now);
    waveLfo.start(now);
    tideLfo.start(now);

    this.natureGraph = {
      kind: 'ocean',
      sources: [bodySrc, waveLfo, tideLfo],
      nodes: [
        bodySrc,
        surfFilter,
        swellGain,
        waveLfo,
        waveFilterDepth,
        waveAmpDepth,
        tideLfo,
        tideFilterDepth,
        foamFilter,
        foamGain,
        foamLfoDepth,
        outGain,
      ],
      outGain,
    };
  }

  private startRiverGraph(targetGain: number): void {
    const ctx = this.ctx;
    const masterGain = this.masterGain;
    const buffer = this.pinkNoiseBuffer;
    if (!ctx || !masterGain || !buffer) return;

    const now = ctx.currentTime;

    const streamSrc = ctx.createBufferSource();
    streamSrc.buffer = buffer;
    streamSrc.loop = true;

    const bedFilter = ctx.createBiquadFilter();
    bedFilter.type = 'lowpass';
    bedFilter.frequency.value = 460;
    bedFilter.Q.value = 0.6;

    const bedGain = ctx.createGain();
    bedGain.gain.value = 0.52;

    const rippleBand1 = ctx.createBiquadFilter();
    rippleBand1.type = 'bandpass';
    rippleBand1.frequency.value = 1120;
    rippleBand1.Q.value = 1.45;

    const rippleGain1 = ctx.createGain();
    rippleGain1.gain.value = 0.24;

    const rippleLfo1 = ctx.createOscillator();
    rippleLfo1.type = 'sine';
    rippleLfo1.frequency.value = 0.34;
    const rippleLfo1Depth = ctx.createGain();
    rippleLfo1Depth.gain.value = 340;
    rippleLfo1.connect(rippleLfo1Depth);
    rippleLfo1Depth.connect(rippleBand1.frequency);

    const rippleBand2 = ctx.createBiquadFilter();
    rippleBand2.type = 'bandpass';
    rippleBand2.frequency.value = 2280;
    rippleBand2.Q.value = 1.8;

    const rippleGain2 = ctx.createGain();
    rippleGain2.gain.value = 0.13;

    const rippleLfo2 = ctx.createOscillator();
    rippleLfo2.type = 'sine';
    rippleLfo2.frequency.value = 0.57;
    const rippleLfo2Depth = ctx.createGain();
    rippleLfo2Depth.gain.value = 520;
    rippleLfo2.connect(rippleLfo2Depth);
    rippleLfo2Depth.connect(rippleBand2.frequency);

    const flowLfo = ctx.createOscillator();
    flowLfo.type = 'sine';
    flowLfo.frequency.value = 0.16;
    const flowAmpDepth = ctx.createGain();
    flowAmpDepth.gain.value = 0.08;
    flowLfo.connect(flowAmpDepth);
    flowAmpDepth.connect(bedGain.gain);

    const outGain = ctx.createGain();
    outGain.gain.setValueAtTime(0.0001, now);
    outGain.gain.exponentialRampToValueAtTime(Math.max(0.0001, targetGain), now + 1.0);

    streamSrc.connect(bedFilter);
    bedFilter.connect(bedGain);
    bedGain.connect(outGain);

    streamSrc.connect(rippleBand1);
    rippleBand1.connect(rippleGain1);
    rippleGain1.connect(outGain);

    streamSrc.connect(rippleBand2);
    rippleBand2.connect(rippleGain2);
    rippleGain2.connect(outGain);

    outGain.connect(masterGain);

    streamSrc.start(now);
    rippleLfo1.start(now);
    rippleLfo2.start(now);
    flowLfo.start(now);

    this.natureGraph = {
      kind: 'river',
      sources: [streamSrc, rippleLfo1, rippleLfo2, flowLfo],
      nodes: [
        streamSrc,
        bedFilter,
        bedGain,
        rippleBand1,
        rippleGain1,
        rippleLfo1,
        rippleLfo1Depth,
        rippleBand2,
        rippleGain2,
        rippleLfo2,
        rippleLfo2Depth,
        flowLfo,
        flowAmpDepth,
        outGain,
      ],
      outGain,
    };
  }

  private startRainGraph(targetGain: number): void {
    const ctx = this.ctx;
    const masterGain = this.masterGain;
    const buffer = this.pinkNoiseBuffer;
    if (!ctx || !masterGain || !buffer) return;

    const now = ctx.currentTime;

    const rainSrc = ctx.createBufferSource();
    rainSrc.buffer = buffer;
    rainSrc.loop = true;

    // Silky steady rain sheen
    const rainHp = ctx.createBiquadFilter();
    rainHp.type = 'highpass';
    rainHp.frequency.value = 340;

    const rainLp = ctx.createBiquadFilter();
    rainLp.type = 'lowpass';
    rainLp.frequency.value = 3400;

    const rainGain = ctx.createGain();
    rainGain.gain.value = 0.44;

    // Soft forest canopy breeze bed
    const breezeLp = ctx.createBiquadFilter();
    breezeLp.type = 'lowpass';
    breezeLp.frequency.value = 260;

    const breezeGain = ctx.createGain();
    breezeGain.gain.value = 0.36;

    const breezeLfo = ctx.createOscillator();
    breezeLfo.type = 'sine';
    breezeLfo.frequency.value = 0.075;
    const breezeDepth = ctx.createGain();
    breezeDepth.gain.value = 0.14;
    breezeLfo.connect(breezeDepth);
    breezeDepth.connect(breezeGain.gain);

    const outGain = ctx.createGain();
    outGain.gain.setValueAtTime(0.0001, now);
    outGain.gain.exponentialRampToValueAtTime(Math.max(0.0001, targetGain), now + 1.1);

    rainSrc.connect(rainHp);
    rainHp.connect(rainLp);
    rainLp.connect(rainGain);
    rainGain.connect(outGain);

    rainSrc.connect(breezeLp);
    breezeLp.connect(breezeGain);
    breezeGain.connect(outGain);

    outGain.connect(masterGain);

    rainSrc.start(now);
    breezeLfo.start(now);

    // Subtle organic leaf raindrops
    const dropTimer = window.setInterval(() => {
      if (!this.playing || !this.ctx || !this.natureGraph || this.natureGraph.kind !== 'rain') {
        return;
      }
      if (Math.random() > 0.58) return;
      const t = this.ctx.currentTime;
      const dropOsc = this.ctx.createOscillator();
      dropOsc.type = 'sine';
      const startFreq = 1400 + Math.random() * 1400;
      dropOsc.frequency.setValueAtTime(startFreq, t);
      dropOsc.frequency.exponentialRampToValueAtTime(startFreq * 0.55, t + 0.045);

      const dropEnv = this.ctx.createGain();
      dropEnv.gain.setValueAtTime(0.0001, t);
      dropEnv.gain.exponentialRampToValueAtTime(0.025 + Math.random() * 0.018, t + 0.006);
      dropEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);

      dropOsc.connect(dropEnv);
      dropEnv.connect(outGain);
      dropOsc.start(t);
      dropOsc.stop(t + 0.065);
    }, 260);

    this.natureGraph = {
      kind: 'rain',
      sources: [rainSrc, breezeLfo],
      nodes: [
        rainSrc,
        rainHp,
        rainLp,
        rainGain,
        breezeLp,
        breezeGain,
        breezeLfo,
        breezeDepth,
        outGain,
      ],
      outGain,
      dropTimer,
    };
  }

  private syncActiveNatureSound(): void {
    if (!this.playing) {
      this.clearNatureGraph(false);
      return;
    }

    const desiredKind: NatureSoundType =
      this.activeTrack.mode === 'ocean'
        ? 'ocean'
        : this.activeTrack.mode === 'river'
          ? 'river'
          : this.activeTrack.mode === 'rain'
            ? 'rain'
            : this.natureBlend;

    const targetGain = this.activeTrack.category === 'nature' ? 1.0 : 0.46;

    if (desiredKind === 'none') {
      this.clearNatureGraph(false);
      return;
    }

    if (this.natureGraph && this.natureGraph.kind === desiredKind && this.ctx) {
      this.natureGraph.outGain.gain.setTargetAtTime(targetGain, this.ctx.currentTime, 0.35);
      return;
    }

    this.clearNatureGraph(false);
    if (desiredKind === 'ocean') {
      this.startOceanGraph(targetGain);
    } else if (desiredKind === 'river') {
      this.startRiverGraph(targetGain);
    } else if (desiredKind === 'rain') {
      this.startRainGraph(targetGain);
    }
  }

  private startPadVoices(track: AmbientMelodyTrack): void {
    const ctx = this.ctx;
    const padFilter = this.padFilter;
    if (
      !ctx ||
      !padFilter ||
      (track.mode !== 'harmonic' && track.mode !== 'bowls') ||
      track.padFrequencies.length === 0
    ) {
      return;
    }

    const now = ctx.currentTime;
    padFilter.frequency.setTargetAtTime(track.baseCutoffHz, now, 0.6);
    if (this.feedbackLeft && this.feedbackRight) {
      this.feedbackLeft.gain.setTargetAtTime(track.reverbFeedback, now, 0.5);
      this.feedbackRight.gain.setTargetAtTime(track.reverbFeedback, now, 0.5);
    }

    const baseLevel = track.mode === 'bowls' ? 0.085 : 0.14;
    const perVoiceLevel = baseLevel / Math.max(1, track.padFrequencies.length);

    track.padFrequencies.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const subOsc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.value = freq;
      osc.detune.value = idx % 2 === 0 ? -3.0 : 3.0;

      subOsc.type = track.mode === 'bowls' ? 'sine' : 'triangle';
      subOsc.frequency.value = track.mode === 'bowls' ? freq + 0.65 : freq * 1.0018;
      subOsc.detune.value = idx % 2 === 0 ? 2.0 : -2.0;

      const subGain = ctx.createGain();
      subGain.gain.value = track.mode === 'bowls' ? 0.45 : 0.22;

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(perVoiceLevel, now + 2.0 + idx * 0.25);

      osc.connect(gain);
      subOsc.connect(subGain);
      subGain.connect(gain);
      gain.connect(padFilter);

      osc.start(now);
      subOsc.start(now);

      this.padVoices.push({ osc, subOsc, gain });
    });
  }

  private playTibetanBowlStrike(): void {
    const ctx = this.ctx;
    const masterGain = this.masterGain;
    const delayLeft = this.delayLeft;
    const track = this.activeTrack;
    if (
      !ctx ||
      !masterGain ||
      !delayLeft ||
      !this.playing ||
      track.mode !== 'bowls' ||
      track.melodyScale.length === 0
    ) {
      return;
    }

    const patternIndex = track.arpeggioPattern[this.stepIndex % track.arpeggioPattern.length];
    const fundamental = track.melodyScale[patternIndex % track.melodyScale.length];
    this.stepIndex += 1;

    const now = ctx.currentTime;
    const style = track.bowlStyle ?? 'bronze';

    // Authentic singing bowl partials & organic rim beating frequencies
    const partials =
      style === 'crystal'
        ? [
            { ratio: 1.0, beatHz: 0.85, amp: 0.16, decay: 10.5 },
            { ratio: 2.0, beatHz: 1.4, amp: 0.065, decay: 8.2 },
            { ratio: 3.0, beatHz: 1.9, amp: 0.025, decay: 6.0 },
          ]
        : style === 'temple'
          ? [
              { ratio: 1.0, beatHz: 0.72, amp: 0.16, decay: 12.0 },
              { ratio: 2.756, beatHz: 1.35, amp: 0.07, decay: 9.5 },
              { ratio: 4.02, beatHz: 2.1, amp: 0.024, decay: 5.8 },
              { ratio: 5.404, beatHz: 2.6, amp: 0.014, decay: 4.2 },
            ]
          : [
              // Classic Himalayan hammered bronze bowl physics
              { ratio: 1.0, beatHz: 0.95, amp: 0.17, decay: 11.2 },
              { ratio: 2.756, beatHz: 1.65, amp: 0.075, decay: 8.6 },
              { ratio: 5.404, beatHz: 2.4, amp: 0.022, decay: 5.2 },
            ];

    const bowlFilter = ctx.createBiquadFilter();
    bowlFilter.type = 'lowpass';
    bowlFilter.frequency.setValueAtTime(style === 'crystal' ? 2800 : 2100, now);
    bowlFilter.frequency.exponentialRampToValueAtTime(620, now + 10.0);

    bowlFilter.connect(masterGain);
    bowlFilter.connect(delayLeft);

    // Soft felt mallet bloom (warm impact transient)
    const malletOsc = ctx.createOscillator();
    malletOsc.type = 'sine';
    malletOsc.frequency.setValueAtTime(fundamental * 1.48, now);
    malletOsc.frequency.exponentialRampToValueAtTime(fundamental, now + 0.09);

    const malletEnv = ctx.createGain();
    malletEnv.gain.setValueAtTime(0.0001, now);
    malletEnv.gain.exponentialRampToValueAtTime(0.05, now + 0.022);
    malletEnv.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);

    malletOsc.connect(malletEnv);
    malletEnv.connect(bowlFilter);
    malletOsc.start(now);
    malletOsc.stop(now + 0.28);

    // Paired beating oscillators per partial for signature singing bowl shimmer
    partials.forEach((p) => {
      const freq = fundamental * p.ratio;
      const oscA = ctx.createOscillator();
      const oscB = ctx.createOscillator();
      oscA.type = 'sine';
      oscB.type = 'sine';
      oscA.frequency.setValueAtTime(freq, now);
      oscB.frequency.setValueAtTime(freq + p.beatHz, now);

      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, now);
      env.gain.exponentialRampToValueAtTime(p.amp, now + 0.08);
      env.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);

      oscA.connect(env);
      oscB.connect(env);
      env.connect(bowlFilter);

      oscA.start(now);
      oscB.start(now);
      oscA.stop(now + p.decay + 0.2);
      oscB.stop(now + p.decay + 0.2);
    });
  }

  private playHarmonicNote(): void {
    const ctx = this.ctx;
    const masterGain = this.masterGain;
    const delayLeft = this.delayLeft;
    const track = this.activeTrack;
    if (
      !ctx ||
      !masterGain ||
      !delayLeft ||
      !this.playing ||
      track.mode !== 'harmonic' ||
      track.melodyScale.length === 0
    ) {
      return;
    }

    const patternIndex = track.arpeggioPattern[this.stepIndex % track.arpeggioPattern.length];
    const freq = track.melodyScale[patternIndex % track.melodyScale.length];
    this.stepIndex += 1;

    const now = ctx.currentTime;
    const attack = 0.35;
    const duration = 4.2;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    const shimmerOsc = ctx.createOscillator();
    shimmerOsc.type = 'sine';
    shimmerOsc.frequency.setValueAtTime(freq * 2, now);

    const shimmerGain = ctx.createGain();
    shimmerGain.gain.value = 0.14;

    const noteFilter = ctx.createBiquadFilter();
    noteFilter.type = 'lowpass';
    noteFilter.frequency.setValueAtTime(2200, now);
    noteFilter.frequency.exponentialRampToValueAtTime(620, now + duration);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(0.11, now + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(noteFilter);
    shimmerOsc.connect(shimmerGain);
    shimmerGain.connect(noteFilter);
    noteFilter.connect(env);

    env.connect(masterGain);
    env.connect(delayLeft);

    osc.start(now);
    shimmerOsc.start(now);
    osc.stop(now + duration + 0.15);
    shimmerOsc.stop(now + duration + 0.15);

    if (this.stepIndex % 4 === 0) {
      const companionIdx = (patternIndex + 2) % track.melodyScale.length;
      const companionFreq = track.melodyScale[companionIdx];
      const compOsc = ctx.createOscillator();
      compOsc.type = 'sine';
      compOsc.frequency.setValueAtTime(companionFreq, now + 0.28);

      const compEnv = ctx.createGain();
      compEnv.gain.setValueAtTime(0.0001, now + 0.28);
      compEnv.gain.exponentialRampToValueAtTime(0.055, now + 0.72);
      compEnv.gain.exponentialRampToValueAtTime(0.0001, now + duration + 0.4);

      compOsc.connect(compEnv);
      compEnv.connect(delayLeft);
      compOsc.start(now + 0.28);
      compOsc.stop(now + duration + 0.5);
    }
  }

  private scheduleMelodyLoop(): void {
    if (this.melodyTimer !== null) {
      window.clearInterval(this.melodyTimer);
      this.melodyTimer = null;
    }
    if (this.activeTrack.stepIntervalMs <= 0) {
      return;
    }

    if (this.activeTrack.mode === 'harmonic') {
      this.playHarmonicNote();
      this.melodyTimer = window.setInterval(() => {
        if (this.playing) {
          this.playHarmonicNote();
        }
      }, this.activeTrack.stepIntervalMs);
    } else if (this.activeTrack.mode === 'bowls') {
      this.playTibetanBowlStrike();
      this.melodyTimer = window.setInterval(() => {
        if (this.playing) {
          this.playTibetanBowlStrike();
        }
      }, this.activeTrack.stepIntervalMs);
    }
  }

  public async start(track?: AmbientMelodyTrack): Promise<boolean> {
    if (track) {
      this.activeTrack = track;
    }
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;

    if (this.fadeStopTimer !== null) {
      window.clearTimeout(this.fadeStopTimer);
      this.fadeStopTimer = null;
    }

    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    this.playing = true;
    this.clearPadVoices(false);
    this.startPadVoices(this.activeTrack);
    this.syncActiveNatureSound();

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.exponentialRampToValueAtTime(this.getEffectiveGain(), now + 0.75);

    this.scheduleMelodyLoop();
    return true;
  }

  public pause(): void {
    if (!this.playing) return;
    this.playing = false;

    if (this.melodyTimer !== null) {
      window.clearInterval(this.melodyTimer);
      this.melodyTimer = null;
    }

    const ctx = this.ctx;
    const masterGain = this.masterGain;
    if (!ctx || !masterGain) return;

    const now = ctx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), now);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);

    this.clearPadVoices(false);
    this.clearNatureGraph(false);
    this.fadeStopTimer = window.setTimeout(() => {
      if (!this.playing && this.ctx && this.ctx.state === 'running') {
        void this.ctx.suspend();
      }
    }, 560);
  }

  public async setTrack(track: AmbientMelodyTrack): Promise<void> {
    this.activeTrack = track;
    this.stepIndex = 0;
    if (this.playing) {
      this.clearPadVoices(false);
      this.startPadVoices(track);
      this.syncActiveNatureSound();
      this.scheduleMelodyLoop();
    }
  }

  public setNatureBlend(kind: NatureSoundType): void {
    this.natureBlend = kind;
    if (this.playing) {
      this.syncActiveNatureSound();
    }
  }

  public setVolume(nextVolume: number): void {
    this.volume = Math.max(0, Math.min(1, nextVolume));
    if (this.ctx && this.masterGain && this.playing) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.setTargetAtTime(this.getEffectiveGain(), now, 0.08);
    }
  }

  public setMuted(nextMuted: boolean): void {
    this.muted = nextMuted;
    if (this.ctx && this.masterGain && this.playing) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.setTargetAtTime(this.getEffectiveGain(), now, 0.08);
    }
  }

  public getLiveBars(count = 4): number[] {
    if (!this.playing || !this.analyser || !this.frequencyBuffer || this.muted) {
      return Array.from({ length: count }, () => 0.16);
    }
    this.analyser.getByteFrequencyData(this.frequencyBuffer);
    const binSpan = Math.max(1, Math.floor(this.frequencyBuffer.length / (count + 2)));
    const bars: number[] = [];
    for (let i = 0; i < count; i += 1) {
      let sum = 0;
      const start = i * binSpan + 1;
      for (let j = 0; j < binSpan && start + j < this.frequencyBuffer.length; j += 1) {
        sum += this.frequencyBuffer[start + j];
      }
      const normalized = sum / (binSpan * 255);
      bars.push(Math.max(0.2, Math.min(1, normalized * 2.2)));
    }
    return bars;
  }

  public dispose(): void {
    this.playing = false;
    if (this.melodyTimer !== null) {
      window.clearInterval(this.melodyTimer);
      this.melodyTimer = null;
    }
    if (this.fadeStopTimer !== null) {
      window.clearTimeout(this.fadeStopTimer);
      this.fadeStopTimer = null;
    }
    this.clearPadVoices(true);
    this.clearNatureGraph(true);
    try {
      this.lfoOsc?.stop();
      this.lfoOsc?.disconnect();
      this.lfoGain?.disconnect();
    } catch {
      // Ignore cleanup errors
    }
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
