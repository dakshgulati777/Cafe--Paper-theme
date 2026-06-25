import React, { useEffect, useState, useRef } from 'react';

// Procedural Audio Synthesizer Class
class AudioSynth {
  private ctx: AudioContext | null = null;
  private masterVolume: GainNode | null = null;
  private jazzInterval: any = null;
  private isJazzPlaying = false;
  private activeOscillators: OscillatorNode[] = [];

  constructor() {}

  init() {
    if (this.ctx) return;
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    this.ctx = new AudioContextClass();
    this.masterVolume = this.ctx.createGain();
    this.masterVolume.gain.setValueAtTime(0.3, this.ctx.currentTime);
    this.masterVolume.connect(this.ctx.destination);
  }

  setVolume(volume: number) {
    if (!this.masterVolume || !this.ctx) return;
    this.masterVolume.gain.setValueAtTime(volume, this.ctx.currentTime);
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Synthesis of cozy electric piano Rhodes chords
  private playRhodesNote(frequency: number, startTime: number, duration: number) {
    if (!this.ctx || !this.masterVolume) return;

    // Fundamental sine wave
    const osc1 = this.ctx.createOscillator();
    const gain1 = this.ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(frequency, startTime);

    // Tine overlay (triangle wave at higher harmonic)
    const osc2 = this.ctx.createOscillator();
    const gain2 = this.ctx.createGain();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(frequency * 2, startTime);

    // Low-pass filter for warmth
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.Q.setValueAtTime(1, startTime);
    filter.frequency.setValueAtTime(frequency * 3, startTime);
    filter.frequency.exponentialRampToValueAtTime(frequency * 1.5, startTime + duration);

    // Envelopes
    gain1.gain.setValueAtTime(0, startTime);
    gain1.gain.linearRampToValueAtTime(0.2, startTime + 0.05); // soft attack
    gain1.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    gain2.gain.setValueAtTime(0, startTime);
    gain2.gain.linearRampToValueAtTime(0.04, startTime + 0.02); // sharp tine hit
    gain2.gain.exponentialRampToValueAtTime(0.001, startTime + 0.4); // fast decay

    // Connections
    osc1.connect(gain1);
    osc2.connect(gain2);

    gain1.connect(filter);
    gain2.connect(filter);

    filter.connect(this.masterVolume);

    osc1.start(startTime);
    osc2.start(startTime);

    osc1.stop(startTime + duration);
    osc2.stop(startTime + duration);

    this.activeOscillators.push(osc1, osc2);
  }

  startJazz() {
    this.init();
    this.resume();
    if (this.isJazzPlaying) return;
    this.isJazzPlaying = true;

    // Jazz Chords: Cmaj9, Am9, Dm9, G13
    const chords = [
      [130.81, 164.81, 196.00, 246.94, 293.66], // Cmaj9 (C3, E3, G3, B3, D4)
      [110.00, 155.56, 196.00, 246.94, 293.66], // Am9 (A2, C3, E3, G3, B3)
      [146.83, 174.61, 220.00, 261.63, 329.63], // Dm9 (D3, F3, A3, C4, E4)
      [98.00, 174.61, 246.94, 329.63, 392.00]    // G13 (G2, F3, B3, E4, G4)
    ];

    let chordIndex = 0;
    const playNextChord = () => {
      if (!this.isJazzPlaying || !this.ctx) return;
      const now = this.ctx.currentTime;
      const currentChord = chords[chordIndex];
      const duration = 4.0; // Chord lasts 4 seconds
      
      // Arpeggiate chord subtly
      currentChord.forEach((freq, i) => {
        this.playRhodesNote(freq, now + i * 0.08, duration - i * 0.08);
      });

      chordIndex = (chordIndex + 1) % chords.length;
    };

    playNextChord();
    this.jazzInterval = setInterval(playNextChord, 4500);
  }

  stopJazz() {
    this.isJazzPlaying = false;
    if (this.jazzInterval) {
      clearInterval(this.jazzInterval);
      this.jazzInterval = null;
    }
  }

  playSFX(type: 'pour' | 'cup' | 'steam' | 'bean' | 'tear' | 'click' | 'register') {
    this.init();
    this.resume();
    if (!this.ctx || !this.masterVolume) return;

    const now = this.ctx.currentTime;

    switch (type) {
      case 'register': {
        // Cha-ching cash register sound (High bell double note + metal noise coin clink)
        const osc1 = this.ctx.createOscillator();
        const osc2 = this.ctx.createOscillator();
        const gain1 = this.ctx.createGain();
        const gain2 = this.ctx.createGain();

        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(1800, now);
        
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(2300, now);

        gain1.gain.setValueAtTime(0.12, now);
        gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

        gain2.gain.setValueAtTime(0.1, now);
        gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

        osc1.connect(gain1);
        osc2.connect(gain2);
        gain1.connect(this.masterVolume);
        gain2.connect(this.masterVolume);

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 0.35);
        osc2.stop(now + 0.35);

        // Coin metallic highpass noise burst
        const bufferSize = this.ctx.sampleRate * 0.12;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }

        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'highpass';
        filter.frequency.setValueAtTime(5500, now);

        const gainNoise = this.ctx.createGain();
        gainNoise.gain.setValueAtTime(0.18, now);
        gainNoise.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

        noise.connect(filter);
        filter.connect(gainNoise);
        gainNoise.connect(this.masterVolume);

        noise.start(now);
        break;
      }

      case 'cup': {
        // Wood cup setting down clink
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.exponentialRampToValueAtTime(80, now + 0.15);

        // High metallic ring
        const oscRing = this.ctx.createOscillator();
        const gainRing = this.ctx.createGain();
        oscRing.type = 'sine';
        oscRing.frequency.setValueAtTime(1200, now);

        gain.gain.setValueAtTime(0.5, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

        gainRing.gain.setValueAtTime(0.08, now);
        gainRing.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

        osc.connect(gain);
        oscRing.connect(gainRing);
        gain.connect(this.masterVolume);
        gainRing.connect(this.masterVolume);

        osc.start(now);
        oscRing.start(now);
        osc.stop(now + 0.2);
        oscRing.stop(now + 0.2);
        break;
      }

      case 'steam': {
        // White noise steam burst
        const bufferSize = this.ctx.sampleRate * 0.4;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }

        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(2500, now);
        filter.Q.setValueAtTime(2, now);

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterVolume);

        noise.start(now);
        break;
      }

