class AnalogSynthEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.analyser = null;
    this.nodes = [];
    this.timers = [];
    this.isPlaying = false;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;

      // Мягкий компрессор, чтобы звук был плотным и чётким без перегруза
      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -16;
      compressor.knee.value = 18;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.01;
      compressor.release.value = 0.2;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;

      this.masterGain.connect(compressor);
      compressor.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
  }

  playRelease(release) {
    this.stopImmediate();
    this.init();

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    const now = this.ctx.currentTime;
    const mode = release.synthMode || 'wind-drone';
    const base = release.baseFreq || 110;
    const ratios = release.chordRatios || [1, 1.5, 1.78, 2];

    if (mode === 'wind-drone') {
      // T08—01: Ветер и модульный дрон (медленно плывущий фильтр + мягкий шум)
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(950, now);
      filter.Q.value = 3.5;
      filter.connect(this.masterGain);

      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.value = 0.28;
      lfoGain.gain.value = 520;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start(now);
      this.nodes.push(lfo);

      ratios.forEach((r, i) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = i === 0 ? 'sawtooth' : 'triangle';
        osc.frequency.setValueAtTime(base * r, now);
        osc.detune.value = (i - 1.5) * 9;
        g.gain.value = 0.16;
        osc.connect(g);
        g.connect(filter);
        osc.start(now);
        this.nodes.push(osc);
      });

      this.addVinylNoise(0.2, true);
    } else if (mode === 'pavilion-pulse') {
      // T08—02: Акустический пульс зала (ритмичные мягкие удары + звонкие гармоники)
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(540, now);
      filter.Q.value = 1.4;
      filter.connect(this.masterGain);

      const notes = [1, 1.334, 1.498, 1.781];
      let step = 0;

      const triggerPulse = () => {
        if (!this.isPlaying || !this.ctx) return;
        const t = this.ctx.currentTime;
        const ratio = notes[step % notes.length];
        step += 1;

        const osc = this.ctx.createOscillator();
        const env = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(base * ratio * 2, t);

        env.gain.setValueAtTime(0.001, t);
        env.gain.linearRampToValueAtTime(0.32, t + 0.04);
        env.gain.exponentialRampToValueAtTime(0.001, t + 0.55);

        osc.connect(env);
        env.connect(filter);
        osc.start(t);
        osc.stop(t + 0.6);
      };

      triggerPulse();
      const id = setInterval(triggerPulse, 520);
      this.timers.push(id);
      this.addSubPad(base, 0.22);
    } else if (mode === 'tram-warmth') {
      // T08—03: Тёплый ретро-архив 1987 года (вибрирующий аккорд электропиано)
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, now);
      filter.Q.value = 1.2;
      filter.connect(this.masterGain);

      const vib = this.ctx.createOscillator();
      const vibGain = this.ctx.createGain();
      vib.frequency.value = 4.5;
      vibGain.gain.value = 7;
      vib.connect(vibGain);
      vib.start(now);
      this.nodes.push(vib);

      ratios.forEach((r, i) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(base * r * 1.5, now);
        vibGain.connect(osc.detune);
        g.gain.value = 0.2 / ratios.length + (i === 0 ? 0.08 : 0);
        osc.connect(g);
        g.connect(filter);
        osc.start(now);
        this.nodes.push(osc);
      });

      this.addVinylNoise(0.28, false);
    } else {
      // T08—04: Кино-саундтрек (глубокий бас + плавное восхождение аккорда)
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1150, now);
      filter.connect(this.masterGain);

      ratios.forEach((r, idx) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = idx === 0 ? 'sawtooth' : 'sine';
        const targetFreq = base * r;
        osc.frequency.setValueAtTime(targetFreq * 0.96, now);
        osc.frequency.exponentialRampToValueAtTime(targetFreq, now + 1.8);
        g.gain.value = idx === 0 ? 0.24 : 0.14;
        osc.connect(g);
        g.connect(filter);
        osc.start(now);
        this.nodes.push(osc);
      });

      this.addVinylNoise(0.1, false);
    }

    // Уверенный уровень громкости (0.62 вместо тихого 0.28)
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(0.001, now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.62, now + 0.35);
    this.isPlaying = true;
  }

  addSubPad(baseFreq, level) {
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = baseFreq;
    g.gain.value = level;
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start();
    this.nodes.push(osc);
  }

  addVinylNoise(amount, airy) {
    const bufferSize = this.ctx.sampleRate * 2;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const r = Math.random();
      data[i] = airy
        ? (Math.random() * 2 - 1) * 0.18
        : r > 0.997
          ? (Math.random() * 2 - 1) * 0.65
          : (Math.random() * 2 - 1) * 0.03;
    }

    const src = this.ctx.createBufferSource();
    src.buffer = noiseBuffer;
    src.loop = true;

    const g = this.ctx.createGain();
    g.gain.value = amount;
    src.connect(g);
    g.connect(this.masterGain);
    src.start();
    this.nodes.push(src);
  }

  stop() {
    if (!this.ctx || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.001), now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
    setTimeout(() => this.stopImmediate(), 320);
  }

  stopImmediate() {
    this.timers.forEach((id) => clearInterval(id));
    this.timers = [];

    this.nodes.forEach((node) => {
      try {
        if (typeof node.stop === 'function') node.stop();
        node.disconnect();
      } catch (_) {}
    });
    this.nodes = [];
    this.isPlaying = false;
  }

  getFrequencyBars(count = 14) {
    if (!this.analyser || !this.isPlaying) {
      return Array(count).fill(0.14);
    }
    const dataArray = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteFrequencyData(dataArray);
    const bars = [];
    for (let i = 0; i < count; i++) {
      const val = dataArray[i] || 0;
      bars.push(Math.max(0.14, Math.min(1, (val / 255) * 1.25)));
    }
    return bars;
  }
}

export const synthEngine = new AnalogSynthEngine();