class SoundManager {
    constructor() {
        this.synth = window.speechSynthesis;
        this.AudioContext = window.AudioContext || window.webkitAudioContext;
        this.ctx = new this.AudioContext();
        this.voices = [];

        // Wait for voices to load
        if (this.synth.onvoiceschanged !== undefined) {
            this.synth.onvoiceschanged = () => this.loadVoices();
        } else {
            this.loadVoices();
        }
    }

    loadVoices() {
        this.voices = this.synth.getVoices();
    }

    speak(text, interrupt = true) {
        if (!this.synth) return;

        // Cancel previous speech directly if interrupt is requested
        if (interrupt) {
            this.synth.cancel();
        }

        const utterance = new SpeechSynthesisUtterance(text);

        // Try to select a pleasant voice (English)
        // Prefer 'Google US English', 'Samantha', or similar if available
        const preferredVoice = this.voices.find(voice =>
            (voice.name.includes("Google US English") || voice.name.includes("Samantha")) && voice.lang.includes("en")
        );

        if (preferredVoice) {
            utterance.voice = preferredVoice;
        }

        // Adjust pitch and rate for a friendlier tone
        utterance.pitch = 1.2; // Slightly higher
        utterance.rate = 1.0;  // Normal speed

        this.synth.speak(utterance);
    }

    playTone(type) {
        // Resume context if suspended (browser policy)
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }

        const osc = this.ctx.createOscillator();
        const gainNode = this.ctx.createGain();

        osc.connect(gainNode);
        gainNode.connect(this.ctx.destination);

        if (type === 'correct') {
            // Ding: Higher pitch, clearer tone
            osc.type = 'sine';
            // Jump from C6 to C7 for a bright 'Ping'
            osc.frequency.setValueAtTime(1046.50, this.ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(1200.0, this.ctx.currentTime + 0.1);

            // Louder volume
            gainNode.gain.setValueAtTime(0.3, this.ctx.currentTime); // Start slightly lower to avoid click
            gainNode.gain.linearRampToValueAtTime(0.8, this.ctx.currentTime + 0.05); // Attack
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.6); // Long decay

            osc.start();
            osc.stop(this.ctx.currentTime + 0.6);

            // Add a second harmonic for richness (chime effect)
            const osc2 = this.ctx.createOscillator();
            const gain2 = this.ctx.createGain();
            osc2.type = 'sine';
            osc2.connect(gain2);
            gain2.connect(this.ctx.destination);
            osc2.frequency.setValueAtTime(1567.98, this.ctx.currentTime); // G6 (Perfect 5th above)

            gain2.gain.setValueAtTime(0.3, this.ctx.currentTime);
            gain2.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.5);

            osc2.start();
            osc2.stop(this.ctx.currentTime + 0.5);

            // Add a little shimmer
            setTimeout(() => {
                const osc2 = this.ctx.createOscillator();
                const gain2 = this.ctx.createGain();
                osc2.type = 'triangle';
                osc2.connect(gain2);
                gain2.connect(this.ctx.destination);
                osc2.frequency.setValueAtTime(1046.5, this.ctx.currentTime); // C6
                gain2.gain.setValueAtTime(0.1, this.ctx.currentTime);
                gain2.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.2);
                osc2.start();
                osc2.stop(this.ctx.currentTime + 0.2);
            }, 50);

        } else if (type === 'incorrect') {
            // Bonk: Low Sawtooth
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(150, this.ctx.currentTime);
            osc.frequency.linearRampToValueAtTime(100, this.ctx.currentTime + 0.2);
            gainNode.gain.setValueAtTime(0.5, this.ctx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.3);
            osc.start();
            osc.stop(this.ctx.currentTime + 0.3);
        } else if (type === 'pop') {
            // Pop: Short blip
            osc.type = 'sine';
            osc.frequency.setValueAtTime(800, this.ctx.currentTime);
            gainNode.gain.setValueAtTime(0.1, this.ctx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.1);
            osc.start();
            osc.stop(this.ctx.currentTime + 0.1);
        }
    }
}

// Global instance
const soundManager = new SoundManager();
