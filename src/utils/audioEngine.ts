// Web Audio API Synthesizer for premium TCG Game Sound Effects & BGM
class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterVolume: GainNode | null = null;
  private isBgmPlaying = false;
  private bgmNodes: { oscs: OscillatorNode[]; gain: GainNode }[] = [];
  private bgmTimeouts: any[] = [];
  private bgmAudio: HTMLAudioElement | null = null;
  private currentTrackTitle = "TCG Pocket Main Theme";
  private currentAudioSrc = "/music/BGM.mp3";
  private currentSynthStyle: 'ambient' | 'lofi' | 'chiptune' | 'cyberpunk' | null = null;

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
      this.bgmAudio = new Audio(this.currentAudioSrc);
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

  // Epic chime for unlocking God Mode
  playGodModeUnlock() {
    this.init();
    if (!this.ctx || !this.masterVolume) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();

    const t = this.ctx.currentTime;
    // Ascending celebratory fanfare: F4, A4, C5, F5, A5, C6
    const fanfareNotes = [349.23, 440.00, 523.25, 698.46, 880.00, 1046.50];
    fanfareNotes.forEach((freq, idx) => {
      const startTime = t + idx * 0.08;
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();

      osc.connect(gain);
      gain.connect(this.masterVolume!);

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startTime);
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.18, startTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.6);

      osc.start(startTime);
      osc.stop(startTime + 0.65);
    });
  }

  // Access denied buzz sound for incorrect password
  playAccessDenied() {
    this.init();
    if (!this.ctx || !this.masterVolume) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();

    const t = this.ctx.currentTime;
    // Dual low dissonant buzz
    [130, 123].forEach(freq => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();

      osc.connect(gain);
      gain.connect(this.masterVolume!);

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.setValueAtTime(freq - 15, t + 0.15);

      gain.gain.setValueAtTime(0.15, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);

      osc.start(t);
      osc.stop(t + 0.38);
    });
  }

  // Change background music to custom audio file or URL
  setCustomAudioTrack(url: string, title: string = "Custom Audio Track") {
    this.init();
    this.currentTrackTitle = title;
    this.currentAudioSrc = url;
    this.currentSynthStyle = null;

    // Stop existing synth timers
    this.bgmTimeouts.forEach(t => clearTimeout(t));
    this.bgmTimeouts = [];
    this.bgmNodes.forEach(({ oscs, gain }) => {
      try {
        gain.disconnect();
        oscs.forEach(osc => osc.stop());
      } catch (e) {}
    });
    this.bgmNodes = [];

    if (this.bgmAudio) {
      this.bgmAudio.pause();
      this.bgmAudio.src = url;
      this.bgmAudio.load();
      if (this.isBgmPlaying) {
        this.bgmAudio.play().catch(e => {
          console.warn("Autoplay was prevented for new audio track.", e);
        });
      }
    } else {
      this.bgmAudio = new Audio(url);
      this.bgmAudio.loop = true;
      this.bgmAudio.volume = 0.35;
      if (this.isBgmPlaying) {
        this.bgmAudio.play().catch(e => {
          console.warn("Autoplay was prevented for new audio track.", e);
        });
      }
    }
  }

  // Set procedural synthesizer music mode
  setSynthBgm(mode: 'ambient' | 'lofi' | 'chiptune' | 'cyberpunk', title?: string) {
    this.init();
    this.currentSynthStyle = mode;
    this.currentTrackTitle = title || `Procedural Synth (${mode.toUpperCase()})`;

    // Pause audio file if any
    if (this.bgmAudio) {
      try {
        this.bgmAudio.pause();
      } catch (e) {}
    }

    // Clear previous synth schedules
    this.bgmTimeouts.forEach(t => clearTimeout(t));
    this.bgmTimeouts = [];
    this.bgmNodes.forEach(({ oscs, gain }) => {
      try {
        gain.disconnect();
        oscs.forEach(osc => osc.stop());
      } catch (e) {}
    });
    this.bgmNodes = [];

    if (this.isBgmPlaying) {
      this.scheduleNextBgmSequence();
    }
  }

  // Reset back to default BGM.mp3
  resetDefaultMusic() {
    this.setCustomAudioTrack("/music/BGM.mp3", "TCG Pocket Main Theme");
  }

  getMusicTitle() {
    return this.currentTrackTitle;
  }

  isCurrentlyPlaying() {
    return this.isBgmPlaying;
  }

  // Play background music smoothly (prioritizing current mode or audio track)
  startBgm() {
    this.init();
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    if (this.isBgmPlaying) return;
    this.isBgmPlaying = true;

    if (this.currentSynthStyle) {
      this.scheduleNextBgmSequence();
    } else if (this.bgmAudio) {
      this.bgmAudio.play().catch(e => {
        console.warn("BGM autoplay blocked or failed, falling back to synthesizer.", e);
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

    // Select chord progression and tone based on synth style
    const style = this.currentSynthStyle || 'ambient';

    let chordProgressions: number[][];
    let chordDuration = 4000;
    let wave1: OscillatorType = 'sine';
    let wave2: OscillatorType = 'triangle';

    if (style === 'lofi') {
      // Warm jazz neo-soul progression: Dm9 -> G13 -> Cmaj9 -> A7b13
      chordProgressions = [
        [293.66, 349.23, 440.00, 523.25, 659.25],
        [196.00, 246.94, 329.63, 392.00, 440.00],
        [261.63, 329.63, 392.00, 493.88, 587.33],
        [220.00, 277.18, 329.63, 415.30, 493.88]
      ];
      chordDuration = 4500;
      wave1 = 'sine';
      wave2 = 'triangle';
    } else if (style === 'chiptune') {
      // 8-bit retro gaming arpeggios
      chordProgressions = [
        [261.63, 329.63, 392.00, 523.25],
        [220.00, 261.63, 329.63, 440.00],
        [174.61, 220.00, 261.63, 349.23],
        [196.00, 246.94, 293.66, 392.00]
      ];
      chordDuration = 2500;
      wave1 = 'square';
      wave2 = 'sawtooth';
    } else if (style === 'cyberpunk') {
      // Dark synthwave: Cm -> Ab -> Fm -> G
      chordProgressions = [
        [130.81, 196.00, 246.94, 311.13],
        [103.83, 164.81, 207.65, 261.63],
        [87.31, 130.81, 174.61, 220.00],
        [98.00, 146.83, 196.00, 246.94]
      ];
      chordDuration = 3800;
      wave1 = 'sawtooth';
      wave2 = 'triangle';
    } else {
      // Default: Ambient maj7 / min7 warm space chords
      chordProgressions = [
        [261.63, 329.63, 392.00, 493.88], // Cmaj7
        [349.23, 440.00, 523.25, 659.25], // Fmaj7
        [220.00, 261.63, 329.63, 392.00], // Am7
        [196.00, 246.94, 293.66, 392.00]  // G6
      ];
      chordDuration = 4000;
      wave1 = 'sine';
      wave2 = 'triangle';
    }

    chordProgressions.forEach((chord, chordIdx) => {
      const chordDelay = chordIdx * chordDuration;
      
      const timeoutId = setTimeout(() => {
        if (!this.isBgmPlaying || !this.ctx || !this.masterVolume) return;
        
        const now = this.ctx.currentTime;
        const groupGain = this.ctx.createGain();
        groupGain.connect(this.masterVolume);
        
        const maxGain = style === 'chiptune' ? 0.025 : style === 'cyberpunk' ? 0.03 : 0.04;
        groupGain.gain.setValueAtTime(0, now);
        groupGain.gain.linearRampToValueAtTime(maxGain, now + 1.2);
        groupGain.gain.setValueAtTime(maxGain, now + chordDuration / 1000 - 0.8);
        groupGain.gain.exponentialRampToValueAtTime(0.0001, now + chordDuration / 1000);

        const oscs: OscillatorNode[] = [];
        
        chord.forEach(freq => {
          const osc1 = this.ctx!.createOscillator();
          osc1.type = wave1;
          osc1.frequency.setValueAtTime(freq, now);
          osc1.connect(groupGain);
          osc1.start(now);
          oscs.push(osc1);

          const osc2 = this.ctx!.createOscillator();
          osc2.type = wave2;
          osc2.frequency.setValueAtTime(freq, now);
          osc2.detune.setValueAtTime((Math.random() - 0.5) * 8, now);
          
          const layerGain = this.ctx!.createGain();
          layerGain.gain.setValueAtTime(style === 'chiptune' ? 0.008 : 0.012, now);
          osc2.connect(layerGain);
          layerGain.connect(groupGain);
          
          osc2.start(now);
          oscs.push(osc2);
        });

        const nodeRef = { oscs, gain: groupGain };
        this.bgmNodes.push(nodeRef);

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

    const loopTimeout = setTimeout(() => {
      this.scheduleNextBgmSequence();
    }, chordProgressions.length * chordDuration);

    this.bgmTimeouts.push(loopTimeout);
  }

  // Triumphant level up / upgrade chime
  playLevelUp() {
    this.init();
    if (!this.ctx || !this.masterVolume) return;
    if (this.ctx.state === 'suspended') return;

    const t = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.50]; // C5, E5, G5, B5, C6

    notes.forEach((freq, idx) => {
      const startTime = t + idx * 0.07;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.connect(gain);
      gain.connect(this.masterVolume!);

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.12, startTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.35);

      osc.start(startTime);
      osc.stop(startTime + 0.4);
    });
  }
}

export const audioEngine = new AudioEngine();