      case 'pour': {
        // Gurgling/pouring fluid sound (bubbling sine wave with LFO modulation)
        const totalDuration = 0.8;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(200, now);
        // Bubble frequency modulation
        osc.frequency.linearRampToValueAtTime(450, now + totalDuration);

        const lfo = this.ctx.createOscillator();
        const lfoGain = this.ctx.createGain();
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(15, now); // 15 Hz bubbles
        lfoGain.gain.setValueAtTime(40, now);

        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);

        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.18, now + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, now + totalDuration);

        osc.connect(gain);
        gain.connect(this.masterVolume);

        lfo.start(now);
        osc.start(now);
        lfo.stop(now + totalDuration);
        osc.stop(now + totalDuration);
        break;
      }

      case 'bean': {
        // High pitch ping (bean dropping in arcade or cup)
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(800 + Math.random() * 600, now);
        osc.frequency.exponentialRampToValueAtTime(1200, now + 0.08);

        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

        osc.connect(gain);
        gain.connect(this.masterVolume);

        osc.start(now);
        osc.stop(now + 0.1);
        break;
      }

      case 'tear': {
        // Tear/scratch sound (burst of high frequency white noise)
        const bufferSize = this.ctx.sampleRate * 0.25;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }

        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(4000, now);
        filter.Q.setValueAtTime(1.5, now);

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterVolume);

        noise.start(now);
        break;
      }

      case 'click': {
        // Camera shutter click + flash sfx
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1000, now);
        osc.frequency.exponentialRampToValueAtTime(100, now + 0.05);

        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

        osc.connect(gain);
        gain.connect(this.masterVolume);

        osc.start(now);
        osc.stop(now + 0.1);
        break;
      }
    }
  }
}

