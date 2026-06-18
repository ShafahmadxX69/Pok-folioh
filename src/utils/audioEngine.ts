// Web Audio API Synthesizer for premium TCG Game Sound Effects & BGM
class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterVolume: GainNode | null = null;
  private isBgmPlaying = false;
  private bgmNodes: { oscs: OscillatorNode[]; gain: GainNode }[] = [];
  private bgmTimeouts: any[] = [];
  private bgmAudio: HTMLAudioElement | null = null;

  init() {
    if (this.ctx) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterVolume = this.ctx.createGain();
      this.masterVolume.gain.setValueAtTime(0.15, this.ctx.currentTime); // Soft volume by default
      this.masterVolume.connect(this.ctx.destination);
    } catch (e) {
      console.warn("Web Audio API is not supported in this environment.", e);
    }

    if (!this.bgmAudio && typeof window !== 'undefined') {
      this.bgmAudio = new Audio("/music/BGM.mp3");
      this.bgmAudio.loop = true;
      this.bgmAudio.volume = 0.35; // optimal preset volume
    }
  }

  setVolume(val: number) {
    this.init();
    if (this.masterVolume && this.ctx) {
      this.masterVolume.gain.setValueAtTime(val * 0.15, this.ctx.currentTime);
    }
    if (this.bgmAudio) {
      this.bgmAudio.volume = val * 0.35;
    }
  }

  // Soft digital swell on hover
  playCardHover() {
    this.init();
    if (!this.ctx || !this.masterVolume) return;
    if (this.ctx.state === 'suspended') return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.connect(gain);
    gain.connect(this.masterVolume);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, t);
    osc.frequency.exponentialRampToValueAtTime(880, t + 0.15);

    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.08, t + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);

    osc.start(t);
    osc.stop(t + 0.22);
  }

  // Snappy plastic snap when flipping/zooming cards
  playCardFlip() {
    this.init();
    if (!this.ctx || !this.masterVolume) return;
    if (this.ctx.state === 'suspended') return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.connect(gain);
    gain.connect(this.masterVolume);

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(180, t);
    osc.frequency.exponentialRampToValueAtTime(80, t + 0.08);

    gain.gain.setValueAtTime(0.3, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);

    osc.start(t);
    osc.stop(t + 0.09);

    // High frequency tick layer for snappy contact feel
    const clickOsc = this.ctx.createOscillator();
    const clickGain = this.ctx.createGain();
    clickOsc.connect(clickGain);
    clickGain.connect(this.masterVolume);
    clickOsc.type = 'sine';
    clickOsc.frequency.setValueAtTime(3000, t);
    clickGain.gain.setValueAtTime(0.15, t);
    clickGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
    clickOsc.start(t);
    clickOsc.stop(t + 0.04);
  }

  // Digital chime on clicking ENTER or unlocking pack
  playStartChime() {
    this.init();
    if (!this.ctx || !this.masterVolume) return;
    if (this.ctx.state === 'suspended') return;

    const t = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 arpeggio

    notes.forEach((freq, idx) => {
      const startTime = t + idx * 0.08;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.connect(gain);
      gain.connect(this.masterVolume!);

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);
      
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.1, startTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.4);

      osc.start(startTime);
      osc.stop(startTime + 0.45);
    });
  }

  // Simple clean selection feedback
  playTap() {
    this.init();
    if (!this.ctx || !this.masterVolume) return;
    if (this.ctx.state === 'suspended') return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.connect(gain);
    gain.connect(this.masterVolume);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, t);
    osc.frequency.setValueAtTime(800, t + 0.04);

    gain.gain.setValueAtTime(0.05, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);

    osc.start(t);
    osc.stop(t + 0.11);
  }

  // Premium multi-layered Web Audio TCG pack tearing sound synthesis
  playPackTear() {
    this.init();
    if (!this.ctx || !this.masterVolume) return;
    if (this.ctx.state === 'suspended') return;

    const t = this.ctx.currentTime;
    
    // Quick rapid paper rip clicks & tears
    for (let i = 0; i < 9; i++) {
      const startTime = t + i * 0.025;
      const duration = 0.03 + Math.random() * 0.04;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.connect(gain);
      gain.connect(this.masterVolume);
      
      osc.type = Math.random() > 0.4 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(2200 + Math.random() * 2500, startTime);
      osc.frequency.exponentialRampToValueAtTime(120 + Math.random() * 150, startTime + duration);
      
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.14, startTime + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
      
      osc.start(startTime);
      osc.stop(startTime + duration + 0.01);
    }

    // Heavy bass burst for packet snap release
    const bassOsc = this.ctx.createOscillator();
    const bassGain = this.ctx.createGain();
    bassOsc.connect(bassGain);
    bassGain.connect(this.masterVolume);
    
    bassOsc.type = 'triangle';
    bassOsc.frequency.setValueAtTime(140, t);
    bassOsc.frequency.linearRampToValueAtTime(45, t + 0.18);
    
    bassGain.gain.setValueAtTime(0.32, t);
    bassGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    
    bassOsc.start(t);
    bassOsc.stop(t + 0.23);

    // Dynamic high sweep glide for rip tear
    const sweepOsc = this.ctx.createOscillator();
    const sweepGain = this.ctx.createGain();
    sweepOsc.connect(sweepGain);
    sweepGain.connect(this.masterVolume);
    sweepOsc.type = 'sine';
    sweepOsc.frequency.setValueAtTime(1500, t);
    sweepOsc.frequency.exponentialRampToValueAtTime(180, t + 0.2);
    sweepGain.gain.setValueAtTime(0, t);
    sweepGain.gain.linearRampToValueAtTime(0.08, t + 0.02);
    sweepGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    sweepOsc.start(t);
    sweepOsc.stop(t + 0.24);

    // Overlay gold chime swell
    setTimeout(() => {
      this.playStartChime();
    }, 120);
  }

  // Play background music smoothly (prioritizing premium BGM.mp3 with synth fallback)
  startBgm() {
    this.init();
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    if (this.isBgmPlaying) return;
    this.isBgmPlaying = true;

    if (this.bgmAudio) {
      this.bgmAudio.play().catch(e => {
        console.warn("BGM.mp3 autoplay blocked or failed, falling back to synthesizer.", e);
        this.scheduleNextBgmSequence();
      });
    } else {
      this.scheduleNextBgmSequence();
    }
  }

  stopBgm() {
    this.isBgmPlaying = false;
    this.bgmTimeouts.forEach(t => clearTimeout(t));
    this.bgmTimeouts = [];
    
    if (this.bgmAudio) {
      try {
        this.bgmAudio.pause();
      } catch (e) {}
    }

    this.bgmNodes.forEach(({ oscs, gain }) => {
      try {
        gain.disconnect();
        oscs.forEach(osc => osc.stop());
      } catch (e) {}
    });
    this.bgmNodes = [];
  }

  private scheduleNextBgmSequence() {
    if (!this.isBgmPlaying || !this.ctx || !this.masterVolume) return;

    const t = this.ctx.currentTime;
    // Ambient maj7 / min7 repeating warm space chords
    // Cmaj7 -> Fmaj7 -> Am7 -> G6
    const chordProgressions = [
      [261.63, 329.63, 392.00, 493.88], // Cmaj7 (C4, E4, G4, B4)
      [349.23, 440.00, 523.25, 659.25], // Fmaj7 (F4, A4, C5, E5)
      [220.00, 261.63, 329.63, 392.00], // Am7 (A3, C4, E4, G4)
      [196.00, 246.94, 293.66, 392.00]  // G6 (G3, B3, D4, G4)
    ];

    const chordDuration = 4000; // 4 seconds per chord

    chordProgressions.forEach((chord, chordIdx) => {
      const chordDelay = chordIdx * chordDuration;
      
      const timeoutId = setTimeout(() => {
        if (!this.isBgmPlaying || !this.ctx || !this.masterVolume) return;
        
        const now = this.ctx.currentTime;
        const groupGain = this.ctx.createGain();
        groupGain.connect(this.masterVolume);
        
        groupGain.gain.setValueAtTime(0, now);
        groupGain.gain.linearRampToValueAtTime(0.04, now + 1.5); // Slow attack
        groupGain.gain.setValueAtTime(0.04, now + 3.0);
        groupGain.gain.exponentialRampToValueAtTime(0.0001, now + 4.0); // Smooth decay

        const oscs: OscillatorNode[] = [];
        
        // Synthesize soft raw Rhodes-like tone (Sine + 50% Triangle layered softly)
        chord.forEach(freq => {
          const osc1 = this.ctx!.createOscillator();
          osc1.type = 'sine';
          osc1.frequency.setValueAtTime(freq, now);
          osc1.connect(groupGain);
          osc1.start(now);
          oscs.push(osc1);

          const osc2 = this.ctx!.createOscillator();
          osc2.type = 'triangle';
          osc2.frequency.setValueAtTime(freq, now);
          // detune slightly for nice analog chorus spacing effect
          osc2.detune.setValueAtTime((Math.random() - 0.5) * 8, now);
          
          const layerGain = this.ctx!.createGain();
          layerGain.gain.setValueAtTime(0.012, now);
          osc2.connect(layerGain);
          layerGain.connect(groupGain);
          
          osc2.start(now);
          oscs.push(osc2);
        });

        const nodeRef = { oscs, gain: groupGain };
        this.bgmNodes.push(nodeRef);

        // Cleanup nodes after they complete
        const cleanTimeout = setTimeout(() => {
          this.bgmNodes = this.bgmNodes.filter(n => n !== nodeRef);
          try {
            groupGain.disconnect();
            oscs.forEach(o => o.stop());
          } catch(e){}
        }, chordDuration + 100);
        
        this.bgmTimeouts.push(cleanTimeout);

      }, chordDelay);

      this.bgmTimeouts.push(timeoutId);
    });

    // Loop the progression continuously
    const loopTimeout = setTimeout(() => {
      this.scheduleNextBgmSequence();
    }, chordProgressions.length * chordDuration);

    this.bgmTimeouts.push(loopTimeout);
  }
}

export const audioEngine = new AudioEngine();