export const sound = new AudioSynth();

// React Audio Controls UI Component
export const SoundManager: React.FC = () => {
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [analyserData, setAnalyserData] = useState<number[]>([15, 25, 10, 40, 20]);
  const animationRef = useRef<number | null>(null);

  // Toggle cozy ambient jazz chords
  const toggleSound = () => {
    sound.init();
    if (isMuted) {
      sound.setVolume(0.35);
      sound.startJazz();
      setIsMuted(false);
      setIsPlaying(true);
      sound.playSFX('steam');
    } else {
      sound.stopJazz();
      setIsMuted(true);
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    // Animate hand-drawn music visualizer bars
    if (isPlaying) {
      const animate = () => {
        setAnalyserData(
          Array.from({ length: 5 }, () => Math.floor(Math.random() * 30) + 5)
        );
        animationRef.current = setTimeout(animate, 150) as any;
      };
      animate();
    } else {
      if (animationRef.current) clearTimeout(animationRef.current);
      setAnalyserData([5, 5, 5, 5, 5]);
    }

    return () => {
      if (animationRef.current) clearTimeout(animationRef.current);
    };
  }, [isPlaying]);

  return (
    <div 
      className="sound-controller"
      style={{
        position: 'fixed',
        bottom: '25px',
        right: '25px',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        pointerEvents: 'auto',
      }}
    >
      {/* Handdrawn Music Visualizer */}
      <div 
        className="visualizer"
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          gap: '3px',
          height: '40px',
          background: 'rgba(250, 248, 245, 0.85)',
          backdropFilter: 'blur(3px)',
          border: '1.5px solid var(--color-espresso)',
          padding: '6px 12px',
          borderRadius: '20px',
          boxShadow: '0 4px 10px rgba(58, 36, 24, 0.1)',
        }}
      >
        {analyserData.map((height, i) => (
          <div
            key={i}
            style={{
              width: '4px',
              height: `${height}px`,
              backgroundColor: 'var(--color-espresso)',
              borderRadius: '2px',
              transition: 'height 0.15s ease-in-out',
            }}
          />
        ))}
        <span 
          style={{ 
            fontFamily: 'var(--font-hand)', 
            fontSize: '1.2rem', 
            marginLeft: '5px',
            color: 'var(--color-espresso)',
          }}
        >
          Cozy Jazz
        </span>
      </div>

      {/* Spinning Vinyl Record Toggle Button */}
      <button
        onClick={toggleSound}
        className="wiggle-hover"
        title="Toggle background jazz chords"
        style={{
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          backgroundColor: 'var(--color-espresso)',
          border: '2px solid var(--bg-warm-ivory)',
          boxShadow: '0 4px 12px rgba(58, 36, 24, 0.25)',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'transform 0.3s ease',
          transform: isPlaying ? 'rotate(360deg)' : 'none',
          animation: isPlaying ? 'spin 3s linear infinite' : 'none',
        }}
      >
        {/* Record Grooves */}
        <div
          style={{
            position: 'absolute',
            width: '80%',
            height: '80%',
            borderRadius: '50%',
            border: '1px dashed rgba(248, 245, 240, 0.3)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            width: '50%',
            height: '50%',
            borderRadius: '50%',
            border: '1px dashed rgba(248, 245, 240, 0.2)',
          }}
        />
        {/* Record Center (gold label) */}
        <div
          style={{
            width: '16px',
            height: '16px',
            borderRadius: '50%',
            backgroundColor: 'var(--color-gold)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Spindle hole */}
          <div
            style={{
              width: '4px',
              height: '4px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-espresso)',
            }}
          />
        </div>
        
        {/* Muted line indicator if muted */}
        {isMuted && (
          <div
            style={{
              position: 'absolute',
              width: '100%',
              height: '3px',
              backgroundColor: 'var(--color-gold)',
              transform: 'rotate(45deg)',
              borderRadius: '2px',
              pointerEvents: 'none',
            }}
          />
        )}
      </button>

      {/* CSS Animation for spinning record */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};
